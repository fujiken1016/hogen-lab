import FaqLd from "@/components/FaqLd";
import type { Metadata } from "next";
import { ogMeta } from "@/lib/og";
import Link from "next/link";
import { ArticleShell, H2, P, Note, Sources } from "@/components/article";
import { getArticle } from "@/lib/articles";
import { ArticleToc } from "@/components/ArticleToc";
import { BarFig } from "@/components/BarFig";
import { ArticleTable, BigNums, SentenceList, CompactTable } from "@/components/ArticleBlocks";

const article = getArticle("wakayama-ben-ise-chikai")!;

export const metadata: Metadata = {
  title: `${article.title} | 方言ラボ`,
  description: article.description,
  alternates: { canonical: "https://hogen.mainichi-lab.com/blog/wakayama-ben-ise-chikai" },
  ...ogMeta({ title: `${article.title} | 方言ラボ`, description: article.description, path: "/blog/wakayama-ben-ise-chikai", type: "article", image: { path: "/og/blog-wakayama-ben-ise-chikai.jpg", alt: "和歌山弁と伊勢弁の語の重なり" } }),
};

const LINK = "text-primary-text underline underline-offset-2";

const FAQ: { q: string; a: string }[] = [
  {
    q: "「のし」とは、どういう言葉ですか？",
    a: "Wikipedia「紀州弁」は、「のし」「のーし」を、主に高齢女性が使う丁寧な文末助詞とし、「のう、申し」に由来するとされると書いています。辞典の語釈は「〜ですね（丁寧な文末詞）」で、例文は「今日は暑いのし。」です。",
  },
  {
    q: "和歌山弁は、大阪弁と同じですか？",
    a: "Wikipedia「紀州弁」は、敬語について、近年は他の近畿方言、特に大阪弁との同化傾向が見られると書いています。一方で、ザ行・ダ行・ラ行の混同は近畿各地にあるが、紀州弁では特に目立つとも書いています。辞典の語で見ると、大阪弁と同じ見出しの語は2語でした。",
  },
  {
    q: "辞典の和歌山弁は、和歌山県のどこの言葉ですか？",
    a: "辞典の語には、地域の注記がありません。Wikipedia は、「あが」を紀北、「やにこい」を紀中・紀南（西牟婁地方など）の語と書いていますが、辞典ではその区別は分かりません。",
  },
];

