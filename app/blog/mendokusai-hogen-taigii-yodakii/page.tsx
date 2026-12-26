import FaqLd from "@/components/FaqLd";
import type { Metadata } from "next";
import { ogMeta } from "@/lib/og";
import Link from "next/link";
import { ArticleShell, H2, P, Note, Sources } from "@/components/article";
import { getArticle } from "@/lib/articles";
import { ArticleToc } from "@/components/ArticleToc";
import { BarFig } from "@/components/BarFig";
import { ArticleTable, BigNums, SentenceList } from "@/components/ArticleBlocks";

const article = getArticle("mendokusai-hogen-taigii-yodakii")!;

export const metadata: Metadata = {
  title: `${article.title} | 方言ラボ`,
  description: article.description,
  alternates: { canonical: "https://hogen.mainichi-lab.com/blog/mendokusai-hogen-taigii-yodakii" },
  ...ogMeta({ title: `${article.title} | 方言ラボ`, description: article.description, path: "/blog/mendokusai-hogen-taigii-yodakii", type: "article", image: { path: "/og/blog-mendokusai-hogen-taigii-yodakii.jpg", alt: "面倒くさいの方言の分かれ方" } }),
};

const LINK = "text-primary-text underline underline-offset-2";

const FAQ: { q: string; a: string }[] = [
  {
    q: "「たいぎい」は、疲れたの意味ですか？面倒くさいの意味ですか？",
    a: "辞典では、広島・山口・伊予の「たいぎい」は「面倒くさい・だるい」、讃岐は「面倒くさい・億劫だ」、鳥取は「面倒だ・おっくうだ」です。Wikipedia「岡山弁」は、「たいぎい」を面倒くさいと書き、転じて疲れたときも使うと書いています。",
  },
  {
    q: "「よだきい」は、体がだるいという意味ですか？",
    a: "辞典の大分弁は、「面倒くさい、だるい」です。Wikipedia「宮崎弁」は、「よだきい」を、面倒くさいという意味合いでだるいと書き、病気など身体に起因するだるさではないと書いています。",
  },
  {
    q: "「たいぎ」は、北海道でも使いますか？",
    a: "Wikipedia「北海道方言」は、「たいぎ（だ）」を、おっくうだ・面倒だ・だるい・大層なことだ、の意味で書き、古くからある言葉で、共通語ではあまり使われなくなった一方、北海道でよく使われると書いています。中国地方にも似た表現があると書いています。",
  },
];

