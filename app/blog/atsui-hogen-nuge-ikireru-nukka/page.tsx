import FaqLd from "@/components/FaqLd";
import type { Metadata } from "next";
import { ogMeta } from "@/lib/og";
import Link from "next/link";
import { ArticleShell, H2, P, Note, Sources } from "@/components/article";
import { getArticle } from "@/lib/articles";
import { ArticleToc } from "@/components/ArticleToc";
import { BarFig } from "@/components/BarFig";
import { CompactTable, BigNums, SentenceList } from "@/components/ArticleBlocks";

const article = getArticle("atsui-hogen-nuge-ikireru-nukka")!;

export const metadata: Metadata = {
  title: `${article.title} | 方言ラボ`,
  description: article.description,
  alternates: { canonical: "https://hogen.mainichi-lab.com/blog/atsui-hogen-nuge-ikireru-nukka" },
  ...ogMeta({ title: `${article.title} | 方言ラボ`, description: article.description, path: "/blog/atsui-hogen-nuge-ikireru-nukka", type: "article", image: { path: "/og/blog-atsui-hogen-nuge-ikireru-nukka.jpg", alt: "暑いの方言を辞典の12語で数えた" } }),
};

const LINK = "text-primary-text underline underline-offset-2";

const FAQ: { q: string; a: string }[] = [{"q": "「いきる」「いきれる」は、蒸し暑いという意味ですか？", "a": "辞典では、静岡弁の「いきれる」、飛騨弁と広島弁の「いきる」が、蒸し暑いの意味で載っています。静岡弁の「いきれる」は、Wikipediaの記述で確認済みです。広島弁の「いきる」は、広島県の古い方言集では「騒ぐ」の意味で載っていて、蒸し暑いの意味は見つからなかったので、未確認として扱っています。"},
  {"q": "「ぬっか」は、暖かいと暑いのどちらですか？", "a": "辞典では、博多弁・熊本弁とも、暖かいと暑いの両方の意味が載っています。例文は、どちらも暖かい日の場面です。"},
  {"q": "秋田弁の「ぬげ」は、確かな言葉ですか？", "a": "辞典には「ぬげ＝暑い」と載っていますが、出典の記録はまだありません。確認できていない語なので、「辞典に載っている」という形で紹介しています。山形弁の「あっつぇ」も、同じく記録がまだありません。"},
  {"q": "沖縄方言の「あちさん」は、確認できていますか？", "a": "はい。国立国語研究所の「沖縄語辞典」データ集に、首里方言の「暑い・熱い」の語として載っていて、確認済みです。例文は「かき氷食べに行こう」という場面です。"},
  {"q": "12語は、各地でよく使われている順ですか？", "a": "いいえ。辞典に載っている語の数で、各地での使われ方の多さではありません。語を分けたのは、辞典の語釈の文字で、同じ語源かどうかではありません。"}];

