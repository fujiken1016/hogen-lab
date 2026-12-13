/**
 * 日本語の文節区切り（J1130・2026-12-01）。
 * BudouX で文節の境界を求め、U+200B（ゼロ幅スペース）をテキストノードに入れる。
 * CSS 側（globals.css の html.ja-phrase）で word-break:keep-all にするので、折れるのは文節の境目だけになる。
 * iPhone の Safari は word-break:auto-phrase に未対応（2026-12 時点）なので、CSS だけでは直せない。
 *
 * 冪等：ノードの文字列を「ZW/WJ を除いた元の文字」から組み直すので、何度走らせても同じ結果。
 * ハイドレーション完了後に走らせること（JaPhrase.tsx）。React が持つテキストノードは nodeValue だけを書き換える（分割しない）。
 */
import { Parser } from "./parser";
import { model } from "./ja_model";
import { isFrozenPath } from "../ab_frozen";

const ZW = "​";
const WJ = "⁠";
const CJK = /[぀-ヿ㐀-鿿ｦ-ﾟ々〆ヵヶ]/;
const NOSTART = /[、。，．,.）」』】〕〉》］｝!?！？ー〜～…‥：；:;ぁぃぅぇぉっゃゅょゎァィゥェォッャュョヮヵヶ々％%)｜|／・]/;
const NOEND = /[（「『【〔〈《［｛(]/;
const UNIT = /[位選件個円年月日人本回歳倍％%点つ話章号枚杯分秒時間冊店県市区品種]/;
const SKIP_TAGS = new Set(["SCRIPT", "STYLE", "NOSCRIPT", "TEXTAREA", "INPUT", "SELECT", "OPTION", "CODE", "PRE", "SVG", "IFRAME", "TITLE", "TEMPLATE"]);

let parser: Parser | null = null;
type Seg = { segment(s: string): Iterable<{ segment: string; index: number; isWordLike?: boolean }> };
let wordSeg: Seg | null | undefined;
function getSeg(): Seg | null {
  if (wordSeg === undefined) {
    const I = Intl as unknown as { Segmenter?: new (l: string, o: object) => Seg };
    wordSeg = I.Segmenter ? new I.Segmenter("ja", { granularity: "word" }) : null;
  }
  return wordSeg;
}
const dispCache = new WeakMap<Element, boolean>();

const isBlock = (el: Element): boolean => {
  let v = dispCache.get(el);
  if (v === undefined) {
    const d = getComputedStyle(el).display;
    v = d !== "inline" && d !== "contents" && d !== "ruby" && d !== "ruby-text";
    dispCache.set(el, v);
  }
  return v;
};

function blockOf(el: Element | null): Element | null {
  let c = el;
  while (c && c !== document.body && !isBlock(c)) c = c.parentElement;
  return c;
}

function skipped(el: Element | null): boolean {
  for (let e = el; e; e = e.parentElement) {
    if (SKIP_TAGS.has(e.tagName.toUpperCase())) return true;
    if ((e as HTMLElement).isContentEditable || e.hasAttribute("data-no-phrase")) return true;
  }
  return false;
}

/** root の下の、日本語を含むテキストノードを、所属ブロックごとにまとめる */
function collect(root: Node): Map<Element, Text[]> {
  const groups = new Map<Element, Text[]>();
  const add = (n: Text) => {
    const v = n.nodeValue || "";
    if (v.length < 2 || !CJK.test(v)) return;
    const p = n.parentElement;
    if (!p || skipped(p)) return;
    const b = blockOf(p);
    if (!b) return;
    const a = groups.get(b);
    if (a) a.push(n);
    else groups.set(b, [n]);
  };
  if (root.nodeType === 3) {
    add(root as Text);
    return groups;
  }
  const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  for (let n = w.nextNode(); n; n = w.nextNode()) add(n as Text);
  return groups;
}

function phraseBlock(nodes: Text[]) {
  const p = parser!;
  const cleans = nodes.map((t) => (t.nodeValue || "").replace(/[​⁠]/g, ""));
  const S = cleans.join("");
  if (S.length < 2) return;
  const marks: boolean[] = new Array(S.length + 1).fill(false); // marks[i]＝S[i] の直前に ZW
  const wj: boolean[] = new Array(S.length + 1).fill(false); //   wj[i]＝S[i] の直前に WJ（折らせない）
  for (const b of p.parseBoundaries(S)) {
    const prev = S[b - 1];
    const next = S[b];
    if (!prev || !next) continue;
    if (/\s/.test(prev) || /\s/.test(next)) continue;
    if (!CJK.test(prev) && !CJK.test(next) && !/[、。，．！？）」』】]/.test(prev)) continue; // 英数字どうしの境目には入れない
    if (NOSTART.test(next) || NOEND.test(prev)) continue;
    if (/[0-9０-９]/.test(prev) && UNIT.test(next)) continue;
    marks[b] = true;
  }
  // BudouX は「方|言ラボ」のように語の内側に境目を置くことがある（実測：方言ラボのロゴ・本文）。
  // Intl.Segmenter が 1 語と見る（2 字以上・ひらがなだけの機能語は除く）塊の内側の境目は取り除く。
  const seg = getSeg();
  if (seg) {
    for (const g of seg.segment(S)) {
      const len = g.segment.length;
      if (len >= 2 && g.isWordLike && !/^[\u3041-\u309f]+$/.test(g.segment)) for (let k = g.index + 1; k < g.index + len; k++) marks[k] = false;
    }
  }
  // 1〜2 字のひらがなだけの断片（「やす|さ」「マネ|し」の「さ」「し」）は前の文節に付ける（語尾だけが次の行へ落ちるのを防ぐ）。
  {
    const starts: number[] = [0];
    for (let i = 1; i < S.length; i++) if (marks[i]) starts.push(i);
    starts.push(S.length);
    for (let k = 1; k < starts.length - 1; k++) {
      const a = starts[k];
      const b = starts[k + 1];
      if (b - a <= 2 && /^[\u3041-\u309f]+$/.test(S.slice(a, b))) marks[a] = false;
    }
  }
  // 長い文節（9 字以上）は、行より長くて途中で折れることがあるので、語（Intl.Segmenter）の境目にも折り目を足す。
  // 折り目は「折ってよい場所」であって強制ではないので、短い文節には足さない（文節をまとめて次の行へ送る動きを保つ）。
  if (seg) {
    // 札の名前・見出しのような短いブロック（16 字以内）は、4 字以上の塊でも語の境目に折り目を足す（狭い幅で語の途中で折れやすい）
    const minLong = S.length <= 16 ? 4 : 9;
    let start = 0;
    for (let i = 1; i <= S.length; i++) {
      if (i === S.length || marks[i]) {
        if (i - start >= minLong) {
          for (const g of seg.segment(S.slice(start, i))) {
            const at = start + g.index;
            if (at <= start || at - start < 2 || i - at < 2) continue;
            if (g.segment.length < 2 || /^[\u3041-\u309f]+$/.test(g.segment)) continue; // 語頭がひらがなの断片（し・やす・さ）では折らない
            const prev = S[at - 1];
            const next = S[at];
            if (!CJK.test(prev) && !CJK.test(next)) continue;
            if (NOSTART.test(next) || NOEND.test(prev) || (/[0-9０-９]/.test(prev) && UNIT.test(next))) continue;
            marks[at] = true;
          }
        }
        start = i;
      }
    }
  }
  for (let i = 1; i < S.length; i++) {
    if (S[i] === "｜" || S[i] === "／" || /[～〜…‥]/.test(S[i]) || (S[i] === "/" && CJK.test(S[i - 1]))) wj[i] = true; // 区切り・波ダッシュ・三点リーダは行頭に置かない
    if ((S[i - 1] === "｜" || S[i - 1] === "／") && !/\s/.test(S[i]) && !NOSTART.test(S[i])) marks[i] = true; // 区切りの後ろは折ってよい
  }
  let off = 0;
  const outs: string[] = [];
  nodes.forEach((t, k) => {
    const s = cleans[k];
    let out = "";
    for (let i = 0; i < s.length; i++) {
      const g = off + i;
      if (wj[g]) out += WJ;
      else if (marks[g] && g > 0) out += ZW;
      out += s[i];
    }
    off += s.length;
    outs.push(out);
  });
  // J1573：ノードの先頭に入れた折り目（ZW）が、背景・余白・枠のある inline 要素（変換結果の <mark> など）の「内側」にあると、
  // 折り目で行が替わったとき、前の行の終わりに要素の左端だけ（幅 2px の黄色い欠片）が残る。折り目を前のノードの末尾（要素の外）へ移す。
  // 凍結面（lib/ab_frozen.ts）は従来どおり。
  if (!isFrozenPath(location.pathname)) {
    const decorated = (el: Element): boolean => {
      const cs = getComputedStyle(el);
      if (cs.display !== "inline") return false;
      return parseFloat(cs.paddingLeft) > 0 || parseFloat(cs.paddingRight) > 0 || parseFloat(cs.borderLeftWidth) > 0 || (cs.backgroundColor !== "rgba(0, 0, 0, 0)" && cs.backgroundColor !== "transparent");
    };
    for (let k = 1; k < nodes.length; k++) {
      if (!outs[k].startsWith(ZW)) continue;
      const el = nodes[k].parentElement;
      const pe = nodes[k - 1].parentElement;
      if (!el || !pe || el === pe) continue;
      // 前のノードも飾りつき（隣り合う <mark>）のときは移さない（移すと前の枠の右端だけが次の行に残る）
      if (decorated(el) && !decorated(pe)) {
        outs[k] = outs[k].slice(1);
        outs[k - 1] += ZW;
      }
    }
  }
  nodes.forEach((t, k) => {
    if (t.nodeValue !== outs[k]) t.nodeValue = outs[k];
  });
}

export function applyJaPhrase(root: Node): void {
  if (!parser) parser = new Parser(model);
  const groups = collect(root);
  groups.forEach((nodes) => phraseBlock(nodes));
}
