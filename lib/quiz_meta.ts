// 方言別「○○弁検定」ページ（/quiz/[slug]）のためのメタ情報と出題の注記。
//
// 事実の扱いについて（DICT_AUDIT.md と /doko の方針に合わせる）:
// - 検定の設問は lib/data.ts の QUIZZES（手書き・8問/方言）だけを使う。新しく方言を作らない。
// - 出典照合済みの語（lib/doko_pool.ts に載っている語）を先に出す。
// - 辞典が複数の方言に同じ語を収録している場合は、その旨を設問ごとに明示する。
//   「○○弁だけの言葉」と誤解させないため。方言は県境で切れない。
// - 判定の文言は「不正解」と断定せず「辞典では〜として収録」に寄せる（画面側で実装）。

import { QUIZZES, QuizQ, WordEntry, wordsOf } from "./data";
import { DOKO_SEEDS } from "./doko_pool";
import { REAL_DIALECTS, REGION_OF } from "./tools";
import { TYPES } from "./types";
import { VERIFIED_QUIZ_WORDS, isVerifiedQuizWord } from "./verified_quiz_words";

/** 検定を用意している方言（＝QUIZZES に8問そろっているもの） */
export const QUIZ_DIALECTS: string[] = REAL_DIALECTS.filter((d) => (QUIZZES[d]?.length ?? 0) > 0);

const SLUG_BY_DIALECT: Record<string, string> = Object.fromEntries(
  TYPES.map((t) => [t.dialect, t.slug]),
);
const DIALECT_BY_SLUG: Record<string, string> = Object.fromEntries(
  TYPES.map((t) => [t.slug, t.dialect]),
);

export function quizSlug(dialect: string): string | undefined {
  return SLUG_BY_DIALECT[dialect];
}

export function quizDialectOf(slug: string): string | undefined {
  const d = DIALECT_BY_SLUG[slug];
  return d && QUIZ_DIALECTS.includes(d) ? d : undefined;
}

/** 検索・タイトル用の地域名（都道府県）。方言名だけでは伝わらない人向け */
export const AREA_OF: Record<string, string> = {
  北海道弁: "北海道",
  津軽弁: "青森県西部",
  南部弁: "岩手県・青森県東部",
  秋田弁: "秋田県",
  仙台弁: "宮城県",
  山形弁: "山形県",
  福島弁: "福島県",
  茨城弁: "茨城県",
  新潟弁: "新潟県",
  富山弁: "富山県",
  金沢弁: "石川県",
  信州弁: "長野県",
  静岡弁: "静岡県",
  名古屋弁: "愛知県",
  飛騨弁: "岐阜県北部",
  伊勢弁: "三重県",
  京都弁: "京都府",
  大阪弁: "大阪府",
  神戸弁: "兵庫県",
  和歌山弁: "和歌山県",
  鳥取弁: "鳥取県",
  出雲弁: "島根県東部",
  岡山弁: "岡山県",
  広島弁: "広島県",
  山口弁: "山口県",
  讃岐弁: "香川県",
  阿波弁: "徳島県",
  伊予弁: "愛媛県",
  土佐弁: "高知県",
  博多弁: "福岡県",
  大分弁: "大分県",
  熊本弁: "熊本県",
  長崎弁: "長崎県",
  鹿児島弁: "鹿児島県",
  沖縄方言: "沖縄県",
};

/**
 * 出典を1語ずつ照合した語。/doko の出題プール（DOKO_SEEDS）と、検定用に照合した
 * リスト（VERIFIED_QUIZ_WORDS）の和集合。
 *
 * 「語」だけでなく「方言との組」で見る。同じ語でも、照合したのは A弁 についてであって
 * B弁 で使うかは別問題だから。以前は語だけで判定していたため、他方言の照合結果を
 * 借りて「照合済み」と表示される取りこぼしがあった（2026-08-15 修正）。
 */
const VERIFIED_PAIRS = new Set(DOKO_SEEDS.map((s) => `${s.dialect} ${s.word}`));
function isVerified(dialect: string, word: string): boolean {
  return VERIFIED_PAIRS.has(`${dialect} ${word}`) || isVerifiedQuizWord(dialect, word);
}

