import FaqLd from "@/components/FaqLd";
import type { Metadata } from "next";
import { ogMeta } from "@/lib/og";
import Link from "next/link";
import { ArticleShell, H2, P, Note, Sources } from "@/components/article";
import { getArticle } from "@/lib/articles";
import { ArticleToc } from "@/components/ArticleToc";
import { BarFig } from "@/components/BarFig";
import { ArticleTable, BigNums, SentenceList, CompactTable } from "@/components/ArticleBlocks";

const article = getArticle("kumamoto-ben-bai-tai-ken")!;

export const metadata: Metadata = {
  title: `${article.title} | 方言ラボ`,
  description: article.description,
  alternates: { canonical: "https://hogen.mainichi-lab.com/blog/kumamoto-ben-bai-tai-ken" },
  ...ogMeta({ title: `${article.title} | 方言ラボ`, description: article.description, path: "/blog/kumamoto-ben-bai-tai-ken", type: "article", image: { path: "/og/blog-kumamoto-ben-bai-tai-ken.jpg", alt: "熊本弁の「ばい」「たい」" } }),
};

const LINK = "text-primary-text underline underline-offset-2";

const FAQ: { q: string; a: string }[] = [
  {
    q: "「ばい」と「たい」は、どう違いますか？",
    a: "Wikipedia「熊本弁」は、「〜ばい」を標準語の「〜ぞ」「〜だぞ」にあたる男性的な言葉と書き、「〜たい」は「よかたい」の形で使われて、「よかばい」とはニュアンスがやや異なると書いています。辞典の例文は、「ばい」が35文、「たい」が17文で、使い分けの規則までは書いていません。",
  },
  {
    q: "「せからしか」は、今も熊本で使われますか？",
    a: "Wikipedia は、「せからしか」を九州の方言として最も有名な言葉のひとつと書き、最近の熊本では「うるしゃー」「うっしゃー」のほうが多く使われる傾向がある、とも書いています。辞典には「せからしか」だけが載っていて、今の使われ方までは確かめていません。",
  },
  {
    q: "熊本弁と博多弁は、同じ言葉が多いですか？",
    a: "辞典の見出し語で比べると、熊本弁102語のうち、博多弁にも同じ見出しがある語は16語です。長崎弁とは7語、大分弁とは3語でした。熊本弁の語の約3割は、ほかの方言にも同じ見出しがあります。",
  },
];

