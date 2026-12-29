import FaqLd from "@/components/FaqLd";
import type { Metadata } from "next";
import { ogMeta } from "@/lib/og";
import Link from "next/link";
import { ArticleShell, H2, P, Note, Sources } from "@/components/article";
import { getArticle } from "@/lib/articles";
import { ArticleToc } from "@/components/ArticleToc";
import { BarFig } from "@/components/BarFig";
import { CompactTable, BigNums, SentenceList } from "@/components/ArticleBlocks";

const article = getArticle("hakata-ben-bai-tai-to-tchan")!;

export const metadata: Metadata = {
  title: `${article.title} | 方言ラボ`,
  description: article.description,
  alternates: { canonical: "https://hogen.mainichi-lab.com/blog/hakata-ben-bai-tai-to-tchan" },
  ...ogMeta({ title: `${article.title} | 方言ラボ`, description: article.description, path: "/blog/hakata-ben-bai-tai-to-tchan", type: "article", image: { path: "/og/blog-hakata-ben-bai-tai-to-tchan.jpg", alt: "博多弁の語尾を数えた" } }),
};

const LINK = "text-primary-text underline underline-offset-2";

const FAQ: { q: string; a: string }[] = [
  {
    q: "「ばい」と「たい」は、どう違いますか？",
    a: "Wikipedia「博多弁」は、「ばい」を、終助詞「は」が転じたとされる言葉で、断定や詠嘆のニュアンスがあると書いています。「たい」は、状態の存続や作業の完了などのニュアンスがあり、古語「たり」の転という説もある、と書いています。辞典の例文は、「ばい」が17文、「たい」が5文で、使い分けの規則までは書いていません。",
  },
  {
    q: "博多弁と福岡弁は、同じですか？",
    a: "Wikipedia は、もともとは福岡市の博多部の言葉を博多弁と呼び、福岡部の福岡弁とは別の方言として扱っていた、と書いています。今は、福岡市内全域や筑紫・糸島などで使う言葉をまとめて博多弁と呼ぶ、とも書いています。福岡県の全域が博多弁ではなく、筑後方言や、北九州・京築の豊日方言は別の区分です。",
  },
  {
    q: "今の福岡の若い人も、「ばい」を使いますか？",
    a: "Wikipedia は、「ばい」「たい」は福岡地方の若者世代では廃れている、と書いています。辞典は、例文を使う世代を区別していません。そのため、この記事では、若い人が今どれだけ使うかは確かめていません。",
  },
];