/** 語 → その語を収録している方言の一覧（辞典全体から作る。初回だけ構築） */
let wordIndex: Map<string, string[]> | null = null;
function getWordIndex(): Map<string, string[]> {
  if (wordIndex) return wordIndex;
  const m = new Map<string, string[]>();
  for (const d of REAL_DIALECTS) {
    for (const w of wordsOf(d)) {
      const list = m.get(w.word) ?? [];
      if (!list.includes(d)) list.push(d);
      m.set(w.word, list);
    }
  }
  wordIndex = m;
  return m;
}

/** 設問文「「◯◯」の意味は？」から見出し語を取り出す */
function wordOfQuestion(q: string): string | null {
  const m = q.match(/「([^」]+)」/);
  if (!m) return null;
  return m[1].replace(/^[〜～]/, "").trim() || null;
}

/** 辞典で、この方言以外にも同じ語を収録している方言 */
function alsoRecordedIn(dialect: string, word: string | null): string[] {
  if (!word) return [];
  const idx = getWordIndex();
  let hit = idx.get(word);
  if (!hit && word.length <= 8) {
    // 「ゴミをなげる」のような句の場合、末尾の見出し語で引き直す
    for (const [k, v] of idx) {
      if (k.length >= 3 && k !== word && word.endsWith(k)) {
        hit = v;
        break;
      }
    }
  }
  return (hit ?? []).filter((d) => d !== dialect);
}

export type AnnotatedQ = QuizQ & {
  /** 設問の見出し語 */
  word: string | null;
  /** 出典照合済みリストに載っている語か */
  verified: boolean;
  /** 辞典が同じ語を収録している他の方言 */
  also: string[];
};

/**
 * その方言の検定8問。出典照合済みの語を先頭に寄せ、
 * 「他の方言にも収録がある語」には注記用の情報を付ける。
 */
export function annotatedQuiz(dialect: string): AnnotatedQ[] {
  const qs = QUIZZES[dialect] ?? [];
  const annotated: AnnotatedQ[] = qs.map((q) => {
    const word = wordOfQuestion(q.q);
    return {
      ...q,
      word,
      verified: word ? isVerified(dialect, word) : false,
      also: alsoRecordedIn(dialect, word),
    };
  });
  // 出典照合済み → 他方言との重なりが少ない順（同点は元の並びを保つ安定ソート）
  return annotated
    .map((q, i) => ({ q, i }))
    .sort((a, b) => {
      if (a.q.verified !== b.q.verified) return a.q.verified ? -1 : 1;
      if (a.q.also.length !== b.q.also.length) return a.q.also.length - b.q.also.length;
      return a.i - b.i;
    })
    .map((x) => x.q);
}

/** 検定ページの導入・meta description に使う見出し語のサンプル */
export function quizSampleWords(dialect: string, n = 3): string[] {
  return annotatedQuiz(dialect)
    .map((q) => q.word)
    .filter((w): w is string => !!w)
    .slice(0, n);
}

/** 出典照合済みの設問数（ページ上で正直に出す） */
export function verifiedCount(dialect: string): number {
  return annotatedQuiz(dialect).filter((q) => q.verified).length;
}

/** 同じ地方にある他の方言（回遊導線用） */
export function siblingDialects(dialect: string): string[] {
  const region = REGION_OF[dialect];
  return QUIZ_DIALECTS.filter((d) => d !== dialect && REGION_OF[d] === region);
}

/**
 * 出題語の出典。VERIFIED_QUIZ_WORDS に記録している照合メモを**画面に出す**ために公開した
 * （2026-09-03）。それまでは記録用として持っているだけで、ページには「○問が照合済み」という
 * 件数しか出していなかった。出典まで書けるのが方言ラボの差別化なので、検定ページで全部見せる。
 */
const SRC_BY_PAIR = new Map(VERIFIED_QUIZ_WORDS.map((v) => [`${v.dialect} ${v.word}`, v.src]));

