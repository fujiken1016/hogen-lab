import FaqLd from "@/components/FaqLd";
import type { Metadata } from "next";
import { ogMeta } from "@/lib/og";
import Link from "next/link";
import { ArticleShell, H2, P, Note, Sources } from "@/components/article";
import { getArticle } from "@/lib/articles";
import { ArticleToc } from "@/components/ArticleToc";
import { BarFig } from "@/components/BarFig";
import { CompactTable, BigNums, SentenceList } from "@/components/ArticleBlocks";

const article = getArticle("haragatatsu-hogen-goseyakeru-gogawaku-gosha-gu")!;

export const metadata: Metadata = {
  title: `${article.title} | 方言ラボ`,
  description: article.description,
  alternates: { canonical: "https://hogen.mainichi-lab.com/blog/haragatatsu-hogen-goseyakeru-gogawaku-gosha-gu" },
  ...ogMeta({ title: `${article.title} | 方言ラボ`, description: article.description, path: "/blog/haragatatsu-hogen-goseyakeru-gogawaku-gosha-gu", type: "article", image: { path: "/og/blog-haragatatsu-hogen-goseyakeru-gogawaku-gosha-gu.jpg", alt: "腹が立つ・怒るの方言を形で分けた" } }),
};

const LINK = "text-primary-text underline underline-offset-2";

const FAQ: { q: string; a: string }[] = [{"q": "「ごうがわく」「ごうわく」は、どこの方言ですか？", "a": "辞典では、名古屋弁（ごがわく）、伊勢弁（ごうがわく）、大阪弁・神戸弁（ごうわく）、鳥取弁（ごーがわく）の5つの方言に、腹が立つの意味で載っています。この5語のうち、出典の記録で確認済みなのは名古屋弁の1語だけです。語源は、調べた資料に書かれていないので、書いていません。"},
  {"q": "「ごせやける」は、東北の言葉ですか？", "a": "辞典では、南部弁と福島弁の「ごせやげる」、茨城弁の「ごせやける」の3語です。東北だけでなく茨城にもあります。南部弁の1語は、出典の記録では確認済みです。"},
  {"q": "「お腹がおきる」は、怒るという意味ですか？", "a": "いいえ、満腹になるという意味です。辞典には讃岐弁の「おきる」（腹が膨れる）があり、Wikipedia「讃岐弁」の記述と合っています。「お腹が起きた」という検索は、怒るの意味ではなく、お腹がいっぱいになった、の意味で調べられていると考えられます（検索の意図は、確かめられていません）。"},
  {"q": "「おごる」は、怒るという意味ですか？", "a": "岡山弁と熊本弁の「おごる」は、辞典では「叱る・怒る」の意味です。和歌山弁の「おがる」は「大声を出す、怒鳴る」、讃岐弁の「おんかれる」は「怒られる」です。「おごる」の形が、辞典の見出しに出てくるのは、この2方言だけでした（2026年12月14日時点）。"},
  {"q": "腹が立つ意味の言葉で、いちばん多い形はどれですか？", "a": "辞典の26語では、「ごうがわく」の系統が5語で最も多く、次が「ごせやける」と「ごしゃぐ」の系統の3語ずつです。ただし、26語は辞典に載った語の数で、各地の使われ方の多さではありません。"}];

