import FaqLd from "@/components/FaqLd";
import type { Metadata } from "next";
import { ogMeta } from "@/lib/og";
import Link from "next/link";
import { ArticleShell, H2, P, Note, Sources } from "@/components/article";
import { getArticle } from "@/lib/articles";
import { ArticleToc } from "@/components/ArticleToc";
import { BarFig } from "@/components/BarFig";
import { CompactTable, BigNums, SentenceList } from "@/components/ArticleBlocks";

const article = getArticle("ookii-chiisai-hogen-zunee-ikai-koma")!;

export const metadata: Metadata = {
  title: `${article.title} | 方言ラボ`,
  description: article.description,
  alternates: { canonical: "https://hogen.mainichi-lab.com/blog/ookii-chiisai-hogen-zunee-ikai-koma" },
  ...ogMeta({ title: `${article.title} | 方言ラボ`, description: article.description, path: "/blog/ookii-chiisai-hogen-zunee-ikai-koma", type: "article", image: { path: "/og/blog-ookii-chiisai-hogen-zunee-ikai-koma.jpg", alt: "大きい・小さいの方言を辞典の28語で数えた" } }),
};

const LINK = "text-primary-text underline underline-offset-2";

const FAQ: { q: string; a: string }[] = [{"q": "「いかい」は、どこの方言ですか？", "a": "辞典では、静岡弁・出雲弁・山口弁の3方言に、大きいの意味で載っています。3語とも、資料で、他の地方でも使う語として確認されていて、その方言だけの言葉とは言えません。"},
  {"q": "「ずねえ」「ずねー」は、東北の言葉ですか？", "a": "辞典では、仙台弁の「ずねえ」と福島弁の「ずねー」が、大きいの意味で載っています。静岡弁にも、「ずない」が載っていますが、Wikipediaでは「力強い」と別の語釈で載っていて、辞典の「大きい」とは合いません。"},
  {"q": "「こまい」は、小さいですか、細かいですか？", "a": "辞典では、神戸・広島・山口の「こまい」が小さい（山口・神戸は小さい・細かい）、北海道弁の「こまい」が細かいです。同じ形でも、地域によって、載っている意味が違います。"},
  {"q": "「がいな」は、大きいという意味ですか？", "a": "辞典では、伊勢弁が「すごい・大きい」、鳥取弁と出雲弁が「大きい、すごい」で、大きいとすごいの両方の意味です。すごいの方言は、別の記事で数えています。"},
  {"q": "28語は、各地でよく使われている順ですか？", "a": "いいえ。辞典に載っている語の数で、各地での使われ方の多さではありません。語を分けたのは、辞典の語の形で、同じ語源かどうかではありません。"}];