export function quizSourceOf(dialect: string, word: string | null): string | undefined {
  if (!word) return undefined;
  const src = SRC_BY_PAIR.get(`${dialect} ${word}`);
  /* 照合メモは編集時に Markdown 記法で強調を書いてしまうことがある。画面には素の
     テキストとして出しているので、`**` がそのまま読者に見える（2026-09-09 の週次監査で
     /quiz/ibaraki・/quiz/nagoya の2面で実際に露出していた）。描画側で必ず落とす。 */
  return src ? src.replace(/\*\*/g, "") : undefined;
}

/** /doko の出題プール（＝正解が一意に決まる語として照合済み）に入っている語か */
export function inDokoPool(dialect: string, word: string | null): boolean {
  return !!word && VERIFIED_PAIRS.has(`${dialect} ${word}`);
}

/** 辞典側のエントリ（意味・例文）。設問の見出し語から引く */
export function dictEntry(dialect: string, word: string | null): WordEntry | undefined {
  if (!word) return undefined;
  const ws = wordsOf(dialect);
  const exact = ws.find((w) => w.word === word);
  if (exact) return exact;
  // 「ゴミをなげる」のような句は末尾の見出し語で引き直す（alsoRecordedIn と同じ考え方）
  return ws.find((w) => w.word.length >= 3 && w.word !== word && word.endsWith(w.word));
}


/**
 * 辞典の見出し語 w が、検定の出題語（qWords）の答えを明かしてしまうか。
 * 出題語は「机をかく」「ゴミをなげる」「この席とっとっと？」のように句や語尾つきで書いてあるので、
 * 完全一致だけで外すと、見出し語「かく」「なげる」「とっとっと」が意味つきで一覧に並び、
 * 検定のネタバレになる（J1575 の監査で35方言のうち約20語が該当）。
 * 句の末尾または先頭が見出し語と一致するもの、先頭の「〜」や末尾の「？！」だけが違うものを外す。
 */
function revealsQuizWord(w: string, qWords: Set<string>): boolean {
  const wn = w.replace(/^[〜～]/, "").replace(/[？?！!。]+$/, "");
  if (wn.length < 2) return qWords.has(w);
  for (const q of qWords) {
    const qn = q.replace(/^[〜～]/, "").replace(/[？?！!。]+$/, "");
    if (qn === wn) return true;
    if (qn.length > wn.length && (qn.endsWith(wn) || qn.startsWith(wn))) return true;
    if (qn.length > wn.length && wn.length >= 3 && qn.includes(wn)) return true;
  }
  return false;
}

/**
 * その方言だけに収録がある語（他34方言の辞典に立項が無い語）。
 * 検定の出題語は**除く**（このページで意味まで並べると検定のネタバレになるため）。
 * 方言ごとに中身も語数も全く違うので、35ページが機械的に似るのを構造的に防ぐ材料になる。
 */
export function exclusiveWords(dialect: string): WordEntry[] {
  const idx = getWordIndex();
  const quizWords = new Set(
    annotatedQuiz(dialect)
      .map((q) => q.word)
      .filter((w): w is string => !!w),
  );
  const seen = new Set<string>();
  const out: WordEntry[] = [];
  for (const w of wordsOf(dialect)) {
    if (seen.has(w.word)) continue;
    seen.add(w.word);
    if (quizWords.has(w.word) || revealsQuizWord(w.word, quizWords)) continue;
    if ((idx.get(w.word) ?? []).length !== 1) continue;
    out.push(w);
  }
  return out;
}

/** 同じ地方の方言と、辞典で重なっている語の数と例（出題語は例から除く） */
export function siblingOverlap(
  dialect: string,
): { dialect: string; count: number; samples: string[] }[] {
  const mine = wordsOf(dialect).map((w) => w.word);
  const mineSet = new Set(mine);
  const quizWords = new Set(
    annotatedQuiz(dialect)
      .map((q) => q.word)
      .filter((w): w is string => !!w),
  );
  return siblingDialects(dialect).map((d) => {
    const shared = [...new Set(wordsOf(d).map((w) => w.word))].filter((w) => mineSet.has(w));
    return {
      dialect: d,
      count: shared.length,
      samples: shared.filter((w) => !quizWords.has(w)).slice(0, 4),
    };
  });
}

