import FaqLd from "@/components/FaqLd";
import type { Metadata } from "next";
import { ogMeta } from "@/lib/og";
import Link from "next/link";
import { ArticleShell, H2, P, Note, Sources } from "@/components/article";
import { getArticle } from "@/lib/articles";
import { ArticleToc } from "@/components/ArticleToc";
import { BarFig } from "@/components/BarFig";
import { CompactTable, BigNums, SentenceList } from "@/components/ArticleBlocks";

const article = getArticle("akachan-kodomo-hogen-oboko-yaya-warabe")!;

export const metadata: Metadata = {
  title: `${article.title} | 方言ラボ`,
  description: article.description,
  alternates: { canonical: "https://hogen.mainichi-lab.com/blog/akachan-kodomo-hogen-oboko-yaya-warabe" },
  ...ogMeta({ title: `${article.title} | 方言ラボ`, description: article.description, path: "/blog/akachan-kodomo-hogen-oboko-yaya-warabe", type: "article", image: { path: "/og/blog-akachan-kodomo-hogen-oboko-yaya-warabe.jpg", alt: "赤ちゃん・子どもの方言を形で分けた" } }),
};

const LINK = "text-primary-text underline underline-offset-2";

const FAQ: { q: string; a: string }[] = [{"q": "「おぼこ」は、どこの方言ですか？", "a": "辞典では、南部弁の「おぼっこ」、仙台弁の「おぼこ」、山形弁の「おぼご」の3語が、赤ちゃんの意味で載っています。3語とも、出典の記録で確認済みです。名古屋弁には「おぼこい」（子供っぽい、幼い）があり、形は似ていますが、意味が違うので別に数えました。"},
  {"q": "「やや」「ややこ」は、どこの方言ですか？", "a": "辞典では、福島弁の「やや」と、大阪弁の「ややこ」が、赤ちゃんの意味で載っています。東北と近畿に離れてあります。福島弁の「やや」は、出典の記録で確認済みで、大阪弁の「ややこ」は、記録がまだありません。"},
  {"q": "「わらし」「わらばー」は、どこの方言ですか？", "a": "辞典では、南部弁の「わらし」（子ども）、津軽弁の「わらはんど」（子どもたち）、沖縄方言の「わらばー」（子ども）が載っています。富山弁の「わらべしい」は、子どもっぽいの意味です。「わら」で始まる4語は、青森・富山・沖縄に離れてあります。"},
  {"q": "同じ方言で、赤ちゃんと子どもの言葉が分かれていますか？", "a": "南部弁では、赤ちゃんが「おぼっこ」、子どもが「わらし」と、辞典の2語が分かれています。長崎弁も、赤ちゃんが「いが」、子どもが「こどん」です。辞典に載っている語での話で、実際の使い分けは、確かめていません。"},
  {"q": "20語は、各地でよく使われている順ですか？", "a": "いいえ。辞典に載っている語の数で、各地での使われ方の多さではありません。語を形で分けたのは、見出しの形が似ているかどうかで、同じ語源かどうかではありません。"}];

