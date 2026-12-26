import FaqLd from "@/components/FaqLd";
import type { Metadata } from "next";
import { ogMeta } from "@/lib/og";
import Link from "next/link";
import { ArticleShell, H2, P, Note, Sources } from "@/components/article";
import { getArticle } from "@/lib/articles";
import { ArticleToc } from "@/components/ArticleToc";
import { BarFig } from "@/components/BarFig";
import { CompactTable, BigNums, SentenceList } from "@/components/ArticleBlocks";

const article = getArticle("mabushii-hogen-hidoroi-ababai-matsupoi")!;

export const metadata: Metadata = {
  title: `${article.title} | 方言ラボ`,
  description: article.description,
  alternates: { canonical: "https://hogen.mainichi-lab.com/blog/mabushii-hogen-hidoroi-ababai-matsupoi" },
  ...ogMeta({ title: `${article.title} | 方言ラボ`, description: article.description, path: "/blog/mabushii-hogen-hidoroi-ababai-matsupoi", type: "article", image: { path: "/og/blog-mabushii-hogen-hidoroi-ababai-matsupoi.jpg", alt: "まぶしいの方言を形で分けた" } }),
};

const LINK = "text-primary-text underline underline-offset-2";

const FAQ: { q: string; a: string }[] = [{"q": "「ひどろい」は、どこの方言ですか？", "a": "辞典では、信州弁の「ひどろい」、飛騨弁の「ひどるい」、出雲弁の「ひどろしい」、土佐弁の「ひどろい」の4語が、まぶしいの意味で載っています。静岡弁の「ひずるしい」も形が似ていますが、同じ語かどうかは、調べた資料からは言えません。"},
  {"q": "「あばばい」は、どこの方言ですか？", "a": "辞典では、伊勢弁と阿波弁に「あばばい」、讃岐弁に「あまばい」が、まぶしいの意味で載っています。阿波弁の「あばばい」は、出典の記録で確認済みです。"},
  {"q": "「まつぽい」「まちぽい」は、東北の言葉ですか？", "a": "辞典では、南部弁の「まつぽい」、福島弁の「まちぽい」「まじっぽい」の3語が、まぶしいの意味で載っています。例文は3語とも、朝日がまぶしい場面です。3語とも、出典の記録はまだありません。"},
  {"q": "まぶしいは、朝日と西日のどちらで言いますか？", "a": "辞典の例文では、朝日が8語、西日が5語、雪に日が射す場面が1語でした。ただし、例文は、辞典を書いたときに選んだ場面です。実際の使われ方を数えたものではありません。"},
  {"q": "出典の記録は、そろっていますか？", "a": "いいえ。14語のうち、確認済みは3語（静岡・山口・阿波）、未確認が1語（富山弁「まばやし」）、記録がまだない語が10語です。"}];

