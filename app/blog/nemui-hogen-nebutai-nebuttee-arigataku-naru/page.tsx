import FaqLd from "@/components/FaqLd";
import type { Metadata } from "next";
import { ogMeta } from "@/lib/og";
import Link from "next/link";
import { ArticleShell, H2, P, Note, Sources } from "@/components/article";
import { getArticle } from "@/lib/articles";
import { ArticleToc } from "@/components/ArticleToc";
import { BarFig } from "@/components/BarFig";
import { CompactTable, BigNums, SentenceList } from "@/components/ArticleBlocks";

const article = getArticle("nemui-hogen-nebutai-nebuttee-arigataku-naru")!;

export const metadata: Metadata = {
  title: `${article.title} | 方言ラボ`,
  description: article.description,
  alternates: { canonical: "https://hogen.mainichi-lab.com/blog/nemui-hogen-nebutai-nebuttee-arigataku-naru" },
  ...ogMeta({ title: `${article.title} | 方言ラボ`, description: article.description, path: "/blog/nemui-hogen-nebutai-nebuttee-arigataku-naru", type: "article", image: { path: "/og/blog-nemui-hogen-nebutai-nebuttee-arigataku-naru.jpg", alt: "眠い・寝るの方言を意味で分けた" } }),
};

const LINK = "text-primary-text underline underline-offset-2";

const FAQ: { q: string; a: string }[] = [{"q": "「ねぶたい」は、どこの方言ですか？", "a": "辞典では、和歌山弁・広島弁・土佐弁の「ねぶたい」と、長崎弁の「ねぶたか」が、眠いの意味で載っています。この4語のうち、出典の記録で確認済みなのは土佐弁の1語です（2026年12月14日時点）。ほかに、新潟弁「ねぶってぇ」、津軽弁「ねぷて」、秋田弁「ねふて」があります。"},
  {"q": "「ありがたくなる」は、感謝する意味ではないのですか？", "a": "辞典では、津軽弁・福島弁・富山弁の「ありがたくなる」は、眠くなるの意味で載っています。3つの例文は、どれもこたつに入っている場面です。この3語には出典の記録がなく、富山弁の1語は、出典の記録で未確認です。そのため、この意味は、確かめられていないものとして読んでください。"},
  {"q": "「寝んさい」は、何弁ですか？", "a": "辞典の広島弁の例文「明日は早いんじゃけえ、もう寝んさい。」に出てくる言い方で、寝なさいの意味です。「〜んさい」を含む、なさいの言い方は、別の記事（「おいで」の方言）で、辞典の語を並べて調べています。"},
  {"q": "「きどころね」とは何ですか？", "a": "福島弁では「うたた寝」、山形弁では「着たままうたた寝すること」として、辞典に載っています。2語とも、出典の記録では確認済みで、出典は国立国会図書館の古い方言集です。形は似ていますが、「ど」と「と」の濁りが違います。"},
  {"q": "寝転がるは、方言で何と言いますか？", "a": "辞典には、山形弁の「のだばる」（横になる、寝転がる）と、金沢弁の「ながまる」（寝転ぶ、横になる）があります。山形弁の語は出典の記録で確認済みで、金沢弁の語は、記録がまだありません。"}];

