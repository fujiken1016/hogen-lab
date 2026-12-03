// アフィリエイトリンク（楽天・Amazon・A8・VC・もしも）を含む読みもの記事の slug を lib/aff_slugs.json に書き出す。
// build の前に必ず走る（package.json の prebuild）。J1209：記事冒頭の「プロモーションが含まれています」を
// リンクがある記事だけに出すための判定元。手で書かない（足し忘れ＝表示漏れ＝ステマ規制リスクを避ける）。
// 判定＝app/blog/<slug>/page.tsx に <AffBookCard / <PrBox / <AmazonBooks があるか、収益先ホストの文字列があるか。
import { readdirSync, readFileSync, writeFileSync, existsSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const BLOG = path.join(ROOT, "app", "blog");
const RE = /<(AffBookCard|PrBox|AmazonBooks)\b|rakuten\.co|amazon\.co\.jp|amzn\.to|a8\.net|valuecommerce|moshimo|afl\./;
const slugs = [];
for (const d of readdirSync(BLOG, { withFileTypes: true })) {
  if (!d.isDirectory()) continue;
  const f = path.join(BLOG, d.name, "page.tsx");
  if (!existsSync(f)) continue;
  if (RE.test(readFileSync(f, "utf8"))) slugs.push(d.name);
}
slugs.sort();
writeFileSync(path.join(ROOT, "lib", "aff_slugs.json"), JSON.stringify(slugs, null, 2) + "\n");
console.log("aff_slugs:", slugs.length, slugs.join(" "));
