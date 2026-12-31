import FaqLd from "@/components/FaqLd";
import type { Metadata } from "next";
import { ogMeta } from "@/lib/og";
import Link from "next/link";
import { ArticleShell, H2, P, Note, Sources } from "@/components/article";
import { getArticle } from "@/lib/articles";
import { ArticleToc } from "@/components/ArticleToc";
import { BarFig } from "@/components/BarFig";
import { CompactTable, BigNums, SentenceList } from "@/components/ArticleBlocks";

const article = getArticle("tsumetai-hogen-shakkoi-hyakkoi-hiyakoi")!;

export const metadata: Metadata = {
  title: `${article.title} | 方言ラボ`,
  description: article.description,
  alternates: { canonical: "https://hogen.mainichi-lab.com/blog/tsumetai-hogen-shakkoi-hyakkoi-hiyakoi" },
  ...ogMeta({ title: `${article.title} | 方言ラボ`, description: article.description, path: "/blog/tsumetai-hogen-shakkoi-hyakkoi-hiyakoi", type: "article", image: { path: "/og/blog-tsumetai-hogen-shakkoi-hyakkoi-hiyakoi.jpg", alt: "冷たいの方言を辞典の30語で数えた" } }),
};

const LINK = "text-primary-text underline underline-offset-2";

const FAQ: { q: string; a: string }[] = [{"q": "「ひゃっこい」と「ひやこい」は、同じ言葉ですか？", "a": "辞典では、別の語として載っています。「ひゃっこい」は山形・茨城・静岡・福島の4方言、「ひやこい」は讃岐・阿波・和歌山の3方言です。同じ語源かどうかは、この記事では調べていません。"},
  {"q": "「しばれる」は、冷たいという意味ですか？", "a": "いいえ。辞典では、南部弁の「しばれる」は「ひどく冷え込む」の意味です。冷たい物を言う語ではなく、気温の低さを言う語として載っています。"},
  {"q": "「ちべたい」「つべてー」は、標準語の「冷たい」と同じですか？", "a": "辞典の語釈は「冷たい」で、標準語と同じ意味です。出雲・金沢の「ちべたい」、信州の「つべてー」のように、音が少し変わった形が、10語ありました。"},
  {"q": "30語は、各地でよく使われている順ですか？", "a": "いいえ。辞典に載っている語の数で、各地での使われ方の多さではありません。語の系統は、語の頭の音で分けたもので、同じ語源かどうかは分けていません。"}];

