import FaqLd from "@/components/FaqLd";
import type { Metadata } from "next";
import { ogMeta } from "@/lib/og";
import Link from "next/link";
import { ArticleShell, H2, P, Note, Sources } from "@/components/article";
import { getArticle } from "@/lib/articles";
import { ArticleToc } from "@/components/ArticleToc";
import { BarFig } from "@/components/BarFig";
import { CompactTable, BigNums, SentenceList } from "@/components/ArticleBlocks";

const article = getArticle("atatakai-hogen-nukui-nukutai-nukka")!;

export const metadata: Metadata = {
  title: `${article.title} | 方言ラボ`,
  description: article.description,
  alternates: { canonical: "https://hogen.mainichi-lab.com/blog/atatakai-hogen-nukui-nukutai-nukka" },
  ...ogMeta({ title: `${article.title} | 方言ラボ`, description: article.description, path: "/blog/atatakai-hogen-nukui-nukutai-nukka", type: "article", image: { path: "/og/blog-atatakai-hogen-nukui-nukutai-nukka.jpg", alt: "あたたかいの方言を辞典の20語で数えた" } }),
};

const LINK = "text-primary-text underline underline-offset-2";

const FAQ: { q: string; a: string }[] = [{"q": "「ぬくい」は、関西の言葉ですか？", "a": "辞典では、「ぬくい」が大阪弁・神戸弁・山口弁・阿波弁の4方言に載っていて、近畿・中国・四国です。ただし、神戸・山口・阿波の「ぬくい」は、資料では、他の地方でも使う語として確認されています。関西だけの言葉とは言えません。"},
  {"q": "「ぬくとい」と「ぬくたい」は、同じ意味ですか？", "a": "辞典の語釈は、どちらも、暖かい・あたたかいの意味です。「ぬくとい」は富山・静岡・飛騨の3語、「ぬくたい」は伊勢・和歌山の2語で、地域が分かれています。語釈が同じなので、意味の違いは、辞典からは分かりません。"},
  {"q": "「ぬっか」は、暖かいですか、暑いですか？", "a": "辞典では、博多弁が「暖かい、暑い」、熊本弁が「暖かい・暑い」で、両方の意味が載っています。例文は、上着がいらない日と、春のような日です。暑いの方言は、別の記事で12語を数えています。"},
  {"q": "東日本に、「ぬ」で始まらない言い方はありますか？", "a": "辞典では、茨城弁の「のっこい」と、信州弁の「のっとい」の2語が、「の」で始まる暖かいの言葉です。20語のうち、「ぬ」で始まらないのは、この2語だけでした。"},
  {"q": "20語は、各地でよく使われている順ですか？", "a": "いいえ。辞典に載っている語の数で、各地での使われ方の多さではありません。語を分けたのは、辞典の語釈と語の形で、同じ語源かどうかではありません。"}];

