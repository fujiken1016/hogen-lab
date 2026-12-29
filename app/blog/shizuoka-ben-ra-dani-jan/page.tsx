import FaqLd from "@/components/FaqLd";
import type { Metadata } from "next";
import { ogMeta } from "@/lib/og";
import Link from "next/link";
import { ArticleShell, H2, P, Note, Sources } from "@/components/article";
import { getArticle } from "@/lib/articles";
import { ArticleToc } from "@/components/ArticleToc";
import { BarFig } from "@/components/BarFig";
import { ArticleTable, BigNums, SentenceList, CompactTable } from "@/components/ArticleBlocks";

const article = getArticle("shizuoka-ben-ra-dani-jan")!;

export const metadata: Metadata = {
  title: `${article.title} | 方言ラボ`,
  description: article.description,
  alternates: { canonical: "https://hogen.mainichi-lab.com/blog/shizuoka-ben-ra-dani-jan" },
  ...ogMeta({ title: `${article.title} | 方言ラボ`, description: article.description, path: "/blog/shizuoka-ben-ra-dani-jan", type: "article", image: { path: "/og/blog-shizuoka-ben-ra-dani-jan.jpg", alt: "静岡弁の「ら」「だに」「じゃん」" } }),
};

const LINK = "text-primary-text underline underline-offset-2";

const FAQ: { q: string; a: string }[] = [
  {
    q: "「ら」「だら」「ずら」は、どう違いますか？",
    a: "Wikipedia「静岡県方言」は、「ら」「ずら」「つら」を推量の形として並べ、県内全域で使われると書いています。「ら」は動詞・形容詞に付き、「ずら」は名詞にも付き、近年は「ずら」の代わりに「だら」が使われるようになってきている、という説明です。辞典の例文では、「ら」で終わる文が13文、そのうち「ずら」は1文でした。",
  },
  {
    q: "「だに」は、静岡のどこで使いますか？",
    a: "Wikipedia は、「だに」を県西部や愛知県東部で使われる形として書いています。辞典の静岡弁は、県全体を1つの方言として載せていて、語ごとの地域は書いていません。辞典の例文で「だに」を含む文は、2文でした。",
  },
  {
    q: "静岡弁は、どの方言と近いですか？",
    a: "Wikipedia は、静岡県の方言を「長野・山梨・静岡方言」に分類し、山梨県・長野県の方言が最も近縁と書いています。辞典の見出し語で比べると、静岡弁90語のうち8語が信州弁にもあり、ほかのどの方言よりも多く重なりました。",
  },
];

