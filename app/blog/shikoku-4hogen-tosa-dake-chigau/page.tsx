import FaqLd from "@/components/FaqLd";
import type { Metadata } from "next";
import { ogMeta } from "@/lib/og";
import Link from "next/link";
import { ArticleShell, H2, P, Note, Sources } from "@/components/article";
import { getArticle } from "@/lib/articles";
import { ArticleToc } from "@/components/ArticleToc";
import { BarFig } from "@/components/BarFig";
import { ArticleTable, BigNums, CompactTable } from "@/components/ArticleBlocks";

const article = getArticle("shikoku-4hogen-tosa-dake-chigau")!;

export const metadata: Metadata = {
  title: `${article.title} | 方言ラボ`,
  description: article.description,
  alternates: { canonical: "https://hogen.mainichi-lab.com/blog/shikoku-4hogen-tosa-dake-chigau" },
  ...ogMeta({ title: `${article.title} | 方言ラボ`, description: article.description, path: "/blog/shikoku-4hogen-tosa-dake-chigau", type: "article", image: { path: "/og/blog-shikoku-4hogen-tosa-dake-chigau.jpg", alt: "四国4方言の語の重なり" } }),
};

const LINK = "text-primary-text underline underline-offset-2";

const FAQ: { q: string; a: string }[] = [
  {
    q: "四国の方言は、4県それぞれ違うのですか？",
    a: "Wikipedia「四国方言」は、四国方言を、北四国方言（香川県・徳島県・南部を除く愛媛県）、南四国方言（西部を除く高知県）、四国西南部方言（愛媛県南部・高知県西部）の3つに分けることが多いと書いています。北四国と南四国をまとめて2つに分ける見方や、高知方言だけを別にする見方もあると書いています。",
  },
  {
    q: "土佐弁は、なぜほかの3県と離れているのですか？",
    a: "Wikipedia「土佐弁」は、高知県は徳島・香川・愛媛との間に四国山地が横たわり交通の障害となったこともあり、四国方言のなかでも独自の位置にあると書いています。この記事の数字は、辞典の語の重なりだけで、離れている理由まで確かめたものではありません。",
  },
  {
    q: "見出し語の重なりは、方言の近さの目安になりますか？",
    a: "目安のひとつにはなりますが、それだけでは決められません。辞典の語数は方言ごとに違い、見出しの文字が違う同じ言葉（「ちみたい」と「つめたい」など）は数えていません。文法や発音の近さも、数えていません。",
  },
];

