// J1840: 実LINE文20本×8方言で「1語でも置き換わる」割合を数える（凍結面 京都弁・大阪弁は含めない）。
import { STANDARD } from "../lib/data.ts";
import { convert } from "../lib/translate_dict.ts";
const D = ["長崎弁", "北海道弁", "博多弁", "沖縄方言", "広島弁", "茨城弁", "山形弁", "福島弁"];
const S = [
  "今日は寒いね。明日会える？", "疲れた。もう帰りたい。", "ありがとう。助かったよ。", "久しぶり！元気にしてた？",
  "じゃあね。また連絡するね。", "本当に？それはすごいね。", "何してるの？ご飯食べた？", "ダメだよ。早く寝なさい。",
  "こっちにおいで。一緒に食べよう。", "仕事終わった。今から帰るね。", "今どこにいるの？迎えに行くよ。", "明日の予定は？空いてる？",
  "ごめん、遅れる。先に始めてて。", "お疲れさま。今日も一日ありがとう。", "久しぶり。最近どう？", "寒いね。早く帰ろう。",
  "そうなんだ。本当に？", "もう寝るね。おやすみ。", "ありがとう。また今度ね。", "疲れたからもう寝る。じゃあね。",
];
const rows = [];
let tot = 0;
for (const d of D) {
  let n = 0;
  for (const s of S) if (convert(s, STANDARD, d).hits.length > 0) n++;
  rows.push(`${d}\t${n}/${S.length}`);
  tot += n;
}
console.log(rows.join("\n"));
console.log(`合計\t${tot}/${S.length * D.length}`);
if (process.argv[2] === "-v") for (const d of D.slice(0, 2)) for (const s of S) console.log(d, s, "→", convert(s, STANDARD, d).output);
