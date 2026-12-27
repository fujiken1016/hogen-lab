// 辞典ベースの方言変換。
//
// 方針（AI生成をやめて辞典置換にした理由）:
// - 無料ツールで従量課金APIを回すと、使われるほど赤字になる
// - 手元に35方言3,362語の辞典データがある（lib/data.ts + lib/words_extra.ts）
// - 即時に返る（APIの往復待ちが無い）
//
// できることの範囲をはっきりさせる:
// - 辞典に「載っている語」だけを置き換える。語尾・活用・語順は触らない
// - 置き換えられなかった部分はそのまま残す（それが誠実な出力）
// - どの語を何に置き換えたかを必ず提示する（辞典ベースの強み）
// - 「これが正しい○○弁です」とは言わない。辞典に収録された言い方の提示にとどめる

import {
  DIALECTS,
  SHINDAN_PHRASES,
  SHINDAN_QUESTIONS,
  STANDARD,
  wordsOf,
} from "./data.ts";
import { PROTECTED_PHRASES } from "./translate_protect.ts";

/** 置き換え1件の記録（どこが・何に・何を根拠に変わったか） */
export type Hit = {
  /** 入力にあった語 */
  source: string;
  /** 置き換えた語 */
  target: string;
  /** 辞典に書かれている意味 */
  meaning: string;
  /** 辞典の用例（無いこともある） */
  example: string;
  /** 出典データの種別 */
  origin: "辞典" | "定型句";
  /** その語が載っている辞典の方言名（出典表示用） */
  dict: string;
  /** 同じ意味で辞典に載っている別の言い方 */
  alts: string[];
};

/** 出力を「そのまま残した部分」と「置き換えた部分」に分けたもの（ハイライト表示用） */
export type Segment = { text: string; hit?: Hit };

/** 置き換えはしていないが、入力の中に辞典の語があった（意味だけ見せる）。J1561 */
export type Extra = { word: string; meaning: string; example: string; dict: string };

export type ConvertResult = {
  /** 変換後の文（プレーンテキスト。読み上げ・シェア用） */
  output: string;
  segments: Segment[];
  hits: Hit[];
  /** 1語も置き換えられなかったときに出す「この方言で使える語」の例 */
  suggestions: { input: string; output: string; meaning: string }[];
  /** convert(..., { extras: true }) のときだけ入る。方言→標準語で、置き換えなかった辞典の語（意味つき） */
  extras?: Extra[];
};

type IndexEntry = {
  target: string;
  meaning: string;
  example: string;
  origin: "辞典" | "定型句";
  dict: string;
  alts: string[];
  /** 見出しが「変換元の方言自身の語」のとき true（標準語の見出し語から作った見出しは付けない）。J760 */
  own?: boolean;
};

/** 見出し語として扱わない汎用語（何にでも当たってしまい、置換が雑になる） */
const STOP_GLOSS = new Set([
  "する",
  "した",
  "して",
  "ある",
  "いる",
  "なる",
  "いう",
  "言う",
  "こと",
  "もの",
  "ため",
  "とき",
  "ところ",
  "それ",
  "これ",
  "そう",
  "よう",
  "です",
  "ます",
  "など",
  "意味",
  "様子",
  "状態",
  "感じ",
  // 「いち・にの・さん（掛け声）」から出る語。敬称の「さん」（お母さん・奥さん）に当たって壊れる
  "さん",
]);