export default function Page() {
  return (
    <ArticleShell article={article}>
      <FaqLd faq={FAQ} />
      <P>
        <strong>先に結論です。</strong>
        <strong>
          辞典で「まぶしい」の意味を持つ語は14語（13方言）で、形では「ひどろい」の仲間が4語（信州・飛騨・出雲・土佐）で最も多くありました（2026年12月14日時点）。
        </strong>
        例文を数えると、「ひどろい」の4語のうち3語は西日の場面で、東北の「ま」で始まる語は、全部が朝日の場面でした。
      </P>
      <BigNums
        caption="方言ラボの辞典を、2026年12月14日に数えました（自社集計）。"
        items={[
          { n: "14", unit: "語", label: "まぶしいの意味を持つ語（13方言）" },
          { n: "4", unit: "語", label: "「ひどろい」の仲間（信州・飛騨・出雲・土佐）" },
          { n: "3", unit: "語", label: "出典の記録で確認済みの語（14語のうち）" }
        ]}
      />
      <P>
        「朝日がまぶしい」を、方言でどう言うか。辞典から、まぶしいの意味を持つ語を14語集めました。
        語の形を見ると、「ひどろい」「あばばい」「まつぽい」の3つの形が目立ちます。
        この記事では、形ごとに、どの方言にあるかを並べ、例文が朝日か西日かも数えます。
      </P>

      <ArticleToc items={[
        { id: "s1", label: "まぶしいの方言は、辞典に14語ある" },
        { id: "s2", label: "「ひどろい」：中部・出雲・土佐に4語" },
        { id: "s3", label: "例文を数えると、朝日が8語・西日が5語" },
        { id: "s4", label: "「あばばい」と「まつぽい」：西と東の別の形" },
        { id: "s5", label: "出典の記録を、語ごとに確かめる" },
      ]} />

      <H2 id="s1">まぶしいの方言は、辞典に14語ある</H2>
      <CompactTable
        caption="まぶしいの語を、形で分けた数（辞典・2026年12月14日）"
        heads={["形", "語数", "方言"]}
        short={["形", "語数", "方言"]}
        rows={[["ひどろい系（ひどろい・ひどるい・ひどろしい）", "4", "信州・飛騨・出雲・土佐"], ["あばばい系（あばばい・あまばい）", "3", "伊勢・讃岐・阿波"], ["まつぽい系（まつぽい・まちぽい・まじっぽい）", "3", "南部・福島（2語）"], ["その他の語", "4", "山形・富山・静岡・山口"]]}
      />
      <P>
        辞典で、まぶしいの意味を持つ語は14語・13方言で、3つの形に10語がまとまり、残る4語は1語ずつの形でした（2026年12月14日時点・自社集計）。
        語釈が「まぶしい」の語を数えています。福島弁だけが、「まちぽい」「まじっぽい」の2語を持っています。
      </P>
      <P>
        この数は、辞典に載っている語の数です。各地で、どの形がよく使われているかを表す数ではありません。
      </P>

      <H2 id="s2">「ひどろい」：中部・出雲・土佐に4語</H2>
      <BarFig
        items={[
          { label: "ひどろい系", value: 4 },
          { label: "あばばい系", value: 3 },
          { label: "まつぽい系", value: 3 },
          { label: "その他", value: 4, dim: true }
        ]}
        max={5}
        unit="語"
        ariaLabel="まぶしいの語を、形ごとに数えた"
        caption="形ごとの語数（辞典・2026年12月14日）"
      />
      <P>
        <strong>「ひどろい」の形は、信州弁・飛騨弁・出雲弁・土佐弁の4語で、長野・岐阜・島根・高知にあります（2026年12月14日時点）。</strong>
        間の県（愛知・京都・兵庫など）にあるかどうかは、辞典では確かめていません。
        静岡弁の「ひずるしい」は、形が似ていますが、同じ語かどうかは言えないので、「その他」に入れました。
      </P>
      <SentenceList
        caption="「ひどろい」の、辞典の例文"
        items={[
          { s: "西日がひどろくて前が見えねえ。", note: "信州弁。まぶしい" },
          { s: "西日がひどるくて前が見えんさ。", note: "飛騨弁。まぶしい" },
          { s: "西日がひどろうて前が見えんちや。", note: "土佐弁。まぶしい" },
          { s: "朝日がひどろしーて目があけられんがね。", note: "出雲弁。まぶしい" }
        ]}
      />
      <P>
        信州の言葉は<Link href="/blog/shinshu-ben-kowai-zura-ni" className={LINK}>信州弁の記事</Link>、飛騨は<Link href="/blog/hida-ben-yasa-maika" className={LINK}>飛騨弁の記事</Link>、出雲は<Link href="/blog/izumo-ben-zuzu-tohoku" className={LINK}>出雲弁の記事</Link>で、例文を読めます。
      </P>

      <H2 id="s3">例文を数えると、朝日が8語・西日が5語</H2>
      <BarFig
        items={[
          { label: "朝日の例文", value: 8 },
          { label: "西日の例文", value: 5 },
          { label: "そのほか", value: 1, dim: true }
        ]}
        max={8}
        unit="語"
        ariaLabel="辞典の例文の場面を数えた"
        caption="例文の場面（辞典・2026年12月14日）"
      />
      <P>
        <strong>まぶしいの14語の例文は、朝日が8語、西日が5語、雪に日が射す場面が1語（山形弁）でした（2026年12月14日時点・自社集計）。</strong>
        「ひどろい」の4語は、信州・飛騨・土佐の3語が西日、出雲の1語が朝日です。「あばばい」の仲間は、伊勢と讃岐が西日、阿波が朝日です。
      </P>
      <P>
        ただし、例文は、辞典を書いたときに選んだ場面で、実際の使われ方を数えたものではありません。
      </P>
      <P>
        朝日の8語は、南部・福島（2語）・富山・静岡・出雲・山口・阿波です。西日の5語は、信州・飛騨・伊勢・讃岐・土佐です。
        西日の語は、長野・岐阜・三重・香川・高知に並びます。南部・福島・富山の語は、すべて朝日の例文でした。
      </P>

      <H2 id="s4">「あばばい」と「まつぽい」：西と東の別の形</H2>
      <CompactTable
        caption="東北と富山の、「ま」で始まる4語（辞典・2026年12月14日）"
        heads={["語", "方言", "例文", "出典の記録"]}
        short={["語", "方言", "例文", "記録"]}
        rows={[["まつぽい", "南部弁", "朝日がまつぽくて目開げらんね", "記録なし"], ["まちぽい", "福島弁", "朝日がまちぽくて目開けらんに。", "記録なし"], ["まじっぽい", "福島弁", "朝日がまじっぽくて目開けらんね。", "記録なし"], ["まばやし", "富山弁", "朝日がまばやしくて目が開けられんちゃ。", "未確認"]]}
      />
      <P>
        <strong>南部弁・福島弁・富山弁の「ま」で始まる4語は、例文がすべて朝日の場面でした（2026年12月14日時点）。</strong>
        「あばばい」の仲間は、伊勢弁と阿波弁が同じ形で、讃岐弁が「あまばい」です。三重と徳島と香川に、似た形があることになります。
        阿波の言葉は、<Link href="/blog/awa-ben-jo-deyo-ken" className={LINK}>阿波弁の記事</Link>で、讃岐の言葉は<Link href="/blog/sanuki-okiru-makeru" className={LINK}>讃岐弁の記事</Link>で読めます。
      </P>

      <H2 id="s5">出典の記録を、語ごとに確かめる</H2>
      <CompactTable
        caption="14語の、出典の記録（2026年12月14日）"
        heads={["記録", "語数", "例"]}
        short={["記録", "語数", "例"]}
        rows={[["確認済み", "3", "静岡弁「ひずるしい」・山口弁「はばいい」・阿波弁「あばばい」"], ["未確認", "1", "富山弁「まばやし」（資料では、富山の形が「め」で始まる形で載っていた）"], ["記録なし", "10", "ひどろい系4語・まつぽい系3語・伊勢弁・讃岐弁・山形弁・出雲弁など"]]}
      />
      <P>
        14語のうち、出典の記録で確認済みなのは3語で、記録がまだない語が10語、資料と合わなかった語が1語です（2026年12月14日時点）。
        「ひどろい」系の4語は、どれも記録がまだありません。つまり、この記事の「ひどろい」の分布は、辞典の記述にもとづくもので、別の資料で裏づけたものではありません。
      </P>
      <P>
        富山弁の「まばやし」は、資料で「め」で始まる形が一貫して挙がっていて、辞典の見出しとは合いませんでした。語の形が違っている可能性があります。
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

      <H2 id="needs">「まぶしい」のまわりの、光の語（辞典）</H2>
      <P>
        「まぶしい」の隣にある、明るさ・光の語を辞典から3語だけ並べました。まぶしいの語（14語）には入れていない語です。
      </P>
      <CompactTable
        caption="光・明るさの語（2026年12月27日・方言ラボの辞典）"
        heads={["場面", "語（方言）", "辞典の語釈", "辞典の例文"]}
        rows={[
          ["明るい", "あかい（讃岐弁）", "明るい", "この部屋は電気つけんでもあかいな。"],
          ["明るく華やか", "はんなり（京都弁）", "上品で明るく華やかなさま", "はんなりしたええ色の着物やなぁ。"],
          ["稲妻", "いなびかり（和歌山弁）", "稲妻、雷光", "夕べのいなびかり、えらいすごかったなあ。"],
        ]}
      />
      <P>
        <strong>つまずきやすい語：</strong>
        「あかい」は、辞典の讃岐弁では「赤い」ではなく「明るい」で、例文は「電気つけんでもあかいな」です。京都の「はんなり」は「上品で明るく華やかなさま」で、まぶしさではなく、色や雰囲気の明るさを言う語です。和歌山の「いなびかり」は、辞典の語釈が「稲妻、雷光」で、まぶしさの語ではなく、光る現象の語です。
      </P>

      <H2 id="s7">まとめ：次にやること</H2>
      <ul className="list-disc pl-6 mb-4 text-base leading-[1.95] space-y-2">
        <li>まぶしいの意味を持つ語は、辞典に14語・13方言。形では「ひどろい」系（信州・飛騨・出雲・土佐の4語）が最多。</li>
        <li>「あばばい」の仲間は伊勢・讃岐・阿波、「まつぽい」の仲間は南部と福島。</li>
        <li>例文は、朝日が8語、西日が5語。ひどろい系の4語のうち3語は西日。</li>
        <li>出典の記録で確認済みは3語だけ。富山弁「まばやし」は資料と合わなかった。</li>
      </ul>
      <P>
        次にやることは、自分の地元の言い方が14語のどれに近いかを探すことです。方言変換で、標準語の文を地元の言い方に直すと、語の違いが見えてきます。
      </P>
      <P>
        <Link href="/translate/shinshu" className="inline-flex min-h-[48px] items-center text-sm font-bold text-primary-text underline underline-offset-2">
          → 信州弁変換と、言葉一覧（意味・例文つき）
        </Link>
      </P>
      <P>
        <Link href="/translate/tosa" className="inline-flex min-h-[48px] items-center text-sm font-bold text-primary-text underline underline-offset-2">
          → 土佐弁変換と、言葉一覧
        </Link>
      </P>
      <P>
        <Link href="/translate/awa" className="inline-flex min-h-[48px] items-center text-sm font-bold text-primary-text underline underline-offset-2">
          → 阿波弁変換と、言葉一覧
        </Link>
      </P>
      <P>
        <Link href="/shindan" className="inline-flex min-h-[48px] items-center text-sm font-bold text-primary-text underline underline-offset-2">
          → 方言診断（全10問）
        </Link>
      </P>

      <P>この記事の数字は、出どころで3つに分かれます。</P>
      <ul className="list-disc pl-6 mb-4 text-base leading-[1.95] space-y-2">
        <li>語の数と形の分類：方言ラボの辞典を、2026年12月14日に自分で数えた自社集計です。</li>
        <li>朝日・西日の数：辞典の例文に「朝日」「西日」の文字があるかを、自分で数えた集計です。</li>
        <li>出典の記録：国立国会図書館の古い方言集、徳島県の医療方言用語集などと、辞典の語を照らし合わせた記録です。</li>
      </ul>

      <Note title="確かめたこと、確かめられていないこと">
        <ul className="list-disc pl-5 space-y-1.5">
          <li>
            確かめたこと：辞典の全語（3,402語・36方言）から、語釈が「まぶしい」の14語を機械で集めました（2026年12月14日）。
          </li>
          <li>
            確かめられていないこと：「ひどろい」「あばばい」の語源、間の県での使われ方、いまの若い世代の使い方。記録のない10語の、別資料での裏づけ。
          </li>
          <li>
            見方の限界：語を形で分けたのは、見出しの形が似ているかどうかで、同じ語源かどうかではありません。朝日と西日の数は、例文の場面で、実際の使われ方ではありません。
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
            label: "海部郡医師会『海部郡医療方言用語集』(2015) 辞典の出典記録より",
            url: "http://kaifu-med.or.jp/",
          },
        ]}
      />
    </ArticleShell>
  );
}