export default function Page() {
  return (
    <ArticleShell article={article}>
      <FaqLd faq={FAQ} />
      <P>
        <strong>先に結論です。</strong>
        <strong>
          辞典で暑さに関わる語は12語（12方言）で、蒸し暑いは茨城・静岡・飛騨・広島の4語でした（2026年12月28日時点）。
        </strong>
        部屋・窓・クーラーが出てくる例文は12語のうち4つで、「いきる」「いきれる」の3語と、長崎弁の「ほめく」でした。
      </P>
      <BigNums
        caption="方言ラボの辞典を、2026年12月28日に数えました（自社集計）。"
        items={[
          { n: "12", unit: "語", label: "暑さに関わる語（12方言）" },
          { n: "4", unit: "語", label: "「蒸し暑い」の意味の語（茨城・静岡・飛騨・広島）" },
          { n: "4", unit: "つ", label: "例文が部屋・窓・クーラーの場面（12語のうち）" }
        ]}
      />
      <P>
        「暑い」を、方言でどう言うか。辞典から、暑さに関わる語を12語集めました。
        「いきる」「ぬっか」のように、「あつい」とは別の形で暑さを言う語も目立ちます。
        この記事では、暑い・蒸し暑い・暖かいの境目を、辞典の語釈と例文で数えます。出典の記録で確認できた語と、そうでない語は、分けて書きます。
      </P>

      <ArticleToc items={[
        { id: "s1", label: "暑いの方言は、辞典に12語ある" },
        { id: "s2", label: "「暑い」の4語：ぬげ・あっつぇ・あっちぇ・あちさん" },
        { id: "s3", label: "「蒸し暑い」の4語：例文は室内の場面が多い" },
        { id: "s4", label: "「ぬっか」：暖かいと暑いを、同じ語で言う" },
        { id: "s5", label: "出典の記録を、語ごとに確かめる" },
        { id: "needs", label: "「ぬるい」「熱い」「ねつい」の語（辞典）" },
      ]} />

      <H2 id="s1">暑いの方言は、辞典に12語ある</H2>
      <CompactTable
        caption="暑さの語を、意味で分けた数（辞典・2026年12月28日）"
        heads={["意味", "語数", "語"]}
        short={["意味", "語数", "語"]}
        rows={[["暑い", "4", "ぬげ・あっつぇ・あっちぇ・あちさん"], ["蒸し暑い", "4", "ぼやぼやする・いきれる・いきる（2）"], ["暖かい・暑い", "2", "ぬっか（博多・熊本）"], ["暑さで起きること", "2", "ほめく（長崎）・わく（和歌山）"]]}
      />
      <P>
        辞典で、暑さに関わる語は12語・12方言で、意味で分けると、暑いが4語、蒸し暑いが4語、暖かい・暑いが2語、暑さで起きることが2語でした（2026年12月28日時点・自社集計）。
      </P>
      <P>
        語釈に「暑」か「蒸」の字を含む語を数えていて、「暑さで起きること」の2語（ほめく・わく）も含みます。新潟弁の「ぽっぽやき」は、蒸しパンの菓子の名前なので、数に入れていません。
        この数は、辞典に載っている語の数です。各地で、どの形がよく使われているかを表す数ではありません。
      </P>

      <H2 id="s2">「暑い」の4語：ぬげ・あっつぇ・あっちぇ・あちさん</H2>
      <BarFig
        items={[
          { label: "暑い", value: 4 },
          { label: "蒸し暑い", value: 4 },
          { label: "暖かい・暑い（ぬっか）", value: 2, dim: true },
          { label: "暑さで起きること", value: 2, dim: true }
        ]}
        max={5}
        unit="語"
        ariaLabel="暑さの語を、意味で数えた"
        caption="意味ごとの語数（辞典・2026年12月28日）"
      />
      <P>
        <strong>「暑い」の意味の4語は、秋田弁の「ぬげ」、山形弁の「あっつぇ」、新潟弁の「あっちぇ」、沖縄方言の「あちさん」で、東北に2語、新潟と沖縄に1語ずつでした。</strong>
        「あ」で始まるのは、あっつぇ・あっちぇ・あちさんの3語で、秋田弁の「ぬげ」だけが、別の形です。新潟弁の「あっちぇ」は、山形県の古い方言集にも「あつちえ（暑い）」として載っています。
      </P>
      <P>
        4語のうち、出典の記録で確認済みなのは、新潟弁の「あっちぇ」と、沖縄方言の「あちさん」の2語です。
      </P>
      <SentenceList
        caption="「暑い」の、辞典の例文"
        items={[
          { s: "今日はぬげぐてまいったじゃ。", note: "秋田弁「ぬげ」" },
          { s: "今日はやたらあっつぇなあ。", note: "山形弁「あっつぇ」" },
          { s: "今日はばかあっちぇねー。", note: "新潟弁「あっちぇ」" },
          { s: "今日はあちさんやー、かき氷食べに行こう。", note: "沖縄方言「あちさん」" }
        ]}
      />
      <P>
        秋田の言葉は<Link href="/blog/akita-kadaru-tagu" className={LINK}>秋田弁の記事</Link>、山形は<Link href="/blog/yamagata-ben-basama-zuntsa-yaroko" className={LINK}>山形弁の記事</Link>、新潟は<Link href="/blog/niigata-ben-te-rate-suke" className={LINK}>新潟弁の記事</Link>で、例文を読めます。
      </P>

      <H2 id="s3">「蒸し暑い」の4語：例文は室内の場面が多い</H2>
      <CompactTable
        caption="「蒸し暑い」の4語と、例文の場面（辞典・2026年12月28日）"
        heads={["語", "方言", "例文の場面", "出典の記録"]}
        short={["語", "方言", "場面", "記録"]}
        rows={[["ぼやぼやする", "茨城弁", "汗がだくだく", "記録なし"], ["いきれる", "静岡弁", "部屋の中", "確認"], ["いきる", "飛騨弁", "窓を開ける", "記録なし"], ["いきる", "広島弁", "クーラーを入れる", "未確認"]]}
      />
      <P>
        <strong>「蒸し暑い」の4語のうち、静岡・飛騨・広島の3語は、例文が部屋・窓・クーラーの場面で、室内の蒸し暑さを言う形でした。</strong>
        室内の場面は、長崎弁の「ほめく」（部屋の中が暑くなる）を足すと、12語のうち4つです。
        茨城弁の「ぼやぼやする」だけが、場所を言わずに、汗をかく場面の例文でした。
      </P>
      <P>
        広島弁の「いきる」は、広島県の古い方言集では「騒ぐ」の意味で載っていて、蒸し暑いの意味は見つかりませんでした。1冊の資料の記述なので、誤りとは言い切らず、未確認として扱っています。
        静岡の言葉は<Link href="/blog/shizuoka-ben-ra-dani-jan" className={LINK}>静岡弁の記事</Link>、飛騨は<Link href="/blog/hida-ben-yasa-maika" className={LINK}>飛騨弁の記事</Link>、広島は<Link href="/blog/hiroshima-ben-ware-odore-ninshou" className={LINK}>広島弁の記事</Link>で読めます。
      </P>

      <H2 id="s4">「ぬっか」：暖かいと暑いを、同じ語で言う</H2>
      <CompactTable
        caption="「ぬっか」の、辞典の記述（博多弁・熊本弁）"
        heads={["方言", "語釈", "例文", "出典の記録"]}
        short={["方言", "語釈", "例文", "記録"]}
        rows={[["博多弁", "暖かい、暑い", "今日はぬっかけん、上着はいらんばい。", "記録なし"], ["熊本弁", "暖かい・暑い", "今日はぬっかねー、春んごたる。", "記録なし"]]}
      />
      <P>
        <strong>博多弁と熊本弁の「ぬっか」は、辞典で「暖かい」と「暑い」の両方の意味が載っていて、例文はどちらも、上着がいらない日や、春のような日の場面でした。</strong>
        標準語では「暖かい」と「暑い」が別の言葉ですが、この2語は、辞典で、1つの言葉に両方の意味が載っています。
      </P>
      <P>
        ただし、例文が2つとも暖かい日の場面なので、真夏の暑さまで「ぬっか」と言うのかは、辞典の記述だけでは分かりません。
      </P>
      <P>
        博多の言葉は<Link href="/blog/hakata-ben-bai-tai-to-tchan" className={LINK}>博多弁の記事</Link>、熊本は<Link href="/blog/kumamoto-ben-bai-tai-ken" className={LINK}>熊本弁の記事</Link>で読めます。暖かいの言い方は、<Link href="/blog/atatakai-hogen-nukui-nukutai-nukka" className={LINK}>あたたかいの方言の記事</Link>で、20語を並べました。
      </P>

      <H2 id="s5">出典の記録を、語ごとに確かめる</H2>
      <CompactTable
        caption="12語の、出典の記録（2026年12月28日）"
        heads={["記録", "語数", "例"]}
        short={["記録", "語数", "例"]}
        rows={[["確認済み", "3", "あっちぇ（新潟）・いきれる（静岡）・あちさん（沖縄）"], ["未確認", "1", "広島弁「いきる」"], ["記録なし", "8", "ぬげ・あっつぇ・ぼやぼやする・いきる（飛騨）・ぬっか（2）・ほめく・わく"]]}
      />
      <P>
        12語のうち、出典の記録で確認済みなのは3語、記録がまだない語が8語、資料と合わなかった語が1語です。
        確認済みの3語は、新潟弁が新潟県観光協会のページ（山形県の古い方言集にも同じ形）、静岡弁がWikipedia、沖縄方言が国立国語研究所の「沖縄語辞典」データ集の記述です。
        記録がまだない語は、資料と照らし合わせて、順に確かめていきます。
      </P>

      <H2 id="needs">「ぬるい」「熱い」「熱心」と間違えやすい語も、辞典で引く</H2>
      <P>
        暑いの隣には、ぬるい・熱い、そして形が似た別の意味の語があります。辞典に載っている6語を並べました。
      </P>
      <CompactTable
        caption="ぬるい・熱い・形が似た語（2026年12月28日・方言ラボの辞典）"
        heads={["場面", "語（方言）", "辞典の語釈", "辞典の例文"]}
        rows={[
          ["ぬるい", "ぬるっこい（茨城弁）", "ぬるい", "お風呂ぬるっこいがら、もう少し沸がすべ。"],
          ["ものすごく熱い", "ちんちこちん（名古屋弁）", "ものすごく熱い", "この味噌煮込み、ちんちこちんだで気をつけやあ。"],
          ["非常に熱い様子", "ちんちん（名古屋弁）", "非常に熱い様子", "風呂がチンチンで入れんわ。"],
          ["熱心だ", "ねつい（山口弁）", "熱心だ、念入りだ", "あの人はほんにねつい人じゃ。"],
          ["しつこい・熱心な", "ねつい（伊予弁）", "しつこい、熱心な", "あの勧誘はねついけん困るわい。"],
          ["暑い・熱い", "あっちぇ（新潟弁）", "暑い・熱い", "今日はばかあっちぇねー。"],
        ]}
      />
      <P>
        <strong>つまずきやすい語：</strong>
        山口と伊予の「ねつい」は、形が「熱い」に近いのですが、辞典の語釈は山口が「熱心だ、念入りだ」、伊予が「しつこい、熱心な」で、暑さの語ではありません。例文も、人の様子（山口「あの人はほんにねつい人じゃ。」、伊予「あの勧誘はねついけん困るわい。」）です。同じ形でも、山口は熱心さ、伊予は熱心さに加えてしつこさまで、載っている意味の幅が違います。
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
        <li>暑い・蒸し暑いの意味を持つ語は、辞典に12語・12方言。蒸し暑いは4語で、暑いと同じ数。</li>
        <li>「いきる」「いきれる」の3語と「ほめく」の例文は、部屋・窓・クーラーの室内の場面。</li>
        <li>博多・熊本の「ぬっか」は、暖かいと暑いの両方の意味。例文は2つとも暖かい日。</li>
        <li>確認済みは3語。広島弁「いきる」は、資料と意味が合わなかった。</li>
      </ul>
      <P>
        次にやることは、自分の地元の言い方が12語のどれに近いかを探すことです。方言変換で、「今日は暑いね」を地元の言い方に直すと、語の違いが見えてきます。
      </P>
      <P>
        <Link href="/translate/shizuoka" className="inline-flex min-h-[48px] items-center text-sm font-bold text-primary-text underline underline-offset-2">
          → 静岡弁変換と、言葉一覧（意味・例文つき）
        </Link>
      </P>
      <P>
        <Link href="/translate/hakata" className="inline-flex min-h-[48px] items-center text-sm font-bold text-primary-text underline underline-offset-2">
          → 博多弁変換と、言葉一覧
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
        <li>語の数と意味の分類：方言ラボの辞典を、2026年12月28日に自分で数えた自社集計です。</li>
        <li>出典の記録：国立国会図書館の古い方言集、Wikipedia、国立国語研究所の資料などと、辞典の語を照らし合わせた記録です。</li>
      </ul>

      <Note title="確かめたこと、確かめられていないこと">
        <ul className="list-disc pl-5 space-y-1.5">
          <li>
            確かめたこと：辞典の全語（3,402語）から、語釈に「暑」か「蒸」の字を含む語を機械で集め、蒸しパンの菓子の1語を除いた12語を数えました（2026年12月28日）。
          </li>
          <li>
            確かめられていないこと：「いきる」「ぬっか」の語源、各県での使われ方の広がり、いまの若い世代の使い方。記録のない8語の、別資料での裏づけ。
          </li>
          <li>
            見方の限界：意味で分けたのは、辞典の語釈の文字で、使う人の感覚ではありません。例文の場面は、辞典の例文1つずつの数え方です。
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
            label: "Wikipedia「静岡弁」 辞典の出典記録より",
            url: "https://ja.wikipedia.org/wiki/静岡弁",
          },
          {
            label: "新潟県観光協会「新潟県の方言紹介」 辞典の出典記録より",
            url: "https://niigata-kankou.or.jp/location/dialect",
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