export default function Page() {
  return (
    <ArticleShell article={article}>
      <FaqLd faq={FAQ} />
      <P>
        <strong>先に結論です。</strong>
        <strong>
          辞典の熊本弁102語の例文を、文の終わりで分けると、「ばい」が35文で、いちばん多くなりました。次が「たい」の17文です。「〜ね」で終わる文も、21文ありました。
        </strong>
      </P>
      <BigNums
        caption="方言ラボの辞典（3,368語）の熊本弁102語を、2026年12月1日に数えた自社集計です。"
        items={[
          { n: "35", unit: "文", label: "文末が「ばい」の例文（102文中）" },
          { n: "17", unit: "文", label: "文末が「たい」の例文" },
          { n: "16", unit: "語", label: "博多弁にも同じ見出しがある語" },
        ]}
      />
      <P>
        「よかばい」「しょんなかたい」。
        熊本弁というと、この2つの語尾が思い浮かびます。
        この記事では、辞典の例文を数えて、Wikipedia の説明と並べました。
      </P>

      <ArticleToc items={[
        { id: "s1", label: "例文102文の、文の終わりを数える" },
        { id: "s2", label: "「ばい」と「たい」を、例文で並べる" },
        { id: "s3", label: "「けん」「ばってん」「よる」「と」" },
        { id: "s4", label: "気質を表す3語は、Wikipedia とも合う" },
        { id: "s5", label: "博多弁・長崎弁と、重なる語" },
        { id: "s6", label: "変換ツールで、語尾はどう変わるか" },
        { id: "sx", label: "日常でよく使う語を、辞典で引く" },
        { id: "s7", label: "よくある質問" },
        { id: "s8", label: "まとめ" },
      ]} />

      <H2 id="s1">例文102文の、文の終わりを数える</H2>
      <P>
        辞典の熊本弁は、102語です。
        1語ごとに、例文が1つ付いています。
        その102文を、最後の言葉で分けました。
      </P>
      <ArticleTable
        caption="辞典の熊本弁102文を、文の終わりで分けた数（2026年12月1日・自社集計）"
        heads={["文の終わり", "文数", "例文の一部"]}
        rows={[
          ["ばい", "35", "こん馬刺しはうまかばい。／明日もがまだすばい。"],
          ["ね（かね・んね・るね など）", "21", "今日はぎゃん暑かね。／どぎゃんしたと？元気なかね。"],
          ["たい", "17", "雨なら中止でもしょんなかたい。／そしこあれば十分たい。"],
          ["と（っと・とよ・とね）", "6", "なんばしよっと？／うまかとよ。"],
          ["よ・な・ぞ", "6", "シャツばさかたくりんに着とるよ。／ふざけよったら、くらすぞ。"],
          ["そのほか", "17", "名詞・形容詞・動詞で終わる文"],
        ]}
      />
      <BarFig
        items={[
          { label: "ばい", value: 35 },
          { label: "ね", value: 21 },
          { label: "たい", value: 17 },
          { label: "そのほか", value: 17, dim: true },
          { label: "と", value: 6 },
          { label: "よ・な・ぞ", value: 6 },
        ]}
        max={35}
        unit="文"
        ariaLabel="辞典の熊本弁102文の文の終わり。ばいが35、ねが21、たいが17、そのほかが17、とが6、よ・な・ぞが6"
        caption="熊本弁102文の文の終わり（2026年12月1日）"
      />
      <P>
        <strong>「ばい」と「たい」を合わせると52文で、102文の約5割です。</strong>
        「〜ね」の21文は、「かね」「んね」「せんね」など、いくつかの形が混ざっていて、語尾の1つの形ではありません。
      </P>

      <H2 id="s2">「ばい」と「たい」を、例文で並べる</H2>
      <P>
        Wikipedia「熊本弁」は、「〜ばい」を、標準語の「〜ぞ」「〜だぞ」にあたる男性的な言葉と書いています。
        「〜たい」は、「よかたい」の形で使われ、「よかばい」とは、ニュアンスがやや異なると書いています。
        どちらも確定的な法則ではなく、「ばい」を女性が使う場面もときおりある、とも書かれています。
      </P>
      <SentenceList
        caption="辞典の例文から（「ばい」「たい」の文）"
        items={[
          { s: "こん馬刺しはうまかばい。", note: "「ばい」で終わる文。うまか＝おいしい" },
          { s: "雨なら中止でもしょんなかたい。", note: "「たい」で終わる文。しょんなか＝仕方がない" },
          { s: "行きたかばってん、明日は仕事たい。", note: "「ばってん」と「たい」が1文に入る例" },
        ]}
      />
      <P>
        Wikipedia の説明では、2つの違いは「ニュアンス」です。
        辞典も、使い分けの規則は書いていません。
        <strong>辞典から言えるのは、例文では「ばい」が「たい」の約2倍あることまでです。</strong>
      </P>

      <H2 id="s3">「けん」「ばってん」「よる」「と」</H2>
      <P>
        文の終わり以外にも、熊本弁の例文に出る形があります。
        Wikipedia の説明と、辞典の例文の数を並べました。
      </P>
      <ArticleTable
        caption="熊本弁の形と、Wikipedia の説明・辞典の例文の数（Wikipedia は2026年12月1日に読んだ）"
        heads={["形", "Wikipedia の説明", "辞典の例文"]}
        rows={[
          ["〜けん", "順接「〜だから」を表す接続助詞", "14文に出る（寒かけん／だけん など）"],
          ["〜ばってん", "逆接「しかし」などの接続助詞", "1文（行きたかばってん…）"],
          ["〜よる", "「〜している」の進行形", "6文（なんばしよっと？ など）"],
          ["〜と", "準体言の「の」にあたる（食べんと？）", "6文（しきると？ など）"],
          ["〜ごたる", "「〜の様だ」「〜したい」の2つの意味", "1文（春んごたる）"],
          ["〜か（形容詞）", "標準語の「〜い」を「〜か」で結ぶ（大きか）", "見出し語102語のうち21語が「か」で終わる"],
        ]}
      />
      <P>
        「か」で終わる見出し語21語には、「せからしか」「むぞらしか」「うつくしか」などがあります。
        「ばってん」は、見出し語としても1語載っています。
        九州の方言の分かれ方は、
        <Link href="/blog/kyushu-hogen-gradation" className={LINK}>九州弁を3区画で読んだ記事</Link>
        にあります。
      </P>

      <H2 id="s4">気質を表す3語は、Wikipedia とも合う</H2>
      <P>
        熊本弁には、人の気質を表す語があります。
        辞典の3語は、Wikipedia の説明と合いました。
      </P>
      <ArticleTable
        caption="辞典の熊本弁と、Wikipedia の記述（Wikipedia は2026年12月1日に読んだ）"
        heads={["語", "辞典の語釈・例文", "Wikipedia の記述"]}
        rows={[
          ["もっこす", "頑固者／うちの親父は肥後もっこすたい。", "頑固者、偏屈者の意味。県民性を語るときに出る言葉"],
          ["わさもん", "新しもの好き／彼はわさもんだけん…", "新しいものが好きな人の意（早生者）"],
          ["いひゅうもん", "変わり者／あん人はいひゅうもんばい。", "変わった（ことをする）人、個性や我の強い人の意（異風者）"],
        ]}
      />
      <P>
        3語とも、語釈は Wikipedia と同じ方向です。
        Wikipedia には、3語の使われ方の数字は書かれていません。
        辞典の例文も、1語1文なので、どの語が多く使われるかは分かりません。
      </P>

      <H2 id="s5">博多弁・長崎弁と、重なる語</H2>
      <P>
        辞典の見出し語を、ほかの34方言と照らしました。
        熊本弁102語のうち、同じ見出しがほかの方言にもある語は、28語（27.5％）です。
        いちばん多く重なるのは、同じ九州の博多弁でした。
      </P>
      <ArticleTable
        caption="辞典の熊本弁と、同じ見出しがある九州の方言（2026年12月1日・自社集計）"
        heads={["方言", "語数", "語"]}
        rows={[
          ["博多弁", "16", "いっちょん・がまだす・せからしか・なおす・ぬっか・ほんなこつ・しょんなか・こすか・ぐぜる・のさん・くらす・ばってん・はらかく・ふうたんぬるか・きびる・ふとか"],
          ["長崎弁", "7", "こすか・うっちょく・くらす・さるく・ばってん・つ・はらかく"],
          ["大分弁", "3", "なおす・あゆる・あど"],
        ]}
      />
      <P>
        「なおす」（片付ける）は、京都・大阪・神戸・山口・博多・大分にもある見出しです。
        <strong>九州の中でも、博多弁との重なりが多いことが、見出し語から分かります。</strong>
      </P>
      <P>
        「ばさろ」「ぐっさり」など、熊本弁の「たくさん」は、
        <Link href="/blog/takusan-hogen-yoke-ippe-etto" className={LINK}>「たくさん」の方言を辞典39語で数えた記事</Link>
        にあります。
        「たいぎゃ」を含む、「とても」の方言は、
        <Link href="/blog/tottemo-hogen-henkan" className={LINK}>「とても」を35方言で数えた記事</Link>
        にまとめています。
      </P>
      <P>
        同じ九州の博多弁の語尾は
        <Link href="/blog/hakata-ben-bai-tai-to-tchan" className={LINK}>博多弁の語尾を辞典99文で数えた記事</Link>
        に、「ばい」「たい」が大分弁にあるかどうかは
        <Link href="/blog/oita-ben-bai-tai-nai-shikoku" className={LINK}>大分弁の記事</Link>
        にあります。
      </P>

      <H2 id="s6">変換ツールで、語尾はどう変わるか</H2>
      <P>
        方言ラボの変換ツールで、この記事の語と文を入れました（2026年12月1日・ツールと同じ関数で実行）。
      </P>
      <ArticleTable
        caption="入れた語・文と、変換ツールの出力（2026年12月1日・方言ラボ自社実測）"
        heads={["向き", "入れた語・文", "出力"]}
        rows={[
          ["標準語→熊本弁", "とても", "たいぎゃ"],
          ["標準語→熊本弁", "うるさい", "せからしか"],
          ["標準語→熊本弁", "全然", "いっちょん"],
          ["標準語→熊本弁", "かわいい", "かわいい（変わらない）"],
          ["熊本弁→標準語", "この問題、いっちょんわからん。", "この問題、全然わからん。"],
          ["熊本弁→標準語", "こん馬刺しはうまかばい。", "こん馬刺しはうまかばい。（変わらない）"],
          ["熊本弁→標準語", "雨なら中止でもしょんなかたい。", "雨なら中止でも仕方がないたい。"],
          ["熊本弁→標準語", "行きたかばってん、明日は仕事たい。", "行きたかだけど、明日は仕事たい。"],
          ["熊本弁→標準語", "うちの親父は肥後もっこすたい。", "うちの親父は肥後頑固者たい。"],
        ]}
      />
      <P>
        <strong>語は直りますが、「ばい」「たい」と、「か」で終わる形容詞は直りません。</strong>
        「うまかばい」は、まるごと残りました。
        「かわいい」は、標準語から熊本弁へ変わりません。辞典に「かわいい」の見出しがないためです。
      </P>
      <P>
        同じ限界は、
        <Link href="/blog/hogen-henkan-kawaranai" className={LINK}>方言変換で文が変わらない理由を数えた記事</Link>
        にまとめています。
      </P>

      <H2 id="sx">日常でよく使う語を、辞典で引く</H2>
      <P>
        「ありがとう」「とても」「だめ」「疲れた」。
        熊本弁で、この種の言葉をすぐ知りたい人向けに、辞典の見出し語から7語を並べました（2026年12月26日・方言ラボの辞典）。
      </P>
      <CompactTable
        caption="熊本弁の日常語と、辞典の語釈・例文（2026年12月26日・方言ラボの辞典）"
        heads={["場面", "語", "辞典の語釈", "辞典の例文"]}
        rows={[
          ["本当に", "ほんなこつ", "本当・本当に・本当のこと", "そら、ほんなこつね？"],
          ["とても", "たいぎゃ", "とても、本当に", "今日はたいぎゃ暑かね。"],
          ["だめ", "あからん", "だめだ、ものにならない", "そぎゃんやり方じゃあからんたい。"],
          ["怖い", "えすか", "怖い", "夜ん墓場はえすかけん通りたくなか。"],
          ["仕方ない", "しょんなか", "仕方がない", "雨なら中止でもしょんなかたい。"],
          ["だけど", "ばってん", "だけど・しかし", "行きたかばってん、明日は仕事たい。"],
          ["かわいらしい", "むぞらしか", "かわいらしい", "あん子はむぞらしかねー。"],
        ]}
      />
      <P>
        <strong>つまずきやすい語：</strong>
        「なおす」は、辞典の語釈が「片付ける・しまう」です。「直す」の意味ではありません。「いっちょん」は「全然（〜ない）」で、後ろに打ち消しが付く言い方です。
      </P>
      <P>
        ここにない語は、
        <Link href="/translate/kumamoto" className={LINK}>熊本弁の変換ツール</Link>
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
        <li>辞典の熊本弁102文のうち、文末が「ばい」の文は35文、「たい」は17文、「〜ね」は21文。</li>
        <li>Wikipedia は、「ばい」を「ぞ」にあたる男性的な言葉と書く。辞典は、2つの使い分けを書いていない。</li>
        <li>もっこす・わさもん・いひゅうもんの3語は、Wikipedia の説明と合う。</li>
        <li>変換ツールは、語は直すが、「ばい」「たい」と「か」で終わる形容詞は残す。</li>
      </ul>
      <P>
        次にやることは、自分の使う語尾を「ばい」と「たい」で言い分けてみて、辞典の例文と並べることです。
      </P>
      <P>
        <Link href="/translate/kumamoto" className="inline-flex min-h-[48px] items-center text-sm font-bold text-primary-text underline underline-offset-2">
          → 熊本弁変換と、言葉一覧（意味・例文つき）
        </Link>
      </P>
      <P>
        <Link href="/quiz/kumamoto" className="inline-flex min-h-[48px] items-center text-sm font-bold text-primary-text underline underline-offset-2">
          → 熊本弁クイズ
        </Link>
      </P>

      <P>この記事の数字は、出どころで3つに分かれます。</P>
      <ul className="list-disc pl-6 mb-4 text-base leading-[1.95] space-y-2">
        <li>「ばい」「たい」「けん」「よる」「もっこす」などの説明：Wikipedia の記述です。引用元の原典は確認していません。</li>
        <li>辞典の語・文の数（102語・35文・16語・27.5％など）と、文末の分類：方言ラボの辞典を2026年12月1日に数えた自社集計です。</li>
        <li>変換ツールの結果：同日に自社のツールを実行した出力です。</li>
      </ul>
      <P>
        熊本の「もっこす」「にくじ」は<Link href="/blog/ganko-iji-waru-hogen-igosso-mokkosu-ikezu" className="text-primary-text underline underline-offset-2">「頑固者」「意地悪」の方言の記事</Link>で、「わるごろ」「のぼす」は<Link href="/blog/fuzakeru-hogen-ichibiru-hotaeru-chibakeru" className="text-primary-text underline underline-offset-2">「ふざける」「いたずらっ子」の方言の記事</Link>で数えています。
      </P>


      <P>
        文末の「ばい」「たい」を全国の方言と並べた数え方は、<Link href="/blog/gobi-bunmatsu-hogen-ichiran-bai-cha-do-ni" className="text-primary-text underline underline-offset-2">方言の語尾を辞典の例文3,368文で数えた記事</Link>にあります。「はいよ」（ください）は、<Link href="/blog/kudasai-hogen-kero-nanshou-tsukaasai-yanse" className="text-primary-text underline underline-offset-2">「〜してください」の方言の記事</Link>で他の地方と並べています。
      </P>

      <P>
        「はらかく」「おごる」（怒る）は、<Link href="/blog/haragatatsu-hogen-goseyakeru-gogawaku-gosha-gu" className="text-primary-text underline underline-offset-2">「腹が立つ・怒る」の方言の記事</Link>で、他の地方と並べています。
      </P>

      <P>
        熊本弁の「ぬっか」「ふとか」「こまか」は、<Link href="/blog/atatakai-hogen-nukui-nukutai-nukka" className="text-primary-text underline underline-offset-2">あたたかいの方言の記事</Link>と<Link href="/blog/ookii-chiisai-hogen-zunee-ikai-koma" className="text-primary-text underline underline-offset-2">大きい・小さいの方言の記事</Link>で、他の方言の語と並べています。
      </P>

      <P>
        熊本弁の「ひやか」（冷たい）は<Link href="/blog/tsumetai-hogen-shakkoi-hyakkoi-hiyakoi" className="text-primary-text underline underline-offset-2">冷たいの方言の記事</Link>、「しらごと」（嘘）は<Link href="/blog/uso-usotsuki-hogen-usokogi-oge-suragoto" className="text-primary-text underline underline-offset-2">嘘の方言の記事</Link>にあります。
      </P>

      <Note title="確かめたこと、確かめられていないこと">
        <ul className="list-disc pl-5 space-y-1.5">
          <li>
            確かめたこと：Wikipedia「熊本弁」の文法・語彙の節を、2026年12月1日に読みました。分類と集計は、同日の自社集計です。
          </li>
          <li>
            確かめられていないこと：「ばい」と「たい」の使い分け、「ね」の終わりの意味、各語の語源、県北・県南・天草での違い、若い世代での使われ方。
          </li>
          <li>
            見方の限界：辞典の例文は、1語に1文です。実際の会話で「ばい」「たい」がどれだけ使われるかを示す数字ではありません。
          </li>
        </ul>
        そのため、「熊本弁は〇割がこの語尾」とは書いていません。
      </Note>

      <Sources
        items={[
          {
            label: "Wikipedia「熊本弁」文法・語彙の節 2026年12月1日取得",
            url: "https://ja.wikipedia.org/wiki/熊本弁",
          },
          {
            label: "方言ラボ 変換ツールの実行結果・辞典の語の集計（2026年12月1日・自社実測）",
            url: "https://hogen.mainichi-lab.com/translate/kumamoto",
          },
        ]}
      />
    </ArticleShell>
  );
}