const MIN_KEY = 2;
/** 重なる長い見出しがあるとき短い方を当てない、ひらがなのみの見出しの上限字数（J1567＝2字 → J1573＝3字：「今日|はがい|に」で「はがい」が「がいに」にまたがる） */
const OVERLAP_KEY_MAX = 3;
/** 3字の見出しのうち、助詞で始まるもの（「今日|は|がいに」の「はがい」）だけが、後ろの長い見出しとの重なりで負ける（「そがい」＝そんなに のような語頭が助詞でない見出しは従来どおり） */
const PARTICLE_START_RE = /^[はがをにのもでとへ]/;
const BOUNDARY_RE = /^[\s、。，．！？!?…「」『』（）()\n・〜～ー]?$/;
/** 見出し語としては短すぎて、標準語の語・活用の一部に当たる見出し → 前の字・後ろの字で「当てない」なら true。J1573 */
const CONTEXT_GUARD: Record<string, (prev: string, next: string) => boolean> = {
  やし: (prev) => !BOUNDARY_RE.test(prev),
  える: (prev) => !BOUNDARY_RE.test(prev),
  すい: (prev) => prev === "や",
  おい: (_prev, next) => next === "し",
  // J1570：「さらに」（標準語）の「さら」＝新しい（阿波弁・讃岐弁・神戸弁）が当たって「新しいに」になる
  さら: (_prev, next) => next === "に",
};
/** 漢字（その直前に短いかな見出しが続くとき、送りがな・活用語尾の一部であることが多い）。J1570 */
const KANJI_RE = /[\u4E00-\u9FFF々〆]/;
/**
 * J1570：標準語の文（方言→標準語に標準語まじりの文を入れた場合）に当たって語を壊す短い見出し。
 * 実測＝ブログ本文2,600文を35方言で「方言→標準語」に通し、短い（3字以下・かなのみ）見出しが当たった箇所（大分弁「きな」＝黄色が「大きな」を「大黄色」／和歌山弁「わせ」＝私の家が「合わせて」を壊す／
 * 仙台弁「んだ」＝うん が「選んだ・読んだ」を「選うん」／飛騨弁「のま」＝雪崩 が「そのまま」を壊す ほか）。
 * この見出しは、前が文頭・空白・句読点・括弧・中黒のときだけ当てる（単独で書かれた方言の語）。凍結面の京都弁・大阪弁は従来どおり。
 */
const BOUNDARY_ONLY_KEYS: ReadonlySet<string> = new Set([
  "んだ", "かに", "ける", "こえ", "めた", "のま", "わせ", "てき", "たく", "われ", "はな", "きな", "きなか", "せる", "あたる", "かく", "がい", "いが", "たう", "らく", "かみ", "うい",
  "ふつ", "かす", "だから",
]);
/** 短い見出し（かなのみ・2字以下）が漢字の直後に当たる＝送りがな・活用語尾の一部（「合わせ」「思われ」「選んだ」「聞こえ」）。方言の語なら漢字の直後には来にくい。J1570 */
const KANA2_RE = /^[ぁ-ゖァ-ヺー]{1,2}$/;
function shortKeyInStandardWord(key: string, text: string, i: number): boolean {
  const prev = text[i - 1] ?? "";
  if (KANA2_RE.test(key) && KANJI_RE.test(prev)) return true;
  if (BOUNDARY_ONLY_KEYS.has(key)) {
    if (BOUNDARY_RE.test(prev)) return false;
    if (key === "んだ" && prev === "だ" && text[i - 2] === "ん") return false; // 「んだんだ」（くり返しの同意）
    return true;
  }
  return false;
}
const MAX_KEY = 12;
/** 凍結面（京都弁・大阪弁）にも効かせる CONTEXT_GUARD の見出し（J1570「さら」＝さらに）。他の守りは凍結中は従来どおり */
const J1570_KEY = "さら";

/** A/B 凍結面の方言名（lib/ab_frozen.ts の kyoto・kansai に対応する京都弁・大阪弁）。判定が終わったら空にしてよい（J1564）。
 *  変換先だけでなく変換元でも、この方言の変換結果は判定が終わるまで変えない（J1567） */
const AB_FROZEN_TO: ReadonlySet<string> = new Set(["京都弁", "大阪弁"]);

/** 程度を表す語／その両義をもつ「疲れた・しんどい」系の語（「えらい」の読み分けに使う）。J1567 */
const INTENSIFIERS: ReadonlySet<string> = new Set(["とても", "すごく", "非常に", "たいへん", "かなり", "ずいぶん"]);
const TIRED_GLOSSES: ReadonlySet<string> = new Set(["疲れた", "しんどい", "つらい", "大変だ", "きつい"]);

/**
 * 辞典の「意味」欄から、標準語の見出し語を取り出す。
 * 例: "（手が）届く" → ["届く"] / "てこずる、手を焼く" → ["てこずる", "手を焼く"]
 * 説明文（"紙などをくしゃくしゃに丸める"）は長すぎるので落ちる＝当たらない。それでよい。
 */
