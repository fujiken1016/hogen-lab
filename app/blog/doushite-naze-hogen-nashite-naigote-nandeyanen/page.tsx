import FaqLd from "@/components/FaqLd";
import type { Metadata } from "next";
import { ogMeta } from "@/lib/og";
import Link from "next/link";
import { ArticleShell, H2, P, Note, Sources } from "@/components/article";
import { getArticle } from "@/lib/articles";
import { ArticleToc } from "@/components/ArticleToc";
import { BarFig } from "@/components/BarFig";
import { CompactTable, BigNums, SentenceList } from "@/components/ArticleBlocks";

const article = getArticle("doushite-naze-hogen-nashite-naigote-nandeyanen")!;

export const metadata: Metadata = {
  title: `${article.title} | 方言ラボ`,
  description: article.description,
  alternates: { canonical: "https://hogen.mainichi-lab.com/blog/doushite-naze-hogen-nashite-naigote-nandeyanen" },
  ...ogMeta({ title: `${article.title} | 方言ラボ`, description: article.description, path: "/blog/doushite-naze-hogen-nashite-naigote-nandeyanen", type: "article", image: { path: "/og/blog-doushite-naze-hogen-nashite-naigote-nandeyanen.jpg", alt: "「どうして」「なぜ」の方言の分かれ方" } }),
};

const LINK = "text-primary-text underline underline-offset-2";

const FAQ: { q: string; a: string }[] = [{"q": "「ないごて」は、どこの方言で、どういう意味ですか？", "a": "辞典では、鹿児島弁の「ないごて」の語釈が「どうして」で、例文は「ないごて泣いちょっとね」です。出典の照合記録では、『鹿児島方言集』（1906）に「ないごて＝何事ニ」「なんごて ないごてニ同ジ」とあり、確認済みの語です。"},
  {"q": "「なして」は、どこの方言ですか？", "a": "辞典では、南部・新潟・博多・長崎の4方言にあり、語釈は「どうして・なぜ」です。Wikipedia は、博多弁のほか、北海道方言・広島弁・福島弁・茨城弁にも「なして」を、「どうして」「なぜ」の意味で載せています。辞典の北海道弁・広島弁・福島弁・茨城弁には、この語がありません。"},
  {"q": "「なんでやねん」は、大阪だけの言葉ですか？", "a": "辞典では、大阪弁だけにあり、語釈は「なぜだ（ツッコミ）」です。Wikipedia「讃岐弁」は、「〜ねん」という表現はそれほど広まっていないものの、「なんでやねん」に限っては使う若者が多い、と書いています。出典の照合記録では、大阪の「なんでやねん」は一次資料に届かず、未確認のままです。"}];

