import type { Metadata } from "next";
import { ogMeta } from "@/lib/og";
import Link from "next/link";
import { ArticleShell, H2, H3, P, Note, Sources, ShindanCta, AmazonBooks } from "@/components/article";
import { AffBookCard } from "@/components/AffBookCard";
import { rakutenLink } from "@/components/article";
import { getArticle } from "@/lib/articles";

const article = getArticle("media-to-hogen")!;

export const metadata: Metadata = {
  title: `${article.title} | 方言ラボ`,
  description: article.description,
  alternates: { canonical: "https://hogen.mainichi-lab.com/blog/media-to-hogen" },
  ...ogMeta({ title: `${article.title} | 方言ラボ`, description: article.description, path: "/blog/media-to-hogen", type: "article" }),
};

export default function Page() {
  return (
    <ArticleShell article={article}>
      <P>
        マンガに出てくる博士は、たいてい「そうじゃ、わしが作ったんじゃ」と話します。
        実際に「じゃ」を日常語として使う博士はほとんどいないのに、
        私たちはその話し方を読んだ瞬間、<strong>白衣と白髪を思い浮かべます</strong>。
      </P>
      <P>
        これは方言そのものというより、方言を材料にした<strong>記号</strong>です。
        メディアは方言を広めもしましたが、同時に、
        方言を「キャラを表す道具」に変えてもきました。その両面を見ていきます。
      </P>

      <Note title="先に結論です">
        マンガなどに出てくる方言は、実際の使われ方から切り離された「役割語」として広まっています。「〜じゃ」と聞けば老博士、のように、話し方だけで人物像が浮かぶ記号です。メディアは方言を広めると同時に、方言を「キャラを表す道具」に変えてきました。この記事ではその両面を見ていきます。
      </Note>

      <H2>役割語——話し方だけで人物がわかる仕組み</H2>
      <P>
        言語学者の金水敏は、特定の話し方が特定の人物像を呼び起こす現象を
        <strong>「役割語（やくわりご）」</strong>と名づけました。
        「〜じゃ」＝老博士、「〜ですわ」＝お嬢様、「〜でごわす」＝薩摩の武士。
        現実の使用実態とは切り離されたところで、
        イメージだけが独立して流通しています。
      </P>

      <H3>なぜ博士は「じゃ」と言うのか</H3>
      <P>
        金水の説明では、これは江戸時代にさかのぼります。
        当時の江戸には、上方（西日本）の言い方を保った年配層・学者・医者と、
        新しい江戸の言い方を使う若い層がいました。
        <strong>西日本系の「じゃ」が年長者や知識人と結びついた</strong>結果、
        そのイメージが後の創作物に受け継がれていった、という筋書きです。
      </P>
      <Note title="役割語には偏見が入り込む">
        金水は、役割語が便利な道具であると同時に、
        ステレオタイプや差別意識を運んでしまう面があることも指摘しています。
        特定の話し方＝田舎者・悪役・外国人、という結びつけは、
        作り手が意識しないうちに繰り返されがちです。
        方言を「面白い話し方」として消費するときには、
        ここに注意しておく必要があります。
      </Note>

      <H2>ヴァーチャル方言と「方言コスプレ」</H2>
      <P>
        方言学者の田中ゆかりは、土地に根ざした生活のことばである
        <strong>リアル方言</strong>に対して、
        メディアなどで編集・加工された方言を<strong>ヴァーチャル方言</strong>と呼びました。
        そのうえで、方言のステレオタイプを使って別のキャラを演じる行動を
        <strong>「方言コスプレ」</strong>と名づけています。
      </P>
      <P>
        たとえば関西出身でない人が、笑いを取りたい場面だけ関西弁になる。
        SNSで、あえて地元と関係ない方言を使って柔らかさを出す。
        これは方言を話しているのではなく、
        <strong>方言のイメージを一時的に着ている</strong>状態です。
      </P>

      <H3>ドラマの方言は、2つの働きをしている</H3>
      <P>
        田中の整理によれば、ドラマで使われる方言には
        <strong>地域用法</strong>（その土地を表すための方言）と
        <strong>キャラ用法</strong>（人物像を示すための方言）があります。
        そして近年は地域用法が弱まり、キャラ用法が前面に出てきている、
        という指摘がなされています。
      </P>
      <P>
        言い換えると、方言は「どこの人か」を示す記号から、
        「どんな人か」を示す記号へと役割を移しつつある、ということです。
      </P>

      <AffBookCard
        title="この記事の元になった1冊目：役割語"
        book={{
          name: "ヴァーチャル日本語 役割語の謎",
          meta: "金水敏／岩波現代文庫・2023年刊",
          url: "https://item.rakuten.co.jp/book/17484007/",
          cover: "https://thumbnail.image.rakuten.co.jp/@0_mall/book/cabinet/4668/9784006004668_1_4.jpg?_ex=200x200",
          price: 1386,
          priceDate: "12/1時点",
          rating: { avg: "4.0", count: 3, date: "2026年12月1日" },
          why: "記事で紹介した「役割語」を提唱した原著です。記事は要点だけなので、実例の量と分析をじっくり読みたい人向けです。",
        }}
        slot="RAKUTEN_HOGEN_6"
      />

<aside
        data-aff="RAKUTEN_HOGEN_6_B"
        data-cta="A"
        className="-mt-3 mb-7 rounded-2xl border-2 border-dashed border-gold/60 bg-gold/[0.07] p-4 sm:p-5"
      >
        <p className="text-base font-bold leading-[1.7] [word-break:auto-phrase] [text-wrap:pretty]">
          <span className="whitespace-nowrap">もう1冊：</span>
          <span className="whitespace-nowrap">田中ゆかり</span>
          <span className="whitespace-nowrap">『「方言コスプレ」の時代』</span>
        </p>
        <p className="mt-1 text-base leading-[1.8] text-ink/85 [word-break:auto-phrase] [text-wrap:pretty]">
          ドラマの方言の「地域用法」と「キャラ用法」を整理した原著です。テレビやマンガの方言が、なぜそう聞こえるのかを深く知りたい人向けです。
        </p>
        <a
          href={rakutenLink("https://item.rakuten.co.jp/book/18000859/")}
          target="_blank"
          rel="nofollow sponsored noopener noreferrer"
          className="mt-3 flex min-h-[48px] flex-wrap items-center justify-center gap-x-2 rounded-xl border border-gold/70 bg-white px-3.5 py-2.5 text-center text-base font-bold hover:bg-white/80"
        >
          <span className="whitespace-nowrap">楽天ブックスで詳細を見る</span>
          <span className="whitespace-nowrap">1,650円（12/1時点）</span>
          <span aria-hidden className="text-indigo">↗</span>
        </a>
        <p className="mt-2 text-sm leading-[1.7] text-sub">岩波現代文庫・2024年刊。楽天ブックスのレビュー5点満点中3.0（3件・2026年12月1日時点）。<span className="whitespace-nowrap">広告（アフィリエイトリンク）</span>を含みます。</p>
      </aside>

      <H2>メディアが実際に方言を広めた例</H2>
      <P>
        一方で、メディアが方言そのものの認知度を押し上げたのも事実です。
        いちばん分かりやすいのが、2013年のNHK連続テレビ小説『あまちゃん』でしょう。
        劇中の驚きの表現「じぇじぇじぇ」は、
        その年の<strong>ユーキャン新語・流行語大賞で年間大賞</strong>に選ばれました
        （この年は史上最多の4語が年間大賞になっています）。
      </P>
      <P>
        岩手県久慈市周辺で使われていた驚きの表現が、
        1年で全国の共有物になった。
        テレビが方言に対してどれだけ強い増幅装置になるかを示す事例です。
      </P>
      <Note title="ただし、広まった形は少し違う">
        ドラマで使われる方言は、視聴者が理解できるように調整されています。
        語彙は方言のまま、文法やアクセントは共通語寄り、という作りが一般的です。
        だから「テレビで聞いた方言」をそのまま現地で使うと、
        <strong>微妙に噛み合わない</strong>ことがあります。
        広まったのは方言そのものではなく、その加工版です。
      </Note>

      <H2>SNS時代の方言：全国区になる語、ならない語</H2>
      <P>
        テレビの次は、SNSです。
        「めっちゃ」（関西）や「なまら」（北海道）のように、
        意味が直感的に分かり、短く、強調に使える語は全国に広まりやすい。
        逆に、その土地の生活と強く結びついた語や、
        文法そのものにかかわる形は、外へ出ていきにくい傾向があります。
      </P>
      <P>
        広まった語は便利になる代わりに、
        <strong>出身地の情報を失います</strong>。
        「めっちゃ」を使う人が関西出身とは限らないように、
        全国区になった瞬間、その語は方言としての機能を手放すことになります。
        言葉が新しく生まれ、広がっていく仕組みについては
        新方言の記事
        でくわしく扱っています。
      </P>
      <P>
        <Link href="/blog/jan-shin-hogen" className="inline-flex min-h-[48px] items-center text-sm font-bold text-primary-text underline underline-offset-2">
          → 新方言の記事
        </Link>
      </P>

      <H2>それでも、方言コスプレは悪いことではない</H2>
      <P>
        田中はヴァーチャル方言を批判しているわけではありません。
        むしろ、場をやわらげたり、言いにくいことを言いやすくしたりする
        <strong>コミュニケーションの道具</strong>として機能している点に注目しています。
      </P>
      <P>
        きつい指摘を関西弁風にすると角が取れる。
        照れくさい言葉を方言にすると口に出せる。
        方言のイメージは、素の自分と発言のあいだにクッションを置いてくれます。
      </P>
      <P>
        大事なのは、<strong>ヴァーチャル方言とリアル方言を混同しないこと</strong>です。
        メディアで見た「その土地らしい話し方」は、
        あくまで加工されたイメージ。
        実際にその土地で話されている言葉は、もっと細かく、地味で、多様です。
      </P>

      <P>
        「関西弁っぽい」「薩摩弁っぽい」といったイメージと、実際の言い回しを見比べたいときは、方言ラボの<Link href="/translate/kansai" className="text-primary-text underline underline-offset-2">大阪弁 変換</Link>や<Link href="/translate/kagoshima" className="text-primary-text underline underline-offset-2">鹿児島弁 変換</Link>に標準語の文を入れてみてください。
      </P>

      <H2>まとめ</H2>
      <P>
        メディアは方言を全国に運び、同時に方言をキャラの記号に変えました。
        私たちが方言に「かわいい」「怖い」「素朴」といった印象を持つのは、
        かなりの部分がこの過程でつくられたものです。
      </P>
      <P>
        方言ラボの診断も、この記号の力を借りて遊ぶ仕組みになっています。
        だからこそ、記号の向こう側に生活のことばがあることは、
        ときどき思い出しておきたいところです。
      </P>

      <AmazonBooks
        lead="この記事で触れたヴァーチャル方言の考え方を、岩波ジュニア新書の1冊で読みたい人に。"
        books={[
          { name: "方言萌え!? ヴァーチャル方言を読み解く", meta: "田中ゆかり／岩波ジュニア新書", asin: "4005008453" },
        ]}
      />

      <ShindanCta
        title="あなたは、どの方言キャラ？"
        body="言葉づかい6問・性格4問の全10問。全国35体のご当地キャラから、あなたの言語感覚に近い相棒を判定します。"
      />

      <P>
        「龍馬語」の「ぜよ」が、辞典の土佐弁の例文でどれだけ出てくるかは、<Link href="/blog/tosa-ben-zeyo-chiya-ki" className="text-primary-text underline underline-offset-2">土佐弁の「ぜよ」「ちや」「き」を例文98文で数えた記事</Link>で読めます。
      </P>

      <Sources
        items={[
          {
            label: "金水敏『ヴァーチャル日本語 役割語の謎』岩波書店（役割語の定義・「〜じゃ」と博士キャラの由来）",
            url: "https://www.iwanami.co.jp/book/b625302.html",
          },
          {
            label:
              "田中ゆかり「方言とコミュニケーション――『ヴァーチャル方言』とその効能」SYNODOS 2014-09-01（現URLは404。Internet Archive の保存版）",
            /* 2026-09-09 の週次監査で原URLが404になっていた（UA を変えても404／
               synodos.jp 自体は生存）。出典なので別ソースへ差し替えず、本文を実見できる
               Wayback 20260516174218 のスナップショットに繋ぐ。 */
            url: "https://web.archive.org/web/20260516174218/https://synodos.jp/opinion/society/12700/",
          },
          {
            label: "田中ゆかり『「方言コスプレ」の時代――ニセ関西弁から龍馬語まで』岩波書店",
            url: "https://www.iwanami.co.jp/book/b257698.html",
          },
          {
            label: "「2013年の流行語年間大賞は『今でしょ！』『じぇじぇじぇ』など4語」ITmedia NEWS 2013年12月2日",
            url: "https://www.itmedia.co.jp/news/articles/1312/02/news110.html",
          },
        ]}
      />
    </ArticleShell>
  );
}