export default function Page() {
  return (
    <ArticleShell article={article}>
      <FaqLd faq={FAQ} />
      <P>
        <strong>先に結論です。</strong>
        <strong>
          辞典で「冷たい」の意味の語は30語（26方言）で、冷え込みの語4語を足すと34語でした（2026年12月30日時点）。
        </strong>
        「ひゃっこい」の4方言はすべて東日本、「ひや・ひえ」の8語は近畿から西と伊勢で、東西で形が分かれていました。
      </P>
      <BigNums
        caption="方言ラボの辞典を、2026年12月30日に数えました（自社集計）。"
        items={[
          { n: "30", unit: "語", label: "「冷たい」の意味の語（26方言）" },
          { n: "26", unit: "語", label: "例文が水・川・井戸・沢の場面" },
          { n: "4", unit: "語", label: "冷え込み・凍る意味の語（信州・南部・飛騨）" }
        ]}
      />
      <P>
        「冷たい」を、方言でどう言うか。辞典から、冷たいの意味の語を30語集めました。
        「しゃっこい」「ひゃっこい」「ひやこい」のように、似た音で少しずつ違う形が、並んでいます。
        この記事では、30語を語の頭の音で5つに分けて、東と西のどちらに多いかを数えます。出典の記録で確認できた語と、そうでない語は、分けて書きます。
      </P>

      <ArticleToc items={[
        { id: "s1", label: "冷たいの方言は、辞典に30語ある" },
        { id: "s2", label: "「しゃっこい」系：北海道・東北と新潟の6語" },
        { id: "s3", label: "「ひゃっこい」は東、「ひや・ひえ」は西" },
        { id: "s4", label: "「ちべたい」「つんたか」：つめたいに近い10語" },
        { id: "s5", label: "冷え込みの語と、出典の記録" },
        { id: "needs", label: "水に浸す・凍るの語（辞典）" },
      ]} />

      <H2 id="s1">冷たいの方言は、辞典に30語ある</H2>
      <CompactTable
        caption="冷たいの30語を、語の頭の音で分けた数（辞典・2026年12月30日）"
        heads={["系統", "語数", "語"]}
        short={["系統", "語数", "語"]}
        rows={[["しゃっ系", "6", "しゃっこい（津軽・北海道・新潟）・しゃっこえ・しゃっけ（2）"], ["ひゃっこい", "4", "山形・茨城・静岡・福島"], ["ひや・ひえ系", "8", "ひやい（2）・ひやこい（3）・ひやか・ひやかい・ひえー"], ["ち・つ系", "10", "ちべたい（2）・ちみたい（2）・つべてー・つんたか ほか"], ["はっ系", "2", "はっけぇ（南部）・はっこい（富山）"]]}
      />
      <P>
        辞典で、「冷たい」の意味の語は30語・26方言で、語の頭の音で分けると、ち・つ系が10語、ひや・ひえ系が8語、しゃっ系が6語、ひゃっこいが4語、はっ系が2語でした（2026年12月30日時点・自社集計）。
        語釈が「冷たい」の語を数えていて、「ひどく冷え込む」などの4語は、別に数えています。
      </P>
      <P>
        分けたのは、語の頭の音だけで、同じ語源かどうかは調べていません。この数は、辞典に載っている語の数で、各地での使われ方の多さではありません。
      </P>

      <H2 id="s2">「しゃっこい」系：北海道・東北と新潟の6語</H2>
      <BarFig
        items={[
          { label: "ち・つ系", value: 10 },
          { label: "ひや・ひえ系", value: 8 },
          { label: "しゃっ系", value: 6 },
          { label: "ひゃっこい", value: 4, dim: true },
          { label: "はっ系", value: 2, dim: true }
        ]}
        max={10}
        unit="語"
        ariaLabel="冷たいの語を、系統で数えた"
        caption="系統ごとの語数（辞典・2026年12月30日）"
      />
      <P>
        <strong>「しゃっ」で始まる6語は、津軽・北海道・新潟の「しゃっこい」、仙台の「しゃっこえ」、秋田・新潟の「しゃっけ」で、北海道・東北に4語、新潟に2語でした。</strong>
        「しゃっ」で始まる語は、北海道・東北と新潟の方言だけで、関東から西には、1語もありません。新潟弁には、「しゃっこい」「しゃっけ」「ちびたい」の3語が載っています。
      </P>
      <P>
        6語のうち、出典の記録で確認済みなのは、津軽・北海道・秋田・新潟の5語です。
      </P>
      <SentenceList
        caption="「しゃっ系」の、辞典の例文"
        items={[
          { s: "この水しゃっこいな", note: "津軽弁「しゃっこい」" },
          { s: "この水しゃっこくてびっくりしたっちゃ", note: "仙台弁「しゃっこえ」" },
          { s: "この井戸水しゃっけなあ", note: "秋田弁「しゃっけ」" },
          { s: "雪触ったら手ぇがしゃっけなったて。", note: "新潟弁「しゃっけ」（雪の例文）" }
        ]}
      />
      <P>
        津軽は<Link href="/blog/tsugaru-ben-hande-ja" className={LINK}>津軽弁の記事</Link>、秋田は<Link href="/blog/akita-kadaru-tagu" className={LINK}>秋田弁の記事</Link>、仙台は<Link href="/blog/sendai-ben-ccha-dakara" className={LINK}>仙台弁の記事</Link>、新潟は<Link href="/blog/niigata-ben-te-rate-suke" className={LINK}>新潟弁の記事</Link>で読めます。
      </P>

      <H2 id="s3">「ひゃっこい」は東、「ひや・ひえ」は西</H2>
      <CompactTable
        caption="「ひゃっこい」と「ひや・ひえ系」の方言（辞典）"
        heads={["系統", "方言", "地方"]}
        short={["系統", "方言", "地方"]}
        rows={[["ひゃっこい", "山形・茨城・静岡・福島", "北海道・東北／関東／東海"], ["ひや・ひえ系", "和歌山・伊勢・広島・山口・讃岐・阿波・熊本・大分", "近畿／東海／中国／四国／九州"]]}
      />
      <P>
        <strong>「ひゃっこい」の4語は山形・茨城・静岡・福島の東日本で、「ひや」「ひえ」で始まる8語は、和歌山・伊勢・広島・山口・讃岐・阿波・熊本・大分の、近畿から西と伊勢でした。</strong>
        「ひやこい」は、和歌山・讃岐・阿波の3方言に載っていて、近畿から四国にまたがっています。広島弁と山口弁の「ひやい」は、同じ形です。
      </P>
      <P>
        東と西で、「ひゃっ」と「ひや」に分かれていますが、辞典に載っていない方言もあるので、境目の線までは引けません。
      </P>
      <P>
        ひゃっこいの4語のうち、確認済みは、茨城・静岡・福島の3語で、山形弁の「ひゃっこい」は、庄内の古い資料（荘内方言考）が「はつこい」の形で載せていて、辞典の見出しと食い違うため、未確認です。
        静岡は<Link href="/blog/shizuoka-ben-ra-dani-jan" className={LINK}>静岡弁の記事</Link>、福島は<Link href="/blog/fukushima-kowai-tsukareta" className={LINK}>福島弁の記事</Link>、茨城は<Link href="/blog/ibaraki-ben-tohoku-kanto" className={LINK}>茨城弁の記事</Link>、広島は<Link href="/blog/hiroshima-ben-ware-odore-ninshou" className={LINK}>広島弁の記事</Link>で読めます。
      </P>

      <H2 id="s4">「ちべたい」「つんたか」：つめたいに近い10語</H2>
      <CompactTable
        caption="「ち・つ系」10語の、辞典の記述"
        heads={["語", "方言", "出典の記録"]}
        short={["語", "方言", "記録"]}
        rows={[["ちべたい", "出雲弁", "記録なし"], ["ちんたか", "鹿児島弁", "確認"], ["つったえ", "山形弁", "記録なし"], ["ちびたい", "新潟弁", "確認"], ["ちべたい", "金沢弁", "記録なし"], ["つべてー", "信州弁", "記録なし"], ["ちみたい", "讃岐弁", "未確認"], ["つんたか", "長崎弁", "記録なし"], ["つみたー", "鳥取弁", "記録なし"], ["ちみたい", "飛騨弁", "記録なし"]]}
      />
      <P>
        <strong>「ち」「つ」で始まる10語は、出雲・金沢・新潟の「ち」、信州・鳥取・山形・長崎の「つ」など、東北から九州まで、広い範囲に分かれて載っています。</strong>
        標準語の「つめたい」に近い形が多く、地方を分けて並べても、共通の線は見えにくい系統です。
      </P>
      <P>
        10語のうち、確認済みなのは、新潟弁の「ちびたい」と、鹿児島弁の「ちんたか」の2語です。讃岐弁の「ちみたい」は、香川県立図書館の方言集が「ひやこい」だけを載せていて、未確認です。
      </P>
      <P>
        金沢の言葉は<Link href="/blog/kanazawa-ben-masshi-gen-gaine" className={LINK}>金沢弁の記事</Link>、信州は<Link href="/blog/shinshu-ben-kowai-zura-ni" className={LINK}>信州弁の記事</Link>、鳥取は<Link href="/blog/tottori-ben-da-ja-sanin-sanyo" className={LINK}>鳥取弁の記事</Link>で読めます。寒いの言い方は<Link href="/blog/samui-hogen-shibareru-sabui-hiisan" className={LINK}>寒いの方言の記事</Link>でも並べました。
      </P>

      <H2 id="s5">冷え込みの語と、出典の記録</H2>
      <SentenceList
        caption="冷え込みの語と、辞典の例文"
        items={[
          { s: "今朝はしみるねー。", note: "信州弁「しみる」（凍りつく・冷え込む）" },
          { s: "今朝はえらいしばれるなぁ、道こおってるぞ。", note: "南部弁「しばれる」（ひどく冷え込む）" },
          { s: "今朝はしみるなあ、水道が凍っとったわ。", note: "飛騨弁「しみる」（ひどく冷える・凍る）" }
        ]}
      />
      <P>
        冷え込みや凍る意味の語は、信州弁の「しみる」「かんじる」、南部弁の「しばれる」、飛騨弁の「しみる」の4語で、3つの方言にあり、例文はどれも「今朝」の場面でした。
        「冷たい」の30語は、26語が水・川・井戸・沢の場面で、3語がお茶・ジュース、1語が雪の場面でした。冷たいのは物で、冷え込みは朝の気温、と使い分けが分かれています。
      </P>
      <P>
        冷え込みの4語のうち、確認済みは、信州の「しみる」、南部の「しばれる」、飛騨の「しみる」の3語です。
      </P>
      <CompactTable
        caption="30語の、出典の記録（2026年12月30日）"
        heads={["記録", "語数"]}
        short={["記録", "語数"]}
        rows={[["確認済み", "14"], ["未確認", "2"], ["記録なし", "14"]]}
      />
      <P>
        確認済みの14語は、古い方言集（国立国会図書館）、Wikipedia、自治体の資料などに載っている語です。
        記録がまだない14語は、資料と照らし合わせて、順に確かめていきます。
      </P>

      <H2 id="needs">冷たい水のあとの語：水に浸す・ふやける・凍る</H2>
      <P>
        冷たい水の場面には、「冷たい」のほかに、水に浸す・凍るの語もあります。辞典に別の項目として載っている6語を並べました。
      </P>
      <CompactTable
        caption="水に浸す・凍るの語（2026年12月31日・方言ラボの辞典）"
        heads={["場面", "語（方言）", "辞典の語釈", "辞典の例文"]}
        rows={[
          ["水に浸す", "うるかす（北海道弁）", "水に浸す、ふやかす", "食べ終わったら茶碗うるかしといてね。"],
          ["水に浸す", "うるがす（山形弁）", "水に浸しておく", "茶碗、水さうるがしといでけろ。"],
          ["水につける", "ひやす（茨城弁）", "水につけておく", "茶碗、水さひやしといて。"],
          ["ふやける", "ほとびる（岡山弁）", "水を吸ってふやける", "豆をひと晩水につけてほとばしとけー。"],
          ["凍る", "すみる（仙台弁）", "凍る", "バケツの水すみってまったっちゃ。"],
          ["凍った路面", "きんかんなまなま（金沢弁）", "路面が凍ってつるつるの状態", "今朝は道がきんかんなまなまや、気ぃつけまっし。"],
        ]}
      />
      <P>
        <strong>つまずきやすい語：</strong>
        茨城の「ひやす」は、語釈が「水につけておく」で、例文は「茶碗、水さひやしといて。」です。冷たくする意味ではなく、食器を水につける言い方です。仙台の「すみる」は語釈が「凍る」、例文は「バケツの水すみってまったっちゃ。」で、金沢の「きんかんなまなま」は「路面が凍ってつるつるの状態」と、凍る場面でも語が分かれています。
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
        <li>「冷たい」の意味の語は、辞典に30語・26方言。語の頭の音で5つに分かれる。</li>
        <li>「ひゃっこい」は山形・茨城・静岡・福島の4方言、「ひや・ひえ」は近畿から西と伊勢の8語。</li>
        <li>例文の26語は、水・川・井戸・沢の場面。3語はお茶・ジュース。</li>
        <li>冷え込みの語（しみる・かんじる・しばれる）は、冷たい物ではなく、朝の気温を言う。</li>
      </ul>
      <P>
        次にやることは、自分の地元の言い方が、5つの系統のどれに近いかを探すことです。方言変換で、「この水、冷たいね」を地元の言い方に直すと、語の違いが見えてきます。
      </P>
      <P>
        <Link href="/translate/shizuoka" className="inline-flex min-h-[48px] items-center text-sm font-bold text-primary-text underline underline-offset-2">
          → 静岡弁変換と、言葉一覧（意味・例文つき）
        </Link>
      </P>
      <P>
        <Link href="/translate/tsugaru" className="inline-flex min-h-[48px] items-center text-sm font-bold text-primary-text underline underline-offset-2">
          → 津軽弁変換と、言葉一覧
        </Link>
      </P>
      <P>
        <Link href="/translate/hiroshima" className="inline-flex min-h-[48px] items-center text-sm font-bold text-primary-text underline underline-offset-2">
          → 広島弁変換と、言葉一覧
        </Link>
      </P>
      <P>
        <Link href="/shindan" className="inline-flex min-h-[48px] items-center text-sm font-bold text-primary-text underline underline-offset-2">
          → 方言診断（全10問）
        </Link>
      </P>

      <P>この記事の数字は、出どころで2つに分かれます。</P>
      <ul className="list-disc pl-6 mb-4 text-base leading-[1.95] space-y-2">
        <li>語の数と意味の分類：方言ラボの辞典を、2026年12月30日に自分で数えた自社集計です。</li>
        <li>出典の記録：国立国会図書館の古い方言集、Wikipedia、自治体の資料などと、辞典の語を照らし合わせた記録です。</li>
      </ul>

      <Note title="確かめたこと、確かめられていないこと">
        <ul className="list-disc pl-5 space-y-1.5">
          <li>
            確かめたこと：辞典の全語（3,402語）から、語釈に「冷た」「冷え」「冷や」を含む語を機械で集め、34語（うち語釈が「冷たい」の30語）を数えました（2026年12月30日）。
          </li>
          <li>
            確かめられていないこと：各語の語源、各県での使われ方の広がり、いまの若い世代の使い方。記録のない14語の、別資料での裏づけ。
          </li>
          <li>
            見方の限界：系統は語の頭の音で分けたもので、同じ語源かどうかは分けていません。東西の差は、辞典に載っている方言だけの話です。
          </li>
        </ul>
        そのため、「この形はここの方言」とは言い切らず、辞典に載っている、という形で書いています。
      </Note>

      <Sources
        items={[
          {
            label: "方言ラボ 辞典（見出し・例文・出典の記録） 2026年12月30日集計",
            url: "https://hogen.mainichi-lab.com/dict",
          },
          {
            label: "Wikipedia「北海道方言」 辞典の出典記録より",
            url: "https://ja.wikipedia.org/wiki/北海道方言",
          },
          {
            label: "Wikipedia「長野県方言」 辞典の出典記録より",
            url: "https://ja.wikipedia.org/wiki/長野県方言",
          },
          {
            label: "Wikipedia「飛騨弁」 辞典の出典記録より",
            url: "https://ja.wikipedia.org/wiki/飛騨弁",
          },
          {
            label: "香川県立図書館「さぬきのおもしろ方言集」 辞典の出典記録より",
            url: "https://www.library.pref.kagawa.lg.jp/know/local/local_8001",
          },
        ]}
      />
    </ArticleShell>
  );
}