export default function Page() {
  return (
    <ArticleShell article={article}>
      <FaqLd faq={FAQ} />
      <P>
        <strong>先に結論です。</strong>
        <strong>
          辞典で「大きい」の意味を持つ語は16語（13方言）、「小さい」は12語（12方言）で、「小さい」の「こま」系8語は、すべて近畿から西の方言でした（2026年12月28日時点）。
        </strong>
        「大きい」の「ずねえ」系3語は、仙台・福島・静岡で、東北と東海にあります。
      </P>
      <BigNums
        caption="方言ラボの辞典を、2026年12月28日に数えました（自社集計）。"
        items={[
          { n: "16", unit: "語", label: "「大きい」の意味を持つ語（13方言）" },
          { n: "12", unit: "語", label: "「小さい」の意味を持つ語（12方言）" },
          { n: "8", unit: "語", label: "「こま」系の小さい（すべて近畿から西）" }
        ]}
      />
      <P>
        「大きい」と「小さい」を、方言でどう言うか。辞典から、大きいの語を16語、小さいの語を12語集めました。
        大きいは「ずねえ」「いかい」「ふとか」、小さいは「ちゃっこい」「こまい」と、形がはっきり分かれています。
        この記事では、形ごとに、どの地域にあるかを数えます。出典の記録で確認できた語と、そうでない語は、分けて書きます。
      </P>

      <ArticleToc items={[
        { id: "s1", label: "大きい・小さいの方言は、辞典に28語ある" },
        { id: "s2", label: "「大きい」の16語：ずねえ・いかい・がいな・ふとか" },
        { id: "s3", label: "「大きい」の例文は、半分が野菜・果物・魚" },
        { id: "s4", label: "「小さい」の12語：「こま」系は近畿から西" },
        { id: "s5", label: "「細かい」を兼ねる語：例文は「字」が5つ" },
        { id: "s6", label: "出典の記録を、語ごとに確かめる" },
        { id: "needs", label: "「狭い」「太る」「薄い」の語（辞典）" },
      ]} />

      <H2 id="s1">大きい・小さいの方言は、辞典に28語ある</H2>
      <CompactTable
        caption="大きい・小さいの語を、地方で数えた表（辞典・2026年12月28日）"
        heads={["地方", "大きい", "小さい"]}
        short={["地方", "大きい", "小さい"]}
        rows={[["北海道・東北", "2", "2"], ["関東", "1", "1"], ["甲信越・北陸", "0", "0"], ["東海", "3", "1"], ["近畿", "0", "1"], ["中国", "4", "3"], ["四国", "3", "1"], ["九州・沖縄", "3", "3"], ["合計", "16", "12"]]}
      />
      <P>
        辞典で、大きいの意味を持つ語は16語・13方言、小さいの意味を持つ語は12語・12方言で、大きいの方が4語多い結果でした（2026年12月28日時点・自社集計）。
        語釈に「大きい」を含む語と、語釈が「小さい」で始まる語を数えています。「大きくなる（成長する）」の「おがる」と、小さい子どもを指す語は、数に入れていません。
      </P>
      <P>
        この数は、辞典に載っている語の数です。各地で、どの形がよく使われているかを表す数ではありません。
      </P>

      <H2 id="s2">「大きい」の16語：ずねえ・いかい・がいな・ふとか</H2>
      <CompactTable
        caption="「大きい」の16語を、形で分けた数（辞典・2026年12月28日）"
        heads={["形", "語数", "方言", "地方"]}
        short={["形", "語数", "方言", "地方"]}
        rows={[["ずねえ・ずねー・ずない", "3", "仙台・福島・静岡", "東北・東海"], ["いかい", "3", "静岡・出雲・山口", "東海・中国"], ["がいな（すごいも）", "3", "伊勢・鳥取・出雲", "東海・中国"], ["ふとい・ふとか", "3", "伊予・博多・熊本", "四国・九州"], ["えがい・おっきょい・ざまな・まぎー", "4", "茨城・阿波・伊予・沖縄", "関東・四国・沖縄"]]}
      />
      <BarFig
        items={[
          { label: "ずね系", value: 3 },
          { label: "いかい", value: 3 },
          { label: "がいな", value: 3 },
          { label: "ふと系", value: 3 },
          { label: "その他（1語ずつ）", value: 4, dim: true }
        ]}
        max={5}
        unit="語"
        ariaLabel="大きいの語を、形で数えた"
        caption="形ごとの語数（辞典・2026年12月28日）"
      />
      <P>
        <strong>「ずねえ」の形は、仙台・福島・静岡の3語で、東北と東海にあり、「ふとか」「ふとい」の3語は、伊予・博多・熊本で、四国と九州にありました。</strong>
        「いかい」は、静岡・出雲・山口の3語で、3語とも、資料で、他の地方でも使う語とされています。「がいな」は、大きいに「すごい」の意味が重なる語です。
      </P>
      <P>
        「がいな」が数に入るすごいの方言は、<Link href="/blog/sugoi-totemo-hogen-gaina-gaini-dera-namara" className={LINK}>すごいの方言の記事</Link>で読めます。
      </P>
      <P>
        仙台の言葉は<Link href="/blog/sendai-ben-ccha-dakara" className={LINK}>仙台弁の記事</Link>、出雲は<Link href="/blog/izumo-ben-zuzu-tohoku" className={LINK}>出雲弁の記事</Link>、鳥取は<Link href="/blog/tottori-ben-da-ja-sanin-sanyo" className={LINK}>鳥取弁の記事</Link>、伊予は<Link href="/blog/iyo-ben-zonamoshi" className={LINK}>伊予弁の記事</Link>で読めます。
      </P>

      <H2 id="s3">「大きい」の例文は、半分が野菜・果物・魚</H2>
      <BarFig
        items={[
          { label: "野菜・果物・魚（大根・スイカ・鯛など）", value: 8 },
          { label: "犬", value: 3 },
          { label: "音・声", value: 3 },
          { label: "その他（台風・目）", value: 2, dim: true }
        ]}
        max={8}
        unit="語"
        ariaLabel="大きいの例文を、場面で数えた"
        caption="例文の場面ごとの語数（辞典・2026年12月28日）"
      />
      <P>
        <strong>「大きい」の16語のうち、8語の例文は、大根・かぼちゃ・スイカ・鯛などの野菜・果物・魚で、残りは、犬が3語、音や声が3語、台風と目が1語ずつでした。</strong>
        野菜・果物の6語は、福島・茨城・静岡・出雲・山口・熊本で、鯛の2語は、どちらも伊予弁です。
        大きいの例文は、収穫した野菜や果物の大きさを言う場面が、いちばん多い結果でした。
      </P>
      <SentenceList
        caption="「大きい」の、辞典の例文（場面で4つ）"
        items={[
          { s: "今年のかぼちゃはずねーなぁ。", note: "福島弁。かぼちゃ" },
          { s: "今年のスイカはえがいのが採れたっぺ。", note: "茨城弁。スイカ" },
          { s: "ふとい鯛が釣れたんよ。", note: "伊予弁。鯛" },
          { s: "まぎー台風が近づいてるってよ。", note: "沖縄方言。台風" }
        ]}
      />
      <P>
        福島の言葉は<Link href="/blog/fukushima-kowai-tsukareta" className={LINK}>福島弁の記事</Link>、茨城は<Link href="/blog/ibaraki-ben-tohoku-kanto" className={LINK}>茨城弁の記事</Link>、沖縄は<Link href="/blog/okinawa-ryukyu-kotoba" className={LINK}>沖縄の言葉の記事</Link>で読めます。たくさんの言い方は<Link href="/blog/takusan-hogen-yoke-ippe-etto" className={LINK}>たくさんの方言の記事</Link>にあります。
      </P>

      <H2 id="s4">「小さい」の12語：「こま」系は近畿から西</H2>
      <CompactTable
        caption="「小さい」の12語を、形で分けた数（辞典・2026年12月28日）"
        heads={["形", "語数", "方言", "地方"]}
        short={["形", "語数", "方言", "地方"]}
        rows={[["ちゃんこい・ちゃっこい", "2", "北海道・南部", "東北"], ["ちっちぇ・こつい", "2", "茨城・静岡", "関東・東海"], ["こまい・こめー・こんまい", "5", "神戸・岡山・広島・山口・阿波", "近畿・中国・四国"], ["こまか・こまんか", "3", "熊本・長崎・鹿児島", "九州"]]}
      />
      <P>
        <strong>「小さい」の12語のうち、「こま」の形の8語は、神戸・岡山・広島・山口・阿波・熊本・長崎・鹿児島で、すべて近畿から西にあり、北海道から東海までには1語もありませんでした。</strong>
        北海道・東北では、北海道弁の「ちゃんこい」と南部弁の「ちゃっこい」の2語が、「ちゃ」の形です。
      </P>
      <P>
        北海道弁にも「こまい」がありますが、辞典では「細かい」の意味で、小さいの数に入れていません。
      </P>
      <P>
        北海道の言葉は<Link href="/blog/hokkaido-ben-touhoku-hokuriku" className={LINK}>北海道弁の記事</Link>、神戸は<Link href="/blog/kobe-ben-osaka-chigai" className={LINK}>神戸弁の記事</Link>、熊本は<Link href="/blog/kumamoto-ben-bai-tai-ken" className={LINK}>熊本弁の記事</Link>、鹿児島は<Link href="/blog/kagoshima-ben-do-ja-yanse" className={LINK}>鹿児島弁の記事</Link>で読めます。子どもの言い方は<Link href="/blog/akachan-kodomo-hogen-oboko-yaya-warabe" className={LINK}>赤ちゃん・子どもの方言の記事</Link>にあります。
      </P>

      <H2 id="s5">「細かい」を兼ねる語：例文は「字」が5つ</H2>
      <CompactTable
        caption="「細かい」の意味を持つ7語と、例文（辞典・2026年12月28日）"
        heads={["語", "方言", "意味", "例文の場面"]}
        short={["語", "方言", "意味", "場面"]}
        rows={[["こまい", "北海道", "細かい", "字"], ["こまい", "神戸", "小さい・細かい", "魚"], ["こめー", "岡山", "小さい、細かい", "字"], ["こまい", "山口", "小さい、細かい", "字"], ["こんまい", "阿波", "小さい、細かい", "犬"], ["けんまい", "土佐", "細かい", "字"], ["こまか", "熊本", "小さい・細かい", "字"]]}
      />
      <P>
        「細かい」の意味を持つ語は7語（7方言）で、このうち5語の例文は、「字」が小さくて読めない、という場面でした。
        「小さい」と「細かい」を、1つの語で言う語は、神戸・岡山・山口・阿波・熊本の5語です。北海道弁と土佐弁は、細かいだけの語です。
      </P>
      <P>
        小さいと細かいが、同じ語で言える、という点は、大きいには無い特徴です。大きいの16語に、「太い」と重なる語は、博多弁の「ふとか」だけでした。
      </P>

      <H2 id="s6">出典の記録を、語ごとに確かめる</H2>
      <CompactTable
        caption="28語の、出典の記録（2026年12月28日）"
        heads={["記録", "大きい", "小さい"]}
        short={["記録", "大きい", "小さい"]}
        rows={[["確認済み", "8", "4"], ["未確認", "1（静岡弁「ずない」）", "1（神戸弁「こまい」）"], ["記録なし", "7", "7"]]}
      />
      <P>
        28語のうち、出典の記録で確認済みなのは12語（大きい8語・小さい4語）、記録がまだない語が14語、裏づけが取れなかった語が2語です。
      </P>
      <P>
        裏づけが取れなかったのは、静岡弁の「ずない」と、神戸弁の「こまい」です。静岡弁の「ずない」は、Wikipediaで「力強い」と別の語釈で載っています。神戸弁の「こまい」は、兵庫県の資料に「小さい」とありますが、神戸ではなく播磨の言葉として書かれていました。
      </P>
      <P>
        確認済みの語の出典は、国立国会図書館の古い方言集、Wikipedia、国立国語研究所の「沖縄語辞典」データ集などです。
      </P>

      <H2 id="needs">大きい・小さいの隣の「狭い」「太る」「細い」の語も、辞典で引く</H2>
      <P>
        大きい・小さいの隣には、狭い・細い・太る・薄いといった、広さや太さの語があります。辞典には、この近い意味の語も載っています。5語を並べました。
      </P>
      <CompactTable
        caption="狭い・細い・太る・薄い・小さな子の語（2026年12月28日・方言ラボの辞典）"
        heads={["場面", "語（方言）", "辞典の語釈", "辞典の例文"]}
        rows={[
          ["狭い", "せばい（土佐弁）", "狭い", "この道はせばいき気をつけや。"],
          ["太る", "こえる（博多弁）", "太る", "正月に食べすぎてこえてしもうた。"],
          ["細い路地", "せこ（伊勢弁）", "細い路地", "そこのせこを抜けたら近道やに。"],
          ["小さな子ども", "おぼこ（仙台弁）", "赤ちゃん、小さな子ども", "めごいおぼこだこと"],
          ["味が薄い", "しょむない（金沢弁）", "味が薄い", "この味噌汁、ちょっこしょむないね。"],
        ]}
      />
      <P>
        <strong>つまずきやすい語：</strong>
        伊勢の「せこ」は、語釈が「細い路地」で、例文は「そこのせこを抜けたら近道やに。」です。形容詞ではなく、道を指す名詞として載っています。博多の「こえる」の語釈は「太る」で、物が大きいではなく体が太る意味です。金沢の「しょむない」は「味が薄い」で、大きさではなく味の語です。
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
        <li>大きいの意味を持つ語は辞典に16語・13方言、小さいは12語・12方言。</li>
        <li>「大きい」は、ずね系・いかい・がいな・ふと系が3語ずつ。例文の半分は野菜・果物・魚。</li>
        <li>「小さい」の「こま」系8語は、すべて近畿から西。北海道・東海までに1語もない。</li>
        <li>確認済みは12語。静岡弁「ずない」と神戸弁「こまい」は、裏づけが取れなかった。</li>
      </ul>
      <P>
        次にやることは、自分の地元の言い方が28語のどれに近いかを探すことです。方言変換で、「大きい犬」「小さい字」を地元の言い方に直すと、語の違いが見えてきます。
      </P>
      <P>
        <Link href="/translate/kumamoto" className="inline-flex min-h-[48px] items-center text-sm font-bold text-primary-text underline underline-offset-2">
          → 熊本弁変換と、言葉一覧（意味・例文つき）
        </Link>
      </P>
      <P>
        <Link href="/translate/izumo" className="inline-flex min-h-[48px] items-center text-sm font-bold text-primary-text underline underline-offset-2">
          → 出雲弁変換と、言葉一覧
        </Link>
      </P>
      <P>
        <Link href="/translate/hokkaido" className="inline-flex min-h-[48px] items-center text-sm font-bold text-primary-text underline underline-offset-2">
          → 北海道弁変換と、言葉一覧
        </Link>
      </P>
      <P>
        <Link href="/shindan" className="inline-flex min-h-[48px] items-center text-sm font-bold text-primary-text underline underline-offset-2">
          → 方言診断（全10問）
        </Link>
      </P>

      <P>この記事の数字は、出どころで2つに分かれます。</P>
      <ul className="list-disc pl-6 mb-4 text-base leading-[1.95] space-y-2">
        <li>語の数と形の分類：方言ラボの辞典を、2026年12月28日に自分で数えた自社集計です。</li>
        <li>出典の記録：国立国会図書館の古い方言集、Wikipedia、国立国語研究所の資料などと、辞典の語を照らし合わせた記録です。</li>
      </ul>

      <Note title="確かめたこと、確かめられていないこと">
        <ul className="list-disc pl-5 space-y-1.5">
          <li>
            確かめたこと：辞典の全語（3,402語）から、語釈が「大きい」「小さい」の語と、「細かい」の語を機械で集め、大きくなる意味・小さい子どもの意味の語を除いて数えました（2026年12月28日）。
          </li>
          <li>
            確かめられていないこと：「ずねえ」「こまい」の語源、各県での使われ方の広がり、いまの若い世代の使い方。記録のない14語の、別資料での裏づけ。
          </li>
          <li>
            見方の限界：形で分けたのは、辞典の見出しの文字で、発音やアクセントではありません。例文の場面は、辞典の例文1つずつの数え方です。
          </li>
        </ul>
        そのため、「この形はここの方言」とは言い切らず、辞典に載っている、という形で書いています。
      </Note>

      <Sources
        items={[
          {
            label: "方言ラボ 辞典（見出し・例文・出典の記録） 2026年12月28日集計",
            url: "https://hogen.mainichi-lab.com/dict",
          },
          {
            label: "国立国会図書館 次世代デジタルライブラリー 辞典の出典記録より（古い方言集）",
            url: "https://lab.ndl.go.jp/dl/",
          },
          {
            label: "沖縄語辞典 データ集（国立国語研究所） 辞典の出典記録より",
            url: "https://mmsrv.ninjal.ac.jp/okinawago/",
          },
          {
            label: "Wikipedia「茨城弁」 辞典の出典記録より",
            url: "https://ja.wikipedia.org/wiki/茨城弁",
          },
        ]}
      />
    </ArticleShell>
  );
}