export default function Page() {
  return (
    <ArticleShell article={article}>
      <FaqLd faq={FAQ} />
      <P>
        <strong>先に結論です。</strong>
        <strong>
          辞典の静岡弁90語の例文を、文の終わりで分けると、「だよ」が14文で、いちばん多くなりました。次が「ら」の13文、「に」の7文、「じゃん」の6文です。
        </strong>
      </P>
      <BigNums
        caption="方言ラボの辞典（3,368語）の静岡弁90語を、2026年12月1日に数えた自社集計です。"
        items={[
          { n: "14", unit: "文", label: "文末が「だよ」の例文（90文中）" },
          { n: "13", unit: "文", label: "文末が「ら」の例文" },
          { n: "8", unit: "語", label: "信州弁にも同じ見出しがある語" },
        ]}
      />
      <P>
        「今日も暑いだら？」「それ、いいじゃん」。
        静岡弁の語尾は、「ら」「だに」「じゃん」と、いくつもあります。
        この記事では、辞典の例文を数えて、Wikipedia の説明と並べました。
      </P>

      <ArticleToc items={[
        { id: "s1", label: "例文90文の、文の終わりを数える" },
        { id: "s2", label: "「ら」「だら」「ずら」の数" },
        { id: "s3", label: "「だに」「じゃん」「だっけ」「で」" },
        { id: "s4", label: "信州弁と、いちばん重なる" },
        { id: "s5", label: "変換ツールで、語尾はどう変わるか" },
        { id: "sx", label: "日常でよく使う語を、辞典で引く" },
        { id: "s6", label: "よくある質問" },
        { id: "s7", label: "まとめ" },
      ]} />

      <H2 id="s1">例文90文の、文の終わりを数える</H2>
      <P>
        辞典の静岡弁は、90語です。
        1語ごとに、例文が1つ付いています。
        その90文を、最後の言葉で分けました。
      </P>
      <ArticleTable
        caption="辞典の静岡弁90文を、文の終わりで分けた数（2026年12月1日・自社集計）"
        heads={["文の終わり", "文数", "例文の一部"]}
        rows={[
          ["だよ", "14", "階段で足ぐれちゃって痛いだよ。／兄ちゃんはすぐえばるで、やだよ。"],
          ["ら（いら・るら・だら・ずら）", "13", "今日も暑いだら？／明日は晴れるずら。"],
          ["に（だに・るに）", "7", "みガましー人だに。／置いてくに。"],
          ["じゃん（じゃんね）", "6", "一人だけ先に行くなんて、こすいじゃん。"],
          ["っけ（だっけ・たっけ・っけよ）", "3", "仕事もうおえたっけ？"],
          ["そのほか", "47", "「ねえ」「よ」「ちゃった」「な」など"],
        ]}
      />
      <BarFig
        items={[
          { label: "そのほか", value: 47, dim: true },
          { label: "だよ", value: 14 },
          { label: "ら", value: 13 },
          { label: "に", value: 7 },
          { label: "じゃん", value: 6 },
          { label: "っけ", value: 3 },
        ]}
        max={47}
        unit="文"
        ariaLabel="辞典の静岡弁90文の文の終わり。そのほかが47、だよが14、らが13、にが7、じゃんが6、っけが3"
        caption="静岡弁90文の文の終わり（2026年12月1日）"
      />
      <P>
        <strong>「だよ」「ら」「に」「じゃん」「っけ」の5つを合わせると、43文で、90文の約5割です。</strong>
        1つの語尾に偏らず、いくつかの形に分かれています。
      </P>

      <H2 id="s2">「ら」「だら」「ずら」の数</H2>
      <P>
        Wikipedia「静岡弁」（「静岡県方言」の転送先）は、推量の形として、「ら」「ずら」「つら」を挙げています。
        県内全域で使われ、「ら」は動詞・形容詞に、「ずら」は名詞にも付くと書かれています。
      </P>
      <ul className="list-disc pl-6 mb-4 text-base leading-[1.95] space-y-1.5">
        <li><strong>ら</strong>：動詞・形容詞に付く（県内全域）</li>
        <li><strong>ずら</strong>：名詞にも付く（県内全域）</li>
        <li><strong>だら</strong>：近年は「ずら」の代わりに使われるようになってきている</li>
      </ul>
      <P>
        辞典の例文で、「ら」で終わる文は13文です。
        その内訳は、「いら」「るら」などの「ら」が10文、「だら」が2文、「ずら」が1文でした。
      </P>
      <SentenceList
        caption="辞典の例文から（「ら」「だら」「ずら」の文）"
        items={[
          { s: "これでいいら？", note: "「ら」。形容詞「いい」に付く" },
          { s: "今日も暑いだら？", note: "「だら」。見出しは「〜だら」" },
          { s: "明日は晴れるずら。", note: "「ずら」。見出しは「ずら」（推量）" },
        ]}
      />
      <P>
        <strong>「ずら」の例文は90文のうち1文で、「だら」は2文でした。</strong>
        Wikipedia の「近年は『だら』が使われる」という説明と、方向は合います。
        ただし、辞典は例文1文ずつなので、使われる頻度の差とまでは言えません。
      </P>

      <H2 id="s3">「だに」「じゃん」「だっけ」「で」</H2>
      <P>
        文の終わり以外の形も、数えました。
        Wikipedia の説明と、辞典の例文の数を並べています。
      </P>
      <ArticleTable
        caption="静岡弁の形と、Wikipedia の説明・辞典の例文の数（Wikipedia は2026年12月1日に読んだ）"
        heads={["形", "Wikipedia の説明", "辞典の例文"]}
        rows={[
          ["〜だに", "県西部や愛知県東部で使われる", "2文（みガましー人だに など）"],
          ["〜じゃん・じゃんね", "終助詞。県全域で使われる（じゃんか・じゃんね）", "7文（こすいじゃん など）"],
          ["〜だっけ・たっけ", "過去の「け」は主に中部で用いられ、近年は衰退し、「行ったっけ」の形で表すとの記述もある", "文末は3文、文中を含めて4文（仕事もうおえたっけ？ など）"],
          ["〜で（理由）", "理由「…から」にほぼ全域で「…で」が使われる", "例文に複数ある（暑いで、こさで待ってるに。 など）"],
          ["〜もんで", "「（だ）もんで」「もんだで」もある", "2文（もう終わっちゃったもんで… など）"],
        ]}
      />
      <P>
        「じゃん」を含む文は、7文あります。
        辞典の例文には、「じゃんか」の形はありませんでした。
      </P>
      <P>
        <strong>辞典の静岡弁は、県全体を1つの方言として載せています。</strong>
        そのため、「だに」が西部の言葉、「け」が中部の言葉という、Wikipedia の地域の区別は、辞典の側では確かめられません。
        1910年の方言辞典で確かめた静岡弁の語は、
        <Link href="/blog/shizuoka-imani-oeru" className={LINK}>静岡弁の「いまに」「おえる」を読んだ記事</Link>
        にあります。
      </P>

      <H2 id="s4">信州弁と、いちばん重なる</H2>
      <P>
        辞典の見出し語を、ほかの34方言と照らしました。
        静岡弁90語のうち、同じ見出しがほかの方言にもある語は、21語（23.3％）です。
        ほかのどの方言よりも多く重なったのが、信州弁でした。
      </P>
      <ArticleTable
        caption="辞典の静岡弁と、同じ見出しがある方言の語数（上位4方言・2026年12月1日・自社集計）"
        heads={["方言", "語数", "語"]}
        rows={[
          ["信州弁", "8", "よばれる・とぶ・こすい・えらい・かじる・やぶせったい・くれる・いっさら"],
          ["鳥取弁", "4", "よばれる・こすい・えらい・あいまち"],
          ["金沢弁", "3", "こすい・がんこ・うら"],
          ["伊予弁", "3", "かじる・ちみくる・けっこい"],
        ]}
      />
      <P>
        Wikipedia は、静岡県の方言を「長野・山梨・静岡方言」に分類し、山梨県・長野県の方言が最も近縁と書いています。
        辞典に山梨の方言はありませんが、信州弁との重なりは、この説明と方向が合います。
        ただし、重なった語には「えらい」「くれる」「かじる」など全国的な語も含まれ、近縁の証拠とまでは言えません。
      </P>
      <P>
        静岡弁の「えらい」（疲れた）は、辞典のほかの9方言にもあります。
        その数え方は、
        <Link href="/blog/tsukareta-hogen-erai-kowai" className={LINK}>「疲れた」の方言を35方言で数えた記事</Link>
        にあります。
        信州弁との違いは、
        <Link href="/blog/shinshu-ben-kowai-zura-ni" className={LINK}>信州弁の「こわい」と「ずら」を数えた記事</Link>
        で読めます。
      </P>

      <H2 id="s5">変換ツールで、語尾はどう変わるか</H2>
      <P>
        方言ラボの変換ツールで、この記事の語と文を入れました（2026年12月1日・ツールと同じ関数で実行）。
      </P>
      <ArticleTable
        caption="入れた語・文と、変換ツールの出力（2026年12月1日・方言ラボ自社実測）"
        heads={["向き", "入れた語・文", "出力"]}
        rows={[
          ["標準語→静岡弁", "とても", "ばか"],
          ["標準語→静岡弁", "疲れた", "えらい"],
          ["標準語→静岡弁", "仕方ない", "しょんない"],
          ["標準語→静岡弁", "だから", "だもんで"],
          ["静岡弁→標準語", "このみかん、ばかうまい。", "このみかん、すごくおいしい。"],
          ["静岡弁→標準語", "今日は歩きすぎてえらいわ。", "今日は歩きすぎて疲れたわ。"],
          ["静岡弁→標準語", "もう終わっちゃったもんで、しょんないら。", "もう終わっちゃったもんで、仕方ないら。"],
          ["静岡弁→標準語", "今日も暑いだら？", "今日も暑いだら？（変わらない）"],
          ["静岡弁→標準語", "明日は晴れるずら。", "明日は晴れるずら。（変わらない）"],
        ]}
      />
      <P>
        <strong>語は直りますが、「ら」「だら」「ずら」は直りません。</strong>
        「しょんないら」は、「仕方ないら」になりました。
        「やらまいか」も、辞典に見出しがありますが、標準語に直りません。
      </P>
      <P>
        同じ限界は、
        <Link href="/blog/hogen-henkan-kawaranai" className={LINK}>方言変換で文が変わらない理由を数えた記事</Link>
        にまとめています。
      </P>

      <H2 id="sx">日常でよく使う語を、辞典で引く</H2>
      <P>
        「ありがとう」「とても」「だめ」「疲れた」。
        静岡弁で、この種の言葉をすぐ知りたい人向けに、辞典の見出し語から7語を並べました（2026年12月26日・方言ラボの辞典）。
      </P>
      <CompactTable
        caption="静岡弁の日常語と、辞典の語釈・例文（2026年12月26日・方言ラボの辞典）"
        heads={["場面", "語", "辞典の語釈", "辞典の例文"]}
        rows={[
          ["とても", "ばか", "とても・すごく", "このみかん、ばかうまい。"],
          ["疲れた", "えらい", "疲れた・つらい", "今日は歩きすぎてえらいわ。"],
          ["かわいい・きれい", "けっこい", "きれい・かわいい", "あの子、けっこいだら？"],
          ["おはよう", "いあんばいです", "おはよう（挨拶）", "いあんばいです、今日もいい天気だねえ。"],
          ["仕方ない", "しょんない", "仕方ない", "もう終わっちゃったもんで、しょんないら。"],
          ["だから", "だもんで", "だから・なので", "道が混んどっただもんで、遅れちゃった。"],
          ["怖い", "おそんガい", "恐ろしい、怖い", "夜道は一人だとおそんガいら。"],
        ]}
      />
      <P>
        <strong>つまずきやすい語：</strong>
        「ばか」は、辞典の語釈が「とても・すごく」で、「ばかうまい」は「とてもおいしい」の意味です。悪口ではありません。「えらい」は疲れた・つらい、「がんこ」はすごく・とても、の意味です。
      </P>
      <P>
        ここにない語は、
        <Link href="/translate/shizuoka" className={LINK}>静岡弁の変換ツール</Link>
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
        <li>辞典の静岡弁90文のうち、文末が「だよ」は14文、「ら」は13文、「に」は7文、「じゃん」は6文。</li>
        <li>「ら」の13文のうち、「ずら」は1文、「だら」は2文。Wikipedia の「近年は だら」と方向が合う。</li>
        <li>静岡弁の見出し語は、信州弁と8語重なり、ほかのどの方言より多い。</li>
        <li>変換ツールは、語は直すが、「ら」「だら」「ずら」は残す。</li>
      </ul>
      <P>
        次にやることは、自分の出身地の語尾を、「ら」「だに」「じゃん」のどれに近いかで言い分けてみることです。
      </P>
      <P>
        <Link href="/translate/shizuoka" className="inline-flex min-h-[48px] items-center text-sm font-bold text-primary-text underline underline-offset-2">
          → 静岡弁変換と、言葉一覧（意味・例文つき）
        </Link>
      </P>
      <P>
        <Link href="/quiz/shizuoka" className="inline-flex min-h-[48px] items-center text-sm font-bold text-primary-text underline underline-offset-2">
          → 静岡弁クイズ
        </Link>
      </P>

      <P>この記事の数字は、出どころで3つに分かれます。</P>
      <ul className="list-disc pl-6 mb-4 text-base leading-[1.95] space-y-2">
        <li>「ら」「ずら」「だに」「じゃん」「け」などの説明と、方言区画：Wikipedia の記述です。引用元の原典は確認していません。</li>
        <li>辞典の語・文の数（90語・14文・13文・8語・23.3％など）と、文末の分類：方言ラボの辞典を2026年12月1日に数えた自社集計です。</li>
        <li>変換ツールの結果：同日に自社のツールを実行した出力です。</li>
      </ul>

      <P>
        静岡弁の「いきれる」（蒸し暑い）は<Link href="/blog/atsui-hogen-nuge-ikireru-nukka" className="text-primary-text underline underline-offset-2">暑いの方言の記事</Link>、「ぬくとい」（暖かい）は<Link href="/blog/atatakai-hogen-nukui-nukutai-nukka" className="text-primary-text underline underline-offset-2">あたたかいの方言の記事</Link>に載せています。
      </P>

      <P>
        静岡弁の「ひゃっこい」（冷たい）は、<Link href="/blog/tsumetai-hogen-shakkoi-hyakkoi-hiyakoi" className="text-primary-text underline underline-offset-2">冷たいの方言の記事</Link>で、山形・茨城・福島の同じ形と並べています。
      </P>

      <Note title="確かめたこと、確かめられていないこと">
        <ul className="list-disc pl-5 space-y-1.5">
          <li>
            確かめたこと：Wikipedia「静岡弁」（「静岡県方言」の転送先）の方言区画と文法の節を、2026年12月1日に読みました。分類と集計は、同日の自社集計です。
          </li>
          <li>
            確かめられていないこと：「だよ」の14文が、Wikipedia の「用言に直接『だ』を付ける断定（行くだ）」と同じ形かどうか、語ごとの地域差、東部・中部・西部での語尾の違い、若い世代での使われ方。
          </li>
          <li>
            見方の限界：辞典の例文は、1語に1文です。実際の会話で「ら」「だに」がどれだけ使われるかを示す数字ではありません。
          </li>
        </ul>
        そのため、「静岡弁は〇割がこの語尾」とは書いていません。
      </Note>

      <Sources
        items={[
          {
            label: "Wikipedia「静岡弁」方言区画・文法の節（「静岡県方言」の転送先） 2026年12月1日取得",
            url: "https://ja.wikipedia.org/wiki/静岡弁",
          },
          {
            label: "方言ラボ 変換ツールの実行結果・辞典の語の集計（2026年12月1日・自社実測）",
            url: "https://hogen.mainichi-lab.com/translate/shizuoka",
          },
        ]}
      />
    </ArticleShell>
  );
}
