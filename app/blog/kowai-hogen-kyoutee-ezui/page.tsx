import FaqLd from "@/components/FaqLd";
import type { Metadata } from "next";
import { ogMeta } from "@/lib/og";
import Link from "next/link";
import { ArticleShell, H2, P, Note, Sources } from "@/components/article";
import { getArticle } from "@/lib/articles";
import { ArticleToc } from "@/components/ArticleToc";
import { BarFig } from "@/components/BarFig";
import { ArticleTable, BigNums, SentenceList } from "@/components/ArticleBlocks";

const article = getArticle("kowai-hogen-kyoutee-ezui")!;

export const metadata: Metadata = {
  title: `${article.title} | 方言ラボ`,
  description: article.description,
  alternates: { canonical: "https://hogen.mainichi-lab.com/blog/kowai-hogen-kyoutee-ezui" },
  ...ogMeta({ title: `${article.title} | 方言ラボ`, description: article.description, path: "/blog/kowai-hogen-kyoutee-ezui", type: "article", image: { path: "/og/blog-kowai-hogen-kyoutee-ezui.jpg", alt: "怖いの方言の分かれ方" } }),
};

const LINK = "text-primary-text underline underline-offset-2";

const FAQ: { q: string; a: string }[] = [
  {
    q: "「えずい」は、怖いの意味ですか？",
    a: "辞典では、博多弁・土佐弁・長崎弁の「えずい・えずか」が「怖い・恐ろしい」の語釈です。ところが、Wikipedia「広島弁」は、「えずい」を「賢い」の意味（西部）と書いています。同じ形で、意味がまったく違う例です。",
  },
  {
    q: "「おぞい」は、怖いの意味ですか？",
    a: "辞典の出雲弁の「おぞい」は「恐ろしい、こわい」で、Wikipedia「大分弁」も「おぞい」を「怖い」と書いています。一方、Wikipedia「飛騨弁」は「おぞい」を「粗悪な。おんぼろな。汚い」、「静岡弁」は「（品質が）悪い、古い」と書いています。方言によって意味が変わります。",
  },
  {
    q: "東北では、怖いを何と言いますか？",
    a: "辞典では、秋田弁の「おっこね」、仙台弁の「おっかね」の2語です。Wikipedia「北海道方言」は、北海道の「こわい」は疲れたの意味で、恐怖には「おっかない」を使うと書いています。",
  },
];

