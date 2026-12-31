import FaqLd from "@/components/FaqLd";
import type { Metadata } from "next";
import { ogMeta } from "@/lib/og";
import Link from "next/link";
import { ArticleShell, H2, P, Note, Sources } from "@/components/article";
import { getArticle } from "@/lib/articles";
import { ArticleToc } from "@/components/ArticleToc";
import { BarFig } from "@/components/BarFig";
import { CompactTable, BigNums, SentenceList } from "@/components/ArticleBlocks";

const article = getArticle("kaeru-hogen-inu-inuru-eno-kaeru")!;

export const metadata: Metadata = {
  title: `${article.title} | 方言ラボ`,
  description: article.description,
  alternates: { canonical: "https://hogen.mainichi-lab.com/blog/kaeru-hogen-inu-inuru-eno-kaeru" },
  ...ogMeta({ title: `${article.title} | 方言ラボ`, description: article.description, path: "/blog/kaeru-hogen-inu-inuru-eno-kaeru", type: "article", image: { path: "/og/blog-kaeru-hogen-inu-inuru-eno-kaeru.jpg", alt: "帰るの方言を辞典の17語で数えた" } }),
};

const LINK = "text-primary-text underline underline-offset-2";

const FAQ: { q: string; a: string }[] = [{"q": "「いぬ」「いぬる」は、どこの方言ですか？", "a": "辞典では、大阪・神戸・和歌山・伊勢・岡山・鳥取・山口・讃岐・阿波・土佐の10方言に、「いぬ」「いぬる」「いんでくる」の11語が載っています。東日本と九州の方言には、辞典に載っていません。"},
  {"q": "「いぬ」と「いぬる」は、どう違いますか？", "a": "辞典の語釈は、どちらも「帰る」です。「いぬ」は大阪・神戸・岡山・讃岐・阿波、「いぬる」は土佐・岡山・鳥取・山口・伊勢に載っていて、岡山弁だけ両方が載っています。"},
  {"q": "出雲の「えのー」は、「いぬ」の仲間ですか？", "a": "辞典の語釈は「帰る」で、例文は「暗んなったけん、そろそろえのーわ」です。「いぬ」と同じ語源かどうかは、この記事では調べていないので、仲間とは書いていません。"},
  {"q": "17語は、各地でよく使われている順ですか？", "a": "いいえ。辞典に載っている語の数で、各地での使われ方の多さではありません。語の分け方は、語の頭の音によるもので、同じ語源かどうかは分けていません。"}];