export default function Page() {
  return (
    <ArticleShell article={article}>
      <FaqLd faq={FAQ} />
      <P>
        <strong>先に結論です。</strong>
        <strong>
          辞典の語釈に「面倒」が入る語は、12の方言に15語ありました。辞典の「たいぎい」は鳥取・広島・山口・讃岐・伊予の5方言で、すべて中国・四国です。例文15文のうち9文は、雨の日の話でした。
        </strong>
      </P>
      <BigNums
        caption="方言ラボの辞典（3,368語）を、2026年11月30日に数えた自社集計です。"
        items={[
          { n: "15", unit: "語", label: "語釈に「面倒」が入る語" },
          { n: "5", unit: "方言", label: "辞典に「たいぎい」がある方言（すべて中国・四国）" },
          { n: "9", unit: "文", label: "例文15文のうち、雨の日の文" },
        ]}
      />
      <P>
        「雨の日に出かけるのは、たいぎいなあ」。
        辞典の「たいぎい」は、面倒くさいの意味にも、だるいの意味にも載っています。
        この記事では、「面倒くさい」の方言を、辞典で数えました。
      </P>

      <ArticleToc items={[
        { id: "s1", label: "辞典の15語を、形で分ける" },
        { id: "s2", label: "「たいぎい」は中国・四国に固まる" },
        { id: "s3", label: "例文15文のうち9文が「雨」" },
        { id: "s4", label: "辞典に見出しがない方言を、Wikipedia で確かめる" },
        { id: "s5", label: "変換ツールに入れると、どう変わるか" },
        { id: "s6", label: "よくある質問" },
        { id: "s7", label: "まとめ" },
      ]} />

      <H2 id="s1">辞典の15語を、形で分ける</H2>
      <P>
        語釈に「面倒」が入る15語を、語の形で分けました。
        「たいぎい」が5語で、いちばん多くなります。
      </P>
      <ArticleTable
        caption="辞典の語釈に「面倒」が入る15語と、使う方言（2026年11月30日・自社集計）"
        heads={["語の形", "語数", "語（方言）"]}
        rows={[
          ["たいぎい", "5", "鳥取・広島・山口・讃岐・伊予"],
          ["せんない", "2", "広島・山口"],
          ["おっこ・おっこう（形が近い語）", "2", "おっこ（信州）・おっこう（土佐）。同じ語源かどうかは確かめていません"],
          ["1方言だけの語", "6", "たいそう（阿波）・やねこい（鳥取）・よだきい（大分）・やぜか（長崎）・てそか（鹿児島）・うざくらしい（金沢）"],
        ]}
      />
      <BarFig
        items={[
          { label: "たいぎい", value: 5 },
          { label: "せんない", value: 2 },
          { label: "おっこ・おっこう", value: 2 },
          { label: "1方言だけの語", value: 6 },
        ]}
        max={6}
        unit="語"
        ariaLabel="辞典の「面倒」にあたる15語を形で分けた語数。たいぎい5、せんない2、おっこ・おっこう2、1方言だけの語6"
        caption="「面倒」の15語を、語の形で分けた語数（2026年11月30日）"
      />
      <P>
        <strong>15語のうち10語は、鳥取・広島・山口と四国4方言の、中国・四国の語でした。</strong>
        残りは、九州の3方言（大分・長崎・鹿児島）と、金沢・信州の2方言です。
        北海道・東北、関東、近畿に、「面倒」の語釈を持つ語は、ありません。
      </P>

      <H2 id="s2">「たいぎい」は中国・四国に固まる</H2>
      <P>
        「たいぎい」は、鳥取・広島・山口の中国地方と、讃岐・伊予の四国にあります。
        同じ「たいぎい」でも、辞典の語釈は、少しずつ違います。
      </P>
      <ArticleTable
        caption="辞典の「たいぎい」の語釈と例文（2026年11月30日）"
        heads={["方言", "語釈", "例文"]}
        rows={[
          ["鳥取弁", "面倒だ、おっくうだ", "雨の中出かけるのはたいぎいなあ。"],
          ["広島弁", "面倒くさい・だるい", "夜勤明けじゃけえ、たいぎいわ〜。"],
          ["山口弁", "面倒くさい、だるい", "雨の日の買い物はたいぎいのう。"],
          ["讃岐弁", "面倒くさい・億劫だ", "雨やし、出かけるんたいぎいわあ。"],
          ["伊予弁", "面倒くさい・だるい", "雨やけん、外出るのたいぎいわい。"],
        ]}
      />
      <P>
        語釈に「だるい」が入るのは、広島・山口・伊予の3方言です。
        鳥取は「おっくうだ」、讃岐は「億劫だ」で、体のだるさには触れていません。
        診断フレーズの「疲れた」も、広島は「たいぎいわ〜」、伊予は「たいぎいわい」です。
      </P>
      <P>
        「せんない」は、広島と山口にあります。
        広島弁は「面倒だ、つらい」、山口弁は「つらい、面倒くさい」で、語釈の順番が逆になっています。
        広島弁と山口弁の語は、
        <Link href="/blog/yamaguchi-ben-buchi-cha-chotoru" className={LINK}>山口弁と広島弁の違いを数えた記事</Link>
        にもあります。
      </P>

      <H2 id="s3">例文15文のうち9文が「雨」</H2>
      <P>
        辞典の15語の例文を読むと、<strong>9文が、雨の日の話でした。</strong>
        辞典全体では、3,368語の例文のうち、「雨」が入る文は70文です。
      </P>
      <BigNums
        caption="例文に「雨」が入る割合（辞典・2026年11月30日・自社集計。辞典全体には、左の15語の例文も含みます）"
        items={[
          { n: "60", unit: "%", label: "「面倒」の15語の例文（9文）" },
          { n: "2", unit: "%", label: "辞典全体3,368語の例文（70文）" },
        ]}
      />
      <SentenceList
        caption="辞典の例文から（雨の日の「面倒」の文）"
        items={[
          { s: "雨やし、出かけるんたいぎいわあ。", note: "讃岐弁。「たいぎい」は面倒くさい・億劫だ" },
          { s: "雨ん日の買いもんはてそかー。", note: "鹿児島弁。「てそか」は面倒くさい" },
          { s: "雨の日の草引きはおっこうなことよ。", note: "土佐弁。「おっこう」は面倒、大ごと" },
        ]}
      />
      <P>
        これは、辞典の例文を作るときに、「雨の日に出かけるのが面倒」という場面を選びやすかったことを示すだけです。
        実際に、雨の日に使うことが多いという意味では、ありません。
      </P>

      <H2 id="s4">辞典に見出しがない方言を、Wikipedia で確かめる</H2>
      <P>
        辞典に「面倒」の見出しがない方言のうち、Wikipedia に載っている方言を並べました。
      </P>
      <ArticleTable
        caption="辞典に「面倒」の見出しがない方言と、Wikipedia の記述（2026年11月30日取得）"
        heads={["方言", "Wikipedia の語", "書いてあること"]}
        rows={[
          ["岡山弁", "たいぎい・たいぎな", "面倒くさい。転じて疲れたときも使う。古語の「大儀」が転じたもの"],
          ["北海道方言", "たいぎ（だ）", "おっくうだ、面倒だ、だるい、大層なことだ。中国地方にも似た表現がある"],
          ["宮崎弁", "よだきい", "面倒くさいという意味合いでだるい。古語の「よだけし」の変形か。熊本の阿蘇地方、大分県、福岡県の豊前でも使うと書いている"],
          ["富山弁", "だやい", "だるい・かったるい・面倒くさい。身体的にも精神的にも使う（辞典の語釈は「だるい・おっくうだ」）"],
        ]}
      />
      <P>
        <strong>「たいぎい」は、辞典に見出しがない岡山でも、Wikipedia に載っていました。</strong>
        鳥取・広島・山口・讃岐・伊予と合わせると、岡山を含む中国・四国の6方言に、同じ形があることになります。
        さらに、北海道にも「たいぎ（だ）」があります。辞典には見出しがありません。
      </P>
      <P>
        Wikipedia「北海道方言」は、この言葉を、古くからある言葉で、共通語ではあまり使われなくなったと書いています。
        北海道の語は、
        <Link href="/blog/hokkaido-ben-touhoku-hokuriku" className={LINK}>北海道弁を他の方言と照らして数えた記事</Link>
        でも、辞典の他の方言と並べています。
      </P>
      <P>
        宮崎弁の「よだきい」は、この記事の集計（35方言）には入っていません。
        九州の方言の区画は、
        <Link href="/blog/kyushu-hogen-gradation" className={LINK}>九州弁を3区画で読んだ記事</Link>
        にあります。宮崎の言葉を標準語の文に当てはめて見るなら、
        <Link href="/translate/miyazaki" className={LINK}>宮崎弁 変換</Link>
        が使えます。
      </P>

      <H2 id="s5">変換ツールに入れると、どう変わるか</H2>
      <P>
        方言ラボの変換ツールで、この記事の語を入れました（2026年11月30日・ツールと同じ関数で実行）。
      </P>
      <ArticleTable
        caption="入れた語・文と、変換ツールの出力（2026年11月30日・方言ラボ自社実測）"
        heads={["向き", "入れた語・文", "出力"]}
        rows={[
          ["標準語→広島弁", "面倒くさい", "たいぎい"],
          ["標準語→大分弁", "面倒くさい", "よだきい"],
          ["標準語→鹿児島弁", "面倒くさい", "てそか"],
          ["標準語→長崎弁", "面倒くさい", "やぜかくさい"],
          ["標準語→土佐弁", "面倒くさい", "おっこうくさい"],
          ["標準語→信州弁", "面倒くさい", "変わらない"],
          ["広島弁→標準語", "夜勤明けじゃけえ、たいぎいわ〜。", "夜勤明けじゃけえ、疲れた〜。"],
          ["大分弁→標準語", "洗濯物たたむん、よだきい〜。", "洗濯物たたむん、面倒くさい〜。"],
          ["土佐弁→標準語", "雨の日の草引きはおっこうなことよ。", "雨の日の草引きは面倒なことよ。"],
        ]}
      />
      <P>
        標準語から方言に直すと、広島・大分・鹿児島は、辞典の語に直ります。
        一方、<strong>長崎弁と土佐弁は、「面倒」だけが直って、「くさい」が語の後ろに残り、「やぜかくさい」「おっこうくさい」と出ます。</strong>
        「面倒」だけを入れると、長崎は「やぜか」、土佐は「おっこう」と直ります（同日に確認）。辞典の語釈が「うっとうしい・面倒」「面倒、大ごと」で、「面倒くさい」全体とは一致しないため、「くさい」が残るとみられます。
      </P>
      <P>
        広島弁の「たいぎい」は、標準語に直すと「疲れた」と出ます。
        辞典の語釈は「面倒くさい・だるい」ですが、診断フレーズの「疲れた」の答えが「たいぎいわ〜」なので、その形が一致して「疲れた」に直ったとみられます。
        同じ限界は、
        <Link href="/blog/hogen-henkan-kawaranai" className={LINK}>方言変換で文が変わらない理由を数えた記事</Link>
        にまとめています。
      </P>

      <H2>断られたのか、体調が悪いのかを見分ける</H2>
      <P>
        辞典の「たいぎい」「よだきい」は、「面倒くさい」と「だるい」の両方が語釈に入っています。誘いの返事で聞いたら、断りなのか、本当にしんどいのかを一言確かめると行き違いを防げます。
      </P>
      <P>
        聞き方は「また今度にする？」「体は大丈夫？」で十分です。仕事の返事としては軽く聞こえることがあるので、自分が使う場面は身内にとどめるのが無難です。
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
        <li>辞典の語釈に「面倒」が入る語は、12方言に15語。</li>
        <li>「たいぎい」は鳥取・広島・山口・讃岐・伊予の5方言。岡山と北海道は、Wikipedia に同じ形がある。</li>
        <li>例文15文のうち9文が雨の日の話。辞典全体では、「雨」が入る例文は2％。</li>
        <li>変換ツールは、「面倒くさい」全体ではなく、語釈が少し違う語では、「くさい」が残る例がある。</li>
      </ul>
      <P>
        次にやることは、自分の出身地の「面倒くさい」を、言葉一覧で引いて、例文も一緒に読むことです。
      </P>
      <P>
        <Link href="/translate/sanuki" className="inline-flex min-h-[48px] items-center text-sm font-bold text-primary-text underline underline-offset-2">
          → 讃岐弁変換と、言葉一覧（意味・例文つき）
        </Link>
      </P>
      <P>
        <Link href="/translate/iyo" className="inline-flex min-h-[48px] items-center text-sm font-bold text-primary-text underline underline-offset-2">
          → 伊予弁変換と、言葉一覧
        </Link>
      </P>
      <P>
        <Link href="/shindan" className="inline-flex min-h-[48px] items-center text-sm font-bold text-primary-text underline underline-offset-2">
          → 方言タイプ診断
        </Link>
      </P>

      <P>この記事の数字は、出どころで3つに分かれます。</P>
      <ul className="list-disc pl-6 mb-4 text-base leading-[1.95] space-y-2">
        <li>「たいぎい」「よだきい」「たいぎ」「だやい」の説明：Wikipedia の記述です。引用元の原典は確認していません。</li>
        <li>辞典の語の数（15語・12方言など）と、例文に「雨」が入る数：方言ラボの辞典を2026年11月30日に数えた自社集計です。</li>
        <li>変換ツールの結果：同日に自社のツールを実行した出力です。</li>
      </ul>

      <Note title="確かめたこと、確かめられていないこと">
        <ul className="list-disc pl-5 space-y-1.5">
          <li>
            確かめたこと：Wikipedia「北海道方言」「岡山弁」「宮崎弁」「富山弁」「広島弁」「山口弁」の該当部分を、2026年11月30日に読みました。分類と集計は、同日の自社集計です。
          </li>
          <li>
            確かめられていないこと：「たいぎい」「よだきい」の語源のつながり、「大儀」「よだけし」と各語の関係、使う世代、辞典に見出しがない方言での使われ方。
          </li>
          <li>
            見方の限界：辞典は、方言ごとに載せた語が違い、例文も、作られた場面の偏りがあります。「たいぎいは中国・四国だけの言葉」とは言えません（北海道にも、Wikipedia の記述があります）。
          </li>
        </ul>
        そのため、「たいぎいの地域はここまで」と線を引く形では書いていません。
      </Note>

      <P>
        面倒ではなく「恥ずかしい」の意味の「めんどしい」は、
        <Link href="/blog/hazukashii-hogen-shoshi-mendoshii-megose" className="text-primary-text underline underline-offset-2">「恥ずかしい」の方言を辞典19語で数えた記事</Link>
        にあります。
      </P>

      <Sources
        items={[
          {
            label: "Wikipedia「北海道方言」語彙の節（「たいぎ（だ）」の記述） 2026年11月30日取得",
            url: "https://ja.wikipedia.org/wiki/北海道方言",
          },
          {
            label: "Wikipedia「岡山弁」語彙の節（「たいぎい」の記述） 2026年11月30日取得",
            url: "https://ja.wikipedia.org/wiki/岡山弁",
          },
          {
            label: "Wikipedia「宮崎弁」「富山弁」語彙の節（「よだきい」「だやい」の記述） 2026年11月30日取得",
            url: "https://ja.wikipedia.org/wiki/宮崎弁",
          },
          {
            label: "方言ラボ 変換ツールの実行結果・診断フレーズ・辞典の語の集計（2026年11月30日・自社実測）",
            url: "https://hogen.mainichi-lab.com/translate",
          },
        ]}
      />
    </ArticleShell>
  );
}