/**
 * 他の方言にも収録がある語と、その相手の方言。
 * exclusiveWords() の裏返しで、2つ合わせるとその方言の全収録語になる。
 * 「どの語がその方言だけで、どの語が近隣と共通か」は方言ごとに全く違うので、
 * 35ページを機械的な差し替えでない形にするための実データとして本文に出している。
 * 意味は載せない（/translate/[slug] の語一覧と同じ文章を作らないため）。
 */
export function sharedWords(dialect: string): { word: string; others: string[] }[] {
  const idx = getWordIndex();
  const quizWords = new Set(
    annotatedQuiz(dialect)
      .map((q) => q.word)
      .filter((w): w is string => !!w),
  );
  const seen = new Set<string>();
  const out: { word: string; others: string[] }[] = [];
  for (const w of wordsOf(dialect)) {
    if (seen.has(w.word)) continue;
    seen.add(w.word);
    if (quizWords.has(w.word) || revealsQuizWord(w.word, quizWords)) continue;
    const others = (idx.get(w.word) ?? []).filter((d) => d !== dialect);
    if (others.length > 0) out.push({ word: w.word, others });
  }
  return out;
}

/* ────────────────────────────────────────────────────────────────
 * 2026-09-03（2回目）: /quiz/X と /translate/X の重複を下げるための追加。
 *
 * 実測でわかったこと（同一方言の35ペアを総当たり）：一致率は平均41.7%・最大46.6%で、
 * 共通していた文字列の中身は「収録語の一覧（語 … 意味／例：例文）」だった。
 * /translate/[slug] は同じ語を意味・例文つきで全部載せている勝ち面なので、そちらは一切削らない。
 * 代わりに検定側の役割を変える＝**例文は変換ページに任せ、検定は「他の方言と比べるとどうか」を持つ**。
 *
 *  - synonymsOf()   … 同じ語釈を他の方言では何と言うか（辞典の語釈で突き合わせ）
 *  - homographs()   … 同じ語形が他の方言では違う意味で立項されている語（検定のひっかけ）
 * どちらも「35方言の辞典を横断して初めて出る情報」で、/translate/[slug] には無い。
 * ──────────────────────────────────────────────────────────────── */

/**
 * 2つの語釈が「同じ意味」か。
 * 以前は正規化した文字列の完全一致だけで比べていたので、「とても」と「とても・すごく」、
 * 「お腹がすいた」と「おなかがすいた」まで『意味が違う』に数えていた（J1575 の監査で、長崎弁の
 * 『語釈が食い違う29語』の大半が実は同じ意味だった）。語釈を「・、／」で区切った断片のどれかが
 * 同じ（または一方がもう一方を含む）なら同じ意味とみなす。ひとつも重ならないものだけを
 * 『他の方言では意味がずれる語』に数える。
 */
const MEANING_EQUIV: [RegExp, string][] = [
  [/お腹/g, "おなか"],
  [/頑張/g, "がんば"],
  [/嗅ぐ/g, "かぐ"],
  [/慌/g, "あわ"],
  [/崩す/g, "くずす"],
  [/ビリ/g, "びり"],
];
function meaningTokens(s: string): string[] {
  let t = normMeaning(s);
  for (const [re, to] of MEANING_EQUIV) t = t.replace(re, to);
  return t
    .split(/[・、,，／/]/)
    .map((x) => x.replace(/(ことだ|です|だ|する|いる)$/, ""))
    .filter((x) => x.length > 0);
}
/** どの語釈にも出てくる言い回し（これだけの一致は『同じ意味』の根拠にしない）。例：「◯◯から見た本土」 */
function stripGeneric(s: string): string {
  return s.replace(/から見た|からみた|のこと|ような|という|として/g, "");
}

/** 2つの文字列に共通する連続部分の最長の長さ */
function longestCommon(a: string, b: string): number {
  let best = 0;
  for (let i = 0; i < a.length; i++) {
    for (let j = 0; j < b.length; j++) {
      let k = 0;
      while (i + k < a.length && j + k < b.length && a[i + k] === b[j + k]) k++;
      if (k > best) best = k;
    }
  }
  return best;
}
function sameMeaning(a: string, b: string): boolean {
  const A = meaningTokens(a);
  const B = meaningTokens(b);
  for (const x of A) {
    for (const y of B) {
      if (x === y) return true;
      if (x.length >= 2 && y.length >= 2 && (x.includes(y) || y.includes(x))) return true;
      if (longestCommon(stripGeneric(x), stripGeneric(y)) >= 3) return true; // 「ふざけて騒ぐ」と「ふざける」など
    }
  }
  return false;
}