export default function Page() {
  return (
    <ArticleShell article={article}>
      <FaqLd faq={FAQ} />
      <P>
        <strong>先に結論です。</strong>
        <strong>
          辞典で、語釈に「怖い」「恐ろしい」が入る語は、17の方言に21語ありました。形で分けると、「きょうてー」系が5方言、「えずい」系が4方言で、地域がある程度まとまります。
        </strong>
      </P>
      <BigNums
        caption="方言ラボの辞典（3,368語）を、2026年11月29日に数えた自社集計です。"
        items={[
          { n: "21", unit: "語", label: "「怖い」にあたる語" },
          { n: "17", unit: "方言", label: "その語を持つ方言" },
          { n: "5", unit: "系統", label: "形で分けたグループ" },
        ]}
      />
      <P>
        夜道は「こわい」。
        でも、その「こわい」は、地域によってまったく別の言葉になります。
        この記事では、辞典の語を数えて、形ごとの地図にしました。
      </P>

      <ArticleToc items={[
        { id: "s1", label: "21語を、5つの形に分ける" },
        { id: "s2", label: "「きょうてー」は、山陰・山陽・讃岐" },
        { id: "s3", label: "「えずい」は、九州と土佐" },
        { id: "s4", label: "「おそがい」「おとろしい」「おっかね」の仲間" },
        { id: "s5", label: "同じ形で、意味が違う「えずい」「おぞい」" },
        { id: "s6", label: "変換ツールに入れると、どう変わるか" },
        { id: "s7", label: "よくある質問" },
        { id: "needs", label: "気味が悪いの語（辞典）" },
        { id: "s8", label: "まとめ" },
      ]} />

      <H2 id="s1">21語を、5つの形に分ける</H2>
      <P>
        語釈に「怖い」「恐ろしい」「おっかない」が入る語を、語の形で分けました。
        1つの方言に2語ある場合は、別々に数えています。
      </P>
      <ArticleTable
        caption="辞典の「怖い」にあたる語の形（21語・2026年11月29日・自社集計）"
        heads={["形", "語数", "方言と語"]}
        rows={[
          ["おそがい・おぞい・おじい系", "6", "名古屋 おそがい／飛騨 おすない・おそがい／静岡 おそんガい／出雲 おぞい／大分 おじい"],
          ["きょうてー系", "5", "鳥取 きょてー／出雲 きょーとい／岡山 きょうてー／広島 きょーとい／讃岐 きょとい"],
          ["えずい系", "4", "土佐 えずい／博多 えずい／熊本 えすか／長崎 えずか"],
          ["おとろしい系", "4", "富山 おっとろしい／和歌山 おとろしい／鳥取 あっとろし／長崎 おとろしか"],
          ["おっかね系", "2", "秋田 おっこね／仙台 おっかね"],
        ]}
      />
      <BarFig
        items={[
          { label: "おそがい・おぞい・おじい系", value: 6 },
          { label: "きょうてー系", value: 5 },
          { label: "えずい系", value: 4 },
          { label: "おとろしい系", value: 4 },
          { label: "おっかね系", value: 2 },
        ]}
        max={6}
        unit="語"
        ariaLabel="辞典の怖いにあたる語を形で分けた語数。おそがい・おぞい・おじい系6、きょうてー系5、えずい系4、おとろしい系4、おっかね系2"
        caption="辞典の「怖い」にあたる語の形別の語数（2026年11月29日・自社集計）"
      />
      <P>
        <strong>辞典の21語のうち、共通語の「こわい」と同じ見出しの語は、1つもありません。</strong>
        辞典で見出しが「こわい」の語は、疲れたや固いの意味になる方言にあります。
        その話は、
        <Link href="/blog/tsukareta-hogen-erai-kowai" className={LINK}>「疲れた」の方言を数えた記事</Link>
        にあります。
      </P>

      <H2 id="s2">「きょうてー」は、山陰・山陽・讃岐</H2>
      <P>
        「きょうてー」の仲間は、鳥取・出雲・岡山・広島・讃岐の5方言にあります。
        中国地方の4方言と、四国の讃岐です。
      </P>
      <SentenceList
        caption="辞典の例文から（「きょうてー」の仲間）"
        items={[
          { s: "夜のあの道はきょうてーけえ通らんのじゃ。", note: "岡山弁。「きょうてー」は、怖い・恐ろしい" },
          { s: "夜のトンネルはきょーといのう。", note: "広島弁。「きょーとい」は、恐ろしい、こわい" },
          { s: "そげなきょてー話、もうせんといて。", note: "鳥取弁。「きょてー」は、恐ろしい" },
        ]}
      />
      <P>
        Wikipedia「岡山弁」は、「きょーとい（きょーてー）」を「恐い。恐ろしい」の意味で、古語「気疎し（けうとし）」が変化したものと書いています。
        <strong>同じ形の語が、山陰と山陽にまたがって、中国地方の4方言に出てきます。</strong>
        岡山弁の全体は、
        <Link href="/blog/okayama-bizen-bitchu-mimasaka" className={LINK}>岡山弁の備前・備中・美作を調べた記事</Link>
        で読めます。
      </P>

      <H2 id="s3">「えずい」は、九州と土佐</H2>
      <P>
        「えずい」の仲間は、博多・長崎・熊本・土佐の4方言です。
        九州の3方言と、四国の土佐にあります。
      </P>
      <ArticleTable
        caption="辞典の「えずい」の仲間と、Wikipedia の説明（2026年11月29日）"
        heads={["方言", "語", "辞典の語釈", "Wikipedia の説明"]}
        rows={[
          ["博多弁", "えずい", "怖い", "―"],
          ["長崎弁", "えずか", "怖い", "―"],
          ["熊本弁", "えすか", "怖い", "荒尾・玉名で用いられ、熊本市内ではあまり使われない。佐賀弁にも見られる"],
          ["土佐弁", "えずい", "ひどい、恐ろしい", "―"],
        ]}
      />
      <P>
        熊本の「えすか」は、Wikipedia「熊本弁」によると、荒尾・玉名で使い、熊本市内ではあまり使わない語です。
        辞典の熊本弁の語は、熊本県の中の地域までは分かりません。
        <strong>同じ辞典の1語でも、県の全体で使うとは限りません。</strong>
      </P>

      <H2 id="s4">「おそがい」「おとろしい」「おっかね」の仲間</H2>
      <P>
        「おそがい」の仲間は、名古屋・飛騨・静岡・出雲・大分にあります。
        東海に3方言、出雲と大分に1つずつです。
        「おとろしい」の仲間は、富山・和歌山・鳥取・長崎の4方言にあります。
      </P>
      <ArticleTable
        caption="辞典の、そのほかの形の語（2026年11月29日）"
        heads={["方言", "語", "辞典の語釈"]}
        rows={[
          ["名古屋弁", "おそがい", "怖い"],
          ["飛騨弁", "おすない・おそがい", "怖い、恐ろしい／恐ろしい、危ない"],
          ["静岡弁", "おそんガい", "恐ろしい、怖い"],
          ["大分弁", "おじい", "怖い"],
          ["富山弁", "おっとろしい", "驚いた・恐ろしい"],
          ["和歌山弁", "おとろしい", "恐ろしい"],
          ["秋田弁", "おっこね", "怖い、おっかない"],
          ["仙台弁", "おっかね", "怖い"],
        ]}
      />
      <P>
        Wikipedia「名古屋弁」は、「独りでは怖い」を、「独りだおそがい」ではなく「独りだとおそがい」と言う例を挙げています。
        Wikipedia「仙台弁」は、「おっかない」を「こわい、おそろしい」の意味とし、「ここ、おっかねえなや」を例に書いています。
      </P>

      <H2 id="s5">同じ形で、意味が違う「えずい」「おぞい」</H2>
      <P>
        <strong>同じ形の語でも、方言が変わると、「怖い」ではなくなります。</strong>
        辞典と Wikipedia を並べると、次のとおりです。
      </P>
      <ArticleTable
        caption="同じ形で意味が違う語（辞典と Wikipedia・2026年11月29日）"
        heads={["形", "怖いの意味", "別の意味"]}
        rows={[
          ["えずい", "博多・長崎・土佐（辞典）", "広島：賢い（Wikipedia「広島弁」・西部）"],
          ["おぞい", "出雲（辞典）・大分（Wikipedia）", "飛騨：粗悪な、おんぼろな（Wikipedia）／静岡：品質が悪い、古い（Wikipedia）"],
          ["こわい", "（共通語）", "北海道・東北・茨城：疲れた（辞典）／信州・山口：固い（辞典）"],
        ]}
      />
      <P>
        旅先で「おぞい」と言われて、怖がると、飛騨や静岡では「古い、悪い」の意味かもしれません。
        同じ形の語は、
        <Link href="/blog/onaji-kotoba-imi-chigau" className={LINK}>同じ言葉なのに意味がちがう方言をまとめた記事</Link>
        でも読めます。
      </P>

      <H2 id="s6">変換ツールに入れると、どう変わるか</H2>
      <P>
        方言ラボの変換ツールで、標準語の「怖い」「恐ろしい」を入れました（2026年11月29日・ツールと同じ関数で実行）。
      </P>
      <ArticleTable
        caption="標準語を入れた時の、方言への変換結果（2026年11月29日・方言ラボ自社実測。「―」は、その語を入れていない）"
        heads={["方言", "「怖い」を入れた時", "「恐ろしい」を入れた時"]}
        rows={[
          ["秋田弁", "おっこね", "―"],
          ["名古屋弁", "おそがい", "―"],
          ["岡山弁", "きょうてー", "―"],
          ["熊本弁", "えすか", "―"],
          ["広島弁", "変わらない", "きょーとい"],
          ["鳥取弁", "変わらない", "きょてー"],
          ["土佐弁", "変わらない", "えずい"],
          ["和歌山弁", "変わらない", "おとろしい"],
          ["長崎弁", "えずか", "おとろしか"],
          ["飛騨弁・静岡弁", "おすない・おそんガい", "おすない・おそんガい"],
        ]}
      />
      <P>
        <strong>広島・鳥取・土佐・和歌山では、「怖い」と入れると変わらず、「恐ろしい」と入れると直ります。</strong>
        辞典の語釈が「恐ろしい」の方言は、標準語側も「恐ろしい」と入れないと、語に当たらないためです。
        辞典で確かめた範囲では、「怖い」か「恐ろしい」のどちらかを入れると、直ります。
      </P>
      <P>
        逆向きでも、「岡山弁の「きょうてー」→怖い」「鳥取弁の「きょてー」→恐ろしい」のように、辞典の語釈の言葉にそろって直ります。
        出雲弁の「きょーとうて」のような活用した形は、変換ツールでは確かめていません。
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

      <H2 id="needs">「気味が悪い」は、怖いとは別の語で引く</H2>
      <P>
        怖いとは別に、気味が悪い・薄気味悪いにあたる語が辞典にあります。同じ字でも、方言によって意味が違う語を、4語並べました。
      </P>
      <ArticleTable
        caption="気味が悪い・ひどいの語（2026年12月27日・方言ラボの辞典）"
        heads={["場面", "語（方言）", "辞典の語釈", "辞典の例文"]}
        rows={[
          ["気味が悪い", "いびしー（広島弁）", "気味が悪い", "夜の墓場はいびしーけえ、よう行かん。"],
          ["気味が悪い・醜い", "いびしい（大分弁）", "気味が悪い、醜い", "夜の山道はいびしいのう。"],
          ["汚い・見苦しい", "いびしい（山口弁）", "汚い、見苦しい", "泥だらけでいびしいけぇ、先に風呂へ入りんさい。"],
          ["気味が悪い・ひどい", "うだでー（福島弁）", "気味が悪い・ひどい", "夜の墓場はうだでーがら通んな。"],
        ]}
      />
      <P>
        <strong>つまずきやすい語：</strong>
        <strong>「いびしい」は、同じ字でも方言で意味が違います。</strong>広島と大分では「気味が悪い」の仲間（大分は「醜い」も）で、山口では「汚い、見苦しい」です。辞典の語釈には、どれも「怖い」が入っていません。福島の「うだでー」は、辞典では「気味が悪い・ひどい」で、「怖い」の語釈はありません（例文は「夜の墓場」）。
      </P>

      <H2 id="s8">まとめ：次にやること</H2>
      <ul className="list-disc pl-6 mb-4 text-base leading-[1.95] space-y-2">
        <li>辞典の「怖い」にあたる語は、17方言に21語。形は5つ。</li>
        <li>「きょうてー」系は鳥取・出雲・岡山・広島・讃岐、「えずい」系は博多・長崎・熊本・土佐。</li>
        <li>「えずい」は広島で賢い、「おぞい」は飛騨・静岡で粗悪な、の意味。同じ形でも怖いとは限らない。</li>
        <li>変換ツールは、広島・鳥取・土佐・和歌山で、「怖い」では直らず「恐ろしい」で直る。</li>
      </ul>
      <P>
        次にやることは、自分の出身地の「怖い」を、言葉一覧で引いて、例文も読むことです。
      </P>
      <P>
        <Link href="/translate/okayama" className="inline-flex min-h-[48px] items-center text-sm font-bold text-primary-text underline underline-offset-2">
          → 岡山弁変換と、言葉一覧（意味・例文つき）
        </Link>
      </P>
      <P>
        <Link href="/translate/nagasaki" className="inline-flex min-h-[48px] items-center text-sm font-bold text-primary-text underline underline-offset-2">
          → 長崎弁変換と、言葉一覧
        </Link>
      </P>
      <P>
        <Link href="/translate/sendai" className="inline-flex min-h-[48px] items-center text-sm font-bold text-primary-text underline underline-offset-2">
          → 仙台弁変換と、言葉一覧
        </Link>
      </P>

      <P>この記事の数字は、出どころで3つに分かれます。</P>
      <ul className="list-disc pl-6 mb-4 text-base leading-[1.95] space-y-2">
        <li>「きょーとい」「えすか」「おぞい」「えずい」「おっかない」の説明：Wikipedia の記述です。引用元の原典は確認していません。</li>
        <li>辞典の語の数（21語・17方言）と形の分類：方言ラボの辞典を2026年11月29日に数えた自社集計です。語釈を目で見て選び、形で分けました。</li>
        <li>変換ツールの結果：同日に自社のツールを実行した出力です。</li>
      </ul>

      <Note title="確かめたこと、確かめられていないこと">
        <ul className="list-disc pl-5 space-y-1.5">
          <li>
            確かめたこと：Wikipedia「岡山弁」「熊本弁」「広島弁」「大分弁」「飛騨弁」「静岡弁」「名古屋弁」「仙台弁」「北海道方言」の該当部分を、2026年11月29日に読みました。辞典の集計と変換ツールの出力は、同日の自社集計・自社実行です。
          </li>
          <li>
            確かめられていないこと：各語の語源、辞典の語がその方言のどの地域の言葉か、使う世代、辞典に載っていない語（例：Wikipedia が書く「おでえ」「おどい」）の有無。
          </li>
          <li>
            見方の限界：辞典の語は、方言ごとに数十〜百語ほどです。辞典に語がない方言に、怖いを表す語がないという意味ではありません。
          </li>
        </ul>
        そのため、「この形の境目は、ここ」と線を引く形では書いていません。
      </Note>

      <P>
        「怖い」と近い場面の「びっくりした」の言い方は、
        <Link href="/blog/odoroku-hogen-tamagaru-obukeru-wai" className="text-primary-text underline underline-offset-2">「びっくりした」の方言を辞典28語で数えた記事</Link>
        で数えています。
      </P>

      <Sources
        items={[
          {
            label: "Wikipedia「岡山弁」語彙の節（「きょーとい」の記述） 2026年11月29日取得",
            url: "https://ja.wikipedia.org/wiki/岡山弁",
          },
          {
            label: "Wikipedia「熊本弁」「広島弁」「大分弁」「飛騨弁」「静岡弁」の語彙の節（「えすか」「えずい」「おぞい」の記述） 2026年11月29日取得",
            url: "https://ja.wikipedia.org/wiki/熊本弁",
          },
          {
            label: "Wikipedia「名古屋弁」「仙台弁」「北海道方言」（「おそがい」「おっかない」の記述） 2026年11月29日取得",
            url: "https://ja.wikipedia.org/wiki/仙台弁",
          },
          {
            label: "方言ラボ 変換ツールの実行結果・辞典の語の集計（2026年11月29日・自社実測）",
            url: "https://hogen.mainichi-lab.com/translate",
          },
        ]}
      />
    </ArticleShell>
  );
}
