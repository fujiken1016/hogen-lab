import FaqLd from "@/components/FaqLd";
import type { Metadata } from "next";
import { ogMeta } from "@/lib/og";
import Link from "next/link";
import { ArticleShell, H2, P, Note, Sources } from "@/components/article";
import { getArticle } from "@/lib/articles";
import { ArticleToc } from "@/components/ArticleToc";
import { BarFig } from "@/components/BarFig";
import { CompactTable, BigNums, SentenceList } from "@/components/ArticleBlocks";

const article = getArticle("kitanai-hogen-kochanai-kokitanee-babachii")!;

export const metadata: Metadata = {
  title: `${article.title} | 方言ラボ`,
  description: article.description,
  alternates: { canonical: "https://hogen.mainichi-lab.com/blog/kitanai-hogen-kochanai-kokitanee-babachii" },
  ...ogMeta({ title: `${article.title} | 方言ラボ`, description: article.description, path: "/blog/kitanai-hogen-kochanai-kokitanee-babachii", type: "article", image: { path: "/og/blog-kitanai-hogen-kochanai-kokitanee-babachii.jpg", alt: "汚いの方言を形で分けた" } }),
};

const LINK = "text-primary-text underline underline-offset-2";

const FAQ: { q: string; a: string }[] = [{"q": "「きちゃない」は、どこの方言ですか？", "a": "辞典では、出雲弁と広島弁の「きちゃない」が、汚いの意味で載っています。出雲弁の1語は出典の記録で確認済み（国立国会図書館の古い方言集）、広島弁の1語は記録がまだありません。「きたない」から変わった形に見えますが、そのように説明した資料は、調べた範囲では見つかっていません。"},
  {"q": "「ばばちい」「やばちい」は、同じ言葉ですか？", "a": "辞典では、名古屋弁の「ばばちい」と、北海道弁の「やばちい」が、汚いの意味で載っています。形は似ていますが、同じ語源かどうかは、調べた資料からは言えません。2語とも、出典の記録はまだありません。"},
  {"q": "「こきたね」の「こ」は何ですか？", "a": "南部弁の「こきたね」と、茨城弁の「こきたねー」で、「きたない」の前に「こ」が付いた形に見えます。「こ」の意味は、調べた資料に書かれていないので、書いていません。茨城弁の1語は、出典の記録で確認済み（Wikipedia）です。"},
  {"q": "山口弁には、汚いを意味する語が2つあるのですか？", "a": "辞典の山口弁には、「ほうとくない」（汚い、不潔だ）と「いびしい」（汚い、見苦しい）の2語があり、どちらも国立国会図書館の古い方言集で確認済みです。14語のうち、1つの方言に2語載っているのは、山口弁だけです。"},
  {"q": "辞典の14語は、各地の使われ方の多さですか？", "a": "いいえ。辞典に載った語の数で、各地で使われる多さではありません。記録のない7語は、辞典に載っていても、別の資料で裏づけた記録がまだ無い、という意味です。"}];