/** 語釈の表記ゆれを吸収する（括弧の補足・句点・空白を落とす） */
function normMeaning(s: string): string {
  return (s || "")
    .replace(/[（(].*?[）)]/g, "")
    .replace(/[。．\s]/g, "")
    .trim();
}

/** 正規化した語釈 → その語釈を立てている（方言, 語）の一覧 */
let meaningIndex: Map<string, { dialect: string; word: string }[]> | null = null;
function getMeaningIndex(): Map<string, { dialect: string; word: string }[]> {
  if (meaningIndex) return meaningIndex;
  const m = new Map<string, { dialect: string; word: string }[]>();
  for (const d of REAL_DIALECTS) {
    for (const w of wordsOf(d)) {
      const k = normMeaning(w.meaning);
      if (!k) continue;
      const list = m.get(k) ?? [];
      list.push({ dialect: d, word: w.word });
      m.set(k, list);
    }
  }
  meaningIndex = m;
  return m;
}

/**
 * 同じ意味を、他の方言ではどう言うか。語形が同じものは除く（それは「重なっている語」で、
 * 別の意味の情報になるため）。
 */
export function synonymsOf(
  dialect: string,
  entry: WordEntry | undefined,
  cap = 6,
): { dialect: string; word: string }[] {
  if (!entry) return [];
  const hits = getMeaningIndex().get(normMeaning(entry.meaning)) ?? [];
  const seen = new Set<string>();
  const out: { dialect: string; word: string }[] = [];
  for (const h of hits) {
    if (h.dialect === dialect || h.word === entry.word) continue;
    if (seen.has(h.dialect)) continue;
    seen.add(h.dialect);
    out.push(h);
    if (out.length >= cap) break;
  }
  return out;
}

/**
 * 2つの語釈が同じ意味を指すか（J1577）。
 * 「簡単だ、しやすい」と「しやすい、簡単だ」、「ふざけて騒ぐ、暴れる」と「ふざけて騒ぐ」のように
 * 並べ方や言い足しが違うだけのものを「意味が違う」と数えない。
 * 区切り（、・／）で分けた語義のどれかが、もう一方の語義と同じか、一方が他方に含まれていれば同じ意味とみなす。
 * 括弧の補足（「（お札を）」など）は意味の手がかりなので落とさず、記号だけ外す。
 */