export function glossesOf(meaning: string): string[] {
  const cleaned = meaning.replace(/[（(][^）)]*[）)]/g, "");
  const out: string[] = [];
  for (const raw of cleaned.split(/[、,・／/。]/)) {
    const s = raw.trim();
    if (s.length < MIN_KEY || s.length > 8) continue;
    if (/[ 　]/.test(s)) continue;
    if (/[〜～?？!！]/.test(s)) continue;
    if (/こと$/.test(s)) continue;
    if (STOP_GLOSS.has(s)) continue;
    if (!out.includes(s)) out.push(s);
  }
  return out;
}

function addKey(map: Map<string, IndexEntry>, key: string, entry: IndexEntry) {
  if (!key || key === entry.target) return;
  if (key.length < MIN_KEY || key.length > MAX_KEY) return;
  const prev = map.get(key);
  if (!prev) {
    map.set(key, { ...entry, alts: [...entry.alts] });
    return;
  }
  // 同じ意味に複数の言い方があるときは、最初の1つを採用して残りは「別の言い方」に回す
  if (prev.target !== entry.target && !prev.alts.includes(entry.target) && prev.alts.length < 4) {
    prev.alts.push(entry.target);
  }
}

/** その方言の定型句（SHINDAN_PHRASES）。標準語キー → 方言の言い方 */
function phraseMap(dialect: string): Record<string, string> {
  return SHINDAN_PHRASES[dialect] ?? {};
}

/**
 * from → to の置換辞書を組む。
 * - 標準語 → 方言 : 辞典の「意味」を見出しにして方言語へ
 * - 方言 → 標準語 : 辞典の「語」を見出しにして意味へ
 * - 方言 → 方言   : 意味を経由して直接つなぐ（＋標準語の見出しも受け付ける）
 */
function buildIndex(from: string, to: string): Map<string, IndexEntry> {
  const map = new Map<string, IndexEntry>();
  const stdPhrases = phraseMap(STANDARD);

  if (to === STANDARD) {
    // 方言 → 標準語
    const fromPhrases = phraseMap(from);
    for (const q of SHINDAN_QUESTIONS) {
      const d = fromPhrases[q.key];
      const s = stdPhrases[q.key] ?? q.key;
      if (d && s) {
        addKey(map, d, { target: s, meaning: s, example: "", origin: "定型句", dict: from, alts: [] });
      }
    }
    for (const w of wordsOf(from)) {
      const g = glossesOf(w.meaning);
      const target = g[0];
      if (!target) continue;
      // J1567：語尾にくっつく依頼の語（南部弁「けろ＝してください」）は、文に置くと「食ってけろ→食ってしてください」と
      // 文法が壊れる。置換せず、意味だけ「辞典にあった、ほかの語」に出す（凍結面の京都弁・大阪弁は従来どおり）。
      if (/^して(ください|くれ|あげ)/.test(target) && !AB_FROZEN_TO.has(from)) continue;
      addKey(map, w.word, {
        target,
        meaning: w.meaning,
        example: w.example ?? "",
        origin: "辞典",
        dict: from,
        alts: g.slice(1, 3),
        own: true,
      });
    }
    return map;
  }

  // → 方言（to）
  // 標準語のひとこと（定型句）→ 方言の言い方 は、ここ（文の途中でも当たる索引）には入れない。
  // 定型句の値は「あ〜、こわいわ〜」「久しぶりだべさ！」のように強調語・語尾・感嘆符まで含む“ひとこと丸ごと”なので、
  // 文の途中で当てると「久しぶりだべさ！に会えてうれしい」「ありがとね〜ございます」と壊れる（2026-11-15 J519 実測：
  // 日常文12本×36方言で 432 件中 417 件が文中の定型句置換）。入力が丸ごとそのひとことのときだけ wholeIndexFor で当てる。
  const toPhrases = phraseMap(to);

  // 標準語の見出し → to の方言語
  const byGloss = new Map<string, IndexEntry>();
  for (const w of wordsOf(to)) {
    for (const g of glossesOf(w.meaning)) {
      const entry: IndexEntry = {
        target: w.word,
        meaning: w.meaning,
        example: w.example ?? "",
        origin: "辞典",
        dict: to,
        alts: [],
      };
      addKey(map, g, entry);
      if (!byGloss.has(g)) byGloss.set(g, entry);
    }
  }

  // 方言 → 方言: from の語も、意味が一致すれば直接 to の語へ
  if (from !== STANDARD) {
    const fromPhrases = phraseMap(from);
    for (const q of SHINDAN_QUESTIONS) {
      const fd = fromPhrases[q.key];
      const td = toPhrases[q.key];
      if (fd && td) {
        addKey(map, fd, { target: td, meaning: `「${stdPhrases[q.key] ?? q.key}」にあたる言い方`, example: "", origin: "定型句", dict: to, alts: [] });
      }
    }
    for (const w of wordsOf(from)) {
      for (const g of glossesOf(w.meaning)) {
        const hit = byGloss.get(g);
        if (hit) {
          addKey(map, w.word, { ...hit, meaning: `${g}（${from}「${w.word}」と同じ意味）`, own: true });
          break;
        }
      }
    }
  }

  return map;
}