export default function Page() {
  return (
    <ArticleShell article={article}>
      <FaqLd faq={FAQ} />
      <P>
        <strong>先に結論です。</strong>
        <strong>
          辞典で「腹が立つ」「怒る」の意味を持つ語は26語（19方言）で、そのうち「ごうがわく」の仲間が5語（名古屋・伊勢・大阪・神戸・鳥取）で最も多い形でした（2026年12月14日時点）。
        </strong>
        気持ちを言う語が17語、怒る・叱るという行為を言う語が9語で、同じ「怒り」でも、言葉が気持ちと行為に分かれます。
      </P>
      <BigNums
        caption="方言ラボの辞典を、2026年12月14日に数えました（自社集計）。"
        items={[
          { n: "26", unit: "語", label: "腹が立つ・怒るの意味を持つ語（19方言）" },
          { n: "5", unit: "語", label: "「ごうがわく」の仲間（名古屋・伊勢・大阪・神戸・鳥取）" },
          { n: "11", unit: "語", label: "出典の記録で確認済みの語（26語のうち）" }
        ]}
      />
      <P>
        「腹が立つ」を、方言でどう言うか。辞典から、腹が立つ・怒るの意味を持つ語を26語集めました。
        語の形を見ると、「ごせやける」「ごうがわく」「ごしゃぐ」「おごる」の4つの形が目立ちます。
        この記事では、形ごとに、どの方言にあるかを並べます。出典の記録で確認できた語と、まだ記録のない語は、分けて書きます。
      </P>

      <ArticleToc items={[
        { id: "s1", label: "腹が立つ・怒るの方言は、辞典に26語ある" },
        { id: "s2", label: "「ごせやける」と「ごうがわく」：腹が立つの2大系統" },
        { id: "s3", label: "「ごしゃぐ」「おごる」：怒る・叱るという行為の言葉" },
        { id: "s4", label: "その他の語と、「お腹がおきる」の話" },
        { id: "s5", label: "出典の記録を、語ごとに確かめる" },
      ]} />

      <H2 id="s1">腹が立つ・怒るの方言は、辞典に26語ある</H2>
      <CompactTable
        caption="腹が立つ・怒るの語を、形で分けた数（辞典・2026年12月14日）"
        heads={["形", "語数", "方言"]}
        short={["形", "語数", "方言"]}
        rows={[["ごせやける系（ごせやげる・ごせやける）", "3", "南部・福島・茨城"], ["ごうがわく系（ごがわく・ごうがわく・ごうわく・ごーがわく）", "5", "名古屋・伊勢・大阪・神戸・鳥取"], ["ごしゃぐ系（ごしゃぐ・ごっしゃぐ）", "3", "秋田・仙台・山形"], ["おごる系（おごる・おがる・おんかれる）", "4", "和歌山・岡山・讃岐・熊本"], ["その他の語", "11", "11語・下で並べます"]]}
      />
      <P>
        辞典で、腹が立つ・怒るの意味を持つ語は26語・19方言で、4つの形に15語がまとまり、残る11語は1語ずつの形でした（2026年12月14日時点・自社集計）。
        語釈が「腹が立つ」「怒る」「叱る」「むかつく」「腹立たしい」のどれかを含む語を数えています。
      </P>
      <P>
        この数は、辞典に載っている語の数です。各地で、どの形がよく使われているかを表す数ではありません。
      </P>

      <H2 id="s2">「ごせやける」と「ごうがわく」：腹が立つの2大系統</H2>
      <BarFig
        items={[
          { label: "ごうがわく系", value: 5 },
          { label: "ごせやける系", value: 3 },
          { label: "ごしゃぐ系", value: 3, dim: true },
          { label: "おごる系", value: 4, dim: true }
        ]}
        max={6}
        unit="語"
        ariaLabel="腹が立つ・怒るの4つの形の語数"
        caption="形ごとの語数（辞典・2026年12月14日）"
      />
      <P>
        <strong>最も多いのは「ごうがわく」系の5語で、名古屋弁・伊勢弁・大阪弁・神戸弁・鳥取弁にあります（2026年12月14日時点）。</strong>
        愛知・三重・大阪・兵庫・鳥取と、東海から近畿、山陰へ続く範囲です。ただし、辞典にない県（滋賀・京都・奈良など）で使われているかどうかは、確かめていません。
      </P>
      <P>
        「ごせやける」系は、南部弁・福島弁の「ごせやげる」と、茨城弁の「ごせやける」の3語で、東北から茨城にかけてあります。
      </P>
      <SentenceList
        caption="同じ意味の、辞典の例文"
        items={[
          { s: "あの言い方にはほんまにごうがわくわ。", note: "伊勢弁。腹が立つ" },
          { s: "あいつの言い方、ほんまごうわくわ。", note: "神戸弁。腹が立つ・イライラする" },
          { s: "何度言ってもやんねえがら、ごせやけっちゃうよ。", note: "茨城弁。腹が立つ" }
        ]}
      />
      <P>
        「ごうがわく」と「ごうわく」が、同じ言葉の別の形かどうかは、調べた資料からは言えません。
        大阪弁の「けったくそ悪い」は、ごうわくとは別の、「忌々しい」を意味する語として載っています。
        近畿の言葉の全体は、<Link href="/blog/kobe-ben-osaka-chigai" className={LINK}>神戸弁と大阪弁を比べた記事</Link>で並べています。
      </P>

      <H2 id="s3">「ごしゃぐ」「おごる」：怒る・叱るという行為の言葉</H2>
      <CompactTable
        caption="怒る・叱る・怒鳴るという行為を言う語（辞典・2026年12月14日）"
        heads={["語", "方言", "語釈", "出典の記録"]}
        short={["語", "方言", "語釈", "記録"]}
        rows={[["たんぱらおごす", "南部弁", "短気を起こして怒る", "記録なし"], ["ごしゃぐ", "秋田弁", "怒る", "確認"], ["ごっしゃぐ", "仙台弁", "怒る", "記録なし"], ["ごしゃぐ", "山形弁", "怒る・叱る", "記録なし"], ["おがる", "和歌山弁", "大声を出す、怒鳴る", "記録なし"], ["おごる", "岡山弁", "叱る、怒る", "確認"], ["おんかれる", "讃岐弁", "怒られる", "確認"], ["おごる", "熊本弁", "怒る・叱る", "記録なし"], ["はらかく", "熊本弁", "怒る・腹を立てる", "確認"]]}
      />
      <P>
        <strong>腹が立つという気持ちを言う語が17語、怒る・叱る・怒鳴るという行為を言う語が9語でした（2026年12月14日時点・自社集計）。</strong>
        「ごしゃぐ」は秋田弁（怒る）・仙台弁（怒る）・山形弁（怒る・叱る）の3方言にあり、例文は、親に「ごしゃがれる」（怒られる）という形で出てきます。
      </P>
      <P>
        熊本弁と岡山弁の「おごる」は「叱る・怒る」で、同じ形が九州と中国地方に、離れてあります。
      </P>
      <P>
        秋田弁の語は、<Link href="/blog/akita-kadaru-tagu" className={LINK}>秋田弁の記事</Link>で、山形弁は<Link href="/blog/yamagata-ben-basama-zuntsa-yaroko" className={LINK}>山形弁の記事</Link>で、例文を読めます。
        熊本弁は、<Link href="/blog/kumamoto-ben-bai-tai-ken" className={LINK}>熊本弁の記事</Link>に、語尾の数があります。
      </P>

      <H2 id="s4">その他の語と、「お腹がおきる」の話</H2>
      <CompactTable
        caption="どの形にも入らない、11語（辞典・2026年12月14日）"
        heads={["語", "方言", "語釈", "出典の記録"]}
        short={["語", "方言", "語釈", "記録"]}
        rows={[["たんぱらおごす", "南部弁", "短気を起こして怒る", "記録なし"], ["きもやげる", "秋田弁", "腹が立つ", "確認"], ["いじやける", "茨城弁", "腹が立つ・イライラする・もどかしい", "記録なし"], ["やっきりする", "静岡弁", "腹立たしい、じれったい", "確認"], ["はんちくたい", "飛騨弁", "腹立たしい・もどかしい", "記録なし"], ["けったくそ悪い", "大阪弁", "忌々しい、腹立たしい", "記録なし"], ["なんなら", "広島弁", "何だと（怒りや驚きを表す）", "確認"], ["はがい", "讃岐弁", "腹立たしい、悔しい", "確認"], ["きゃっきゃがくる", "阿波弁", "イライラする、腹が立つ", "確認"], ["はらかく", "熊本弁", "怒る・腹を立てる", "確認"], ["ぐらぐらこん", "熊本弁", "カッと腹が立つこと", "記録なし"]]}
      />
      <P>
        <strong>11語は、どれも1方言に1語ずつで、同じ形が2方言以上に載っている語はありませんでした（2026年12月14日時点）。</strong>
        広島弁の「なんなら」は、怒りや驚きを表す言い方で、「何だと」の意味です。
      </P>
      <P>
        「お腹がおきる」は、怒るの意味ではなく、満腹になるの意味です。辞典の讃岐弁「おきる」（腹が膨れる）が、Wikipedia「讃岐弁」の記述と合っています。
        例文は、「うどん2玉食べたらお腹おきたわ。」です。讃岐の言葉は、<Link href="/blog/sanuki-okiru-makeru" className={LINK}>「おきる」と「まける」を調べた記事</Link>にまとめています。
      </P>

      <H2 id="s5">出典の記録を、語ごとに確かめる</H2>
      <CompactTable
        caption="26語の、出典の記録（2026年12月14日）"
        heads={["記録", "語数", "例"]}
        short={["記録", "語数", "例"]}
        rows={[["確認済み", "11", "名古屋弁「ごがわく」・岡山弁「おごる」・熊本弁「はらかく」・南部弁「ごせやげる」・秋田弁「ごしゃぐ」ほか"], ["記録なし", "15", "福島弁「ごせやげる」・茨城弁「ごせやける」・大阪弁「ごうわく」・伊勢弁「ごうがわく」ほか"]]}
      />
      <P>
        26語のうち、出典の記録で確認済みなのは11語で、記録がまだない語が15語です（2026年12月14日時点）。
        「ごうがわく」系の5語のうち、確認済みは名古屋弁の1語だけです。
        確認済みの語の出典は、国立国会図書館の古い方言集（名古屋市史・秋田方言・東北の方言・広島県方言の研究）、Wikipedia、熊本県の方言ハンドブックなどです。
      </P>
      <P>
        記録のない語は、辞典に載っていても、別の資料で裏づけた記録がまだ無い、という意味です。間違いと決めたわけではありません。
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
        <li>腹が立つ・怒るの意味を持つ語は、辞典に26語・19方言。形では「ごうがわく」系（5語）が最多。</li>
        <li>「ごせやける」系は東北と茨城の3語、「ごしゃぐ」系は秋田・仙台・山形の3語、「おごる」系は和歌山・岡山・讃岐・熊本の4語。</li>
        <li>気持ちを言う語が17語、怒る・叱る・怒鳴るという行為を言う語が9語。</li>
        <li>「お腹がおきる」は怒るではなく、満腹の意味（讃岐弁）。</li>
      </ul>
      <P>
        次にやることは、自分の地元の言い方が26語のどれに近いかを探すことです。方言変換で、標準語の文を地元の言い方に直すと、語の違いが見えてきます。
      </P>
      <P>
        <Link href="/translate/nagoya" className="inline-flex min-h-[48px] items-center text-sm font-bold text-primary-text underline underline-offset-2">
          → 名古屋弁変換と、言葉一覧（意味・例文つき）
        </Link>
      </P>
      <P>
        <Link href="/translate/akita" className="inline-flex min-h-[48px] items-center text-sm font-bold text-primary-text underline underline-offset-2">
          → 秋田弁変換と、言葉一覧
        </Link>
      </P>
      <P>
        <Link href="/translate/kumamoto" className="inline-flex min-h-[48px] items-center text-sm font-bold text-primary-text underline underline-offset-2">
          → 熊本弁変換と、言葉一覧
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
        <li>出典の記録：国立国会図書館の古い方言集、Wikipedia、熊本県の資料などと、辞典の語を照らし合わせた記録です。</li>
        <li>「お腹がおきる」の意味：Wikipedia「讃岐弁」の語彙の記述です。</li>
      </ul>

      <Note title="確かめたこと、確かめられていないこと">
        <ul className="list-disc pl-5 space-y-1.5">
          <li>
            確かめたこと：辞典の全語（3,402語・36方言）から、語釈に「腹が立つ」「怒る」「叱る」「むかつく」「腹立たしい」を含む26語を機械で集めました（2026年12月14日）。讃岐弁「おきる」は、Wikipedia「讃岐弁」の記述を読んで確かめました。
          </li>
          <li>
            確かめられていないこと：「ごうがわく」「ごせやける」の語源、各県での使われ方の広がり、いまの若い世代の使い方。記録のない15語の、別資料での裏づけ。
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
            label: "Wikipedia「讃岐弁」語彙の節 2026-12-14取得",
            url: "https://ja.wikipedia.org/wiki/讃岐弁",
          },
          {
            label: "Wikipedia「名古屋弁」 辞典の出典記録より",
            url: "https://ja.wikipedia.org/wiki/名古屋弁",
          },
          {
            label: "Wikipedia「阿波弁」 辞典の出典記録より",
            url: "https://ja.wikipedia.org/wiki/阿波弁",
          },
          {
            label: "くまもと方言ハンドブック（熊本県） 辞典の出典記録より",
            url: "https://www.pref.kumamoto.jp/soshiki/58/258611.html",
          },
        ]}
      />
    </ArticleShell>
  );
}