export default function Page() {
  return (
    <ArticleShell article={article}>
      <FaqLd faq={FAQ} />
      <P>
        <strong>先に結論です。</strong>
        <strong>
          辞典で「赤ちゃん」「子ども」の意味を持つ語は20語（14方言）で、赤ちゃんが11語、子どもが7語、子どもっぽいが2語でした（2026年12月14日時点）。
        </strong>
        赤ちゃんを言う11語のうち、4語は北海道・東北にあり、「おぼこ」の形は南部・仙台・山形の3語です。
      </P>
      <BigNums
        caption="方言ラボの辞典を、2026年12月14日に数えました（自社集計）。"
        items={[
          { n: "20", unit: "語", label: "赤ちゃん・子どもの意味を持つ語（14方言）" },
          { n: "11", unit: "語", label: "赤ちゃんを言う語（10方言）" },
          { n: "11", unit: "語", label: "出典の記録で確認済みの語（20語のうち）" }
        ]}
      />
      <P>
        「赤ちゃん」「子ども」を、方言でどう言うか。辞典から、赤ちゃん・子どもの意味を持つ語を20語集めました。
        語の形を見ると、「おぼこ」「やや」「わら」の3つの形が目立ちます。
        この記事では、赤ちゃんと子どもを分けて、どこの方言にあるかを並べます。出典の記録で確認できた語と、そうでない語は、分けて書きます。
      </P>

      <ArticleToc items={[
        { id: "s1", label: "赤ちゃん・子どもの方言は、辞典に20語ある" },
        { id: "s2", label: "赤ちゃん：「おぼこ」と「やや」" },
        { id: "s3", label: "子ども：「わら」で始まる語" },
        { id: "s4", label: "子どもっぽい、を言う2語" },
        { id: "s5", label: "出典の記録を、語ごとに確かめる" },
        { id: "needs", label: "幼児語・あやす・ませているの語（辞典）" },
      ]} />

      <H2 id="s1">赤ちゃん・子どもの方言は、辞典に20語ある</H2>
      <CompactTable
        caption="赤ちゃん・子どもの語を、意味で分けた数（辞典・2026年12月14日）"
        heads={["意味", "語数", "方言"]}
        short={["意味", "語数", "方言"]}
        rows={[["赤ちゃん・赤ん坊", "11", "南部・仙台・山形・福島・富山・信州・飛騨（2語）・大阪・鳥取・長崎"], ["子ども・子どもたち", "7", "津軽・南部・山形・福島・讃岐・長崎・沖縄"], ["子どもっぽい・幼い", "2", "富山・名古屋"]]}
      />
      <P>
        辞典で、赤ちゃん・子どもの意味を持つ語は20語・14方言で、赤ちゃんが11語、子どもが7語、子どもっぽいが2語でした（2026年12月14日時点・自社集計）。
      </P>
      <P>
        語釈に「赤ちゃん」「赤ん坊」「子ども」「子供」を含む語を数えました。秋田弁の「もっこ」（子どもを脅すお化け）と、仙台弁の「みそっぱ」（子どもの欠けた歯）は、子どもそのものではないので、数に入れていません。
        この数は、辞典に載っている語の数です。各地で、どの形がよく使われているかを表す数ではありません。
      </P>

      <H2 id="s2">赤ちゃん：「おぼこ」と「やや」</H2>
      <BarFig
        items={[
          { label: "北海道・東北", value: 4 },
          { label: "甲信越・北陸", value: 2, dim: true },
          { label: "東海", value: 2, dim: true },
          { label: "近畿", value: 1, dim: true },
          { label: "中国", value: 1, dim: true },
          { label: "九州・沖縄", value: 1, dim: true }
        ]}
        max={5}
        unit="語"
        ariaLabel="赤ちゃんを言う語を、地域ごとに数えた"
        caption="赤ちゃんを言う11語の地域（辞典・2026年12月14日）"
      />
      <P>
        <strong>赤ちゃんを言う11語のうち、4語は北海道・東北（南部・仙台・山形・福島）にあり、最も多い地域でした（2026年12月14日時点）。</strong>
        「おぼこ」の形は、南部弁の「おぼっこ」、仙台弁の「おぼこ」、山形弁の「おぼご」の3語で、3語とも東北です。
        「やや」の形は、福島弁の「やや」と、大阪弁の「ややこ」で、東北と近畿に離れてあります。
      </P>
      <SentenceList
        caption="赤ちゃんを言う語の、辞典の例文"
        items={[
          { s: "おぼっこ、よぐねんねしてらな", note: "南部弁。赤ちゃん" },
          { s: "めごいおぼこだこと", note: "仙台弁。赤ちゃん、小さな子ども" },
          { s: "ややこが寝てるさかい、静かにしいや。", note: "大阪弁。赤ちゃん" },
          { s: "隣の家にぼぼが生まれたんやさ。", note: "飛騨弁。赤ちゃん" }
        ]}
      />
      <P>
        飛騨弁には、「ぼぼ」と「にかご」の2語が、赤ちゃんの意味で載っています。同じ方言に、赤ちゃんの語が2つあるのは、辞典では飛騨弁だけでした。
        東北の言葉は、<Link href="/blog/nanbu-ben-gansu-tsugaru-chigai" className={LINK}>南部弁と津軽弁を比べた記事</Link>、<Link href="/blog/sendai-ben-ccha-dakara" className={LINK}>仙台弁の記事</Link>、<Link href="/blog/yamagata-ben-basama-zuntsa-yaroko" className={LINK}>山形弁の記事</Link>で読めます。
      </P>

      <H2 id="s3">子ども：「わら」で始まる語</H2>
      <CompactTable
        caption="「わら」で始まる語と、子どもを言う語（辞典・2026年12月14日）"
        heads={["語", "方言", "語釈", "出典の記録"]}
        short={["語", "方言", "語釈", "記録"]}
        rows={[["わらはんど", "津軽弁", "子どもたち", "確認"], ["わらし", "南部弁", "子ども", "確認"], ["んぼこ", "山形弁", "子ども", "確認"], ["こめら", "福島弁", "子どもたち", "記録なし"], ["ちょんまいさん", "讃岐弁", "小さい子ども", "記録なし"], ["こどん", "長崎弁", "子ども", "記録なし"], ["わらばー", "沖縄方言", "子ども", "確認"]]}
      />
      <P>
        <strong>子どもを言う7語のうち、「わら」で始まるのは、津軽弁の「わらはんど」、南部弁の「わらし」、沖縄方言の「わらばー」の3語で、青森と沖縄に離れてありました（2026年12月14日時点）。</strong>
        富山弁の「わらべしい」（子どもっぽい）を入れると、「わら」で始まる語は4語です。
      </P>
      <P>
        南部弁には、赤ちゃんの「おぼっこ」と、子どもの「わらし」の2語があり、長崎弁も、赤ちゃんの「いが」と、子どもの「こどん」が載っています。
      </P>
      <P>
        山形弁の「んぼこ」と、福島弁の「こめら」は、どちらも子どもを言う語で、例文は、外で遊ぶ場面です。
        津軽の言葉は、<Link href="/blog/tsugaru-ben-hande-ja" className={LINK}>津軽弁の記事</Link>で、沖縄の言葉は<Link href="/blog/okinawa-ryukyu-kotoba" className={LINK}>沖縄の言葉の記事</Link>で読めます。
      </P>

      <H2 id="s4">子どもっぽい、を言う2語</H2>
      <CompactTable
        caption="子どもっぽい・幼いを言う2語（辞典・2026年12月14日）"
        heads={["語", "方言", "語釈", "例文"]}
        short={["語", "方言", "語釈", "例文"]}
        rows={[["わらべしい", "富山弁", "子どもっぽい", "いつまでもわらべしいこと言うとんなま。"], ["おぼこい", "名古屋弁", "子供っぽい、幼い", "まだおぼこいなも。"]]}
      />
      <P>
        <strong>子どもっぽい・幼いを言う語は、富山弁の「わらべしい」と、名古屋弁の「おぼこい」の2語でした（2026年12月14日時点）。</strong>
        「おぼこい」は、東北の「おぼこ」（赤ちゃん）と形が似ていますが、意味が違い、同じ語かどうかは、調べた資料からは言えません。
        名古屋の言葉は、<Link href="/blog/nagoya-ben-gaya-gane-namo" className={LINK}>名古屋弁の記事</Link>で、富山の言葉は<Link href="/blog/toyama-ben-cha-nene-bayaku" className={LINK}>富山弁の記事</Link>で読めます。
      </P>

      <H2 id="s5">出典の記録を、語ごとに確かめる</H2>
      <CompactTable
        caption="20語の、出典の記録（2026年12月14日）"
        heads={["記録", "語数", "例"]}
        short={["記録", "語数", "例"]}
        rows={[["確認済み", "11", "津軽「わらはんど」・南部「わらし」「おぼっこ」・仙台「おぼこ」・山形「おぼご」「んぼこ」・福島「やや」・富山「ねね」・信州「ぼこ」・飛騨「にかご」・沖縄「わらばー」"], ["記録なし", "9", "福島「こめら」・富山「わらべしい」・名古屋「おぼこい」・飛騨「ぼぼ」・大阪「ややこ」・鳥取「あこち」・讃岐「ちょんまいさん」・長崎「いが」「こどん」"]]}
      />
      <P>
        20語のうち、出典の記録で確認済みなのは11語で、記録がまだない語が9語です（2026年12月14日時点）。
        東北の「おぼこ」の3語は、すべて確認済みで、国立国会図書館の古い方言集に載っています。
        「ややこ」（大阪）と「あこち」（鳥取）は、記録がまだありません。間違いと決めたわけではなく、別の資料で裏づけた記録が無い、という意味です。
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

      <H2 id="needs">赤ちゃん・子どもの周りの語：幼児語・あやす・ませている</H2>
      <P>
        赤ちゃん・子どもを指す語のほかに、辞典には、子どもに向けて使う語や、子どもの様子を表す語が載っています。4語を並べました。
      </P>
      <CompactTable
        caption="幼児語・あやす・ませているの語（2026年12月27日・方言ラボの辞典）"
        heads={["場面", "語（方言）", "辞典の語釈", "辞典の例文"]}
        rows={[
          ["幼児語（座る）", "おっちゃんこ（北海道弁）", "（幼児語で）座ること", "ほら、ここにおっちゃんこしなさい。"],
          ["幼児語（うどん）", "ぴっぴ（讃岐弁）", "うどん（幼児語）", "今日のお昼はぴっぴ食べよか。"],
          ["あやす", "ちょろがす（金沢弁）", "幼児をあやす・かまう", "ばーばは、赤ちゃんをちょろがすが、うまいじ。"],
          ["大人びている", "おせらしい（神戸弁）", "大人びている、ませている", "あの子、まだ小さいのにおせらしい口きくなあ。"],
        ]}
      />
      <P>
        <strong>つまずきやすい語：</strong>
        <strong>「ぴっぴ」は、讃岐では「うどん（幼児語）」です。</strong>例文は「今日のお昼はぴっぴ食べよか。」で、辞典の語釈にあるとおり、食べ物の幼児語です。北海道の「おっちゃんこ」は、語釈が「（幼児語で）座ること」で、子どもに「ここにおっちゃんこしなさい」と声をかける形です。神戸の「おせらしい」は、「大人びている、ませている」で、赤ちゃんの語ではなく、小さな子の口ぶりをいう語です。
      </P>

      <H2 id="s7">まとめ：次にやること</H2>
      <ul className="list-disc pl-6 mb-4 text-base leading-[1.95] space-y-2">
        <li>赤ちゃん・子どもの意味を持つ語は、辞典に20語・14方言。赤ちゃんが11語、子どもが7語。</li>
        <li>赤ちゃんの「おぼこ」は南部・仙台・山形、「やや」は福島と大阪。</li>
        <li>子どもの「わら」は、津軽・南部・沖縄。南部弁は、赤ちゃんと子どもで語が分かれている。</li>
        <li>確認済みは11語。「おぼこ」の3語は確認済み。</li>
      </ul>
      <P>
        次にやることは、自分の地元の言い方が20語のどれに近いかを探すことです。方言変換で、標準語の文を地元の言い方に直すと、語の違いが見えてきます。
      </P>
      <P>
        <Link href="/translate/tsugaru" className="inline-flex min-h-[48px] items-center text-sm font-bold text-primary-text underline underline-offset-2">
          → 津軽弁変換と、言葉一覧（意味・例文つき）
        </Link>
      </P>
      <P>
        <Link href="/translate/sendai" className="inline-flex min-h-[48px] items-center text-sm font-bold text-primary-text underline underline-offset-2">
          → 仙台弁変換と、言葉一覧
        </Link>
      </P>
      <P>
        <Link href="/translate/okinawa" className="inline-flex min-h-[48px] items-center text-sm font-bold text-primary-text underline underline-offset-2">
          → 沖縄方言変換と、言葉一覧
        </Link>
      </P>
      <P>
        <Link href="/shindan" className="inline-flex min-h-[48px] items-center text-sm font-bold text-primary-text underline underline-offset-2">
          → 方言診断（全10問）
        </Link>
      </P>

      <P>この記事の数字は、出どころで2つに分かれます。</P>
      <ul className="list-disc pl-6 mb-4 text-base leading-[1.95] space-y-2">
        <li>語の数と形の分類：方言ラボの辞典を、2026年12月14日に自分で数えた自社集計です。</li>
        <li>出典の記録：国立国会図書館の古い方言集、山形県のサイト、国立国語研究所の沖縄語辞典などと、辞典の語を照らし合わせた記録です。</li>
      </ul>

      <P>
        小さい子どもだけでなく、物の小さいの言い方は、<Link href="/blog/ookii-chiisai-hogen-zunee-ikai-koma" className="text-primary-text underline underline-offset-2">「大きい」「小さい」の方言の記事</Link>にあります。
      </P>

      <Note title="確かめたこと、確かめられていないこと">
        <ul className="list-disc pl-5 space-y-1.5">
          <li>
            確かめたこと：辞典の全語（3,402語・36方言）から、語釈に「赤ちゃん」「赤ん坊」「子ども」を含む語を機械で集め、子どもそのものではない2語を除いた20語を数えました（2026年12月14日）。
          </li>
          <li>
            確かめられていないこと：「おぼこ」「やや」の語源、各県での使われ方の広がり、いまの若い世代の使い方。記録のない9語の、別資料での裏づけ。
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
            label: "Wikipedia「飛騨弁」 辞典の出典記録より",
            url: "https://ja.wikipedia.org/wiki/飛騨弁",
          },
          {
            label: "やまがた子育て応援サイト 山形弁講座（山形県） 辞典の出典記録より",
            url: "https://kosodate.pref.yamagata.jp/dialect/dictionary",
          },
          {
            label: "沖縄語辞典 データ集（国立国語研究所） 辞典の出典記録より",
            url: "https://mmsrv.ninjal.ac.jp/okinawago/",
          },
        ]}
      />
    </ArticleShell>
  );
}