const CACHE = new Map<string, Map<string, IndexEntry>>();

/** 入力が丸ごと「標準語のひとこと」だったときだけ使う索引（標準語の言い方 → to の方言の言い方） */
const WHOLE_CACHE = new Map<string, Map<string, IndexEntry>>();

function wholeIndexFor(to: string): Map<string, IndexEntry> {
  let map = WHOLE_CACHE.get(to);
  if (map) return map;
  map = new Map<string, IndexEntry>();
  const stdPhrases = phraseMap(STANDARD);
  const toPhrases = phraseMap(to);
  for (const q of SHINDAN_QUESTIONS) {
    const d = toPhrases[q.key];
    if (!d) continue;
    const s = stdPhrases[q.key] ?? q.key;
    for (const k of new Set([s, q.key, trimTail(s).core, trimTail(q.key).core])) {
      if (k && !map.has(k)) {
        map.set(k, { target: d, meaning: `「${s}」にあたる言い方`, example: "", origin: "定型句", dict: to, alts: [] });
      }
    }
  }
  WHOLE_CACHE.set(to, map);
  return map;
}

const HIRA_RE = /[ぁ-ゖー]/;
const KANA_RE = /[ぁ-ゖァ-ヺー]/;
/** 語の途中に当てない短い見出し（ひらがなのみ・この字数以下）。J760 */
const SHORT_KEY_MAX = 2;
const SHORT_HIRA_RE = /^[ぁ-ゖ]+$/;

/** 辞典の「意味」欄に出てくる標準語の見出し語（3字以上）。「かわいい」「おいしい」のような、途中で割ってはいけない語 */
let STD_WORDS: Set<string> | null = null;
function stdWords(): Set<string> {
  if (STD_WORDS) return STD_WORDS;
  const set = new Set<string>();
  for (const dl of DIALECTS) {
    for (const w of wordsOf(dl)) {
      for (const g of glossesOf(w.meaning)) if (g.length >= 3) set.add(g);
    }
  }
  STD_WORDS = set;
  return set;
}

/** text の [i, i+len) が、標準語の見出し語の「途中（先頭でも末尾でもない位置から始まる／終わる）」に含まれているか */
function insideStandardWord(text: string, i: number, len: number): boolean {
  const std = stdWords();
  for (let L = 3; L <= 8; L++) {
    for (let j = Math.max(0, i + len - L); j <= i && j + L <= text.length; j++) {
      if (j === i && j + L === i + len) continue;
      if (std.has(text.slice(j, j + L)) && (j < i || j + L > i + len)) return true;
    }
  }
  return false;
}

/**
 * 文の途中でも当ててよい定型句（その方言の言い方が「語ひとつ」に収まっているものだけ）。
 * 除外＝強調語や語尾まで含むもの（伸ばし記号・感嘆符・読点を含む／元の語をそのまま含む／元より2字以上長い）。
 * 当てる位置も、前後がひらがなで続いていない（「ありがとう|ございます」「久しぶり|に」は当てない）ときだけ。
 */