export default function Page() {
  return (
    <ArticleShell article={article}>
      <FaqLd faq={FAQ} />
      <P>
        <strong>先に結論です。</strong>
        <strong>
          辞典で語釈が「どうして・なぜ」の語は8語で、8方言にありました（2026年12月11日時点・自社集計）。
        </strong>
        別の意味の「どうしても」の語は4語あり、合わせた12語のうち6語が九州の方言です。「なして」は、辞典では南部・新潟・博多・長崎の4方言ですが、Wikipedia では北海道・広島・福島・茨城にも載っています。
      </P>
      <BigNums
        caption="方言ラボの辞典（3,368語）を、2026年12月11日に数えた自社集計です。"
        items={[
          { n: "8", unit: "語", label: "語釈が「どうして・なぜ」の語（8方言）。なして4・なしか・ないごて・なっど・なんでやねん" },
          { n: "4", unit: "方言", label: "辞典に「なして」がある方言（南部（青森・岩手）・新潟・博多・長崎）。Wikipedia ではさらに4方言にもある" },
          { n: "6", unit: "語", label: "「どうしても」の4語を含む12語のうち、九州の方言の語（博多・大分・長崎・鹿児島）" }
        ]}
      />
      <P>
        「なして来んかったと？」「ないごて泣いちょっとね」「なんでやねん」。
        理由を聞く言葉は、短いのに、地方ごとにはっきり違います。
        この記事では、辞典の見出し語を数えて、Wikipedia と出典の照合記録と並べました。
      </P>

      <ArticleToc items={[
        { id: "s1", label: "辞典の語釈「どうして・なぜ」8語" },
        { id: "s2", label: "「なして」は辞典では4方言。Wikipedia と合わせると8方言" },
        { id: "s3", label: "鹿児島の「ないごて」と、伊勢の「なっど」" },
        { id: "s4", label: "「どうしても」の4語は、九州と中国・四国" },
        { id: "s5", label: "12語のうち、九州が6語" },
      ]} />

      <H2 id="s1">辞典の語釈「どうして・なぜ」8語</H2>
      <P>
        方言ラボの辞典（3,368語）から、語釈に「どうして」「なぜ」「なんで」が入る語を拾いました。
        「どうしても」の語は、意味が違うので別に数えています。
        「語」は、方言ごとの見出し1件の数です。
      </P>
      <CompactTable
        caption="辞典で、語釈が「どうして・なぜ」の語と、Wikipedia の記述（Wikipedia は2026年12月11日に読んだ）"
        heads={["語", "語数", "方言", "辞典の語釈", "Wikipedia の記述"]}
        short={["語", "数", "方言", "辞典", "Wikipedia"]}
        rows={[["なして", "4", "南部・新潟・博多・長崎", "どうして・なぜ", "博多：なぜ、どうして。北海道・広島・福島・茨城の項にも「なして」＝どうして"], ["なしか", "1", "大分", "なぜか・どうしてだ", "大分：なんでだ?という意味。語調を和らげて「なしかえ」とも"], ["ないごて", "1", "鹿児島", "どうして", "（取得した Wikipedia に記述なし）"], ["なっど", "1", "伊勢", "なぜ", "（取得した Wikipedia に記述なし）"], ["なんでやねん", "1", "大阪", "なぜだ（ツッコミ）", "讃岐：「なんでやねん」に限定しては使う若者が多い"]]}
      />
      <P>
        <strong>語釈が「どうして・なぜ」の語は8語で、8方言です（2026年12月11日時点・自社集計）。最も多い形は「なして」の4方言です。</strong>
        ほかは、大分の「なしか」、鹿児島の「ないごて」、伊勢の「なっど」、大阪の「なんでやねん」で、すべて1方言ずつです。
        数えたのは辞典の見出し語だけで、診断フレーズは使っていません。
      </P>

      <H2 id="s2">「なして」は辞典では4方言。Wikipedia と合わせると8方言</H2>
      <BarFig
        items={[
          { label: "南部・新潟・博多・長崎（辞典）", value: 4 },
          { label: "北海道・広島・福島・茨城（Wikipedia のみ）", value: 4, dim: true }
        ]}
        max={4}
        unit="方言"
        ariaLabel="「なして」を載せている方言の数。辞典の4方言と、辞典にはなく Wikipedia にある4方言"
        caption="「なして」（どうして）がある方言の数（辞典と Wikipedia の比較・2026年12月11日）"
      />
      <P>
        <strong>「なして」は、辞典では4方言ですが、Wikipedia では5ページに載っています（2026年12月11日時点）。</strong>
        辞典は南部・新潟・博多・長崎、Wikipedia は北海道方言・博多弁・広島弁・福島弁・茨城弁で、重なるのは博多だけです。
      </P>
      <P>
        北海道・広島・福島・茨城の4方言は、辞典に「どうして」の語がありません。辞典に語がないことは、その方言に言い方がないことの証明ではありません。
        Wikipedia「北海道方言」には、「なして」の強い言い方「なしてさ」、「どうしても」の意味の「なしても」もあります。
      </P>
      <P>
        Wikipedia「茨城弁」は、「なじして・なして・なじょして・なちて」を、すべて「どうして」と書いています。
      </P>
      <P>
        出典の照合記録では、博多の「なして」は Wikipedia「博多弁」で確認済みです。
        長崎の「なして」は、『対馬南部方言集』（1944）で「何故、どうして」と確認していますが、対馬は長崎県内でも長崎市の方言そのものではない、と照合記録に注記があります。
        南部と新潟の「なして」は、照合記録に載っていません。
      </P>
      <P>
        北海道の言い方は、<Link href="/blog/hokkaido-ben-touhoku-hokuriku" className={LINK}>北海道弁と東北・北陸を比べた記事</Link>にまとめています。
      </P>

      <H2 id="s3">鹿児島の「ないごて」と、伊勢の「なっど」</H2>
      <P>
        鹿児島の「ないごて」は、照合記録で確認済みの語です。
        『鹿児島方言集』（1906）に、「ないごて＝何事ニ」「なんごて ないごてニ同ジ」とあります。
      </P>
      <CompactTable
        caption="「ないごて」「なっど」「なんでやねん」の、辞典と照合記録（2026年12月11日）"
        heads={["語（方言）", "辞典の語釈・例文", "照合記録"]}
        short={["語（方言）", "辞典", "照合記録"]}
        rows={[["ないごて（鹿児島）", "どうして／ないごて泣いちょっとね", "確認済み：『鹿児島方言集』（1906）「何事ニ」"], ["なっど（伊勢）", "なぜ／朝早かったけど、なっど？", "未確認：『宇治山田市史』（1929）に「なっと＝何と」のなまり。辞典の「なぜ」と意味がずれる"], ["なんでやねん（大阪）", "なぜだ（ツッコミ）", "未確認：一次資料に届かない。有名な言い回しで、資料の側が立項しない型"]]}
      />
      <P>
        <strong>3語のうち、照合記録で確認済みなのは「ないごて」だけです（2026年12月11日時点）。</strong>
        「なっど」と「なんでやねん」は、未確認のままです。
        「なっど」は、照合記録の資料では「何と」のなまりで、辞典の「なぜ」とは意味がずれています。
      </P>
      <P>
        Wikipedia「讃岐弁」は、「なんでやねん」を、〜ねんの表現は広まっていないが、「なんでやねん」に限っては使う若者が多い、と書いています。大阪以外でも、使う人がいます。
        大阪と神戸の言葉の違いは、<Link href="/blog/kobe-ben-osaka-chigai" className={LINK}>神戸弁と大阪弁を比べた記事</Link>で読めます。
      </P>

      <H2 id="s4">「どうしても」の4語は、九州と中国・四国</H2>
      <CompactTable
        caption="「どうしても」の4語と、Wikipedia の記述（Wikipedia は2026年12月11日に読んだ）"
        heads={["語", "語数", "方言", "辞典の語釈", "Wikipedia の記述"]}
        short={["語", "数", "方言", "辞典", "Wikipedia"]}
        rows={[["しゃっち", "3", "岡山・讃岐・大分", "無理に、どうしても", "大分：さっちゃ「強いて」「無理に」「わざと」ほか"], ["さっち", "1", "博多", "必ず、どうしても", "博多：「さっちが」「しゃっちが」＝必ず。いちいち"]]}
      />
      <P>
        <strong>「どうしても」にあたる語は、「しゃっち」（岡山・讃岐・大分）と「さっち」（博多）の4語で、辞典ではすべて西日本の方言にあります（2026年12月11日時点・自社集計）。</strong>
        Wikipedia「博多弁」は、「さっちが」「しゃっちが」を、不快を含めた「必ず。いちいち」の意味で書いています。辞典の語釈は「必ず、どうしても」で、近い意味です。
      </P>
      <P>
        Wikipedia「大分弁」には、「さっちゃ」が「強いて」「無理に」「わざと」「しょっちゅう」の意味として載っています。
        「しゃっち」と「さっち」は形が近いですが、同じ語から来たかは確かめていません。
        出典の照合記録では、博多のさっち、大分のしゃっちが確認済みです。岡山と讃岐のしゃっちは、記録がありません。
      </P>

      <H2 id="s5">12語のうち、九州が6語</H2>
      <CompactTable
        caption="地方ごとの、「どうして・なぜ」「どうしても」の語（辞典・2026年12月11日）"
        heads={["地方", "語数", "語（方言）"]}
        short={["地方", "語数", "語"]}
        rows={[["北海道・東北", "1", "なして（南部）"], ["甲信越・北陸", "1", "なして（新潟）"], ["東海", "1", "なっど（伊勢）"], ["近畿", "1", "なんでやねん（大阪）"], ["中国", "1", "しゃっち（岡山）"], ["四国", "1", "しゃっち（讃岐）"], ["九州・沖縄", "6", "なして（博多・長崎）・なしか（大分）・ないごて（鹿児島）・さっち（博多）・しゃっち（大分）"]]}
      />
      <P>
        <strong>12語のうち6語が九州の方言です（2026年12月11日時点・自社集計）。</strong>
        内訳は、博多2語（なして・さっち）、大分2語（なしか・しゃっち）、長崎と鹿児島が1語ずつです。
        ほかの地方は1語ずつで、関東の方言には、辞典に語がありません。
      </P>
      <P>
        ただし、辞典に収録した方言の数は地方で違い、九州の語が多いのは、辞典の見出し語の偏りでもあります。
        照合記録で確認済みの語は6語、未確認が2語（伊勢・大阪）、記録がないのが4語（南部・新潟のなして、岡山・讃岐のしゃっち）です。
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
        <li>語釈が「どうして・なぜ」の語は8語・8方言、「どうしても」は4語（2026年12月11日時点・自社集計）。</li>
        <li>「なして」は辞典では4方言（南部・新潟・博多・長崎）。Wikipedia では北海道・広島・福島・茨城にもある。</li>
        <li>鹿児島の「ないごて」は確認済み。伊勢の「なっど」と大阪の「なんでやねん」は未確認。</li>
        <li>12語のうち6語が九州の方言。照合記録で確認済みは6語、記録なしは4語。</li>
      </ul>
      <P>
        次にやることは、自分の地元で理由を聞くときの一言を、「なして」「ないごて」「なんで」のどれに近いか、並べてみることです。
      </P>
      <P>
        <Link href="/translate/kagoshima" className="inline-flex min-h-[48px] items-center text-sm font-bold text-primary-text underline underline-offset-2">
          → 鹿児島弁変換と、言葉一覧（意味・例文つき）
        </Link>
      </P>
      <P>
        <Link href="/translate/nagasaki" className="inline-flex min-h-[48px] items-center text-sm font-bold text-primary-text underline underline-offset-2">
          → 長崎弁変換と、言葉一覧
        </Link>
      </P>
      <P>
        <Link href="/shindan" className="inline-flex min-h-[48px] items-center text-sm font-bold text-primary-text underline underline-offset-2">
          → 方言診断（全10問）
        </Link>
      </P>

      <P>この記事の数字は、出どころで3つに分かれます。</P>
      <ul className="list-disc pl-6 mb-4 text-base leading-[1.95] space-y-2">
        <li>「なして＝どうして」「なんでやねんに限っては若者が使う」などの説明：Wikipedia の記述です。引用元の原典は確認していません。</li>
        <li>辞典の語の数（8語・4語・12語など）と、語の形の分類：方言ラボの辞典を、2026年12月11日に数えた自社集計です。</li>
        <li>「確認」「未確認」「記録なし」と、『鹿児島方言集』『宇治山田市史』などの資料名：方言ラボの出典の照合記録です。</li>
      </ul>

      <Note title="確かめたこと、確かめられていないこと">
        <ul className="list-disc pl-5 space-y-1.5">
          <li>
            確かめたこと：Wikipedia「北海道方言」「博多弁」「広島弁」「福島弁」「茨城弁」「大分弁」「讃岐弁」の該当部分を、2026年12月11日に読みました。照合記録で確認済みが6語、未確認が2語、記録なしが4語です。
          </li>
          <li>
            確かめられていないこと：各語がいまもその地方で使われているか、「なして」を使う地域の広さと世代、「しゃっち」と「さっち」が同じ語から来たか、鹿児島の「ないごて」と薩隅方言の記述の関係。
          </li>
          <li>
            見方の限界：辞典の語釈は、1語1語を方言集で確かめたものではありません。「どうして」と「どうしても」の分け方は、語釈の文字で決めた自社の分類です。
          </li>
        </ul>
        そのため、「この言い方はこの地方だけ」とは書かず、辞典の見出し語の分かれ方として書いています。
      </Note>

      <Sources
        items={[
          {
            label: "Wikipedia「北海道方言」語彙の節 2026年12月11日取得",
            url: "https://ja.wikipedia.org/wiki/北海道方言",
          },
          {
            label: "Wikipedia「博多弁」「大分弁」 2026年12月11日取得",
            url: "https://ja.wikipedia.org/wiki/博多弁",
          },
          {
            label: "Wikipedia「広島弁」「福島弁」「茨城弁」 2026年12月11日取得",
            url: "https://ja.wikipedia.org/wiki/広島弁",
          },
          {
            label: "Wikipedia「讃岐弁」語彙の節 2026年12月11日取得",
            url: "https://ja.wikipedia.org/wiki/讃岐弁",
          },
          {
            label: "方言ラボ 辞典データの集計（2026年12月11日・自社実測）",
            url: "https://hogen.mainichi-lab.com/dict",
          },
        ]}
      />
    </ArticleShell>
  );
}