export default function Page() {
  return (
    <ArticleShell article={article}>
      <FaqLd faq={FAQ} />
      <P>
        <strong>先に結論です。</strong>
        <strong>
          辞典の博多弁99語の例文を、文の終わりで分けると、「ばい」が17文でいちばん多く、「たい」は5文、「っちゃん」は3文でした。「と」で終わる疑問や念押しの文も、9文あります。
        </strong>
      </P>
      <BigNums
        caption="方言ラボの辞典（3,368語）の博多弁99語を、2026年12月3日に数えた自社集計です。"
        items={[
          { n: "17", unit: "文", label: "文末が「ばい」の例文（99文中）" },
          { n: "5", unit: "文", label: "文末が「たい」の例文" },
          { n: "31", unit: "語", label: "Wikipedia の語彙の項にも同じ見出しがある語" },
        ]}
      />
      <P>
        <strong>意味の早見：</strong>
        「ばい」「たい」は、どちらも「〜だよ」にあたる文末の言葉として紹介されます。
        2つの違いは、解説によって割れています（下の「使い分け」の節で並べました）。
      </P>
      <P>
        「よかばい」「しょんなかたい」。
        博多弁というと、この2つの語尾が思い浮かびます。
        ところが Wikipedia「博多弁」は、この2つは福岡の若者世代では廃れている、と書いています。
        この記事では、辞典の例文を数えて、Wikipedia の説明と並べました。
      </P>

      <ArticleToc items={[
        { id: "s1", label: "例文99文の、文の終わりを数える" },
        { id: "s2", label: "Wikipedia が特徴に挙げる4つの形" },
        { id: "s3", label: "「ばい」は、博多だけの語尾ではない" },
        { id: "s4", label: "辞典の語と、Wikipedia の語彙を照らす" },
        { id: "s5", label: "変換ツールで、語尾はどう変わるか" },
        { id: "s6", label: "「ばい」と「たい」の使い分けは、解説が割れている" },
        { id: "sx", label: "日常でよく使う語を、辞典で引く" },
        { id: "s7", label: "よくある質問" },
        { id: "s8", label: "まとめ" },
      ]} />

      <H2 id="s1">例文99文の、文の終わりを数える</H2>
      <P>
        辞典の博多弁は、99語です。
        1語ごとに、例文が1つ付いています。
        その99文を、最後の言葉で分けました。
      </P>
      <CompactTable
        caption="辞典の博多弁99文を、文の終わりで分けた数（2026年12月3日・自社集計）"
        heads={["文の終わり", "文数", "例文の一部"]}
        rows={[
          ["ばい", "17", "約束やけん、さっち守らないかんばい。／窓にかべちょろがおるばい。"],
          ["ね（かね・んね など）", "18", "今日はちかっぱ暑かね。／あん子はほんとあいらしかね。"],
          ["と（と・とよ・っと）", "9", "なんばしよっと？／逆上がりがしきらんとよ。"],
          ["よ", "9", "ここのラーメン、ほんなこつうまかよ。／靴下のほげとるよ。"],
          ["たい", "5", "雨やけん、しょんなかたい。／そりゃ当たり前たい。"],
          ["っちゃん", "3", "テレビの音がしゃーしいっちゃん。"],
          ["そのほか", "38", "名詞・動詞・「か」で終わる形容詞など"],
        ]}
      />
      <BarFig
        items={[
          { label: "ね", value: 18 },
          { label: "ばい", value: 17 },
          { label: "と", value: 9 },
          { label: "よ", value: 9 },
          { label: "たい", value: 5 },
          { label: "っちゃん", value: 3 },
          { label: "そのほか", value: 38, dim: true },
        ]}
        max={38}
        unit="文"
        ariaLabel="辞典の博多弁99文の文の終わり。そのほかが38、ねが18、ばいが17、とが9、よが9、たいが5、っちゃんが3"
        caption="博多弁99文の文の終わり（2026年12月3日）"
      />
      <P>
        <strong>「ばい」と「たい」を合わせると22文で、99文の約2割です。</strong>
        「ね」で終わる文の18文は、「かね」「んね」「ようね」など、いくつかの形が混ざっています。
        語尾の1つの形としては、「ばい」がいちばん多くなります。
      </P>

      <H2 id="s2">Wikipedia が特徴に挙げる4つの形</H2>
      <P>
        Wikipedia「博多弁」は、特徴として、「どげん」「っちゃん」「と？」「やけん」を使うことを挙げています。
        同じ4つが、辞典の例文に何文あるかを数えました。
      </P>
      <CompactTable
        caption="Wikipedia が挙げる4つの形と、辞典の例文の数（Wikipedia は2026年12月3日に読んだ）"
        heads={["形", "Wikipedia の説明", "辞典の例文"]}
        rows={[
          ["どげん", "副詞。どんなに・どう・どんなふうに（語彙の項）", "0文（同じ並びの「そげん」「そげな」は7文）"],
          ["っちゃん", "文末。例は「それ持っとーっちゃんね」", "文末が「っちゃん」の文は3文"],
          ["と？", "文末につけて疑問にする。例は「知っとーと？」", "文末が「と」「とよ」の文は9文"],
          ["やけん", "「やけん」は「や」＋「けん」。「から」にあたる", "「やけん」が入る文は5文（「けん」は全部で12文）"],
        ]}
      />
      <P>
        4つのうち、辞典で例文が多いのは「と」の9文と、「けん」の12文です。
        「どげん」は、辞典の例文には1文もありませんでした。
        見出し語にも、「どげん」はありません。
      </P>
      <SentenceList
        caption="辞典の例文から（Wikipedia が挙げる形が入る文）"
        items={[
          { s: "こんな時間になんばしよっと？", note: "「と」で終わる疑問の文。なんば＝何を" },
          { s: "ほんとは行きたかったっちゃん。", note: "「っちゃん」で終わる文。「〜なんだよ」の意味" },
          { s: "雨やけん、しょんなかたい。", note: "「やけん」と「たい」が1文に入る例" },
        ]}
      />
      <P>
        Wikipedia には、4つの形の使われ方の数字は書かれていません。
        辞典の例文も、1語に1文なので、実際にどれだけ使われるかは分かりません。
        <strong>辞典から言えるのは、例文を作るときに、「ばい」と「と」を選びやすかったことまでです。</strong>
      </P>

      <H2 id="s3">「ばい」は、博多だけの語尾ではない</H2>
      <P>
        「ばい」は博多弁の代表のように言われます。
        そこで、同じ数え方を、九州の5方言の例文に当てました。
        「ばい」が入る文と、「たい」で終わる文の数です。
      </P>
      <CompactTable
        caption="九州5方言の例文で、「ばい」「たい」を数えた結果（2026年12月3日・自社集計）"
        heads={["方言", "例文数", "「ばい」が入る文（実測）", "文末が「たい」の文（実測）"]}
        short={["", "例文", "「ばい」文", "「たい」文"]}
        rows={[
          ["熊本弁", "102", "35文（34％）", "17文"],
          ["博多弁", "99", "18文（18％）", "5文"],
          ["長崎弁", "103", "10文（10％）", "6文"],
          ["鹿児島弁", "107", "2文（2％）", "0文"],
          ["大分弁", "113", "0文（0％）", "0文"],
        ]}
      />
      <BarFig
        items={[
          { label: "熊本弁", value: 34 },
          { label: "博多弁", value: 18 },
          { label: "長崎弁", value: 10 },
          { label: "鹿児島弁", value: 2 },
          { label: "大分弁", value: 0, dim: true },
        ]}
        max={34}
        unit="％"
        ariaLabel="例文のうち「ばい」が入る文の割合。熊本弁34％、博多弁18％、長崎弁10％、鹿児島弁2％、大分弁0％"
        caption="例文に「ばい」が入る割合（2026年12月3日）"
      />
      <P>
        <strong>辞典の実測では、「ばい」が入る例文の割合は、熊本弁が34％で、博多弁の18％の約2倍でした。</strong>
        Wikipedia「大分弁」は、「ばい」「たい」「ばってん」は、日田市などの西部を除いて使わない、と書いています。
        辞典の大分弁の例文113文にも、この3つは1文もありません。
      </P>
      <P>
        熊本弁の「ばい」と「たい」は、
        <Link href="/blog/kumamoto-ben-bai-tai-ken" className={LINK}>熊本弁の「ばい」「たい」を数えた記事</Link>
        に、長崎弁の語尾は、
        <Link href="/blog/nagasaki-reibun-bunmatsu" className={LINK}>長崎弁の文末を数えた記事</Link>
        に、大分弁は、
        <Link href="/blog/oita-ben-bai-tai-nai-shikoku" className={LINK}>大分弁に「ばい」「たい」があるかを数えた記事</Link>
        にあります。
        九州の方言の分かれ方は、
        <Link href="/blog/kyushu-hogen-gradation" className={LINK}>九州弁を3区画で読んだ記事</Link>
        にまとめています。
      </P>

      <H2 id="s4">辞典の語と、Wikipedia の語彙を照らす</H2>
      <P>
        辞典の博多弁99語のうち、Wikipedia「博多弁」の語彙の項にも同じ見出しがある語は、<strong>31語</strong>でした（表記が違う語は数えていません）。
        そのうち、意味が食い違うと言える語は、見つかりませんでした。
        8語を並べます。
      </P>
      <CompactTable
        caption="辞典の博多弁と、Wikipedia の語彙の項（Wikipedia は2026年12月3日に読んだ）"
        heads={["語", "辞典の語釈", "Wikipedia の記述"]}
        rows={[
          ["たまがる", "驚く", "びっくりする"],
          ["なおす", "片づける、しまう", "片付ける。仕舞う"],
          ["ねまる", "（食べ物が）腐る", "腐る"],
          ["えずい", "怖い", "怖い。恐ろしい。語源は古語の「えずい」と考えられ、土佐弁にも取り込まれている"],
          ["いっちゃん", "一番", "副詞的に一番、もっとも"],
          ["ごりょんさん", "商家の奥さん、主婦", "主婦。もとは西日本の商家の「（若）奥さん」を指す「御寮様」が語源"],
          ["がと", "〜の分", "〜の分。「300円がと買うて来んしゃい」"],
          ["こまめる", "（お金を）くずす", "両替で金銭を細かくする"],
        ]}
      />
      <P>
        「なおす」は、京都・大阪・神戸・山口・熊本・大分にも、同じ見出しがあります。
        辞典の実測で、見出し語をほかの34方言と照らすと、博多弁99語のうち44語（44.4％）が、ほかの方言にも同じ見出しを持っていました。
        いちばん多く重なるのは、<strong>長崎弁の26語</strong>で、次が熊本弁の16語です。
      </P>
      <P>
        この照合は、辞典の語が Wikipedia の記述と食い違っていないかを見るものです。
        実際に今の福岡でどれだけ使われているかは、この数字からは分かりません。
        「ばり」「ちかっぱ」など、「とても」にあたる語は、
        <Link href="/blog/tottemo-hogen-henkan" className={LINK}>「とても」を35方言で数えた記事</Link>
        にもあります。
      </P>

      <H2 id="s5">変換ツールで、語尾はどう変わるか</H2>
      <P>
        方言ラボの変換ツールで、この記事の語と文を入れました（2026年12月3日・ツールと同じ関数で実行）。
      </P>
      <CompactTable
        caption="入れた語・文と、変換ツールの出力（2026年12月3日・方言ラボ自社実測）"
        heads={["向き", "入れた語・文", "出力"]}
        rows={[
          ["標準語→博多弁", "とても", "ばり"],
          ["標準語→博多弁", "全然", "いっちょん"],
          ["標準語→博多弁", "だから", "やけん"],
          ["標準語→博多弁", "だけど", "ばってん"],
          ["標準語→博多弁", "かわいい", "かわいい（変わらない）"],
          ["博多弁→標準語", "今日はちかっぱ暑かね。", "今日はとても暑かね。"],
          ["博多弁→標準語", "この席、とっとーと？", "この席、取ってあるの？"],
          ["博多弁→標準語", "雨やけん、しょんなかたい。", "雨だから、仕方がないたい。"],
          ["博多弁→標準語", "そりゃ当たり前たい。", "そりゃ当たり前たい。（変わらない）"],
          ["博多弁→標準語", "ほんとは行きたかったっちゃん。", "ほんとは行きたかったっちゃん。（変わらない）"],
        ]}
      />
      <P>
        <strong>語は直りますが、文末の「たい」「っちゃん」は、そのまま残りました。</strong>
        「しょんなかたい」は、「しょんなか」が「仕方がない」に直っただけで、「たい」は残っています。
        「かわいい」は、標準語から博多弁へ変わりません。辞典に「かわいい」の見出しがないためです。
        同じ限界は、
        <Link href="/blog/hogen-henkan-kawaranai" className={LINK}>方言変換で文が変わらない理由を数えた記事</Link>
        にまとめています。
      </P>

      <H2 id="s6">「ばい」と「たい」の使い分けは、解説が割れている</H2>
      <P>
        検索で多いのは、「ばいとたいは、どう違うのか」という疑問です。
        2026年12月3日に、福岡の方言を扱う3つの解説を読み比べました。
        軸がそろっていません。
      </P>
      <CompactTable
        caption="「ばい」「たい」の説明の違い（3つの解説を2026年12月3日に読んで要約。原文の引用ではありません）"
        heads={["出どころ", "「ばい」の説明", "「たい」の説明"]}
        short={["", "ばい", "たい"]}
        rows={[
          ["Wikipedia「博多弁」", "断定や詠嘆のニュアンス。終助詞「は」が転じたとされる", "状態の存続や作業の完了などのニュアンス。古語「たり」の転という説もある"],
          ["福岡の銀行系の情報サイト（blog.ncbank.co.jp）", "語尾を強調して言い切る。年配の人に多い印象", "「ばい」より柔らかい響き。かわいらしさを出したいときに向く"],
          ["個人ブログ（eternalcollegest.com）", "相手がまだ知らないことを、知らせる（外向き）", "自分の考えや事実を、言い切る（内向き）"],
        ]}
      />
      <P>
        <strong>3つの説明は、「ばい」を「断定・強調・知らせる」、「たい」を「存続・柔らかさ・内向き」と、別々の軸で書いています。</strong>
        どれか1つが正解、とは言えません。
        辞典の例文は、1語に1文で、「ばい」が17文、「たい」が5文あるだけです。
        例文から、この使い分けを確かめることはできません。
        この記事は、使い分けの規則を決めていません。
      </P>

      <H2 id="sx">日常でよく使う語を、辞典で引く</H2>
      <P>
        「ありがとう」「とても」「だめ」「疲れた」。
        博多弁で、この種の言葉をすぐ知りたい人向けに、辞典の見出し語から7語を並べました（2026年12月26日・方言ラボの辞典）。
      </P>
      <CompactTable
        caption="博多弁の日常語と、辞典の語釈・例文（2026年12月26日・方言ラボの辞典）"
        heads={["場面", "語", "辞典の語釈", "辞典の例文"]}
        rows={[
          ["本当に", "ほんなこつ", "本当に", "ほんなこつ、今日は暑かね。"],
          ["とても", "ばり", "とても", "このラーメン、ばりうまか！"],
          ["だめ", "つまらん", "してはいけない、だめだ", "ここで遊んだらつまらんばい。"],
          ["疲れた・つらい", "きつか", "つらい、疲れた", "階段ばっかりで、今日はきつかー。"],
          ["怖い", "えずい", "怖い", "夜の墓場はえずかけん、通りたくなか。"],
          ["いらっしゃい", "きんしゃい", "いらっしゃい、来なさい", "遠慮せんで、はよ入ってきんしゃい。"],
          ["気にしないで", "よかよか", "いいよいいよ、気にしないで", "よかよか、そげなこと気にせんでよか。"],
        ]}
      />
      <P>
        <strong>つまずきやすい語：</strong>
        「つまらん」は、辞典の語釈が「してはいけない、だめだ」です。「面白くない」の意味ではありません。「なおす」は「片づける、しまう」、「ねまる」は「（食べ物が）腐る」です。
      </P>
      <P>
        ここにない語は、
        <Link href="/translate/hakata" className={LINK}>博多弁の変換ツール</Link>
        に標準語を入れると、辞典にある言い方で出ます。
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

      <H2 id="s8">まとめ：次にやること</H2>
      <ul className="list-disc pl-6 mb-4 text-base leading-[1.95] space-y-2">
        <li>辞典の博多弁99文のうち、文末が「ばい」は17文、「たい」は5文、「っちゃん」は3文、「と」は9文。</li>
        <li>Wikipedia は、「ばい」「たい」は福岡の若者世代では廃れているとし、特徴に「どげん」「っちゃん」「と？」「やけん」を挙げる。</li>
        <li>辞典の実測で、「ばい」が入る例文は、熊本弁が34％、博多弁が18％、長崎弁が10％、鹿児島弁が2％、大分弁が0％。</li>
        <li>変換ツールは、語は直すが、文末の「たい」「っちゃん」は残す。</li>
      </ul>
      <P>
        次にやることは、自分の使う語尾を「ばい」「たい」「と？」で言い分けてみて、辞典の例文と並べることです。
      </P>
      <P>
        <Link href="/translate/hakata" className="inline-flex min-h-[48px] items-center text-sm font-bold text-primary-text underline underline-offset-2">
          → 博多弁変換と、言葉一覧（意味・例文つき）
        </Link>
      </P>
      <P>
        <Link href="/quiz/hakata" className="inline-flex min-h-[48px] items-center text-sm font-bold text-primary-text underline underline-offset-2">
          → 博多弁クイズ
        </Link>
      </P>
      <P>
        <Link href="/translate/kyushu" className="inline-flex min-h-[48px] items-center text-sm font-bold text-primary-text underline underline-offset-2">
          → 九州弁変換（九州の6方言を1回で見比べる）
        </Link>
      </P>
      <P>
        <Link href="/blog/kawaii-hogen-ranking" className="inline-flex min-h-[48px] items-center text-sm font-bold text-primary-text underline underline-offset-2">
          → かわいい方言ランキング（博多弁を第1位に選んだ理由）
        </Link>
      </P>

      <P>この記事の数字は、出どころで3つに分かれます（使い分けの説明の表は、上の2つのサイトの要約です）。</P>
      <ul className="list-disc pl-6 mb-4 text-base leading-[1.95] space-y-2">
        <li>「ばい」「たい」「どげん」「っちゃん」などの説明：Wikipedia の記述です。引用元の原典は確認していません。なお Wikipedia「博多弁」の記事には、「出典の明記」「独自研究」の注意書きがあり、「若者世代では廃れている」の箇所には「いつ」の確認依頼のタグが付いています（2026年12月3日に確認）。この記事の Wikipedia の記述は、その前提で読んでください。</li>
        <li>辞典の語・文の数（99語・17文・31語・44語など）と、文末の分類：方言ラボの辞典を2026年12月3日に数えた自社集計です。</li>
        <li>変換ツールの結果：同日に自社のツールを実行した出力です。</li>
      </ul>
      <P>
        博多の「なして」「さっち」は<Link href="/blog/doushite-naze-hogen-nashite-naigote-nandeyanen" className="text-primary-text underline underline-offset-2">「どうして」「なぜ」の方言の記事</Link>で、「げってん」は<Link href="/blog/ganko-iji-waru-hogen-igosso-mokkosu-ikezu" className="text-primary-text underline underline-offset-2">「頑固者」「意地悪」の方言の記事</Link>で、ほかの方言と並べて数えています。
      </P>


      <P>
        「ばい」「たい」が熊本・博多・長崎でどう違うかは、<Link href="/blog/gobi-bunmatsu-hogen-ichiran-bai-cha-do-ni" className="text-primary-text underline underline-offset-2">方言の語尾を辞典の例文3,368文で数えた記事</Link>で、他の方言の語尾とあわせて数えています。
      </P>

      <P>
        博多弁の「ぬっか」（暖かい、暑い）は、<Link href="/blog/atsui-hogen-nuge-ikireru-nukka" className="text-primary-text underline underline-offset-2">暑いの方言の記事</Link>と<Link href="/blog/atatakai-hogen-nukui-nukutai-nukka" className="text-primary-text underline underline-offset-2">あたたかいの方言の記事</Link>で、他の方言の語と並べています。
      </P>

      <P>
        博多弁の「すらごと」（嘘）は、<Link href="/blog/uso-usotsuki-hogen-usokogi-oge-suragoto" className="text-primary-text underline underline-offset-2">嘘の方言の記事</Link>で、熊本・長崎・大分の同じ系統の語と並べています。
      </P>

      <Note title="確かめたこと、確かめられていないこと">
        <ul className="list-disc pl-5 space-y-1.5">
          <li>
            確かめたこと：Wikipedia「博多弁」と「大分弁」の該当部分を、2026年12月3日に読みました。分類と集計は、同日の自社集計です。
          </li>
          <li>
            確かめられていないこと：「ばい」と「たい」の使い分け、「と？」が男女や世代でどう違うか、若い世代での使われ方、Wikipedia が引く文献の中身。
          </li>
          <li>
            見方の限界：辞典の例文は、1語に1文です。実際の会話で語尾がどれだけ使われるかを示す数字ではありません。「ばい」は、文末の分類では17文、文中も含めて「ばい」が入る文として数えると18文です。
          </li>
        </ul>
        そのため、「博多弁は〇割がこの語尾」とは書いていません。
      </Note>

      <P>
        博多の「しゃーしい」「せからしか」など、「うるさい」の言い方は、
        <Link href="/blog/urusai-hogen-shaashii-sekarashika-sashine" className="text-primary-text underline underline-offset-2">「うるさい」の方言</Link>で辞典の語を数えて並べています。
      </P>

      <P>
        博多の「たまがる」（びっくりする）は、
        <Link href="/blog/odoroku-hogen-tamagaru-obukeru-wai" className="text-primary-text underline underline-offset-2">「びっくりした」の方言を辞典28語で数えた記事</Link>
        で、ほかの方言と並べて数えています。
      </P>

      <Sources
        items={[
          {
            label: "Wikipedia「博多弁」特徴・文法・語彙の節 2026年12月3日取得",
            url: "https://ja.wikipedia.org/wiki/博多弁",
          },
          {
            label: "Wikipedia「大分弁」概要・区画の節 2026年12月3日取得",
            url: "https://ja.wikipedia.org/wiki/大分弁",
          },
          {
            label: "LIFUQU note（西日本シティ銀行）「県外にウケる博多弁15選」2026年12月3日取得",
            url: "https://blog.ncbank.co.jp/posts/546/",
          },
          {
            label: "永遠の大学生「博多弁一覧44選」2026年12月3日取得",
            url: "https://eternalcollegest.com/entry/hakata-ben",
          },
          {
            label: "方言ラボ 変換ツールの実行結果・辞典の語の集計（2026年12月3日・自社実測）",
            url: "https://hogen.mainichi-lab.com/translate/hakata",
          },
        ]}
      />
    </ArticleShell>
  );
}