export default function Page() {
  return (
    <ArticleShell article={article}>
      <FaqLd faq={FAQ} />
      <P>
        <strong>先に結論です。</strong>
        <strong>
          辞典で「眠い」「寝る」にかかわる語は17語・13方言で、このうち「ねぶたい」の仲間が7語（津軽・秋田・新潟・和歌山・広島・土佐・長崎）で最も多い形でした（2026年12月14日時点）。
        </strong>
        出典の記録で確認済みなのは7語で、記録のない語が9語、未確認が1語です。
      </P>
      <BigNums
        caption="方言ラボの辞典を、2026年12月14日に数えました（自社集計）。"
        items={[
          { n: "17", unit: "語", label: "眠い・寝るにかかわる語（13方言）" },
          { n: "7", unit: "語", label: "「ねぶたい」の仲間（7方言）" },
          { n: "3", unit: "語", label: "「ありがたくなる」（眠くなる）。例文は3つともこたつ" }
        ]}
      />
      <P>
        「眠い」を、方言でどう言うか。辞典から、眠い・寝るにかかわる語を17語集めました。
        いちばん多いのは、「ねぶたい」の形です。ほかに、「ありがたくなる」や、「のだばる」のような寝転がる語があります。
        出典の記録のある語と、まだ記録のない語は、分けて書きます。
      </P>

      <ArticleToc items={[
        { id: "s1", label: "眠い・寝るの方言は、辞典に17語ある" },
        { id: "s2", label: "「ねぶたい」の仲間：7方言に散らばる形" },
        { id: "s3", label: "「ありがたくなる」と「きどころね」" },
        { id: "s4", label: "寝転がる・二人で寝る・眠たがり屋" },
        { id: "s5", label: "出典の記録を、語ごとに確かめる" },
      ]} />

      <H2 id="s1">眠い・寝るの方言は、辞典に17語ある</H2>
      <CompactTable
        caption="眠い・寝るの語を、意味で分けた数（辞典・2026年12月14日）"
        heads={["意味", "語数", "語"]}
        short={["意味", "語数", "語"]}
        rows={[["眠い・眠たい", "7", "ねぷて・ねふて・ねぶってぇ・ねぶたい（3方言）・ねぶたか"], ["眠くなる", "3", "ありがたくなる（津軽・福島・富山）"], ["うたた寝", "2", "きどごろね（山形）・きどころね（福島）"], ["寝転がる", "2", "のだばる（山形）・ながまる（金沢）"], ["その他", "3", "アトサシ（神戸）・にーぶやー・にんずん（沖縄）"]]}
      />
      <P>
        眠い・寝るにかかわる語は17語・13方言で、「眠い」の意味が7語、「眠くなる」が3語、うたた寝・寝転がるが2語ずつ、その他が3語でした（2026年12月14日時点・自社集計）。
        語釈に「眠」「寝」を含む語を、辞典の全語から機械で集めました。
        この数は、辞典に載っている語の数で、各地の使われ方の多さではありません。
      </P>

      <H2 id="s2">「ねぶたい」の仲間：7方言に散らばる形</H2>
      <CompactTable
        caption="「眠い」の語7つと、辞典の例文（2026年12月14日）"
        heads={["語", "方言", "例文", "記録"]}
        short={["語", "方言", "例文", "記録"]}
        rows={[["ねぷて", "津軽弁", "昨日夜更かしして、たんげねぷて。", "記録なし"], ["ねふて", "秋田弁", "授業中ねふぐてしょうがねじゃ。", "確認"], ["ねぶってぇ", "新潟弁", "夕べ遅かったすけ、ねぶってぇわ。", "記録なし"], ["ねぶたい", "和歌山弁", "夜なべしたさかい、ねぶたいてかなわんわ。", "記録なし"], ["ねぶたい", "広島弁", "昼ごはんのあとはねぶたいのう。", "記録なし"], ["ねぶたい", "土佐弁", "昼飯食うたらねぶとうなったちや。", "確認"], ["ねぶたか", "長崎弁", "ゆうべ夜更かししたけん今日はねぶたかー。", "記録なし"]]}
      />
      <P>
        「眠い」の7語は、東北（津軽・秋田）、北陸（新潟）、近畿（和歌山）、中国（広島）、四国（土佐）、九州（長崎）に、1語ずつ散らばっています（2026年12月14日時点）。
        語頭は「ねぶ」が5語（ねぶたい3・ねぶたか・ねぶってぇ）、「ねふ」「ねぷ」が2語（秋田・津軽）で、どれも「ね」で始まります。
      </P>
      <P>
        辞典の3つの方言（和歌山・広島・土佐）に、同じ「ねぶたい」の形があります。
      </P>
      <P>
        例文の場面は、夜更かしや夜なべのあと、昼ごはんのあと、が7語のうち6語で、残る秋田弁は授業中の場面です。
        土佐弁は、<Link href="/blog/tosa-ben-zeyo-chiya-ki" className={LINK}>土佐弁の記事</Link>で、広島弁は<Link href="/blog/hiroshima-ben-ware-odore-ninshou" className={LINK}>広島弁の記事</Link>で、語尾や人称を数えています。
        広島弁の「寝んさい」（寝なさい）のような言い方は、<Link href="/blog/oide-hogen-kinsai-kinshai-nasai" className={LINK}>「おいで」の方言の記事</Link>で、他の地方と並べています。
      </P>

      <H2 id="s3">「ありがたくなる」と「きどころね」</H2>
      <SentenceList
        caption="「ありがたくなる」の、辞典の例文（3つとも、こたつの場面）"
        items={[
          { s: "こたつさ入れば、すぐありがたくなる。", note: "津軽弁・眠くなる" },
          { s: "こたつさ入ってたら、ありがたくなってきた。", note: "福島弁・眠くなる" },
          { s: "こたつに入っとったら、ありがたくなってきたわ。", note: "富山弁・眠くなる・うとうとする" }
        ]}
      />
      <P>
        <strong>「ありがたくなる」は、辞典で3方言（津軽・福島・富山）に、眠くなるの意味で載っていて、例文はどれもこたつです（2026年12月14日時点）。</strong>
        3語とも出典の記録がなく、富山弁の1語は出典の記録で未確認です。
      </P>
      <P>
        そのため、この意味が各地で通じるかどうかは、確かめられていません。感謝する意味の「ありがたい」と、別の言葉かどうかも、調べた資料からは言えません。
      </P>
      <CompactTable
        caption="うたた寝の2語（辞典・2026年12月14日）"
        heads={["語", "方言", "語釈", "出典の記録"]}
        short={["語", "方言", "語釈", "出典"]}
        rows={[["きどごろね", "山形弁", "着たままうたた寝すること", "古い方言集（国立国会図書館）"], ["きどころね", "福島弁", "うたた寝", "古い方言集（国立国会図書館）"]]}
      />
      <P>
        「きどごろね」と「きどころね」は、山形弁と福島弁の、うたた寝を言う語で、2語とも国立国会図書館の古い方言集で確認済みです。
        東北の言葉の重なりは、<Link href="/blog/tohoku-6hogen-kasanari" className={LINK}>東北6方言の重なりを数えた記事</Link>で並べています。
      </P>

      <H2 id="s4">寝転がる・二人で寝る・眠たがり屋</H2>
      <CompactTable
        caption="寝転がる・二人で寝る・眠たがり屋の語（辞典・2026年12月14日）"
        heads={["語", "方言", "語釈", "出典の記録"]}
        short={["語", "方言", "語釈", "出典"]}
        rows={[["のだばる", "山形弁", "横になる、寝転がる", "古い方言集（国立国会図書館）"], ["ながまる", "金沢弁", "寝転ぶ・横になる", "記録なし"], ["アトサシ", "神戸弁", "一つの布団に頭と足を逆にして二人で寝ること", "Wikipedia"], ["にーぶやー", "沖縄方言", "眠たがり屋", "国立国語研究所"], ["にんずん", "沖縄方言", "寝る", "記録なし"]]}
      />
      <P>
        <strong>神戸弁の「アトサシ」（一つの布団に頭と足を逆にして二人で寝る）は、Wikipedia「神戸弁」の記述と合っていて、確認済みです（2026年12月14日時点）。</strong>
        沖縄方言の「にーぶやー」（眠たがり屋）は、国立国語研究所の『沖縄語辞典』データ集で確認済みです。
        「にんずん」（寝る）は、記録がまだありません。
      </P>
      <P>
        神戸弁は、<Link href="/blog/kobe-ben-osaka-chigai" className={LINK}>神戸弁と大阪弁を比べた記事</Link>に、辞典の語の重なりがあります。
        沖縄方言は、<Link href="/blog/okinawa-ryukyu-kotoba" className={LINK}>沖縄の言葉の記事</Link>で、琉球語として読めます。
      </P>

      <H2 id="s5">出典の記録を、語ごとに確かめる</H2>
      <CompactTable
        caption="17語の、出典の記録（2026年12月14日）"
        heads={["記録", "語数", "例"]}
        short={["記録", "語数", "例"]}
        rows={[["確認済み", "7", "秋田弁「ねふて」・土佐弁「ねぶたい」・山形弁「のだばる」「きどごろね」・福島弁「きどころね」・神戸弁「アトサシ」・沖縄方言「にーぶやー」"], ["未確認", "1", "富山弁「ありがたくなる」"], ["記録なし", "9", "津軽弁「ねぷて」・新潟弁「ねぶってぇ」・和歌山弁・広島弁「ねぶたい」・長崎弁「ねぶたか」・金沢弁「ながまる」ほか"]]}
      />
      <P>
        17語のうち、出典の記録で確認済みなのは7語で、記録のない語が9語、未確認が1語です（2026年12月14日時点）。
        「ねぶたい」の仲間7語のうち、確認済みなのは、秋田弁の「ねふて」と、土佐弁の「ねぶたい」の2語です。
        記録のない語は、辞典に載っていても、別の資料で裏づけた記録がまだ無い、という意味で、間違いと決めたわけではありません。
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
        <li>眠い・寝るにかかわる語は、辞典に17語・13方言。「眠い」の意味の語は7語で、津軽・秋田・新潟・和歌山・広島・土佐・長崎に1語ずつ。</li>
        <li>「ねぶたい」の形は、和歌山・広島・土佐の3方言に共通。語頭は「ねぶ」が5語、「ねふ」「ねぷ」が2語。</li>
        <li>「ありがたくなる」（眠くなる）は津軽・福島・富山の3語で、例文はどれもこたつ。ただし出典の記録がなく、意味は確かめられていない。</li>
        <li>確認済みは7語。記録のない語は、間違いではなく、裏づけがまだ無いという意味。</li>
      </ul>
      <P>
        次にやることは、地元で眠いをどう言うか、家の人に聞いてみることです。「ねぶたい」「ねむたい」「ねぷて」のどれに近いかで、方言の近さが見えてきます。
      </P>
      <P>
        <Link href="/translate/hiroshima" className="inline-flex min-h-[48px] items-center text-sm font-bold text-primary-text underline underline-offset-2">
          → 広島弁変換と、言葉一覧（意味・例文つき）
        </Link>
      </P>
      <P>
        <Link href="/translate/tosa" className="inline-flex min-h-[48px] items-center text-sm font-bold text-primary-text underline underline-offset-2">
          → 土佐弁変換と、言葉一覧
        </Link>
      </P>
      <P>
        <Link href="/translate/tsugaru" className="inline-flex min-h-[48px] items-center text-sm font-bold text-primary-text underline underline-offset-2">
          → 津軽弁変換と、言葉一覧
        </Link>
      </P>
      <P>
        <Link href="/shindan" className="inline-flex min-h-[48px] items-center text-sm font-bold text-primary-text underline underline-offset-2">
          → 方言診断（全10問）
        </Link>
      </P>

      <P>この記事の数字は、出どころで2つに分かれます。</P>
      <ul className="list-disc pl-6 mb-4 text-base leading-[1.95] space-y-2">
        <li>語の数と意味の分類：方言ラボの辞典を、2026年12月14日に自分で数えた自社集計です。</li>
        <li>出典の記録：国立国会図書館の古い方言集、Wikipedia、国立国語研究所の『沖縄語辞典』データ集と、辞典の語を照らし合わせた記録です。</li>
      </ul>

      <Note title="確かめたこと、確かめられていないこと">
        <ul className="list-disc pl-5 space-y-1.5">
          <li>
            確かめたこと：辞典の全語（3,402語・36方言）から、語釈に「眠」「寝」を含む17語を機械で集め、例文と出典の記録を読みました（2026年12月14日）。「ありがたくなる」3語の例文がこたつの場面であることも、機械で確かめました。
          </li>
          <li>
            確かめられていないこと：「ねぶたい」「ねぷて」の語源、各県での使われ方の広がり、「ありがたくなる」の意味と通じる範囲、記録のない9語の別資料での裏づけ。
          </li>
          <li>
            見方の限界：語を形で分けたのは、見出しの形が似ているかどうかで、同じ語源かどうかではありません。
          </li>
        </ul>
        そのため、「この形はここの方言」とは言い切らず、辞典に載っている、という形で書いています。
      </Note>

      <Sources
        items={[
          {
            label: "方言ラボ 辞典（見出し・例文・出典の記録） 2026年12月14日集計",
            url: "https://hogen.mainichi-lab.com/dict",
          },
          {
            label: "Wikipedia「神戸弁」 辞典の出典記録より",
            url: "https://ja.wikipedia.org/wiki/神戸弁",
          },
          {
            label: "Wikipedia「秋田弁」 辞典の出典記録より",
            url: "https://ja.wikipedia.org/wiki/秋田弁",
          },
          {
            label: "国立国語研究所『沖縄語辞典』データ集 辞典の出典記録より",
            url: "https://mmsrv.ninjal.ac.jp/okinawago/",
          },
          {
            label: "国立国会図書館 次世代デジタルライブラリー『土佐方言の研究』ほか 辞典の出典記録より",
            url: "https://lab.ndl.go.jp/dl/book/1221960",
          },
        ]}
      />
    </ArticleShell>
  );
}
