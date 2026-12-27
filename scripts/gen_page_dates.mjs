// 各ページの「公開日 / 最終更新日」を **git のコミット履歴から** 生成して
// lib/page_dates.json に書き出す。build の前に必ず走る（package.json の prebuild）。
//
// なぜ必要か
//   AdSense の要件①は「十分な独自コンテンツ＋定期更新」。2026-09-03 の実測では
//   hogen 105面は JSON-LD の datePublished も dateModified も <time> も **全て0件** だった。
//   毎日のように更新しているのに、それが機械可読な形で外に出ていない状態だった。
//
// 捏造しないための決めごと
//   - 日付は必ず git 由来。手で書かない。
//   - 「更新」とみなすのは、そのページ固有のソース（ルートのファイル or そのページの
//     データ）が変わったコミットだけ。**共有レイアウトや日付表示の追加そのものは数えない**
//     （数えると、日付を入れた日に全105面が同じ日付になって不自然になる）。
//   - 動的ルート（/translate/[slug]・/quiz/[slug]）は、その方言名が実際に出てくる
//     コミットを `git log -G` で拾う。方言ごとに違う日付になるのはそのため。
//
// 出力: lib/page_dates.json  { "/blog/xxx": { "published": "2026-08-12", "modified": "2026-08-28" }, ... }

import { execFileSync } from "node:child_process";
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

function git(args) {
  try {
    // 🔴 TZ を固定する。git の %cs は「コミットした機械のローカル日付」なので、
    // 母艦が海外（-07:00）にあると JST の 10/09 00:09 のコミットが 10-08 と記録される。
    // 実測（2026-10-10）＝155コミット中 15件がこの形でズレており、/doko の dateModified が
    // 1日 古いまま公開されていた。日付は必ず JST で読む（--date=format-local が TZ を見る）。
    return execFileSync("git", ["-C", ROOT, ...args], {
      encoding: "utf8",
      maxBuffer: 64 * 1024 * 1024,
      env: { ...process.env, TZ: "Asia/Tokyo" },
    });
  } catch {
    return "";
  }
}

// TODAY も JST。toISOString() は UTC なので、母艦が -07:00 だと JST の午前が前日になる。
const TODAY = new Intl.DateTimeFormat("sv-SE", { timeZone: "Asia/Tokyo" }).format(new Date());

// この仕組み自身（日付の表示・生成）が入れた行。これしか動いていないコミットは
// 「更新」に数えない。数えないと、日付を入れた日に全ページが同じ日付になって不自然になるうえ、
// 次の日にはまたその日付になる（自己増殖）ので、嘘の更新日が育つ。
const STAMP_LINE = /PageDates|pageDates|page_dates|datePublished|dateModified|dateTime=|jpDate|lastmod|<time[ >]/;

function isStampOnly(diff) {
  const lines = diff
    .split("\n")
    .filter((l) => (l.startsWith("+") || l.startsWith("-")) && !/^(\+\+\+|---)/.test(l));
  if (!lines.length) return true;
  return lines.every((l) => STAMP_LINE.test(l));
}

/** そのパス群の中身が実際に変わった最後のコミットの日付 */
function lastDate(paths) {
  const log = git(["log", "--date=format-local:%Y-%m-%d", "--format=%H\t%cd", "-n", "40", "--", ...paths]).trim();
  if (!log) return null;
  for (const row of log.split("\n")) {
    const [sha, date] = row.split("\t");
    if (!sha) continue;
    const diff = git(["show", "--format=", "--unified=0", sha, "--", ...paths]);
    if (!isStampOnly(diff)) return date;
  }
  return null;
}

/** そのパス群が最初に追加されたコミットの日付 */
function firstDate(paths) {
  const out = git(["log", "--diff-filter=A", "--date=format-local:%Y-%m-%d", "--format=%cd", "--", ...paths]).trim();
  if (!out) return null;
  const lines = out.split("\n").filter(Boolean);
  return lines[lines.length - 1];
}

/** needle を含む行を触ったコミットのうち、最後 / 最初の日付（方言別ページ用） */
function lastDateMatching(needle, paths) {
  const out = git(["log", "-1", "--date=format-local:%Y-%m-%d", "--format=%cd", `-G${needle}`, "--", ...paths]).trim();
  return out || null;
}
function firstDateMatching(needle, paths) {
  const out = git(["log", "--date=format-local:%Y-%m-%d", "--format=%cd", `-G${needle}`, "--", ...paths]).trim();
  if (!out) return null;
  const lines = out.split("\n").filter(Boolean);
  return lines[lines.length - 1];
}

const max = (a, b) => (!a ? b : !b ? a : a > b ? a : b);
const min = (a, b) => (!a ? b : !b ? a : a < b ? a : b);

