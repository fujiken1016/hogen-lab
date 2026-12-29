import FaqLd from "@/components/FaqLd";
import type { Metadata } from "next";
import { ogMeta } from "@/lib/og";
import Link from "next/link";
import { ArticleShell, H2, P, Note, Sources } from "@/components/article";
import { getArticle } from "@/lib/articles";
import { ArticleToc } from "@/components/ArticleToc";
import { BarFig } from "@/components/BarFig";
import { ArticleTable, BigNums, SentenceList, CompactTable } from "@/components/ArticleBlocks";

const article = getArticle("osaka-ben-moukarimakka-wate")!;

export const metadata: Metadata = {
  title: `${article.title} | 方言ラボ`,
  description: article.description,
  alternates: { canonical: "https://hogen.mainichi-lab.com/blog/osaka-ben-moukarimakka-wate" },
  ...ogMeta({ title: `${article.title} | 方言ラボ`, description: article.description, path: "/blog/osaka-ben-moukarimakka-wate", type: "article", image: { path: "/og/blog-osaka-ben-moukarimakka-wate.jpg", alt: "大阪弁の「もうかりまっか」と辞典の語" } }),
};

const LINK = "text-primary-text underline underline-offset-2";

const FAQ: { q: string; a: string }[] = [
  {
    q: "「もうかりまっか」は、大阪の人は本当に使わないのですか？",
    a: "Wikipedia「大阪弁」は、「もうかりまっか」を使う大阪商人はほとんどおらず、「どう（どない）でっか」「負けてはりまっか」「お忙しいでっか」などが一般的な挨拶だったという説明を載せています。「使わない」と言い切る記述ではなく、商人の挨拶についての説明です。いまの日常会話でどれだけ使うかは、この記事では確かめられていません。",
  },
  {
    q: "「わて」は、大阪の人の一人称ですか？",
    a: "辞典には、「わて」（わたし・自称）が載っています。Wikipedia は、船場言葉で子供が家では自分を「わて」と言ったと書き、新町ことばでは男性が「わたい」を使ったと書いています。現在の大阪の人が日常で使う一人称としては、書かれていません。辞典の例文は「わては生まれも育ちも大阪だす。」です。",
  },
  {
    q: "大阪弁と、河内弁・泉州弁は同じですか？",
    a: "Wikipedia は、大阪府の方言を摂津・河内・和泉に大きく分け、泉南地方がいちばん特異と書いています。2009年の調査を引いて、摂津・河内・泉北は言語の類似度がかなり高く、いまの大阪府下には「大阪弁」（摂津・河内・泉北）と「泉州弁」（泉南）の2つがある、という見方も紹介しています。辞典の大阪弁96語には、地域の注記がありません。",
  },
];