const SOFT_CACHE = new Map<string, [string, IndexEntry][]>();
function softPhrases(to: string): [string, IndexEntry][] {
  let list = SOFT_CACHE.get(to);
  if (list) return list;
  list = [];
  for (const [k, e] of wholeIndexFor(to)) {
    if (k.length < MIN_KEY) continue;
    const t = e.target;
    if (/[〜～！!？?、。ー]/.test(t) || /[〜～！!？?、。]/.test(k)) continue;
    if (t.includes(k) || t.length > k.length + 1) continue;
    list.push([k, e]);
  }
  list.sort((a, b) => b[0].length - a[0].length);
  SOFT_CACHE.set(to, list);
  return list;
}

/** 文末の句読点・感嘆符・伸ばし記号と前後の空白を分ける（「ありがとう。」→ core「ありがとう」＋ tail「。」） */
function trimTail(text: string): { core: string; tail: string } {
  const t = text.trim();
  const m = t.match(/^([\s\S]*?)([。．.、,！!？?〜～\s]*)$/);
  return { core: m ? m[1] : t, tail: m ? m[2] : "" };
}

function indexFor(from: string, to: string): Map<string, IndexEntry> {
  const key = `${from}→${to}`;
  let idx = CACHE.get(key);
  if (!idx) {
    idx = buildIndex(from, to);
    CACHE.set(key, idx);
  }
  return idx;
}

/** 置き換えられなかったときに出す「この方言なら使える語」の例（辞典から実在の語だけ） */
function suggestionsFrom(idx: Map<string, IndexEntry>, n: number) {
  const out: { input: string; output: string; meaning: string }[] = [];
  const seen = new Set<string>();
  for (const [key, entry] of idx) {
    if (entry.origin !== "辞典") continue;
    if (key.length < 2 || key.length > 5) continue;
    if (seen.has(entry.target)) continue;
    seen.add(entry.target);
    out.push({ input: key, output: entry.target, meaning: entry.meaning });
    if (out.length >= n) break;
  }
  return out;
}

/** text の i 文字目から始まる保護語句のうち、いちばん長いもの（無ければ null） */
function protectedAt(text: string, i: number): string | null {
  let best: string | null = null;
  for (const p of PROTECTED_PHRASES) {
    if (text.startsWith(p, i) && (!best || p.length > best.length)) best = p;
  }
  return best;
}

/**
 * 方言→標準語のとき、置き換えなかった辞典の語（「どさ＝どこへ行くの？」のように、意味が長い・文の形の語）を
 * 入力の中から探して意味だけ返す。文は書き換えない（「どさ行ぐの」→「どこへ行くの行ぐの」のような崩れを避ける）。J1561
 * 2字だけのひらがなは語の途中に当たりやすいので、左が文字で続かない（文頭・記号・漢字）ときだけ拾う。
 */
function extrasFor(text: string, from: string, spans: [number, number][]): Extra[] {
  const found: { at: number; x: Extra }[] = [];
  const taken: [number, number][] = [...spans];
  const cands = wordsOf(from)
    .map((w) => ({ w, key: w.word.replace(/^[〜～]+/, "") }))
    .filter((c) => c.key.length >= 2 && !/[〜～]/.test(c.key))
    .sort((a, b) => b.key.length - a.key.length);
  for (const { w, key } of cands) {
    let pos = 0;
    while (pos < text.length) {
      const at = text.indexOf(key, pos);
      if (at < 0) break;
      pos = at + 1;
      const end = at + key.length;
      if (taken.some(([s, e]) => at < e && end > s)) continue;
      if (key.length <= SHORT_KEY_MAX && SHORT_HIRA_RE.test(key)) {
        if (KANA_RE.test(text[at - 1] ?? "") || insideStandardWord(text, at, key.length)) continue;
      }
      // J1570：標準語の語・活用の一部に当たる短い見出し（「大きな」の「きな」・「合わせ」の「わせ」・「語のうち」の「のう」）は、意味だけの案内にも出さない。凍結面の京都弁・大阪弁は従来どおり。
      // J1570 の守り（shortKeyInStandardWord・「さら」）は凍結面にも効かせる（判定とは無関係な誤変換の修正）。J1573 の守りは凍結中は従来どおり
      {
        if (shortKeyInStandardWord(key, text, at)) continue;
        const guard = CONTEXT_GUARD[key];
        if (guard && (!AB_FROZEN_TO.has(from) || key === J1570_KEY) && guard(text[at - 1] ?? "", text[end] ?? "")) continue;
      }
      if (found.some((f) => f.x.word === key)) break;
      taken.push([at, end]);
      found.push({ at, x: { word: key, meaning: w.meaning, example: w.example ?? "", dict: from } });
      break;
    }
  }
  return found.sort((a, b) => a.at - b.at).map((f) => f.x).slice(0, 8);
}