export default function Page() {
  return (
    <ArticleShell article={article}>
      <FaqLd faq={FAQ} />
      <P>
        <strong>先に結論です。</strong>
        <strong>
          辞典で「汚い」の意味の語は14語・13方言で、「きたない」から変わった形に見える語が5語、「ばちい」の形が2語、残る7語は方言ごとに別の形でした（2026年12月14日時点）。
        </strong>
        例文14文のうち、汚いと言われている対象は「手」が7文、「部屋」が3文で、手が最も多く出てきます。
      </P>
      <BigNums
        caption="方言ラボの辞典を、2026年12月14日に数えました（自社集計）。"
        items={[
          { n: "14", unit: "語", label: "汚いの意味の語（13方言）" },
          { n: "7", unit: "文", label: "例文14文のうち、汚いのが「手」の文" },
          { n: "7", unit: "語", label: "出典の記録で確認済みの語（14語のうち）" }
        ]}
      />
      <P>
        「汚い」を、方言でどう言うか。辞典から、汚い・汚らしい・不潔の意味を持つ語を14語集めました。
        「きたない」に近い形と、「ばちい」の形があり、残りは方言ごとに別の形です。
        例文では、何を汚いと言っているのか。それも数えました。出典の記録のある語と、まだ記録のない語は、分けて書きます。
      </P>

      <ArticleToc items={[
        { id: "s1", label: "汚いの方言は、辞典に14語ある" },
        { id: "s2", label: "「きたない」に近い形：きちゃない・こきたね・きっさなか" },
        { id: "s3", label: "「ばちい」と、7つの別の形" },
        { id: "s4", label: "例文で汚いのは、何か" },
        { id: "s5", label: "出典の記録を、語ごとに確かめる" },
      ]} />

      <H2 id="s1">汚いの方言は、辞典に14語ある</H2>
      <CompactTable
        caption="汚いの語を、形で分けた数（辞典・2026年12月14日）"
        heads={["形", "語数", "方言"]}
        short={["形", "語数", "方言"]}
        rows={[["「きたない」に近い形（こきたね・こきたねー・きちゃない・きっさなか）", "5", "南部・茨城・出雲・広島・鹿児島"], ["「ばちい」の形（やばちい・ばばちい）", "2", "北海道・名古屋"], ["方言ごとの別の形", "7", "信州・山口（2語）・土佐・大分・長崎・沖縄"]]}
      />
      <P>
        汚いの意味の語は14語・13方言で、「きたない」に近い形が5語、「ばちい」の形が2語、方言ごとに別の形が7語でした（2026年12月14日時点・自社集計）。
        語釈に「汚い」「汚らしい」「不潔」を含む語を、辞典の全語から機械で集めました。
      </P>
      <P>
        この数は辞典に載っている語の数で、各地の使われ方の多さではありません。形の分け方は、見出しが似ているかどうかで、同じ語源かどうかではありません。
      </P>

      <H2 id="s2">「きたない」に近い形：きちゃない・こきたね・きっさなか</H2>
      <CompactTable
        caption="「きたない」に近い形の5語（辞典・2026年12月14日）"
        heads={["語", "方言", "例文", "記録"]}
        short={["語", "方言", "例文", "記録"]}
        rows={[["こきたね", "南部弁", "手こきたねはんで洗ってこい。", "記録なし"], ["こきたねー", "茨城弁", "部屋こきたねーがら、片付けろよ。", "確認"], ["きちゃない", "出雲弁", "そげなきちゃない靴は外で脱いでよ。", "確認"], ["きちゃない", "広島弁", "部屋がきちゃないのう。", "記録なし"], ["きっさなか", "鹿児島弁", "そん服はきっさなかで着替えやい。", "記録なし"]]}
      />
      <P>
        <strong>南部弁・茨城弁の「こきたね」「こきたねー」は、「きたない」の前に「こ」が付いた形で、出雲弁・広島弁の「きちゃない」と、鹿児島弁の「きっさなか」は、「きたな」の部分が変わった形に見えます（2026年12月14日時点）。</strong>
        ただし、この変わり方を説明している資料は、調べた範囲では見つかっていません。そのため、語源としては書いていません。
      </P>
      <P>
        5語のうち、確認済みは茨城弁と出雲弁の2語です。
      </P>
      <P>
        出雲弁は<Link href="/blog/izumo-ben-zuzu-tohoku" className={LINK}>出雲弁の記事</Link>で、広島弁は<Link href="/blog/hiroshima-ben-ware-odore-ninshou" className={LINK}>広島弁の記事</Link>で、他の言葉を並べています。
        鹿児島弁は、<Link href="/blog/kagoshima-ben-do-ja-yanse" className={LINK}>鹿児島弁の記事</Link>に、文末の数があります。
      </P>

      <H2 id="s3">「ばちい」と、7つの別の形</H2>
      <CompactTable
        caption="「ばちい」の2語と、別の形の7語（辞典・2026年12月14日）"
        heads={["語", "方言", "語釈", "記録"]}
        short={["語", "方言", "語釈", "記録"]}
        rows={[["やばちい", "北海道弁", "汚い", "記録なし"], ["ばばちい", "名古屋弁", "汚い", "記録なし"], ["ごむせー", "信州弁", "汚い", "記録なし"], ["ほうとくない", "山口弁", "汚い、不潔だ", "確認"], ["いびしい", "山口弁", "汚い、見苦しい", "確認"], ["だきな", "土佐弁", "汚い", "確認"], ["うたちい", "大分弁", "汚い・気持ち悪い", "確認"], ["よそわしか", "長崎弁", "汚らしい・不潔だ", "記録なし"], ["はごーさん", "沖縄方言", "汚い", "確認"]]}
      />
      <P>
        残る7語は、信州弁「ごむせー」、山口弁「ほうとくない」「いびしい」、土佐弁「だきな」、大分弁「うたちい」、長崎弁「よそわしか」、沖縄方言「はごーさん」で、同じ形は2方言に出てきません（2026年12月14日時点）。
        山口弁だけが、2語を載せています。
        大分弁の「うたちい」は、「汚い・気持ち悪い」の意味で載っています。
      </P>
      <P>
        土佐弁は、<Link href="/blog/tosa-ben-zeyo-chiya-ki" className={LINK}>土佐弁の記事</Link>で、山口弁は<Link href="/blog/yamaguchi-ben-buchi-cha-chotoru" className={LINK}>山口弁の記事</Link>で、他の言葉を数えています。
        大分弁は、<Link href="/blog/oita-ben-bai-tai-nai-shikoku" className={LINK}>大分弁の記事</Link>に、辞典の語の重なりがあります。
      </P>

      <H2 id="s4">例文で汚いのは、何か</H2>
      <BarFig
        items={[
          { label: "手", value: 7 },
          { label: "部屋", value: 3 },
          { label: "靴・床・服・泥だらけ", value: 4, dim: true }
        ]}
        max={8}
        unit="文"
        ariaLabel="例文で汚いと言われている対象"
        caption="14文の、汚いと言われている対象（辞典・2026年12月14日）"
      />
      <P>
        <strong>14文の例文のうち、汚いと言われているのは、「手」が7文、「部屋」が3文、残る4文は靴・床・服・泥だらけの体です（2026年12月14日時点・自社集計）。</strong>
        「手」の7文は、北海道・南部・信州・名古屋・山口（ほうとくない）・大分・沖縄で、洗ってくる、触らない、と続く文が目立ちます。
      </P>
      <P>
        「部屋」の3文は、茨城・広島・土佐で、片付けろ、のように続きます。
      </P>
      <SentenceList
        caption="例文の例"
        items={[
          { s: "手がやばちいから洗ってきな。", note: "北海道弁" },
          { s: "部屋がきちゃないのう。", note: "広島弁" },
          { s: "手がはごーさんから洗ってきなさい。", note: "沖縄方言" }
        ]}
      />
      <P>
        この集計は、辞典の例文14文の数えです。実際の会話で、手がいちばん多く言われる、という意味ではありません。
      </P>

      <H2 id="s5">出典の記録を、語ごとに確かめる</H2>
      <CompactTable
        caption="14語の、出典の記録（2026年12月14日）"
        heads={["記録", "語数", "例"]}
        short={["記録", "語数", "例"]}
        rows={[["確認済み", "7", "茨城弁「こきたねー」・出雲弁「きちゃない」・山口弁「ほうとくない」「いびしい」・土佐弁「だきな」・大分弁「うたちい」・沖縄方言「はごーさん」"], ["記録なし", "7", "北海道弁「やばちい」・南部弁「こきたね」・信州弁「ごむせー」・名古屋弁「ばばちい」・広島弁「きちゃない」・長崎弁「よそわしか」・鹿児島弁「きっさなか」"]]}
      />
      <P>
        14語のうち、出典の記録で確認済みなのは7語で、記録のない語が7語です（2026年12月14日時点）。
        確認済みの出典は、国立国会図書館の古い方言集（山口・土佐・出雲）、Wikipedia（茨城）、国立国語研究所の『沖縄語辞典』データ集、その他の資料（大分）です。
        記録のない語は、間違いと決めたわけではありません。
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
        <li>汚いの意味の語は、辞典に14語・13方言。「きたない」に近い形が5語、「ばちい」が2語、別の形が7語。</li>
        <li>「きちゃない」は出雲・広島、「こきたね」は南部・茨城、「ばちい」は北海道・名古屋。山口弁だけが2語を載せる。</li>
        <li>例文では、「手」が7文、「部屋」が3文。</li>
        <li>確認済みは7語、記録のない語が7語。語源は、調べた資料に書かれていないので書いていない。</li>
      </ul>
      <P>
        次にやることは、地元で汚いをどう言うか、家の人に聞いてみることです。「きたない」に近い形か、別の形かで、辞典の14語と比べられます。
      </P>
      <P>
        <Link href="/translate/oita" className="inline-flex min-h-[48px] items-center text-sm font-bold text-primary-text underline underline-offset-2">
          → 大分弁変換と、言葉一覧（意味・例文つき）
        </Link>
      </P>
      <P>
        <Link href="/translate/izumo" className="inline-flex min-h-[48px] items-center text-sm font-bold text-primary-text underline underline-offset-2">
          → 出雲弁変換と、言葉一覧
        </Link>
      </P>
      <P>
        <Link href="/translate/ibaraki" className="inline-flex min-h-[48px] items-center text-sm font-bold text-primary-text underline underline-offset-2">
          → 茨城弁変換と、言葉一覧
        </Link>
      </P>
      <P>
        <Link href="/shindan" className="inline-flex min-h-[48px] items-center text-sm font-bold text-primary-text underline underline-offset-2">
          → 方言診断（全10問）
        </Link>
      </P>

      <P>この記事の数字は、出どころで2つに分かれます。</P>
      <ul className="list-disc pl-6 mb-4 text-base leading-[1.95] space-y-2">
        <li>語の数と形の分類、例文の数え：方言ラボの辞典を、2026年12月14日に自分で数えた自社集計です。</li>
        <li>出典の記録：国立国会図書館の古い方言集、Wikipedia、国立国語研究所の『沖縄語辞典』データ集などと、辞典の語を照らし合わせた記録です。</li>
      </ul>

      <Note title="確かめたこと、確かめられていないこと">
        <ul className="list-disc pl-5 space-y-1.5">
          <li>
            確かめたこと：辞典の全語（3,402語・36方言）から、語釈に「汚い」「汚らしい」「不潔」を含む14語を機械で集め、例文の「手」「部屋」を数えました（2026年12月14日）。
          </li>
          <li>
            確かめられていないこと：「きちゃない」「こきたね」「ばばちい」などの語源、各県での使われ方の広がり、記録のない7語の別資料での裏づけ。
          </li>
          <li>
            見方の限界：形の分け方は、見出しが似ているかどうかで、同じ語源かどうかではありません。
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
            label: "Wikipedia「茨城弁」 辞典の出典記録より",
            url: "https://ja.wikipedia.org/wiki/茨城弁",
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