export default function Page() {
  return (
    <ArticleShell article={article}>
      <FaqLd faq={FAQ} />
      <P>
        <strong>先に結論です。</strong>
        <strong>辞典の大阪弁96語には、「もうかりまっか」「まいど」「わて」が載っています。ただ、Wikipedia「大阪弁」は、「もうかりまっか」を使う大阪の商人はほとんどいなかったと書いています。</strong>
      </P>
      <BigNums
        caption="方言ラボの辞典の大阪弁を、2026年11月29日に数えた自社集計です。"
        items={[
          { n: "96", unit: "語", label: "数えた大阪弁の語" },
          { n: "23", unit: "語", label: "神戸弁と重なる語" },
          { n: "5", unit: "語", label: "殴る・叩く・やっつける意味の語" },
        ]}
      />
      <P>
        「もうかりまっか」「ぼちぼちでんな」は、大阪弁の代名詞のように言われます。
        一方で、大阪弁の説明では、この挨拶についての但し書きがよく付きます。
        この記事では、辞典の大阪弁を、Wikipedia の説明と見比べました。
      </P>

      <ArticleToc items={[
        { id: "s1", label: "大阪弁は、どこの言葉か" },
        { id: "s2", label: "「もうかりまっか」「わて」を確かめる" },
        { id: "s3", label: "「どつく」「いてこます」は、昔の商人の言葉か" },
        { id: "s4", label: "神戸弁・京都弁との重なりと、語尾" },
        { id: "s5", label: "変換ツールに入れると、どう変わるか" },
        { id: "sx", label: "日常でよく使う語を、辞典で引く" },
        { id: "s6", label: "よくある質問" },
        { id: "s7", label: "まとめ" },
      ]} />

      <H2 id="s1">大阪弁は、どこの言葉か</H2>
      <P>
        Wikipedia「大阪弁」は、大阪市を中心に、北摂から兵庫県南東部（阪神間）にかけての旧摂津国の方言を取り上げ、河内弁・泉州弁・神戸弁は別項目として扱っています。
        大阪府内は人の行き来が活発で、地域差より世代差のほうが大きいとも書いています。
      </P>
      <ArticleTable
        caption="Wikipedia「大阪弁」の地域の説明（2026年11月29日取得）"
        heads={["区分", "範囲", "Wikipedia の説明"]}
        rows={[
          ["摂津（狭義）", "大阪市・豊中市・池田市・箕面市・吹田市", "一般に「大阪弁」とされる方言"],
          ["河内・泉北", "旧河内国・旧和泉国の北部", "摂津との言語の類似度がかなり高い（2009年の調査）"],
          ["泉州（泉南）", "旧和泉国の南部", "大阪府内でいちばん特異性が強い"],
          ["阪神間と神戸の境", "住吉川", "「はる」と「て（や）」の優勢が川を挟んで変わる（1958年の調査）"],
        ]}
      />
      <P>
        <strong>辞典の大阪弁の語には、摂津・河内・泉州のどこの言葉かの注記がありません。</strong>
        この記事では、辞典の語を「大阪弁」としてまとめて数えています。
      </P>

      <H2 id="s2">「もうかりまっか」「わて」を確かめる</H2>
      <P>
        辞典の大阪弁には、商人の挨拶や自称として、「もうかりまっか」「ぼちぼち」「まいど」「わて」が載っています。
        Wikipedia の説明と並べました。
      </P>
      <ArticleTable
        caption="Wikipedia「大阪弁」の説明と、辞典の見出し（2026年11月29日）"
        heads={["言葉", "Wikipedia の説明", "辞典の見出し・語釈・例文"]}
        rows={[
          ["もうかりまっか", "使う商人はほとんどおらず、「どないでっか」などが一般的な挨拶だった", "儲かってますか（商人の挨拶）。例文「社長、もうかりまっか？」"],
          ["ぼちぼちでんな", "いまも多用される。ただし「もうかりまっか」との組み合わせは、菊田一夫の小説で作られたもの", "ぼちぼち＝そこそこ・のんびり。例文は「もうかりまっか？ぼちぼちでんな。」"],
          ["わて", "船場言葉で、子供が家で使った一人称", "わたし（自称）。例文「わては生まれも育ちも大阪だす。」"],
          ["〜だす", "年配層が「体言＋だす」を使う", "例文は上の1文だけ"],
          ["まいど", "（記述なし）", "どうも（商売人の挨拶）。例文「まいど！今日もええもん入ってまっせ。」"],
        ]}
      />
      <P>
        <strong>辞典の例文のうち、「もうかりまっか」を含む文は2文あります。</strong>
        「ぼちぼち」の例文と、「もうかりまっか」の例文です。
        Wikipedia の「ぼちぼちでんな」は、いまも使われる表現とされます。
        一方、挨拶の組み合わせは小説の中で作られたものだと説明されています。
      </P>
      <SentenceList
        caption="辞典の大阪弁で、商人のことばらしい例文（96文のうちの3文）"
        items={[
          { s: "もうかりまっか？ ぼちぼちでんな。", note: "Wikipedia は、この組み合わせは菊田一夫の小説で作られたと説明" },
          { s: "わては生まれも育ちも大阪だす。", note: "「わて」と「だす」の組み合わせ。Wikipedia は、船場の子供が家で言った一人称と説明" },
          { s: "まいど！今日もええもん入ってまっせ。", note: "「まっせ」は「ますよ」にあたる言い方" },
        ]}
      />
      <P>
        Wikipedia は、船場言葉が、豊臣秀吉の船場開発から昭和中期まで続いた商人の言葉で、京言葉の表現を多く取り入れた、と説明しています。
        戦後に急速に衰え、いまは団塊の世代より前に生まれた一部の人にしか残っていない、とも書いています。
        <strong>Wikipedia では、「わて」は船場言葉の中の言葉、「だす」は年配層の言い方として説明されています。</strong>
      </P>

      <H2 id="s3">「どつく」「いてこます」は、昔の商人の言葉か</H2>
      <P>
        辞典の大阪弁には、殴る・叩く・やっつける意味の語が5語あります。
        「しばく」を除く4語の例文は、脅し文句の形です。
      </P>
      <ArticleTable
        caption="辞典の大阪弁で、殴る・叩く・やっつける意味の5語（2026年11月29日）"
        heads={["見出し語", "辞典の語釈", "辞典の例文"]}
        rows={[
          ["どつく", "殴る", "いい加減にせんと、どつくで。"],
          ["どついたる", "殴ってやる（脅し文句）", "次やったらどついたるぞ。"],
          ["いてこます", "やっつける、こてんぱんにする", "なめたことしとったらいてこますぞ。"],
          ["いてまう", "痛い目に合わせる", "またやったらいてまうぞ。"],
          ["しばく", "叩く。「茶ぁしばく」はお茶をしに行く意", "帰りに茶ぁしばきに行かへん？"],
        ]}
      />
      <P>
        Wikipedia は、船場の商家では、「したろか」「いてこましたろか」「やったるで」のような、よく知られる大阪弁を、品のない言葉として、冗談でも使わないよう戒めていたと書いています。
        つまり、<strong>「いてこます」は、昔の商人の上品な言葉ではなく、別の層の言葉として説明されています。</strong>
      </P>
      <P>
        Wikipedia は、「関西人は暴力的」というイメージが、1950年代から1970年代の映画やマンガの流行などで形成されたと考えられる、とも書いています。
        テレビの「ニセ関西弁」が生まれた理由は、
        <Link href="/blog/media-to-hogen" className={LINK}>テレビの方言と役割語を読んだ記事</Link>
        にあります。
        辞典の例文は、特徴を出すために脅し文句の形になっていると考えられますが、日常でどれだけ使うかは、この記事では確かめられていません。
      </P>

      <H2 id="s4">神戸弁・京都弁との重なりと、語尾</H2>
      <P>
        辞典の大阪弁96語の見出しを、ほかの方言の見出しと突き合わせました。
        いちばん多いのは神戸弁の23語、次が京都弁の10語です。
      </P>
      <BarFig
        items={[
          { label: "神戸弁", value: 23 },
          { label: "京都弁", value: 10 },
          { label: "阿波弁", value: 6 },
          { label: "讃岐弁", value: 3 },
          { label: "岡山弁", value: 3 },
          { label: "山口弁", value: 3 },
        ]}
        max={24}
        unit="語"
        ariaLabel="辞典の大阪弁96語と、同じ見出しを持つ語数。神戸弁23、京都弁10、阿波弁6、讃岐弁3、岡山弁3、山口弁3"
        caption="辞典の大阪弁96語と、同じ見出しを持つ語の数（上位6方言・2026年11月29日・自社集計）"
      />
      <P>
        神戸弁との違いは、
        <Link href="/blog/kobe-ben-osaka-chigai" className={LINK}>神戸弁と大阪弁の違いを数えた記事</Link>
        で読めます。
        次に、例文96文を、文末や語尾の形で数えました。
      </P>
      <ArticleTable
        caption="辞典の大阪弁の例文96文で、形ごとに数えた文の数（2026年11月29日・自社集計）"
        heads={["形", "例文の数", "例"]}
        rows={[
          ["文末が「わ」", "22文", "しもた！財布忘れてきたわ。"],
          ["「ねん」を含む", "7文（うち文末6文）", "何見とんねん。"],
          ["否定の「へん」", "4文", "別にかまへんで、気にせんとき。"],
          ["「あかん」", "2文（ほかに「あかんたれ」1文）", "そんなことしたらあかんで。"],
          ["理由の「さかい」", "2文", "もう遅いさかい、今日は帰るわ。"],
        ]}
      />
      <P>
        Wikipedia は、五段動詞の否定に「へん」を付けるとき、大阪弁では「行けへん」のようなエ段の形が優勢だと書いています。
        辞典の例文の「行かへん」は、ア段の形が2文です。
        <strong>辞典の例文だけでは、どちらが優勢かは決められません。</strong>
        辞典に「行けへん」の例がないのは、収録の偏りかもしれません。
      </P>

      <H2 id="s5">変換ツールに入れると、どう変わるか</H2>
      <P>
        ここまでの語や文を、方言ラボの
        <Link href="/translate/kansai" className={LINK}>関西弁変換</Link>
        に入れました（2026年11月29日・ツールと同じ関数で実行）。
      </P>
      <ArticleTable
        caption="入れた語・文と、変換ツールの出力（2026年11月29日・方言ラボ自社実測）"
        heads={["向き", "入れた語・文", "出力"]}
        rows={[
          ["大阪弁→標準語", "社長、もうかりまっか？", "社長、儲かってますか？"],
          ["大阪弁→標準語", "わては生まれも育ちも大阪だす。", "わたしは生まれも育ちも大阪だす。"],
          ["大阪弁→標準語", "別にかまへんで、気にせんとき。", "別にかまわないで、気にせんとき。"],
          ["大阪弁→標準語", "何見とんねん。", "変わらない"],
          ["標準語→大阪弁", "とても", "めっちゃ"],
          ["標準語→大阪弁", "捨てる", "ほかす"],
          ["標準語→大阪弁", "お母さん", "おかん"],
        ]}
      />
      <P>
        「もうかりまっか」「わて」のように、辞典に見出しがある語は直ります。
        一方、<strong>「だす」「ねん」「せんとき」のような文末の形は、直りません。</strong>
        同じ限界は、
        <Link href="/blog/hogen-henkan-kawaranai" className={LINK}>方言変換で文が変わらない理由を420通りで数えた記事</Link>
        にまとめています。
      </P>

      <H2 id="sx">日常でよく使う語を、辞典で引く</H2>
      <P>
        「ありがとう」「とても」「だめ」「疲れた」。
        大阪弁で、この種の言葉をすぐ知りたい人向けに、辞典の見出し語から6語を並べました（2026年12月26日・方言ラボの辞典）。
      </P>
      <CompactTable
        caption="大阪弁の日常語と、辞典の語釈・例文（2026年12月26日・方言ラボの辞典）"
        heads={["場面", "語", "辞典の語釈", "辞典の例文"]}
        rows={[
          ["本当", "ほんま", "本当", "え、それほんまの話なん？"],
          ["とても", "めっちゃ", "とても、非常に", "このたこ焼き、めっちゃうまいやん。"],
          ["だめ", "あかん", "だめ", "そんなことしたらあかんで。"],
          ["仕方ない", "しゃあない", "仕方がない", "終わったことはしゃあないわ、切り替えよ。"],
          ["商売の挨拶", "まいど", "どうも（商売人の挨拶）", "まいど！今日もええもん入ってまっせ。"],
          ["かまわない", "かまへん", "かまわない、問題ない", "別にかまへんで、気にせんとき。"],
        ]}
      />
      <P>
        <strong>つまずきやすい語：</strong>
        「なおす」は、辞典の語釈が「片付ける・元の場所にしまう」です。「直す」の意味ではありません。「ほかす」は捨てる、「いぬ」は帰る、です。「しばく」は「叩く」で、「茶ぁしばく」の形でお茶をしに行く意味にもなります。
      </P>
      <P>
        ここにない語は、
        <Link href="/translate/kansai" className={LINK}>大阪弁の変換ツール</Link>
        に標準語を入れると、辞典にある言い方で出ます。
      </P>

      <H2 id="s6">よくある質問</H2>
      <ul className="list-disc pl-6 mb-4 text-base leading-[1.95] space-y-1.5">
        {FAQ.map((f) => (
          <li key={f.q}>{f.q}</li>
        ))}
      </ul>
      {FAQ.map((f) => (
        <div key={f.q} className="mb-4">
          <h3 className="text-lg font-bold mb-1.5">{f.q}</h3>
          <P>{f.a}</P>
        </div>
      ))}

      <H2 id="s7">まとめ：次にやること</H2>
      <ul className="list-disc pl-6 mb-4 text-base leading-[1.95] space-y-2">
        <li>辞典の大阪弁96語には、「もうかりまっか」「まいど」「わて」が載る。Wikipedia は、「もうかりまっか」を使う商人はほとんどいなかったと説明する。</li>
        <li>「わて」は船場言葉、「だす」は年配層の言い方として説明される。例文で「だす」を含むのは1文だけ。</li>
        <li>殴る・叩く・やっつける意味の語は5語。Wikipedia は、船場の商家では「いてこましたろか」のような言葉は戒められたと書く。</li>
        <li>辞典の語の重なりは、神戸弁23語、京都弁10語。変換ツールは、語は直すが文末の「だす」「ねん」は直さない。</li>
      </ul>
      <P>
        次にやることは、気になる語を言葉一覧で引いて、例文の語尾も一緒に読むことです。
      </P>
      <P>
        <Link href="/translate/kansai" className="inline-flex min-h-[48px] items-center text-sm font-bold text-primary-text underline underline-offset-2">
          → 関西弁変換と、言葉一覧（意味・例文つき）
        </Link>
      </P>
      <P>
        <Link href="/quiz/kansai" className="inline-flex min-h-[48px] items-center text-sm font-bold text-primary-text underline underline-offset-2">
          → 関西弁検定
        </Link>
      </P>
      <P>
        京都の語尾は、
        <Link href="/blog/kyoto-kotoba-dosu-haru" className={LINK}>京言葉の「どす」「はる」を数えた記事</Link>
        で読めます。
      </P>

      <P>この記事の数字は、出どころで3つに分かれます。</P>
      <ul className="list-disc pl-6 mb-4 text-base leading-[1.95] space-y-2">
        <li>大阪弁の地域区分、「もうかりまっか」「ぼちぼちでんな」「わて」「だす」「いてこましたろか」「へん」の説明、船場言葉の説明、関西人のイメージの形成：Wikipedia「大阪弁」の記述です。引用元の原典は確認していません。</li>
        <li>辞典の語の重なり（23語・10語など）と、例文の形の数（22文・7文・4文など）：方言ラボの辞典を2026年11月29日に数えた自社集計です。</li>
        <li>変換ツールの結果：同日に自社のツールを実行した出力です。</li>
      </ul>

      <P>
        隣の兵庫県の、播州・但馬・淡路・丹波と神戸の言葉は、<Link href="/blog/hyogo-ben-banshu-tajima-awaji-tanba" className="text-primary-text underline underline-offset-2">「兵庫弁」は一つじゃないという記事</Link>にあります。
      </P>

      <P>
        大阪弁の「ややこ」（赤ちゃん）は、<Link href="/blog/akachan-kodomo-hogen-oboko-yaya-warabe" className="text-primary-text underline underline-offset-2">「赤ちゃん」「子ども」の方言の記事</Link>で、福島弁の「やや」と並べています。
      </P>

      <P>
        大阪弁の「いてまう」（痛い目に合わせる）は、<Link href="/blog/itai-hogen-hashiru-yameru-nigaru" className="text-primary-text underline underline-offset-2">「痛い」の方言の記事</Link>で、痛みを言う語とは分けて書いています。
      </P>

      <P>
        大阪弁の「ぬくい」（あたたかい）は、<Link href="/blog/atatakai-hogen-nukui-nukutai-nukka" className="text-primary-text underline underline-offset-2">あたたかいの方言の記事</Link>で、近畿から西の同じ形と並べています。
      </P>

      <P>
        大阪弁の「いぬ」（帰る）は<Link href="/blog/kaeru-hogen-inu-inuru-eno-kaeru" className="text-primary-text underline underline-offset-2">帰るの方言の記事</Link>、「あんじょう」（具合よく）は<Link href="/blog/guai-warui-hogen-anbe-guts-nou" className="text-primary-text underline underline-offset-2">具合の方言の記事</Link>で、他の方言の語と並べています。
      </P>

      <Note title="確かめたこと、確かめられていないこと">
        <ul className="list-disc pl-5 space-y-1.5">
          <li>
            確かめたこと：Wikipedia「大阪弁」の概要・地域差・音声・表現・船場言葉・役割語の節を2026年11月29日に読みました。辞典の集計と変換ツールの出力は、同日の自社集計・自社実行です。
          </li>
          <li>
            確かめられていないこと：いまの大阪の日常会話で、これらの語がどれだけ使われているか、辞典の語が摂津・河内・泉州のどの言葉か、辞典の大阪弁96語の出典、辞典の「行かへん」と Wikipedia の「優勢な形」の関係。
          </li>
          <li>
            見方の限界：辞典の語数は方言ごとに違います。同じ見出しの語がないことは、その方言にその語がないことを意味しません。
          </li>
        </ul>
        そのため、これらを「大阪の人は使わない」と断定する形では書いていません。
      </Note>

      <P>
        大阪の「かんにん」など「ごめん」の言い方は、
        <Link href="/blog/gomen-hogen-kannin-kani-kinodoku" className="text-primary-text underline underline-offset-2">「ごめん」の方言</Link>で辞典の語を数えて並べています。
      </P>

      <Sources
        items={[
          {
            label: "Wikipedia「大阪弁」概要・地域差・表現・船場言葉・役割語の節 2026年11月29日取得（参考文献に高木千恵「大阪府の方言概説」ほか）",
            url: "https://ja.wikipedia.org/wiki/大阪弁",
          },
          {
            label: "方言ラボ 関西弁変換ツールの実行結果・辞典の語と例文の集計（2026年11月29日・自社実測）",
            url: "https://hogen.mainichi-lab.com/translate/kansai",
          },
        ]}
      />
    </ArticleShell>
  );
}