/**
 * 本体。最長一致で左から走査し、辞典に載っている語だけを置き換える。
 * 置き換えた位置は飛ばすので、置換結果に再度置換がかかることはない。
 */
/** 入力（1文）が丸ごと標準語のひとことなら、その方言の言い方で返す。違えば null */
function wholeConvert(text: string, to: string, idx: Map<string, IndexEntry>, keepStop = false): ConvertResult | null {
  const { core, tail } = trimTail(text);
  const whole = core ? wholeIndexFor(to).get(core) : undefined;
  if (!whole || idx.has(core)) return null;
  const hit: Hit = { source: core, ...whole };
  // 複数文のなかの1文（keepStop）は、「〜」で終わる言い方でも文の切れ目の「。」を残す（「ありがとね〜。助かった」）
  const rest = (keepStop ? /[。！!？?]$/ : /[。！!？?〜～]$/).test(whole.target) ? "" : tail;
  const segments: Segment[] = [{ text: whole.target, hit }];
  if (rest) segments.push({ text: rest });
  return { output: whole.target + rest, segments, hits: [hit], suggestions: [] };
}

export function convert(text: string, from: string, to: string, opts?: { extras?: boolean }): ConvertResult {
  const idx = indexFor(from, to);

  // 入力が丸ごと「ありがとう」「疲れた」のような標準語のひとことなら、その方言の言い方をそのまま返す
  if (to !== STANDARD) {
    const w = wholeConvert(text, to, idx);
    if (w) return w;
    // J1840（J519 の決定を変更）：複数文のとき、1文が丸ごと定型句ならその文だけ方言の言い方に置き換える
    //   （「今日は寒いね。明日会える？」→「今日は〜。明日会える？」）。文の途中の一部には当てない（J519 の壊れ方は再発させない）。
    //   理由＝実LINE文20本×8方言で1語でも置き換わる率が低く、体感価値が出ないため。凍結面の京都弁・大阪弁は 12/18 まで従来どおり。
    if (from === STANDARD && !AB_FROZEN_TO.has(to)) {
      const pieces = text.match(/[^。．！!？?\n]*[。．！!？?\n]*/g)?.filter((x) => x.length > 0) ?? [];
      if (pieces.length >= 2) {
        const parts = pieces.map((pc) => {
          const lead = pc.match(/^\s*/)?.[0] ?? "";
          const w2 = wholeConvert(pc, to, idx, true);
          if (w2) return { r: w2, lead };
          return { r: null as ConvertResult | null, lead: "" };
        });
        if (parts.some((x) => x.r)) {
          const segs: Segment[] = [];
          const hs: Hit[] = [];
          let out = "";
          pieces.forEach((pc, k) => {
            const r = parts[k].r ?? convert(pc, from, to, opts);
            const lead = parts[k].r ? parts[k].lead : "";
            if (lead) segs.push({ text: lead });
            out += lead + r.output;
            segs.push(...r.segments);
            hs.push(...r.hits);
          });
          return { output: out, segments: segs, hits: hs, suggestions: [] };
        }
      }
    }
  }
  const segments: Segment[] = [];
  const hits: Hit[] = [];
  const spans: [number, number][] = [];
  let plain = "";
  let buffer = "";

  const flush = () => {
    if (buffer) {
      segments.push({ text: buffer });
      buffer = "";
    }
  };

  const soft = to !== STANDARD ? softPhrases(to) : [];

  let i = 0;
  while (i < text.length) {
    let matched: { key: string; entry: IndexEntry } | null = null;
    const max = Math.min(MAX_KEY, text.length - i);
    for (let len = max; len >= MIN_KEY; len--) {
      const sub = text.slice(i, i + len);
      const entry = idx.get(sub);
      // 方言→標準語/他方言のとき、ひらがな1〜2字だけの見出し（阿波弁「わい」＝わたし 等）が、
      // 辞典に載っている標準語の語の“途中”に当たって語を壊す（「か|わい|い」→「かわたしい」・J760）のを防ぐ。
      // 「取ってけろ」のような語尾の変換は、標準語の語の途中ではないので従来どおり当てる。
      if (entry?.own && len <= SHORT_KEY_MAX && SHORT_HIRA_RE.test(sub) && insideStandardWord(text, i, len)) continue;
      if (entry) {
        matched = { key: sub, entry };
        break;
      }
    }
    // J1564：「ありがとう」の後ろに「ございます／ございました」が続くとき、「ありがとう」だけを方言の礼の語に替えると
    // 「ありがとないございます」「おしょうしなございます」「おおきにございます」のように語が壊れる（実測：標準語→11方言）。
    // その場合は「ありがとう」を替えない（後ろの「ございます」を方言が持っていればそちらだけ置き換わる＝「ありがとうがんす」）。
    // 🔴 A/B 凍結面（/translate/kyoto・kansai ＝ 京都弁・大阪弁。lib/ab_frozen.ts）の変換結果は判定が終わるまで変えない。
    if (matched && matched.key === "ありがとう" && !AB_FROZEN_TO.has(to) && text.startsWith("ござい", i + matched.key.length)) matched = null;
    // J1567：ひらがな1〜2字の短い見出し（阿波弁「がい」＝気が強い 等）が、すぐ後ろから始まる長い辞典の語にまたがって当たると、
    // 長い語が壊れる（「本がいんぐりちんぐり」→「本気が強いんぐりちんぐり」）。重なる長い語があるときは短い方を当てない。
    if (
      matched &&
      matched.entry.own &&
      from !== STANDARD &&
      !AB_FROZEN_TO.has(from) &&
      matched.key.length <= OVERLAP_KEY_MAX &&
      (matched.key.length <= SHORT_KEY_MAX || PARTICLE_START_RE.test(matched.key)) &&
      SHORT_HIRA_RE.test(matched.key)
    ) {
      const endAt = i + matched.key.length;
      let longer = false;
      for (let j = i + 1; j < endAt && !longer; j++) {
        for (let L = Math.min(MAX_KEY, text.length - j); L > endAt - j && L >= 3; L--) {
          const e2 = idx.get(text.slice(j, j + L));
          if (e2 && e2.own) {
            longer = true;
            break;
          }
        }
      }
      if (longer) matched = null;
    }
    // J1573：標準語の語・活用の“一部”になりやすい短い見出しは、前後の字で見分けて当てない（実測：標準語や方言の例文を方言→標準語へ変換）。
    //   讃岐弁・山口弁「やし」（ずるいこと）が「あやしい」「かやして」「雨やし」の中に当たる／信州弁「える」（選ぶ）が「冷える」の中に当たる／
    //   「使いやすい」の「すい」が「すっぱい」になる／鹿児島弁「おい」（おれ）が「おいしかった」を壊す。
    //   見出しとして単独で書かれたとき（前が文頭・空白・句読点）にだけ当てる。凍結面の京都弁・大阪弁は従来どおり。
    if (matched && matched.entry.own && from !== STANDARD) {
      const rule = !AB_FROZEN_TO.has(from) || matched.key === J1570_KEY ? CONTEXT_GUARD[matched.key] : undefined;
      if (rule && rule(text[i - 1] ?? "", text[i + matched.key.length] ?? "")) matched = null;
      else if (shortKeyInStandardWord(matched.key, text, i)) matched = null; // J1570
    }
    // 辞典に無いときだけ、文の途中でも安全な定型句（「ありがとう。」→「おおきに。」の型）を当てる
    if (!matched) {
      for (const [k, entry] of soft) {
        if (text.startsWith(k, i) && !KANA_RE.test(text[i - 1] ?? "") && !HIRA_RE.test(text[i + k.length] ?? "")) {
          matched = { key: k, entry };
          break;
        }
      }
    }
    // 標準語から変換するとき、語・慣用句の一部だけが当たって意味が壊れるのを防ぐ。
    // その方言の辞典に「その語句ぜんぶ」の見出しが無いなら、分けずにそのまま残す。
    if (from === STANDARD) {
      const p = protectedAt(text, i);
      if (p && (!matched || matched.key.length < p.length)) {
        buffer += p;
        plain += p;
        i += p.length;
        continue;
      }
    }
    if (matched) {
      flush();
      let used = matched.key.length;
      let target = matched.entry.target;
      // J1567：方言→標準語で、辞典の見出しの後ろに延ばした小さい仮名が続く（秋田弁「んめぇ」＝見出し「んめ」）ときは、
      // 語の一部として一緒に置き換える（「おいしいぇなぁ」の崩れを防ぐ）。凍結面の京都弁・大阪弁は従来どおり。
      if (matched.entry.own && to === STANDARD && !AB_FROZEN_TO.has(from)) {
        while (/[ぁぃぅぇぉ]/.test(text[i + used] ?? "")) used++;
        const rest = text.slice(i + used);
        // 形容詞の語幹（秋田弁「おもしぇ」「おしょし」＝見出し）に方言の活用が続くとき、「面白いがった」「恥ずかしいくて」とならないよう活用形に合わせる
        if (target.length >= 3 && target.endsWith("い") && !matched.key.endsWith("い")) {
          if (rest.startsWith("がっ")) {
            target = target.slice(0, -1) + "かっ";
            used += 2;
          } else if (/^(くて|くな|くは|かっ)/.test(rest)) {
            target = target.slice(0, -1);
          }
        }
        // J1573：形容詞の語幹だけが見出し（鳥取弁「あっとろし」＝恐ろしい）で、方言の終止形「い」が続くとき、「い」も一緒に置き換える
        // （「あっとろしいけん」→「恐ろしいだめ」と崩れていた）。
        if (target.length >= 3 && target.endsWith("い") && !matched.key.endsWith("い") && text[i + used] === "い") used++;
        // 「えらい」のように 疲れた／とても の両義がある語は、すぐ後ろに漢字の語が続くなら程度の意味（「えらい暑い」）
        if (TIRED_GLOSSES.has(target) && /[\u4E00-\u9FFF]/.test(text[i + used] ?? "")) {
          const alt = matched.entry.alts.find((a) => INTENSIFIERS.has(a));
          if (alt) target = alt;
        }
      }
      const hit: Hit = {
        source: matched.key,
        target,
        meaning: matched.entry.meaning,
        example: matched.entry.example,
        origin: matched.entry.origin,
        dict: matched.entry.dict,
        alts: matched.entry.alts,
      };
      segments.push({ text: target, hit });
      hits.push(hit);
      plain += target;
      spans.push([i, i + used]);
      i += used;
    } else {
      buffer += text[i];
      plain += text[i];
      i++;
    }
  }
  flush();

  const res: ConvertResult = {
    output: plain,
    segments,
    hits,
    suggestions: hits.length === 0 ? suggestionsFrom(idx, 6) : [],
  };
  if (opts?.extras && to === STANDARD && from !== STANDARD) res.extras = extrasFor(text, from, spans);
  return res;
}

/** 収録語数（「この方言は◯語から探しています」の表示用） */
export function dictSize(from: string, to: string): number {
  return indexFor(from, to).size;
}

/**
 * 変換欄の入力例（placeholder 用）。その方言の定型句（標準語のひとこと⇄方言の言い方）のうち、いちばん短い組。
 * 初めて来た人が「何を入れればいいか」で止まらないように（J1567）。標準語側は convert で必ずその方言の言い方に当たる。
 */
export function exampleFor(dialect: string): { std: string; dia: string } | null {
  if (dialect === STANDARD) return null;
  const std = phraseMap(STANDARD);
  const dia = phraseMap(dialect);
  let best: { std: string; dia: string } | null = null;
  for (const q of SHINDAN_QUESTIONS) {
    const d = dia[q.key];
    const s = std[q.key] ?? q.key;
    if (!d || !s || /[〜～！!]/.test(d) || /[〜～！!]/.test(s)) continue;
    const r = convert(s, STANDARD, dialect);
    if (r.hits.length === 0 || r.output !== d) continue;
    const score = (t: string) => (t.length < 4 ? 100 + t.length : t.length);
    if (!best || score(s) < score(best.std)) best = { std: s, dia: d };
  }
  return best;
}