const KANA_FORM: [RegExp, string][] = [
  [/舐める/g, "なめる"],
  [/崩す/g, "くずす"],
  [/嘘/g, "うそ"],
  [/茹でる/g, "ゆでる"],
  [/腐る/g, "くさる"],
  [/馬鹿/g, "ばか"],
  [/煩い/g, "うるさい"],
  [/沢山/g, "たくさん"],
  [/大変|すごく|非常に|凄く|凄い|すごい/g, "とても"],
  [/疲れ/g, "つかれ"],
  [/具合|調子/g, "ぐあい"],
  [/びり|最下位/g, "さいかい"],
  [/お尻|尻|おしり/g, "しり"],
  [/ばか者|愚か者|間抜け/g, "ばか"],
  [/下さい/g, "ください"],
  [/頑張/g, "がんば"],
  [/引っ?掻く|引っ?かく|ひっ?かく/g, "ひっかく"],
  [/柔らか/g, "やわらか"],
  [/暖か|温か/g, "あたたか"],
  [/面白/g, "おもしろ"],
  [/御?ご?馳走/g, "ごちそう"],
  [/構わ/g, "かまわ"],
  [/ちょうだい|頂く|いただく/g, "いただく"],
  [/おばあさん|おばあちゃん|婆さん|ばあさん|ばあちゃん/g, "おばあさん"],
  [/お腹がいっぱい|満腹/g, "まんぷく"],
  [/短気|気が短い/g, "たんき"],
  [/怒る|腹を立てる|腹が立つ/g, "おこる"],
  [/こわい|恐ろしい|怖い/g, "こわい"],
  [/なくす|失くす|無くす|紛失する/g, "なくす"],
  [/冷える|冷え込む|凍る|凍りつく/g, "ひえる"],
  [/ふやかす|ふやける/g, "ふやける"],
  [/チクチク|ちくちく/g, "ちくちく"],
  [/殴る|叩く|たたく/g, "たたく"],
  [/熟す|熟れる/g, "じゅくす"],
  [/驚く|びっくりする/g, "おどろく"],
  [/手こずる|てこずる/g, "てこずる"],
  [/手伝う|助ける/g, "てつだう"],
  [/おいしい|美味しい|うまい/g, "おいしい"],
  [/きれい|綺麗/g, "きれい"],
  [/かわいい|可愛い/g, "かわいい"],
  [/悪い|わるい/g, "わるい"],
];
function toHira(t: string): string {
  return t.replace(/[\u30a1-\u30f6]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0x60));
}
function senseNorm(s: string): string {
  let t = toHira((s || "").replace(/[（）()「」『』〜～。．!！?？\s]/g, ""));
  for (const [re, to] of KANA_FORM) t = t.replace(re, to);
  return t;
}
function senseSegments(s: string): string[] {
  return senseNorm(s)
    .split(/[、，,・／/;；]|または/)
    .filter((x) => x.length >= 2);
}
function bigrams(t: string): string[] {
  const out: string[] = [];
  for (let i = 0; i < t.length - 1; i++) out.push(t.slice(i, i + 2));
  return out;
}
export function sameSense(a: string, b: string): boolean {
  if (normMeaning(a) === normMeaning(b)) return true;
  const A = senseSegments(a);
  const B = senseSegments(b);
  if (A.some((x) => B.some((y) => x === y || x.includes(y) || y.includes(x)))) return true;
  // 言い回しの差だけ（「水に浸す」と「水に浸しておく」）は文字の重なりで拾う
  const ba = bigrams(senseNorm(a));
  const bb = bigrams(senseNorm(b));
  if (ba.length < 3 || bb.length < 3) return false;
  const setB = new Set(bb);
  const hit = ba.filter((g) => setB.has(g)).length;
  return (2 * hit) / (ba.length + bb.length) >= 0.6;
}

/**
 * 手で読んで「同じ意味」と確認した組（J1577・2026-12-13）。語ごとに、辞典の語釈が同じことを指す方言のまとまり。
 * 文字の重なりだけでは拾えない言い換え（漢字と仮名・「両替する」と「くずす」など）を、1組ずつ目で見て決めた。
 */