export default function Page() {
  return (
    <ArticleShell article={article}>
      <FaqLd faq={FAQ} />
      <P>
        <strong>先に結論です。</strong>
        <strong>
          辞典で「あたたかい」「温まる」「温める」の意味を持つ語は20語（17方言）で、18語が「ぬ」で始まり、「の」で始まるのは茨城弁と信州弁の2語だけでした（2026年12月28日時点）。
        </strong>
        暖かいの「ぬくい」4語は、大阪・神戸・山口・阿波で、すべて近畿から西にあります。
      </P>
      <BigNums
        caption="方言ラボの辞典を、2026年12月28日に数えました（自社集計）。"
        items={[
          { n: "20", unit: "語", label: "あたたかい・温まる・温めるの意味を持つ語（17方言）" },
          { n: "18", unit: "語", label: "「ぬ」で始まる語（20語のうち）" },
          { n: "8", unit: "語", label: "出典の記録で確認済みの語（20語のうち）" }
        ]}
      />
      <P>
        「あたたかい」を、方言でどう言うか。辞典から、あたたかい・温まる・温めるの意味を持つ語を20語集めました。
        語を並べると、ほとんどが「ぬく」「ぬっ」の形で、そこに「の」で始まる形が少し混じります。
        この記事では、形ごとに、どの地域にあるかを数えます。出典の記録で確認できた語と、そうでない語は、分けて書きます。
      </P>

      <ArticleToc items={[
        { id: "s1", label: "あたたかいの方言は、辞典に20語ある" },
        { id: "s2", label: "形ごとに数える：ぬくい・ぬくとい・ぬくたい・ぬっか" },
        { id: "s3", label: "「暖かい」の例文の場面と、「の」で始まる2語" },
        { id: "s4", label: "「温まる」「温める」の6語：風呂とレンジの場面" },
        { id: "s5", label: "出典の記録を、語ごとに確かめる" },
        { id: "needs", label: "「ぬるい」「蒸し暑い」「熱い」の語（辞典）" },
      ]} />

      <H2 id="s1">あたたかいの方言は、辞典に20語ある</H2>
      <CompactTable
        caption="あたたかいの語を、意味で分けた数（辞典・2026年12月28日）"
        heads={["意味", "語数", "例"]}
        short={["意味", "語数", "例"]}
        rows={[["暖かい・あたたかい", "14", "ぬくい・ぬくとい・ぬっか・のっこい など"], ["温まる", "4", "ぬぐだまる（津軽・南部）・ぬくとまる・ぬくもる"], ["温める", "2", "ぬくめる（広島・山口）"]]}
      />
      <P>
        辞典で、あたたかい・温まる・温めるの意味を持つ語は20語・17方言で、意味で分けると、暖かいが14語、温まるが4語、温めるが2語でした（2026年12月28日時点・自社集計）。
        語釈に「暖」「温」「あたた」の字を含む語を数えています。
        この数は、辞典に載っている語の数です。各地で、どの形がよく使われているかを表す数ではありません。
      </P>

      <H2 id="s2">形ごとに数える：ぬくい・ぬくとい・ぬくたい・ぬっか</H2>
      <CompactTable
        caption="暖かいの14語を、形で分けた数（辞典・2026年12月28日）"
        heads={["形", "語数", "方言", "地方"]}
        short={["形", "語数", "方言", "地方"]}
        rows={[["ぬくい", "4", "大阪・神戸・山口・阿波", "近畿・中国・四国"], ["ぬくとい", "3", "富山・静岡・飛騨", "甲信越・北陸・東海"], ["ぬくたい", "2", "伊勢・和歌山", "東海・近畿"], ["ぬっか", "2", "博多・熊本", "九州"], ["ぬきー", "1", "岡山", "中国"], ["のっこい・のっとい", "2", "茨城・信州", "関東・甲信越"]]}
      />
      <BarFig
        items={[
          { label: "ぬくい", value: 4 },
          { label: "ぬくとい", value: 3 },
          { label: "ぬくたい", value: 2, dim: true },
          { label: "ぬっか", value: 2, dim: true },
          { label: "のっこい・のっとい", value: 2, dim: true },
          { label: "ぬきー", value: 1, dim: true }
        ]}
        max={5}
        unit="語"
        ariaLabel="暖かいの語を、形で数えた"
        caption="形ごとの語数（辞典・2026年12月28日）"
      />
      <P>
        <strong>「ぬくい」は、大阪・神戸・山口・阿波の4語で、近畿・中国・四国にあり、東日本には1語もありませんでした。</strong>
        「ぬくとい」は、富山・静岡・飛騨の3語で、すべて中部にあります。「ぬくたい」は、伊勢と和歌山の2語です。
        「ぬっか」は、博多弁と熊本弁の2語で、暖かいと暑いの両方の意味です。暑いの方が先に知りたい人は、<Link href="/blog/atsui-hogen-nuge-ikireru-nukka" className={LINK}>暑いの方言の記事</Link>も読めます。
      </P>

      <H2 id="s3">「暖かい」の例文の場面と、「の」で始まる2語</H2>
      <SentenceList
        caption="「暖かい」の、辞典の例文（場面で4つ）"
        items={[
          { s: "今日はぬくたいで、散歩日和やなあ。", note: "伊勢弁。散歩日和（同じ場面が4語）" },
          { s: "今日はぬっかけん、上着はいらんばい。", note: "博多弁。上着がいらない（同じ場面が3語）" },
          { s: "こたつがぬくといがいちゃ。", note: "富山弁。こたつの暖かさ（同じ場面が2語）" },
          { s: "今日はぬっかねー、春んごたる。", note: "熊本弁。春のよう（同じ場面が2語）" }
        ]}
      />
      <P>
        <strong>「の」で始まる暖かいは、茨城弁の「のっこい」と、信州弁の「のっとい」の2語だけで、20語のうち、「ぬ」で始まらないのはこの2語でした。</strong>
        2語とも東日本にあり、茨城は関東、信州は甲信越です。「ぬ」で始まる18語は、津軽・南部の東北から、九州までに広がっています。
      </P>
      <P>
        暖かいの例文14語を場面で数えると、散歩日和が4語、上着がいらないが3語、こたつと春が2語ずつで、残る3語は、気持ちよさなどを言う文でした。
      </P>
      <P>
        茨城の言葉は<Link href="/blog/ibaraki-ben-tohoku-kanto" className={LINK}>茨城弁の記事</Link>、信州は<Link href="/blog/shinshu-ben-kowai-zura-ni" className={LINK}>信州弁の記事</Link>、富山は<Link href="/blog/toyama-ben-cha-nene-bayaku" className={LINK}>富山弁の記事</Link>で読めます。
      </P>

      <H2 id="s4">「温まる」「温める」の6語：風呂とレンジの場面</H2>
      <CompactTable
        caption="温まる・温めるの6語と、例文の場面（辞典・2026年12月28日）"
        heads={["語", "方言", "意味", "例文の場面"]}
        short={["語", "方言", "意味", "場面"]}
        rows={[["ぬぐだまる", "津軽", "温まる", "ストーブ"], ["ぬぐだまる", "南部", "温まる", "風呂"], ["ぬくとまる", "静岡", "温まる", "風呂"], ["ぬくもる", "伊勢", "温まる", "風呂"], ["ぬくめる", "広島", "温める", "ご飯をレンジで"], ["ぬくめる", "山口", "温める", "ご飯をレンジで"]]}
      />
      <P>
        <strong>温まる・温めるの6語のうち、5語の例文が、風呂（3語）かレンジ（2語）の場面で、「ぬくめる」の2語は、どちらも、ご飯をレンジで温める場面でした。</strong>
        「ぬぐだまる」は、津軽弁と南部弁の2語で、津軽弁の例文はストーブ、南部弁の例文は風呂です。
        「ぬくとまる」は静岡弁、「ぬくもる」は伊勢弁で、どちらも風呂の場面です。
      </P>
      <P>
        津軽・南部の言葉は<Link href="/blog/tsugaru-ben-hande-ja" className={LINK}>津軽弁の記事</Link>と<Link href="/blog/nanbu-ben-gansu-tsugaru-chigai" className={LINK}>南部弁の記事</Link>、広島・山口の言葉は<Link href="/blog/hiroshima-ben-ware-odore-ninshou" className={LINK}>広島弁の記事</Link>と<Link href="/blog/yamaguchi-ben-buchi-cha-chotoru" className={LINK}>山口弁の記事</Link>で読めます。
      </P>

      <H2 id="s5">出典の記録を、語ごとに確かめる</H2>
      <CompactTable
        caption="20語の、出典の記録（2026年12月28日）"
        heads={["記録", "語数", "例"]}
        short={["記録", "語数", "例"]}
        rows={[["確認済み", "8", "ぬぐだまる（津軽・南部）・ぬくたい（伊勢）・ぬくい（神戸・山口・阿波）・ぬきー（岡山）・ぬくめる（山口）"], ["未確認", "1", "静岡弁「ぬくとい」"], ["記録なし", "11", "のっこい・のっとい・ぬくとい（富山・飛騨）・ぬっか（2）・ぬくい（大阪）など"]]}
      />
      <P>
        20語のうち、出典の記録で確認済みなのは8語、記録がまだない語が11語、裏づけが取れなかった語が1語です。
        確認済みの8語のうち、6語は、資料で、他の地方でも使う語とされています。たとえば神戸・山口・阿波の「ぬくい」は、広島県の古い方言集にも同じ語があります。
      </P>
      <P>
        静岡弁の「ぬくとい」は、県の資料の本文までたどり着けず、裏づけが取れていません。取れなかったことは、誤りの証明ではないので、未確認として扱っています。
      </P>

      <H2 id="needs">「ぬるい」「蒸し暑い」「熱い」の語も、辞典で引く</H2>
      <P>
        あたたかいの隣には、ぬるい・蒸し暑い・熱いがあります。辞典には、この近い意味の語が別に載っています。5語を並べました。
      </P>
      <CompactTable
        caption="ぬるい・蒸し暑い・熱いの語（2026年12月28日・方言ラボの辞典）"
        heads={["場面", "語（方言）", "辞典の語釈", "辞典の例文"]}
        rows={[
          ["ぬるい", "ぬるっこい（茨城弁）", "ぬるい", "お風呂ぬるっこいがら、もう少し沸がすべ。"],
          ["蒸し暑い", "いきれる（静岡弁）", "蒸し暑い", "今日は部屋の中がいきれてかなわんわ。"],
          ["暑い・熱い", "あっちぇ（新潟弁）", "暑い・熱い", "今日はばかあっちぇねー。"],
          ["暑い", "あちさん（沖縄方言）", "暑い", "今日はあちさんやー、かき氷食べに行こう。"],
          ["ものすごく熱い", "ちんちこちん（名古屋弁）", "ものすごく熱い", "この味噌煮込み、ちんちこちんだで気をつけやあ。"],
        ]}
      />
      <P>
        <strong>つまずきやすい語：</strong>
        新潟の「あっちぇ」は、語釈が「暑い・熱い」で、例文は「今日はばかあっちぇねー。」です。「あたたかい」ではなく、暑さ・熱さの語として載っています。名古屋の「ちんちこちん」も、語釈は「ものすごく熱い」で、例文は味噌煮込みの熱さの話です。熊本の「ぬっか」（暖かい・暑い）や伊勢の「ぬくたい」（あたたかい）と、形が近くても意味の幅が違います。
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
        <li>あたたかい・温まる・温めるの意味を持つ語は、辞典に20語・17方言。18語が「ぬ」で始まる。</li>
        <li>「ぬくい」の4語は、大阪・神戸・山口・阿波で、すべて近畿から西。東日本には1語もない。</li>
        <li>「の」で始まるのは、茨城弁「のっこい」と信州弁「のっとい」の2語だけ。</li>
        <li>確認済みは8語で、うち6語は、他の地方でも使う語。静岡弁「ぬくとい」は、裏づけが取れなかった。</li>
      </ul>
      <P>
        次にやることは、自分の地元の言い方が20語のどれに近いかを探すことです。方言変換で、「今日はあたたかいね」を地元の言い方に直すと、語の違いが見えてきます。
      </P>
      <P>
        <Link href="/translate/awa" className="inline-flex min-h-[48px] items-center text-sm font-bold text-primary-text underline underline-offset-2">
          → 阿波弁変換と、言葉一覧（意味・例文つき）
        </Link>
      </P>
      <P>
        <Link href="/translate/yamaguchi" className="inline-flex min-h-[48px] items-center text-sm font-bold text-primary-text underline underline-offset-2">
          → 山口弁変換と、言葉一覧
        </Link>
      </P>
      <P>
        <Link href="/translate/shizuoka" className="inline-flex min-h-[48px] items-center text-sm font-bold text-primary-text underline underline-offset-2">
          → 静岡弁変換と、言葉一覧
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
        <li>出典の記録：国立国会図書館の古い方言集、Wikipediaなどと、辞典の語を照らし合わせた記録です。</li>
      </ul>

      <Note title="確かめたこと、確かめられていないこと">
        <ul className="list-disc pl-5 space-y-1.5">
          <li>
            確かめたこと：辞典の全語（3,402語）から、語釈に「暖」「温」「あたた」の字を含む語を機械で集め、20語を数えました（2026年12月28日）。
          </li>
          <li>
            確かめられていないこと：「ぬくい」「ぬっか」の語源、各県での使われ方の広がり、いまの若い世代の使い方。記録のない11語の、別資料での裏づけ。
          </li>
          <li>
            見方の限界：形で分けたのは、辞典の見出しの文字で、発音やアクセントではありません。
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
            label: "Wikipedia「山口弁」 辞典の出典記録より",
            url: "https://ja.wikipedia.org/wiki/山口弁",
          },
        ]}
      />
    </ArticleShell>
  );
}
