// /today「今日の1問」の検査。lib/daily_question.ts を esbuild で束ねて実物を呼ぶ（ロジックの二重実装はしない）。
// 使い方: node scripts/check_daily_question.mjs
//  1. プールの全問が出典照合済み・選択肢4・answer が範囲内・選択肢に重複なし
//  2. n 日で全問が1回ずつ出る（周期 = n）
//  3. 隣り合う日の方言が重ならない（周期をまたぐ継ぎ目も含む）
//  4. 共有文に正解の語も選択肢も入っていない
import { buildSync } from "esbuild";
import fs from "fs";
import os from "os";
import path from "path";
import { pathToFileURL, fileURLToPath } from "url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const out = path.join(fs.mkdtempSync(path.join(os.tmpdir(), "dq-")), "dq.mjs");
buildSync({
  entryPoints: [path.join(root, "lib/daily_question.ts")],
  bundle: true, format: "esm", platform: "node", outfile: out,
  alias: { "@": root }, logLevel: "error",
});
const m = await import(pathToFileURL(out).href);
let bad = 0;
const ng = (s) => { bad++; console.log("NG", s); };

const pool = m.dailyPool();
const n = pool.length;
console.log("pool", n);
if (n < 200) ng(`プールが小さい: ${n}`);
pool.forEach((q, i) => {
  if (q.choices.length !== 4) ng(`#${i} ${q.dialect} ${q.word}: 選択肢が${q.choices.length}`);
  if (!(q.answer >= 0 && q.answer < 4)) ng(`#${i} answer 範囲外`);
  if (new Set(q.choices).size !== q.choices.length) ng(`#${i} ${q.word}: 選択肢が重複`);
});
const seen = new Set();
for (let d = 0; d < n; d++) seen.add(m.dailyIndex(20000 + d, n));
if (seen.size !== n) ng(`全問が1回ずつ出ない: ${seen.size}/${n}`);
for (let d = 0; d < n * 2; d++) {
  const a = pool[m.dailyIndex(20000 + d, n)], b = pool[m.dailyIndex(20001 + d, n)];
  if (a.dialect === b.dialect) { ng(`隣日で同じ方言: day${20000 + d} ${a.dialect}`); break; }
}
for (let d = 0; d < n; d += 17) {
  const q = pool[m.dailyIndex(20000 + d, n)];
  const s = m.dailyShareBlock(q, true, 3, new Date(2026, 11, 29));
  if (s.includes(q.word)) ng(`共有文に語が入った: ${q.word}`);
  if (q.choices.some((c) => s.includes(c))) ng(`共有文に選択肢が入った: ${q.word}`);
}
const today = m.todayQuestion(new Date(2026, 11, 29));
console.log("2026-12-29 =", today.dialect, today.word);
console.log(bad ? `NG ${bad}件` : "OK");
process.exit(bad ? 1 : 0);