export default function Page() {
  return (
    <ArticleShell article={article}>
      <FaqLd faq={FAQ} />
      <P>
        <strong>先に結論です。</strong>
        <strong>辞典の四国4方言を、見出し語で6組突き合わせると、阿波弁と讃岐弁は12語、讃岐弁と伊予弁は8語重なります。土佐弁と、ほかの3方言との重なりは、合わせて5語でした。</strong>
      </P>
      <BigNums
        caption="方言ラボの辞典の四国4方言（阿波・讃岐・伊予・土佐）を、2026年11月29日に数えた自社集計です。"
        items={[
          { n: "12", unit: "語", label: "いちばん多い重なり（阿波×讃岐）" },
          { n: "1", unit: "語", label: "いちばん少ない重なり（阿波×土佐）" },
          { n: "5", unit: "語", label: "土佐弁と他の3方言の重なり" },
        ]}
      />
      <P>
        四国は4つの県がある島ですが、方言が4つにきれいに分かれるわけではありません。
        この記事では、阿波・讃岐・伊予・土佐の4方言の語がどれだけ重なるかを、辞典の見出しで数えました。
        Wikipedia の四国方言の区画と、数字が合うかも見ます。
      </P>

      <ArticleToc items={[
        { id: "s1", label: "四国方言の区画" },
        { id: "s2", label: "4方言を6組、突き合わせる" },
        { id: "s3", label: "四国の中と外、どちらと重なるか" },
        { id: "s4", label: "共通の語と、土佐弁が重なる5語" },
        { id: "s5", label: "変換ツールに入れると、どう変わるか" },
        { id: "sx", label: "日常でよく使う場面を、4方言で並べる" },
        { id: "s6", label: "よくある質問" },
        { id: "s7", label: "まとめ" },
      ]} />

      <H2 id="s1">四国方言の区画</H2>
      <P>
        Wikipedia「四国方言」は、四国方言を、周辺の近畿・中国・九州の方言との共通点が多いと書いています。
        東へ行くほど近畿的な文法・語彙が多く、西へ行くほど東九州的になる傾向がある、とも書いています。
      </P>
      <ArticleTable
        caption="Wikipedia「四国方言」の区画とアクセントの説明（2026年11月29日取得）"
        heads={["区画", "範囲", "アクセントの説明"]}
        rows={[
          ["北四国方言", "香川県・徳島県・南部を除く愛媛県", "香川と徳島北西部、愛媛東予は讃岐式。徳島東部と愛媛中部は京阪式"],
          ["南四国方言", "西部を除く高知県", "京阪式。近畿中央部より古い京都のアクセントに近い"],
          ["四国西南部方言", "愛媛県南部・高知県西部", "東京式。一部に垂井式・一型式の地域もある"],
        ]}
      />
      <P>
        <strong>辞典の4方言は、阿波弁が徳島、讃岐弁が香川、伊予弁が愛媛、土佐弁が高知です。</strong>
        辞典の語には、愛媛県の東予・中予・南予や、高知県の西部といった地域の注記がありません。
        そのため、辞典の数字は、4県の全体像としてではなく、載っている範囲の数え方です。
      </P>

      <H2 id="s2">4方言を6組、突き合わせる</H2>
      <P>
        4方言から2つを選ぶ組み合わせは6組です。
        それぞれ、辞典の見出し語が同じ語の数を数えました。
      </P>
      <BarFig
        items={[
          { label: "阿波弁 × 讃岐弁", value: 12 },
          { label: "讃岐弁 × 伊予弁", value: 8 },
          { label: "阿波弁 × 伊予弁", value: 4 },
          { label: "讃岐弁 × 土佐弁", value: 2 },
          { label: "伊予弁 × 土佐弁", value: 2 },
          { label: "阿波弁 × 土佐弁", value: 1 },
        ]}
        max={13}
        unit="語"
        ariaLabel="辞典の四国4方言の6組で、同じ見出しを持つ語数。阿波弁と讃岐弁12、讃岐弁と伊予弁8、阿波弁と伊予弁4、讃岐弁と土佐弁2、伊予弁と土佐弁2、阿波弁と土佐弁1"
        caption="辞典の四国4方言の6組で、同じ見出しを持つ語の数（2026年11月29日・自社集計。辞典の語数は阿波97・讃岐94・伊予99・土佐98）"
      />
      <P>
        <strong>土佐弁が入る3組は、2語・2語・1語で、土佐弁が入らない3組は、12語・8語・4語でした。</strong>
        Wikipedia の区画で、土佐弁を含む高知方言が北四国と別に分けられていることと、同じ向きの結果です。
      </P>

      <H2 id="s3">四国の中と外、どちらと重なるか</H2>
      <P>
        4方言それぞれについて、四国のほかの3方言と重なる語と、四国の外の方言と重なる語を数えました。
        四国の外とは、辞典のほかの30方言です。
      </P>
      <ArticleTable
        caption="辞典の四国4方言の語が、ほかの方言の見出しと重なる数（2026年11月29日・自社集計）"
        heads={["方言", "辞典の語数", "四国の他3方言と重なる語", "四国の外の30方言のどれかと重なる語"]}
        rows={[
          ["阿波弁", "97語", "15語", "37語"],
          ["讃岐弁", "94語", "20語", "38語"],
          ["伊予弁", "99語", "12語", "36語"],
          ["土佐弁", "98語", "5語", "21語"],
        ]}
      />
      <P>
        <strong>土佐弁は、四国の中でも外でも、重なる語がいちばん少ない方言でした。</strong>
        ほかの3方言が36〜38語なのに対し、土佐弁は21語です。
        四国の外で土佐弁と重なる語が多い相手は、和歌山弁の4語、京都弁と広島弁の3語です。
        阿波弁は神戸弁と12語、伊予弁は広島弁・山口弁と9語、讃岐弁は山口弁・大分弁と8語重なります。
      </P>
      <P>
        重なりが少ないのは、土佐弁の辞典の語に、土佐の独特な言葉が多いためかもしれません。
        <strong>これは辞典の語の選び方の影響も受けるため、「土佐弁は四国で孤立している」とまでは言えません。</strong>
        ただし、Wikipedia が「高知県は四国方言のなかでも独自の位置にある」と書いていることと、矛盾しない結果です。
      </P>

      <H2 id="s4">共通の語と、土佐弁が重なる5語</H2>
      <P>
        3つ以上の方言に同じ見出しがある語は、「おげ」と「かく」の2語だけでした。
        どちらも阿波・讃岐・伊予の3方言に載っていて、土佐弁には載っていません。
      </P>
      <ArticleTable
        caption="辞典の四国4方言で、3方言に同じ見出しがある2語（2026年11月29日）"
        heads={["見出し語", "阿波弁の語釈", "讃岐弁の語釈", "伊予弁の語釈"]}
        rows={[
          ["おげ", "うそ、間違い", "うそ、間違い", "うそ、間違い"],
          ["かく", "（机などを）担いで運ぶ", "（机などを二人で）持ち運ぶ", "（机などを複数人で）運ぶ"],
        ]}
      />
      <P>
        「かく」は、Wikipedia の土佐弁の語彙の節にも、「（重いものを）もちあげる」の意味で出てきます。
        辞典の土佐弁には「かく」が載っていないため、重なりには数えていません。
        <strong>見出しに載っていないことと、その方言で使わないことは、別です。</strong>
      </P>
      <ArticleTable
        caption="辞典の土佐弁が、四国のほかの方言と重なる5語（2026年11月29日）"
        heads={["見出し語", "重なる方言", "土佐弁の語釈", "相手の語釈"]}
        rows={[
          ["たっすい", "阿波弁", "頼りない・物足りない", "頼りない、しょうもない"],
          ["しよい", "讃岐弁", "簡単だ、しやすい", "しやすい、簡単だ"],
          ["まける", "讃岐弁", "（液体が）こぼれる", "（液体が）こぼれる"],
          ["げに", "伊予弁", "本当に", "本当に"],
          ["つむ", "伊予弁", "（車に）乗せる", "（髪を）切る"],
        ]}
      />
      <P>
        5語のうち、語釈が同じか近い語は4語です。
        「つむ」だけは、土佐は車に乗せる、伊予は髪を切る意味で、同じ見出しでも意味が違います。
        讃岐弁の「まける」は、こぼれる意味で、
        <Link href="/blog/sanuki-okiru-makeru" className={LINK}>讃岐弁の「おきた」「まける」を読んだ記事</Link>
        にあります。
      </P>

      <H2 id="s5">変換ツールに入れると、どう変わるか</H2>
      <P>
        標準語の3語を、方言ラボの4つの変換ツール
        （<Link href="/translate/awa" className={LINK}>阿波弁</Link>・
        <Link href="/translate/sanuki" className={LINK}>讃岐弁</Link>・
        <Link href="/translate/iyo" className={LINK}>伊予弁</Link>・
        <Link href="/translate/tosa" className={LINK}>土佐弁</Link>）
        に入れました（2026年11月29日・ツールと同じ関数で実行）。
      </P>
      <ArticleTable
        caption="標準語を四国4方言に変換した出力（2026年11月29日・方言ラボ自社実測）"
        heads={["入れた語", "阿波弁", "讃岐弁", "伊予弁", "土佐弁"]}
        rows={[
          ["たくさん", "変わらない", "ようけ", "ようけ", "こじゃんと"],
          ["冷たい", "ひやこい", "ちみたい", "変わらない", "変わらない"],
          ["帰る", "いぬ", "いぬ", "変わらない", "いぬる"],
        ]}
      />
      <P>
        「たくさん」は、讃岐と伊予が「ようけ」、土佐が「こじゃんと」になりました。
        <strong>「帰る」は、阿波・讃岐が「いぬ」、土佐が「いぬる」で、同じ「いぬ」の形が3方言に出ます。</strong>
        ただし、変換ツールは辞典に見出しがある語だけを置き換えるため、「変わらない」は、その方言にその言い方がないという意味ではありません。
        同じ限界は、
        <Link href="/blog/hogen-henkan-kawaranai" className={LINK}>方言変換で文が変わらない理由を420通りで数えた記事</Link>
        にまとめています。
      </P>

      <H2 id="sx">日常でよく使う場面を、4方言で並べる</H2>
      <P>
        「とても」「帰る」「面倒」といった日常の場面ごとに、辞典の阿波弁・讃岐弁・伊予弁・土佐弁で、どの語が載っているかを並べました。
        （2026年12月26日・方言ラボの辞典）
      </P>
      <CompactTable
        caption="四国4方言の日常の場面と、辞典の語・語釈（2026年12月26日・方言ラボの辞典）"
        heads={["場面", "阿波弁", "讃岐弁", "伊予弁", "土佐弁"]}
        rows={[
          ["とても", "ごっつい（とても、すごい）", "がいに（とても、すごく）", "がいに（ものすごく）", "こじゃんと（とても・たくさん）"],
          ["帰る", "いぬ（帰る）", "いぬ（帰る）", "いんでこーわい（帰りますね）", "いぬる（帰る）"],
          ["面倒", "たいそう（面倒くさい）", "たいぎい（面倒くさい・億劫だ）", "たいぎい（面倒くさい・だるい）", "おっこう（面倒、大ごと）"],
          ["大丈夫・かまわない", "かんまん（かまわない、大丈夫）", "辞典に無し", "かまん（かまわない・いいよ）", "だいじない（差し支えない、大丈夫だ）"],
          ["疲れた", "しんだい（疲れた、だるい）", "辞典に無し", "辞典に無し", "だれる（疲れる）"],
        ]}
      />
      <P>
        <strong>つまずきやすい語：</strong>
        「辞典に無し」は、その方言で使わないという意味ではなく、方言ラボの辞典に見出しが無いということです。「いぬ」は、辞典の阿波弁・讃岐弁では「帰る」、土佐弁は「いぬる」の形で「帰る」です。伊予弁の辞典には「いぬ」そのものの見出しは無く、「いんでこーわい（帰りますね）」が載っています。「たいぎい」は讃岐弁・伊予弁に同じ形で載っていて、阿波弁は「たいそう」、土佐弁は「おっこう（面倒、大ごと）」と、同じ場面でも見出しの形が分かれます。「だれる」は、辞典の土佐弁では「疲れる」（例文「今日はこじゃんとだれたにゃあ。」）で、標準語の「だれる」（だらける）と読むと取り違えます。
      </P>
      <P>
        ここにない語は、各県の変換ツール（
        <Link href="/translate/awa" className="text-primary-text underline underline-offset-2">阿波弁</Link>・
        <Link href="/translate/sanuki" className="text-primary-text underline underline-offset-2">讃岐弁</Link>・
        <Link href="/translate/iyo" className="text-primary-text underline underline-offset-2">伊予弁</Link>・
        <Link href="/translate/tosa" className="text-primary-text underline underline-offset-2">土佐弁</Link>
        ）に標準語を入れると、辞典にある言い方で出ます。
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
        <li>辞典の四国4方言の6組のうち、いちばん重なるのは阿波×讃岐の12語、いちばん少ないのは阿波×土佐の1語。</li>
        <li>土佐弁と他の3方言との重なりは合わせて5語。四国の外の方言とも21語で、4方言の中でいちばん少ない。</li>
        <li>3方言に共通する見出し語は「おげ」「かく」の2語で、土佐弁には載っていない。</li>
        <li>変換ツールは、辞典に見出しがある語だけを置き換える。「変わらない」は、その言い方がないという意味ではない。</li>
      </ul>
      <P>
        次にやることは、自分の県の方言を言葉一覧で引いて、隣の県と同じ語がないか探すことです。
      </P>
      <P>
        <Link href="/translate/awa" className="inline-flex min-h-[48px] items-center text-sm font-bold text-primary-text underline underline-offset-2">
          → 阿波弁変換と、言葉一覧（意味・例文つき）
        </Link>
      </P>
      <P>
        <Link href="/translate/tosa" className="inline-flex min-h-[48px] items-center text-sm font-bold text-primary-text underline underline-offset-2">
          → 土佐弁変換と、言葉一覧（意味・例文つき）
        </Link>
      </P>
      <P>
        4方言の記事は、
        <Link href="/blog/awa-ben-jo-deyo-ken" className={LINK}>阿波弁の「んじょ」「でよ」</Link>
        ・
        <Link href="/blog/sanuki-okiru-makeru" className={LINK}>讃岐弁の「おきた」「まける」</Link>
        ・
        <Link href="/blog/iyo-ben-zonamoshi" className={LINK}>伊予弁の「ぞなもし」</Link>
        ・
        <Link href="/blog/tosa-ben-zeyo-chiya-ki" className={LINK}>土佐弁の「ぜよ」「ちや」「き」</Link>
        で読めます。
      </P>

      <P>この記事の数字は、出どころで3つに分かれます。</P>
      <ul className="list-disc pl-6 mb-4 text-base leading-[1.95] space-y-2">
        <li>四国方言の区画、アクセントの分布、周辺方言との共通点、高知県が独自の位置にあるという記述：Wikipedia「四国方言」「土佐弁」の記述です。引用元の原典は確認していません。</li>
        <li>語の重なり（12語・8語・5語・21語など）：方言ラボの辞典を2026年11月29日に数えた自社集計です。見出しの文字が完全に同じ語だけを数えています。</li>
        <li>変換ツールの結果：同日に自社のツールを実行した出力です。</li>
      </ul>
      <P>
        四国4方言の「ふざける」の言い方（ほたえる・ばぶれる・ぞえる・あばさかる）は<Link href="/blog/fuzakeru-hogen-ichibiru-hotaeru-chibakeru" className="text-primary-text underline underline-offset-2">「ふざける」「いたずらっ子」の方言の記事</Link>で、頑固者の言い方（いごっそう・へんこつ・がい）は<Link href="/blog/ganko-iji-waru-hogen-igosso-mokkosu-ikezu" className="text-primary-text underline underline-offset-2">「頑固者」「意地悪」の方言の記事</Link>で数えています。
      </P>


      <P>
        四国の4方言で、嘘の「おげ」は<Link href="/blog/uso-usotsuki-hogen-usokogi-oge-suragoto" className="text-primary-text underline underline-offset-2">嘘の方言の記事</Link>、帰るの「いぬ」は<Link href="/blog/kaeru-hogen-inu-inuru-eno-kaeru" className="text-primary-text underline underline-offset-2">帰るの方言の記事</Link>で、讃岐・阿波・伊予・土佐の語を並べています。
      </P>

      <Note title="確かめたこと、確かめられていないこと">
        <ul className="list-disc pl-5 space-y-1.5">
          <li>
            確かめたこと：Wikipedia「四国方言」「土佐弁」を2026年11月29日に読みました。辞典の集計と変換ツールの出力は、同日の自社集計・自社実行です。
          </li>
          <li>
            確かめられていないこと：重なった語が借用か同じ起源か、辞典の4方言が各県のどの地域の言葉か、辞典の語の出典、辞典の土佐弁に独特な語が多く選ばれているかどうか。
          </li>
          <li>
            見方の限界：辞典の語数は方言ごとに違います（94〜99語）。同じ見出しの語がないことは、その方言にその語がないことを意味しません。
          </li>
        </ul>
        そのため、これらを「土佐弁は四国で別物」と断定する形では書いていません。
      </Note>

      <P>
        四国の「ようけ」「こじゃんと」を含む、「たくさん」の方言は、
        <Link href="/blog/takusan-hogen-yoke-ippe-etto" className="text-primary-text underline underline-offset-2">「たくさん」の方言を辞典39語で数えた記事</Link>
        で読めます。
      </P>

      <P>
        四国4方言が、4つとも「しよる」系になる「何してるの？」は、
        <Link href="/blog/nani-shiteru-hogen-shiyoru-shitoru" className="text-primary-text underline underline-offset-2">「何してるの？」を35方言で数えた記事</Link>
        で読めます。
      </P>

      <Sources
        items={[
          {
            label: "Wikipedia「四国方言」区画・アクセント・文法・語彙の節 2026年11月29日取得",
            url: "https://ja.wikipedia.org/wiki/四国方言",
          },
          {
            label: "Wikipedia「土佐弁」概説・語彙の節 2026年11月29日取得",
            url: "https://ja.wikipedia.org/wiki/土佐弁",
          },
          {
            label: "方言ラボ 四国4方言の変換ツールの実行結果・辞典の見出し語の集計（2026年11月29日・自社実測）",
            url: "https://hogen.mainichi-lab.com/translate/tosa",
          },
        ]}
      />
    </ArticleShell>
  );
}