// ---------------------------------------------------------------------------
// ルート定義
// ---------------------------------------------------------------------------
const STATIC_ROUTES = {
  "/": ["app/page.tsx", "app/HomeClient.tsx"],
  "/shindan": ["app/shindan"],
  "/blog": ["app/blog/page.tsx"],
  "/aishou": ["app/aishou"],
  "/translate": ["app/translate/page.tsx"],
  // 地方まとめの変換ページ（J671・2026-11-24）。共通部品とその設定ファイルの履歴も更新日に数える
  "/translate/tohoku": ["app/translate/tohoku", "components/RegionTranslatePage.tsx", "components/RegionTranslateTool.tsx", "lib/translate_region.ts"],
  "/translate/kyushu": ["app/translate/kyushu", "components/RegionTranslatePage.tsx", "components/RegionTranslateTool.tsx", "lib/translate_region.ts"],
  "/quiz": ["app/quiz/page.tsx"],
  // sitemap に載っているのに日付が無く、lastmod・JSON-LD・公開/更新日の表示が出ていなかった（2026-11-08 J365）
  "/quiz/about": ["app/quiz/about"],
  "/doko": ["app/doko", "lib/doko_pool.ts"],
  "/kawaii": ["app/kawaii"],
  "/kurabe": ["app/kurabe"],
  "/today": ["app/today"],
  "/dict": ["app/dict"],
  "/about": ["app/about"],
  "/privacy": ["app/privacy"],
  "/disclaimer": ["app/disclaimer"],
  "/contact": ["app/contact"],
};

// 方言データの正本。/translate/[slug]・/quiz/[slug] はここの「その方言の行」が
// 動いた日を更新日として使う。
const DIALECT_DATA = [
  "lib/data.ts",
  "lib/words_extra.ts",
  "lib/doko_pool.ts",
  "lib/verified_quiz_words.ts",
  "lib/translate_dict.ts",
];

// ---------------------------------------------------------------------------
async function main() {
  // 浅い clone（--depth）や git の無い環境では履歴が無く、全ページの公開日がビルド日に化ける
  // （2026-12-26 に方言別72面で発生）。その場合はコミット済みの page_dates.json をそのまま使う。
  if (git(["rev-parse", "--is-shallow-repository"]).trim() !== "false") {
    console.warn("page_dates: git 履歴が揃っていないため再生成しない（浅い clone / git なし）");
    return;
  }
  const dates = {};

  for (const [route, paths] of Object.entries(STATIC_ROUTES)) {
    const present = paths.filter((p) => existsSync(path.join(ROOT, p)));
    if (!present.length) continue;
    const published = firstDate(present) || TODAY;
    const modified = max(lastDate(present) || published, published);
    dates[route] = { published, modified };
  }

  // 読みもの（公開日は lib/articles.ts の date が正。更新日は記事ファイルの履歴）
  const articlesSrc = readFileSync(path.join(ROOT, "lib/articles.ts"), "utf8");
  const arts = [...articlesSrc.matchAll(/slug:\s*"([^"]+)"[\s\S]*?date:\s*"(\d{4}-\d{2}-\d{2})"/g)];
  for (const [, slug, date] of arts) {
    const file = `app/blog/${slug}/page.tsx`;
    if (!existsSync(path.join(ROOT, file))) continue;
    const modified = max(lastDate([file]) || date, date);
    dates[`/blog/${slug}`] = { published: date, modified };
  }

  // 方言別ページ。lib/*_meta.ts をそのまま読めないので、ビルド済みの一覧を
  // TYPES（lib/types.ts）の slug ↔ dialect 対応から作る。
  const typesSrc = readFileSync(path.join(ROOT, "lib/types.ts"), "utf8");
  // 書き順が `slug → dialect` の要素と `dialect → slug` の要素が混在しているので両方拾う
  const bySlug = new Map();
  for (const [, dialect, slug] of typesSrc.matchAll(
    /dialect:\s*"([^"]+)"[\s\S]{0,400}?slug:\s*"([a-z0-9-]+)"/g
  )) {
    if (!bySlug.has(slug)) bySlug.set(slug, dialect);
  }
  for (const [, slug, dialect] of typesSrc.matchAll(
    /slug:\s*"([a-z0-9-]+)"[\s\S]{0,400}?dialect:\s*"([^"]+)"/g
  )) {
    if (!bySlug.has(slug)) bySlug.set(slug, dialect);
  }

  const groups = [
    { prefix: "/translate", tpl: "app/translate/[slug]" },
    { prefix: "/quiz", tpl: "app/quiz/[slug]" },
  ];
  const tplFirst = {};
  for (const g of groups) tplFirst[g.prefix] = firstDate([g.tpl]) || TODAY;

  for (const g of groups) {
    for (const [slug, dialect] of bySlug) {
      // その方言の行が動いた日。無ければテンプレート作成日にフォールバック。
      const dLast = lastDateMatching(dialect, DIALECT_DATA);
      const dFirst = firstDateMatching(dialect, DIALECT_DATA);
      const published = max(tplFirst[g.prefix], dFirst || tplFirst[g.prefix]);
      const modified = max(dLast || published, published);
      dates[`${g.prefix}/${slug}`] = { published, modified };
    }
  }

  const sorted = Object.fromEntries(Object.entries(dates).sort(([a], [b]) => a.localeCompare(b)));
  const out = path.join(ROOT, "lib/page_dates.json");
  const next = JSON.stringify(sorted, null, 1) + "\n";
  const prev = existsSync(out) ? readFileSync(out, "utf8") : "";
  if (prev !== next) writeFileSync(out, next);
  console.log(
    `page_dates: ${Object.keys(sorted).length} routes${prev === next ? "（変化なし）" : "（更新）"}`
  );
}

main();