export default function Page() {
  return (
    <ArticleShell article={article}>
      <FaqLd faq={FAQ} />
      <P>
        <strong>先に結論です。</strong>
        <strong>辞典の和歌山弁94語のうち、同じ見出しが伊勢弁にも載っている語は17語、大阪弁にも載っている語は2語でした。</strong>
      </P>
      <BigNums
        caption="方言ラボの辞典の和歌山弁を、2026年11月29日に数えた自社集計です。"
        items={[
          { n: "94", unit: "語", label: "数えた和歌山弁の語" },
          { n: "17", unit: "語", label: "伊勢弁と重なる語" },
          { n: "2", unit: "語", label: "大阪弁と重なる語" },
        ]}
      />
      <P>
        和歌山県は近畿地方にあり、和歌山弁は近畿の方言のひとつです。
        Wikipedia「紀州弁」は、紀州弁を、奈良県南部・三重県志摩とともに「南近畿方言」に入れる分類を紹介しています。
        この記事では、方言ラボの辞典で、語の重なりと語尾を数えました。
      </P>

      <ArticleToc items={[
        { id: "s1", label: "和歌山県の方言区画と、「南近畿方言」" },
        { id: "s2", label: "辞典の語を、他の方言と突き合わせる" },
        { id: "s3", label: "伊勢弁と重なる17語を読む" },
        { id: "s4", label: "大阪弁との重なりは、2語だけ" },
        { id: "s5", label: "語尾を数える：「わ」「よ」「で」と、「ら」「のし」" },
        { id: "s6", label: "変換ツールに入れると、どう変わるか" },
        { id: "sx", label: "日常でよく使う語を、辞典で引く" },
        { id: "s7", label: "よくある質問" },
        { id: "s8", label: "まとめ" },
      ]} />

      <H2 id="s1">和歌山県の方言区画と、「南近畿方言」</H2>
      <P>
        Wikipedia「紀州弁」は、村内英一（1982）の区画として、県内を紀北・紀中・紀南の3つに分け、さらに平地と奥地に分けています。
        楳垣実（1962）の分類では、紀州弁は「南近畿方言」に属し、近畿中央部より古い言語状態を保存する面が大きいとされます。
      </P>
      <ArticleTable
        caption="Wikipedia「紀州弁」の区画の説明（2026年11月29日取得）"
        heads={["区画", "Wikipedia の説明", "出典として書かれているもの"]}
        rows={[
          ["紀北", "那賀方言・伊都方言ほか", "村内1982"],
          ["紀中", "紀中平地方言・紀中奥地方言", "村内1982"],
          ["紀南", "西牟婁方言・東牟婁方言（それぞれ平地・奥地）。新宮市は東牟婁平地方言", "村内1982"],
          ["三重県側", "旧紀伊国の範囲は、北牟婁方言と南牟婁方言", "楳垣1962"],
          ["南近畿方言", "紀州弁・奈良県南部・三重県志摩をまとめた分類", "楳垣1962"],
        ]}
      />
      <P>
        <strong>Wikipedia の和歌山弁の記事には、「伊勢」「伊勢弁」の記述はありません。</strong>
        志摩と、辞典の「伊勢弁」の範囲が同じとは限らない点に、注意が要ります。
      </P>

      <H2 id="s2">辞典の語を、他の方言と突き合わせる</H2>
      <P>
        辞典の和歌山弁94語の見出しを、他の34の方言の見出しと突き合わせました。
        同じ見出しが載っている語は、43語です。
        方言別に見ると、いちばん多いのは伊勢弁の17語でした。
      </P>
      <BarFig
        items={[
          { label: "伊勢弁", value: 17 },
          { label: "讃岐弁", value: 7 },
          { label: "京都弁", value: 4 },
          { label: "阿波弁", value: 4 },
          { label: "土佐弁", value: 4 },
          { label: "大阪弁", value: 2 },
          { label: "神戸弁", value: 1 },
        ]}
        max={18}
        unit="語"
        ariaLabel="辞典の和歌山弁と同じ見出し語を持つ語数。伊勢弁17、讃岐弁7、京都弁4、阿波弁4、土佐弁4、大阪弁2、神戸弁1"
        caption="辞典の和歌山弁94語と、同じ見出しを持つ語の数（上位と近畿の方言・2026年11月29日・自社集計）"
      />
      <P>
        地方ごとにまとめると、東海が21語、四国が16語、近畿は7語です。
        <strong>近畿の3方言（京都・大阪・神戸）を合わせても7語で、伊勢弁1つの17語に届きません。</strong>
      </P>

      <H2 id="s3">伊勢弁と重なる17語を読む</H2>
      <P>
        重なる17語のうち、語釈が同じか、重なっている語は15語です。
        意味が違うのは、「はしかい」と「にんにこ」の2語でした。
      </P>
      <ArticleTable
        caption="辞典の和歌山弁と伊勢弁で同じ見出しの語（17語のうち8語・2026年11月29日）"
        heads={["見出し語", "和歌山弁の語釈", "伊勢弁の語釈"]}
        rows={[
          ["ようさん", "たくさん", "たくさん"],
          ["おとんぼ", "末っ子", "末っ子"],
          ["あも", "餅", "餅"],
          ["じてこ", "自転車", "自転車"],
          ["けなりい", "うらやましい", "うらやましい"],
          ["かす", "米を研ぐ、水に浸す", "水に浸す"],
          ["はしかい", "すばしこい、賢い", "肌にチクチクする"],
          ["にんにこ", "おにぎり", "にこにこ"],
        ]}
      />
      <P>
        「じてこ」は、Wikipedia も紀北方言の語として「ジテコ・チャリ」を挙げています。
        <strong>同じ見出し語でも、意味が同じとは限りません。</strong>
        伊勢弁側の記事は、
        <Link href="/blog/mie-ise-ben-chigai" className={LINK}>三重弁と伊勢弁の違いを数えた記事</Link>
        にあります。
      </P>

      <H2 id="s4">大阪弁との重なりは、2語だけ</H2>
      <P>
        大阪弁と重なるのは、「べった」（びり）と「ひつこい」（しつこい）の2語です。
        辞典の大阪弁が少ないわけではなく、大阪弁は神戸弁と23語、京都弁と10語重なっています。
      </P>
      <ArticleTable
        caption="辞典の方言のペアごとの、同じ見出しの語数（2026年11月29日・自社集計）"
        heads={["方言のペア", "同じ見出しの語"]}
        rows={[
          ["大阪弁と神戸弁", "23語"],
          ["和歌山弁と伊勢弁", "17語"],
          ["大阪弁と京都弁", "10語"],
          ["和歌山弁と京都弁", "4語"],
          ["和歌山弁と大阪弁", "2語"],
          ["大阪弁と伊勢弁", "0語"],
        ]}
      />
      <P>
        大阪・神戸・京都は互いに重なる語が多く、和歌山弁との重なりは京都4語・大阪2語・神戸1語です。
        一方で、伊勢弁は大阪弁とは1語も重なりません。
        <strong>和歌山弁と重なる語は、伊勢弁の17語が、京都・大阪・神戸の合計7語の2倍以上です。</strong>
        大阪と神戸の違いは、
        <Link href="/blog/kobe-ben-osaka-chigai" className={LINK}>神戸弁と大阪弁の違いを数えた記事</Link>
        にあります。
      </P>

      <H2 id="s5">語尾を数える：「わ」「よ」「で」と、「ら」「のし」</H2>
      <P>
        次に、辞典の和歌山弁の例文94文を、文末の形で数えました。
        いちばん多いのは、共通語にもある「わ」の22文です。
        和歌山弁らしい形は、勧誘の「ら」の8文と「のし」の4文でした。
      </P>
      <BarFig
        items={[
          { label: "文末が「わ」", value: 22 },
          { label: "文末が「よ」（「んよ」を含む）", value: 17 },
          { label: "文末が「で」", value: 16 },
          { label: "文末が「ら」（「いこら」など）", value: 8 },
          { label: "文末が「のし」", value: 4 },
        ]}
        max={23}
        unit="文"
        ariaLabel="辞典の和歌山弁94文の文末別の文数。わ22、よ17、で16、ら（いこらなど）8、のし4"
        caption="辞典の和歌山弁の例文94文（2026年11月29日・自社集計。1文は最初に当てはまる形に1回だけ数え、残り27文は図にない形です）"
      />
      <P>
        Wikipedia「紀州弁」が説明している形を、辞典の例文と見比べました。
      </P>
      <ArticleTable
        caption="Wikipedia「紀州弁」の説明と、辞典の例文の数（2026年11月29日）"
        heads={["形", "Wikipedia の説明", "辞典の例文"]}
        rows={[
          ["〜ら（いこら・しよら）", "勧誘。「行こら」のように言う（「〜よら」の記述はなし）", "8文（「いこら」「行こら」5文、「しよら」「みよら」3文）"],
          ["〜よし", "文末助詞。敬意はほとんどない", "5文"],
          ["〜やん", "否定の助動詞。三重弁・奈良弁と共通。五段動詞には付かないとも書く", "4文"],
          ["〜のし", "主に高齢女性が使う丁寧な文末助詞", "4文"],
          ["〜ちゃーる", "結果態（「降っちゃーる」）。和歌山市・海草郡・那賀郡に多い", "2文（ほかに「ちゃある」1文）"],
          ["〜よる", "継続態（「降りよる」）", "0文"],
        ]}
      />
      <SentenceList
        caption="辞典の和歌山弁で、語尾に特徴のある例文（94文のうちの3文）"
        items={[
          { s: "はよ、いこら。", note: "「いこら」は行こうよ。勧誘の「ら」" },
          { s: "今日中には、よーできやんわ。", note: "「できやん」は、できない" },
          { s: "今日は暑いのし。", note: "「のし」は、丁寧な文末詞" },
        ]}
      />
      <P>
        「やん」の4文は、「できやん」「声かけやん」「通れやん」「行けやん」です。
        「できる」「かける」のほか、「通る」「行く」の可能形（通れる・行ける）に付いています。
        五段動詞の基本形に付く例は、辞典にはありません。
      </P>

      <H2 id="s6">変換ツールに入れると、どう変わるか</H2>
      <P>
        ここまでの語や文を、方言ラボの
        <Link href="/translate/wakayama" className={LINK}>和歌山弁変換</Link>
        に入れました（2026年11月29日・ツールと同じ関数で実行）。
      </P>
      <ArticleTable
        caption="入れた語・文と、変換ツールの出力（2026年11月29日・方言ラボ自社実測）"
        heads={["向き", "入れた語・文", "出力"]}
        rows={[
          ["和歌山弁→標準語", "はよ、いこら。", "はよ、行こうよ。"],
          ["和歌山弁→標準語", "てき、また約束破ったんか。", "あいつ、また約束破ったんか。"],
          ["和歌山弁→標準語", "今日は暑いのし。", "変わらない"],
          ["和歌山弁→標準語", "はよ食べよし、冷めてまうで。", "変わらない"],
          ["標準語→和歌山弁", "全然", "でんでん"],
          ["標準語→和歌山弁", "自転車", "じてこ"],
          ["標準語→和歌山弁", "とても", "やにこい"],
        ]}
      />
      <P>
        「いこら」「てき」のように、辞典に見出しがある語は直ります。
        一方、<strong>「のし」「よし」のような文末の形は、直りません。</strong>
        同じ限界は、
        <Link href="/blog/hogen-henkan-kawaranai" className={LINK}>方言変換で文が変わらない理由を420通りで数えた記事</Link>
        にまとめています。
      </P>

      <H2 id="sx">日常でよく使う語を、辞典で引く</H2>
      <P>
        伊勢弁との重なりの記事なので、日常の言い方を、辞典の和歌山弁から7語引きました。
        （2026年12月26日・方言ラボの辞典）
      </P>
      <CompactTable
        caption="和歌山弁の日常語と、辞典の語釈・例文（2026年12月26日・方言ラボの辞典）"
        heads={["場面", "語", "辞典の語釈", "辞典の例文"]}
        rows={[
          ["たくさん", "ようさん", "たくさん", "みかん、ようさんもろたで。"],
          ["全然", "でんでん", "全然", "宿題、でんでんやってないわ。"],
          ["疲れた", "しんだい", "疲れた、だるい", "今日は一日歩いてしんだいわ。"],
          ["つらい", "せこい", "つらい、苦しい", "坂道を自転車で登ったらせこいわ。"],
          ["いいよ", "かまん", "かまわない・いいよ", "先に食べてもろてかまんで。"],
          ["帰る", "いんでくる", "帰る", "暗うなってきたし、もういんでくるわ。"],
          ["また来てね", "おいなーよ", "また来てね", "ほいたら、またおいなーよ。"],
        ]}
      />
      <P>
        <strong>つまずきやすい語：</strong>
        「つむ」は「混む、渋滞する」です（例文「今日は42号線がようつんでるわ。」）。辞典の伊予弁では同じ「つむ」が「（髪を）切る」で載っています。「ほる」は「掘る」ではなく「捨てる」、「おっさん」は「お坊さん（和尚さん）」です。
      </P>
      <P>
        ここにない語は、
        <Link href="/translate/wakayama" className={LINK}>和歌山弁の変換ツール</Link>
        に標準語を入れると、辞典にある言い方で出ます。
      </P>

      <H2 id="s7">よくある質問</H2>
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

      <H2 id="s8">まとめ：次にやること</H2>
      <ul className="list-disc pl-6 mb-4 text-base leading-[1.95] space-y-2">
        <li>辞典の和歌山弁94語のうち、伊勢弁と重なるのは17語、大阪弁とは2語。</li>
        <li>伊勢弁と重なる17語のうち、語釈が同じか重なるのは15語。意味が違うのは「はしかい」「にんにこ」。</li>
        <li>例文94文のうち、勧誘の「ら」で終わる文は8文、「のし」は4文。「〜よる」は0文。</li>
        <li>変換ツールは、「いこら」「てき」などの語は直すが、文末の「のし」「よし」は直さない。</li>
      </ul>
      <P>
        次にやることは、気になる語を言葉一覧で引いて、例文の語尾も一緒に読むことです。
      </P>
      <P>
        <Link href="/translate/wakayama" className="inline-flex min-h-[48px] items-center text-sm font-bold text-primary-text underline underline-offset-2">
          → 和歌山弁変換と、言葉一覧（意味・例文つき）
        </Link>
      </P>
      <P>
        <Link href="/quiz/wakayama" className="inline-flex min-h-[48px] items-center text-sm font-bold text-primary-text underline underline-offset-2">
          → 和歌山弁検定
        </Link>
      </P>
      <P>
        京都弁の語尾は、
        <Link href="/blog/kyoto-kotoba-dosu-haru" className={LINK}>京言葉の「どす」「はる」を数えた記事</Link>
        で読めます。
      </P>

      <P>この記事の数字は、出どころで3つに分かれます。</P>
      <ul className="list-disc pl-6 mb-4 text-base leading-[1.95] space-y-2">
        <li>方言区画、「ら」「よし」「やん」「のし」「ちゃーる」「じてこ」の説明、南近畿方言の分類：Wikipedia「紀州弁」の記述です。「紀州弁の一例」の節には独自研究を含む可能性の注意書き（2008年4月付）があり、引用元の原典は確認していません。</li>
        <li>辞典の語の重なり（43語・17語・2語など）と、例文の文末の数（22文・8文・4文など）：方言ラボの辞典を2026年11月29日に数えた自社集計です。</li>
        <li>変換ツールの結果：同日に自社のツールを実行した出力です。</li>
      </ul>
      <P>
        和歌山の「ほたえる」「てんご」は<Link href="/blog/fuzakeru-hogen-ichibiru-hotaeru-chibakeru" className="text-primary-text underline underline-offset-2">「ふざける」「いたずらっ子」の方言の記事</Link>で、「わやくちゃ」は<Link href="/blog/mechakucha-hogen-waya-gocha-bayaku" className="text-primary-text underline underline-offset-2">「めちゃくちゃ」の方言の記事</Link>で数えています。
      </P>


      <P>
        和歌山弁の「ぬくたい」（暖かい）は<Link href="/blog/atatakai-hogen-nukui-nukutai-nukka" className="text-primary-text underline underline-offset-2">あたたかいの方言の記事</Link>、「わく」（暑さで溶ける）は<Link href="/blog/atsui-hogen-nuge-ikireru-nukka" className="text-primary-text underline underline-offset-2">暑いの方言の記事</Link>にあります。
      </P>

      <P>
        和歌山弁の「ひやこい」（冷たい）は<Link href="/blog/tsumetai-hogen-shakkoi-hyakkoi-hiyakoi" className="text-primary-text underline underline-offset-2">冷たいの方言の記事</Link>、「いんでくる」（帰る）は<Link href="/blog/kaeru-hogen-inu-inuru-eno-kaeru" className="text-primary-text underline underline-offset-2">帰るの方言の記事</Link>にあります。
      </P>

      <Note title="確かめたこと、確かめられていないこと">
        <ul className="list-disc pl-5 space-y-1.5">
          <li>
            確かめたこと：Wikipedia「紀州弁」の区分・文法・語彙の節を2026年11月29日に読みました。辞典の集計と変換ツールの出力は、同日の自社集計・自社実行です。
          </li>
          <li>
            確かめられていないこと：重なった語が借用か同じ起源か、辞典の例文が地域の違う語を併用していないか（「やにこい」は Wikipedia が紀中・紀南の語と書く語で、「のし」と併用する例文があります）、辞典の「伊勢弁」が三重県のどこの言葉か、辞典の和歌山弁94語の出典、語が紀北・紀中・紀南のどこの言葉か。
          </li>
          <li>
            見方の限界：辞典の語数は方言ごとに違います。同じ見出しの語がないことは、その方言にその語がないことを意味しません。
          </li>
        </ul>
        そのため、これらを「和歌山は伊勢に近い」と断定する形では書いていません。
      </Note>

      <P>
        和歌山弁の「ようさん」を含む、「たくさん」の方言は、
        <Link href="/blog/takusan-hogen-yoke-ippe-etto" className="text-primary-text underline underline-offset-2">「たくさん」の方言を辞典39語で数えた記事</Link>
        で読めます。
      </P>

      <Sources
        items={[
          {
            label: "Wikipedia「紀州弁」区分・文法・語彙の節 2026年11月29日取得（「紀州弁の一例」の節に独自研究を含む可能性の注意書きあり。出典に楳垣実編『近畿方言の総合的研究』1962、村内英一「和歌山県の方言」1982）",
            url: "https://ja.wikipedia.org/wiki/和歌山弁",
          },
          {
            label: "方言ラボ 和歌山弁変換ツールの実行結果・辞典の語と例文の集計（2026年11月29日・自社実測）",
            url: "https://hogen.mainichi-lab.com/translate/wakayama",
          },
        ]}
      />
    </ArticleShell>
  );
}