const HOMOGRAPH_SAME: Record<string, string[][]> = {
  あずましい: [["北海道弁", "津軽弁"]],
  なんも: [["北海道弁", "秋田弁"]],
  ぼける: [["北海道弁", "信州弁"]],
  こわす: [["北海道弁", "金沢弁", "土佐弁"]],
  ないち: [["北海道弁", "沖縄方言"]],
  しばれる: [["北海道弁", "津軽弁", "南部弁"]],
  うるがす: [["津軽弁", "南部弁", "山形弁", "福島弁"]],
  ほろぐ: [["南部弁", "福島弁"]],
  がおる: [["秋田弁", "仙台弁"]],
  ばんげ: [["山形弁", "茨城弁", "鳥取弁", "阿波弁"]],
  たがく: [["茨城弁", "新潟弁"]],
  ねぐさい: [["富山弁", "名古屋弁"]],
  はしかい: [["富山弁", "和歌山弁"], ["伊勢弁", "出雲弁"]],
  あたる: [["富山弁", "金沢弁"]],
  あさま: [["金沢弁", "出雲弁"]],
  かやる: [["金沢弁", "鳥取弁"]],
  くれる: [["信州弁", "静岡弁", "伊勢弁"]],
  つる: [["信州弁", "名古屋弁", "伊勢弁"]],
  かじる: [["信州弁", "静岡弁", "伊予弁"]],
  だだくさ: [["信州弁", "名古屋弁"]],
  くろ: [["信州弁", "名古屋弁"]],
  ひやかす: [["信州弁", "伊予弁"]],
  ほとびる: [["静岡弁", "岡山弁"]],
  あいまち: [["静岡弁", "鳥取弁"]],
  えか: [["名古屋弁", "飛騨弁"]],
  えらい: [["伊勢弁", "神戸弁", "静岡弁"]],
  へんこ: [["伊勢弁", "神戸弁"]],
  かたる: [["伊勢弁", "大分弁", "和歌山弁"]],
  しゅっとした: [["大阪弁", "神戸弁"]],
  すかん: [["大阪弁", "讃岐弁", "大分弁"]],
  おなご: [["仙台弁", "和歌山弁"]],
  いけん: [["鳥取弁", "出雲弁", "山口弁"]],
  たいぎい: [["鳥取弁", "広島弁", "山口弁", "讃岐弁", "伊予弁"]],
  まけまけいっぱい: [["鳥取弁", "讃岐弁", "阿波弁"]],
  やねこい: [["鳥取弁", "山口弁"]],
  えっと: [["鳥取弁", "広島弁"]],
  しわい: [["出雲弁", "広島弁"]],
  あばかん: [["山口弁", "熊本弁"]],
  はしる: [["出雲弁", "岡山弁", "山口弁", "長崎弁"]],
  さばる: [["岡山弁", "山口弁"]],
  にがる: [["岡山弁", "広島弁"]],
  じりい: [["岡山弁", "大分弁"]],
  われ: [["広島弁", "大分弁"]],
  えずい: [["土佐弁", "博多弁"]],
  ねつい: [["山口弁", "伊予弁"]],
  こわい: [["信州弁", "山口弁"]],
  つばえる: [["山口弁", "長崎弁", "伊予弁"]],
  せこい: [["山口弁", "阿波弁"]],
  いっすんずり: [["讃岐弁", "大分弁"]],
  びっしゃげる: [["讃岐弁", "長崎弁"]],
  かく: [["讃岐弁", "阿波弁", "伊予弁", "大分弁"]],
  ひだるか: [["博多弁", "長崎弁"]],
  がまだす: [["博多弁", "熊本弁"]],
  こまめる: [["博多弁", "長崎弁"]],
  あせがる: [["博多弁", "長崎弁"]],
  ぐぜる: [["博多弁", "熊本弁"]],
  ずんだれる: [["博多弁", "長崎弁"]],
  のさん: [["博多弁", "熊本弁"]],
  のぼせもん: [["博多弁", "長崎弁"]],
  ふうたんぬるか: [["博多弁", "熊本弁"]],
  うっちょく: [["熊本弁", "長崎弁"]],
};
function sameGroup(word: string, a: string, b: string): boolean {
  return (HOMOGRAPH_SAME[word] ?? []).some((g) => g.includes(a) && g.includes(b));
}

/**
 * 同じ語形が他の方言にも立項されていて、しかも語釈が違う語（＝検定のひっかけ）。
 * 出題語は sharedWords() の時点で除いてあるのでネタバレにならない。
 */
export function homographs(
  dialect: string,
): { word: string; meaning: string; others: { dialect: string; meaning: string }[] }[] {
  const mine = new Map(wordsOf(dialect).map((w) => [w.word, w]));
  const out: { word: string; meaning: string; others: { dialect: string; meaning: string }[] }[] = [];
  for (const { word, others } of sharedWords(dialect)) {
    const m = mine.get(word);
    if (!m) continue;
    const diff: { dialect: string; meaning: string }[] = [];
    for (const o of others) {
      const e = wordsOf(o).find((w) => w.word === word);
      if (e && !sameMeaning(e.meaning, m.meaning) && !sameSense(m.meaning, e.meaning) && !sameGroup(word, dialect, o)) {
        // J1577：J1575 の判定に加え、漢字と仮名の違い・言い回しの差・目で見て同じと確認した組も『同じ意味』に数える
        diff.push({ dialect: o, meaning: e.meaning });
      }
    }
    if (diff.length > 0) out.push({ word, meaning: m.meaning, others: diff });
  }
  return out;
}