export default function Page() {
  return (
    <ArticleShell article={article}>
      <FaqLd faq={FAQ} />
      <P>
        <strong>先に結論です。</strong>
        <strong>
          辞典で「帰る」に関わる語は17語（14方言）で、「いぬ」「いぬる」「いんでくる」の11語が、近畿・東海・中国・四国の10方言にありました（2026年12月30日時点）。
        </strong>
        11語の例文は、すべて「暗くなった」「遅い」「日が暮れた」の場面で、東日本と九州には、この形が辞典にありません。
      </P>
      <BigNums
        caption="方言ラボの辞典を、2026年12月30日に数えました（自社集計）。"
        items={[
          { n: "17", unit: "語", label: "「帰る」に関わる語（14方言）" },
          { n: "11", unit: "語", label: "「いぬ」「いぬる」「いんでくる」（10方言）" },
          { n: "11", unit: "語", label: "上の11語のうち、例文が暗い・遅い・日暮れの場面" }
        ]}
      />
      <P>
        「帰る」を、方言でどう言うか。辞典から、帰るに関わる語を17語集めました。
        大阪弁の「いぬ」のように、帰るを「いぬ」で言う方言が、西日本に目立ちます。
        この記事では、17語を形で分けて、どの地方に集まっているかと、例文に出てくる場面を数えます。出典の記録で確認できた語と、そうでない語は、分けて書きます。
      </P>

      <ArticleToc items={[
        { id: "s1", label: "帰るの方言は、辞典に17語ある" },
        { id: "s2", label: "「いぬ」「いぬる」：近畿・中国・四国と伊勢の10方言" },
        { id: "s3", label: "例文は、暗い・遅い・日暮れの場面" },
        { id: "s4", label: "「えのー」「けえる」「もんてくる」：いぬ以外の6語" },
        { id: "s5", label: "出典の記録を、語ごとに確かめる" },
        { id: "needs", label: "行く・来るの語（辞典）" },
      ]} />

      <H2 id="s1">帰るの方言は、辞典に17語ある</H2>
      <CompactTable
        caption="帰るの語を、形で分けた数（辞典・2026年12月30日）"
        heads={["形", "語数", "語"]}
        short={["形", "語数", "語"]}
        rows={[["いぬ・いぬる・いんでくる", "11", "いぬ（5）・いぬる（5）・いんでくる"], ["帰ってくる", "2", "もんてくる（阿波）・もんた（伊予）"], ["帰り際・すぐ帰る", "2", "いにしな（広島）・いっちきちもんちきち（土佐）"], ["その他の「帰る」", "2", "えのー（出雲）・けえる（信州）"]]}
      />
      <P>
        辞典で、「帰る」に関わる語は17語・14方言で、形で分けると、「いぬ」「いぬる」「いんでくる」が11語、帰ってくるが2語、帰り際・すぐ帰るが2語、その他が2語でした（2026年12月30日時点・自社集計）。
        語釈に「帰る」「帰っ」を含む語を数えています。「いぬ」で始まる形が、17語のうち11語と、過半数です。
      </P>
      <P>
        この数は、辞典に載っている語の数です。各地で、どの形がよく使われているかを表す数ではありません。
      </P>

      <H2 id="s2">「いぬ」「いぬる」：近畿・中国・四国と伊勢の10方言</H2>
      <BarFig
        items={[
          { label: "いぬ・いぬる系", value: 11 },
          { label: "帰ってくる", value: 2, dim: true },
          { label: "帰り際・すぐ帰る", value: 2, dim: true },
          { label: "その他", value: 2, dim: true }
        ]}
        max={11}
        unit="語"
        ariaLabel="帰るの語を、形で数えた"
        caption="形ごとの語数（辞典・2026年12月30日）"
      />
      <P>
        <strong>「いぬ」「いぬる」「いんでくる」の11語は、近畿の3方言、中国の3方言、四国の3方言と、東海の伊勢弁の、10方言にありました。</strong>
        「いぬ」は大阪・神戸・岡山・讃岐・阿波の5語、「いぬる」は土佐・岡山・鳥取・山口・伊勢の5語、「いんでくる」は和歌山の1語です。岡山弁だけ、「いぬ」と「いぬる」の両方が載っています。
      </P>
      <P>
        東日本の方言と、九州・沖縄の方言には、この形の語が、辞典に1語もありません。
      </P>
      <CompactTable
        caption="「いぬ」系の、地方ごとの方言（辞典）"
        heads={["地方", "方言"]}
        short={["地方", "方言"]}
        rows={[["近畿", "大阪・神戸・和歌山"], ["東海", "伊勢"], ["中国", "岡山・鳥取・山口"], ["四国", "讃岐・阿波・土佐"]]}
      />
      <P>
        大阪は<Link href="/blog/osaka-ben-moukarimakka-wate" className={LINK}>大阪弁の記事</Link>、神戸は<Link href="/blog/kobe-ben-osaka-chigai" className={LINK}>神戸弁の記事</Link>、和歌山は<Link href="/blog/wakayama-ben-ise-chikai" className={LINK}>和歌山弁の記事</Link>、伊勢は<Link href="/blog/mie-ise-ben-chigai" className={LINK}>伊勢弁の記事</Link>で読めます。
      </P>

      <H2 id="s3">例文は、暗い・遅い・日暮れの場面</H2>
      <SentenceList
        caption="「いぬ」系の、辞典の例文"
        items={[
          { s: "もう遅いし、そろそろいぬわ。", note: "大阪弁「いぬ」" },
          { s: "日が暮れたけえ、はよいぬるで。", note: "岡山弁「いぬる」" },
          { s: "暗うなる前にいぬるわ。", note: "鳥取弁「いぬる」" },
          { s: "暗うなってきたし、もういんでくるわ。", note: "和歌山弁「いんでくる」" }
        ]}
      />
      <P>
        <strong>「いぬ」「いぬる」「いんでくる」の11語は、例文がすべて、暗くなった・遅い・日が暮れた、の場面でした。</strong>
        内訳は、「暗い」が8語、「遅い」が2語、「日が暮れた」が1語です（1つの例文に複数の場面があれば、それぞれに数えています）。
      </P>
      <P>
        例文は辞典の作例で、実際の使われ方を調べた数ではありません。ただ、11語がそろって暗い・遅い・日暮れの場面なのは、例文が夕方の別れ際に偏っている、ということです。
      </P>
      <P>
        岡山は<Link href="/blog/okayama-bizen-bitchu-mimasaka" className={LINK}>岡山弁の記事</Link>、鳥取は<Link href="/blog/tottori-ben-da-ja-sanin-sanyo" className={LINK}>鳥取弁の記事</Link>、山口は<Link href="/blog/yamaguchi-ben-buchi-cha-chotoru" className={LINK}>山口弁の記事</Link>、讃岐は<Link href="/blog/sanuki-okiru-makeru" className={LINK}>讃岐弁の記事</Link>、阿波は<Link href="/blog/awa-ben-jo-deyo-ken" className={LINK}>阿波弁の記事</Link>、土佐は<Link href="/blog/tosa-ben-zeyo-chiya-ki" className={LINK}>土佐弁の記事</Link>で読めます。
      </P>

      <H2 id="s4">「えのー」「けえる」「もんてくる」：いぬ以外の6語</H2>
      <CompactTable
        caption="「いぬ」以外の6語（辞典の語釈）"
        heads={["語", "方言", "語釈", "出典の記録"]}
        short={["語", "方言", "語釈", "記録"]}
        rows={[["えのー", "出雲弁", "帰る", "確認"], ["いにしな", "広島弁", "帰り際、帰る途中", "確認"], ["いっちきちもんちきち", "土佐弁", "行ってすぐ帰ってくること", "記録なし"], ["けえる", "信州弁", "帰る", "記録なし"], ["もんた", "伊予弁", "帰ってきた", "記録なし"], ["もんてくる", "阿波弁", "帰ってくる、戻ってくる", "記録なし"]]}
      />
      <P>
        <strong>「いぬ」以外の6語は、出雲の「えのー」、信州の「けえる」の「帰る」が2語、帰ってくるの意味の「もんてくる」（阿波）と「もんた」（伊予）、帰り際の「いにしな」（広島）、行ってすぐ帰る「いっちきちもんちきち」（土佐）でした。</strong>
      </P>
      <P>
        「もんてくる」「もんた」は、2語とも四国の方言で、語釈が「帰ってくる」「帰ってきた」です。「いぬ」と同じ四国の阿波弁には、「いぬ」と「もんてくる」の両方が載っています。
        出雲弁の「えのー」は、中国地方の語ですが、「いぬ」の形ではありません。同じ中国でも、岡山・鳥取・山口は「いぬ」、出雲は「えのー」と、辞典では分かれています。
      </P>
      <P>
        出雲は<Link href="/blog/izumo-ben-zuzu-tohoku" className={LINK}>出雲弁の記事</Link>、信州は<Link href="/blog/shinshu-ben-kowai-zura-ni" className={LINK}>信州弁の記事</Link>、広島は<Link href="/blog/hiroshima-ben-ware-odore-ninshou" className={LINK}>広島弁の記事</Link>、伊予は<Link href="/blog/iyo-ben-zonamoshi" className={LINK}>伊予弁の記事</Link>で読めます。別れの言葉は<Link href="/blog/aisatsu-hogen-ohayo-konnichiwa-konbanwa-sayonara" className={LINK}>挨拶の方言の記事</Link>も見てください。
      </P>

      <H2 id="s5">出典の記録を、語ごとに確かめる</H2>
      <CompactTable
        caption="17語の、出典の記録（2026年12月30日）"
        heads={["記録", "語数", "例"]}
        short={["記録", "語数", "例"]}
        rows={[["確認済み", "8", "いぬる（土佐・岡山・鳥取・山口）・いぬ（讃岐・阿波）・えのー・いにしな"], ["記録なし", "9", "いぬ（大阪・神戸・岡山）・いぬる（伊勢）・いんでくる・けえる・もんた・もんてくる・いっちきちもんちきち"]]}
      />
      <P>
        17語のうち、出典の記録で確認済みなのは8語、記録がまだない語が9語で、資料と合わなかった語は、ありませんでした。
        「いぬ」系の11語では、確認済みが6語、記録がまだない語が5語です。確認済みの語は、古い方言集（国立国会図書館）やWikipediaなどに載っています。
        記録がまだない語は、資料と照らし合わせて、順に確かめていきます。
      </P>

      <H2 id="needs">帰るのとなりの語：行く・来るの言い方</H2>
      <P>
        「帰る」のほかに、「行く」「来る」も、方言の形がはっきり分かれます。辞典に別の項目として載っている8語を並べました。
      </P>
      <CompactTable
        caption="行く・来るの語（2026年12月31日・方言ラボの辞典）"
        heads={["場面", "語（方言）", "辞典の語釈", "辞典の例文"]}
        rows={[
          ["行こう", "あべ（南部弁）", "行こう・おいで", "はやぐあべ、バス来るぞ。"],
          ["行こう", "いこら（和歌山弁）", "行こうよ", "はよ、いこら。"],
          ["行こう", "いかまいか（信州弁）", "行こうよ", "祭り、みんなでいかまいか。"],
          ["歩いて行く", "あるってく（茨城弁）", "歩いて行く", "駅までなら、あるってくべ。"],
          ["行く途中", "いきしな（阿波弁）", "行く途中", "いきしなにコンビニ寄って行こわ。"],
          ["行ってしまう", "はってく（熊本弁）", "行ってしまう", "怒ってどっかにはってったばい。"],
          ["来てください", "こらんしょ（福島弁）", "来てください", "福島さ、また遊びに来らんしょ。"],
          ["来てください", "きやんせ（鹿児島弁）", "来てください", "また鹿児島に遊びにきやんせ。"],
        ]}
      />
      <P>
        <strong>つまずきやすい語：</strong>
        南部の「あべ」は語釈が「行こう・おいで」で、行く側にも来る側にも読めます。熊本の「はってく」は語釈が「行ってしまう」で、例文は「怒ってどっかにはってったばい。」です。出ていく場面の言い方です。阿波の「いきしな」は「行く途中」で、帰る途中ではなく、行く途中を指します。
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
        <li>「帰る」に関わる語は、辞典に17語・14方言。「いぬ」「いぬる」「いんでくる」が11語で最多。</li>
        <li>「いぬ」系は、近畿・伊勢・中国・四国の10方言にだけある。東日本と九州には、辞典に載っていない。</li>
        <li>11語の例文は、すべて暗い・遅い・日暮れの場面。</li>
        <li>確認済みは8語。資料と合わなかった語は、なかった。</li>
      </ul>
      <P>
        次にやることは、自分の地元の言い方が、17語のどれに近いかを探すことです。方言変換で、「暗くなったから帰るね」を地元の言い方に直すと、語の違いが見えてきます。
      </P>
      <P>
        <Link href="/translate/kobe" className="inline-flex min-h-[48px] items-center text-sm font-bold text-primary-text underline underline-offset-2">
          → 神戸弁変換と、言葉一覧（意味・例文つき）
        </Link>
      </P>
      <P>
        <Link href="/translate/okayama" className="inline-flex min-h-[48px] items-center text-sm font-bold text-primary-text underline underline-offset-2">
          → 岡山弁変換と、言葉一覧
        </Link>
      </P>
      <P>
        <Link href="/translate/tosa" className="inline-flex min-h-[48px] items-center text-sm font-bold text-primary-text underline underline-offset-2">
          → 土佐弁変換と、言葉一覧
        </Link>
      </P>
      <P>
        <Link href="/shindan" className="inline-flex min-h-[48px] items-center text-sm font-bold text-primary-text underline underline-offset-2">
          → 方言診断（全10問）
        </Link>
      </P>

      <P>この記事の数字は、出どころで2つに分かれます。</P>
      <ul className="list-disc pl-6 mb-4 text-base leading-[1.95] space-y-2">
        <li>語の数と意味の分類：方言ラボの辞典を、2026年12月30日に自分で数えた自社集計です。</li>
        <li>出典の記録：国立国会図書館の古い方言集、Wikipedia、自治体の資料などと、辞典の語を照らし合わせた記録です。</li>
      </ul>

      <Note title="確かめたこと、確かめられていないこと">
        <ul className="list-disc pl-5 space-y-1.5">
          <li>
            確かめたこと：辞典の全語（3,402語）から、語釈に「帰る」「帰っ」を含む語を機械で集め、17語を数えました（2026年12月30日）。
          </li>
          <li>
            確かめられていないこと：「いぬ」「えのー」の語源、各県での使われ方の広がり、いまの若い世代の使い方。記録のない9語の、別資料での裏づけ。
          </li>
          <li>
            見方の限界：形は語の頭の音で分けたもので、同じ語源かどうかは分けていません。東西の差は、辞典に載っている方言だけの話です。
          </li>
        </ul>
        そのため、「この形はここの方言」とは言い切らず、辞典に載っている、という形で書いています。
      </Note>

      <Sources
        items={[
          {
            label: "方言ラボ 辞典（見出し・例文・出典の記録） 2026年12月30日集計",
            url: "https://hogen.mainichi-lab.com/dict",
          },
          {
            label: "Wikipedia「讃岐弁」 辞典の出典記録より",
            url: "https://ja.wikipedia.org/wiki/讃岐弁",
          },
          {
            label: "Wikipedia「阿波弁」 辞典の出典記録より",
            url: "https://ja.wikipedia.org/wiki/阿波弁",
          },
        ]}
      />
    </ArticleShell>
  );
}
