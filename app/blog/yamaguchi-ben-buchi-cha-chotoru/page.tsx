import FaqLd from "@/components/FaqLd";
import type { Metadata } from "next";
import { ogMeta } from "@/lib/og";
import Link from "next/link";
import { ArticleShell, H2, P, Note, Sources } from "@/components/article";
import { getArticle } from "@/lib/articles";
import { ArticleToc } from "@/components/ArticleToc";
import { BarFig } from "@/components/BarFig";
import { ArticleTable, BigNums, SentenceList, CompactTable } from "@/components/ArticleBlocks";

const article = getArticle("yamaguchi-ben-buchi-cha-chotoru")!;

export const metadata: Metadata = {
  title: `${article.title} | 方言ラボ`,
  description: article.description,
  alternates: { canonical: "https://hogen.mainichi-lab.com/blog/yamaguchi-ben-buchi-cha-chotoru" },
  ...ogMeta({ title: `${article.title} | 方言ラボ`, description: article.description, path: "/blog/yamaguchi-ben-buchi-cha-chotoru", type: "article", image: { path: "/og/blog-yamaguchi-ben-buchi-cha-chotoru.jpg", alt: "山口弁と広島弁の語尾の違い" } }),
};

const LINK = "text-primary-text underline underline-offset-2";

const FAQ: { q: string; a: string }[] = [
  {
    q: "山口弁の「〜ちゃ」は、どういう意味ですか？",
    a: "Wikipedia「山口弁」は、「〜ちゃ」「〜ちゃー」を、念押し・呼びかけ・強調・断定を表す終助詞で、山口方言の特徴と書いています。山口県から北九州市、大分県、宮崎県にかけて広く使われ、仙台弁でも多用されるとも書いています。辞典の例文では、「今日はぶち暑いっちゃ。」のように、「〜だよ」に近い使い方です。",
  },
  {
    q: "「おいでませ山口へ」は、山口の人が普段使う言葉ですか？",
    a: "辞典の山口弁には「おいでませ」が載っていて、語釈は「いらっしゃいませ」、例文は「おいでませ、山口へ。」です。Wikipedia は、主に旧山口市内で使われた言葉だが使うことはほとんどなく、1970年代の観光キャンペーンのキャッチコピーで広まったと書いています。普段の会話で使うとは、書かれていません。",
  },
  {
    q: "山口弁の「こわい」は、怖いの意味ですか？",
    a: "辞典の山口弁の「こわい」は、ご飯などが固いの意味で、例文は「今日のご飯はちいとこわいね。」です。Wikipedia の語彙の節にも、固いの意味の「こわい」が載っています。信州弁の「こわい」も固いの意味で、同じ見出しの語の意味の違いは、信州弁の記事で数えています。",
  },
];

export default function Page() {
  return (
    <ArticleShell article={article}>
      <FaqLd faq={FAQ} />
      <P>
        <strong>先に結論です。</strong>
        <strong>辞典の例文では、文末が「〜ちゃ」の文が山口弁96文のうち10文、広島弁87文のうち0文でした。「〜ちょる」も山口弁8文に対し、広島弁は0文です。</strong>
      </P>
      <BigNums
        caption="方言ラボの辞典の山口弁を、2026年11月29日に数えた自社集計です。"
        items={[
          { n: "96", unit: "語", label: "数えた山口弁の語" },
          { n: "16", unit: "語", label: "広島弁と重なる語" },
          { n: "10", unit: "文", label: "「〜ちゃ」で終わる例文" },
        ]}
      />
      <P>
        山口県は本州の西の端にあり、広島県の西隣です。
        山口弁と広島弁は、どちらも中国地方の方言で、「けえ」「んさい」など同じ言い方も多くあります。
        この記事では、辞典の語と例文で、どこが同じで、どこが違うかを数えました。
      </P>

      <ArticleToc items={[
        { id: "s1", label: "山口弁の位置づけと、方言区画" },
        { id: "s2", label: "広島弁と並べて、語尾を数える" },
        { id: "s3", label: "「ぶち」は新しい言葉" },
        { id: "s4", label: "辞典の語は、中国・四国と九州のどちらと重なるか" },
        { id: "s5", label: "変換ツールに入れると、どう変わるか" },
        { id: "sx", label: "日常でよく使う語を、辞典で引く" },
        { id: "s6", label: "よくある質問" },
        { id: "s7", label: "まとめ" },
      ]} />

      <H2 id="s1">山口弁の位置づけと、方言区画</H2>
      <P>
        Wikipedia「山口弁」は、山口方言を中国方言に入れ、広島県西部（安芸）や島根県西部（石見）とともに「西中国方言」に属すると書いています。
        あわせて、県西部は九州方言との関係も認められ、語彙や音便に北九州方言との共通点が多いと書いています。
      </P>
      <ArticleTable
        caption="Wikipedia「山口弁」の方言区画の説明（2026年11月29日取得）"
        heads={["区分", "分け方", "Wikipedia の説明"]}
        rows={[
          ["二区分", "周防と長門", "周防は大島・東周防・西周防。長門は南長門・下関豊浦・北浦（見島を含む）"],
          ["三区分", "東部・中部・西部", "川の流域で分ける。錦川・佐波川が東部、厚東川・阿武川が中部、厚狭川・木屋川以西が西部"],
          ["域内の差", "小さい", "長州藩がほとんどを治め、支藩も含めて一体性が強かったため"],
        ]}
      />
      <P>
        <strong>辞典の山口弁の語には、周防か長門か、どの地域の語かの注記がありません。</strong>
        そのため、この記事の数字は「山口県全体の傾向」としては読めず、辞典に載っている範囲の数え方です。
      </P>

      <H2 id="s2">広島弁と並べて、語尾を数える</H2>
      <P>
        辞典の例文を、山口弁96文・広島弁87文で、形ごとに数えました。
        広島弁の数え方は、
        <Link href="/blog/hiroshima-ben-ware-odore-ninshou" className={LINK}>広島弁の二人称と語尾を数えた記事</Link>
        と同じです。
      </P>
      <ArticleTable
        caption="辞典の例文で、形ごとに数えた文の数（2026年11月29日・自社集計）"
        heads={["形", "Wikipedia の説明", "山口弁（96文）", "広島弁（87文）"]}
        rows={[
          ["文末の「〜ちゃ」「〜っちゃ」", "山口方言の特徴的な終助詞", "10文", "0文"],
          ["「〜ちょる」「〜ちょった」", "山口独特。周辺は「〜とる」", "8文", "0文"],
          ["「〜とる」「〜とった」", "県東部は安芸の影響で使う", "0文", "8文"],
          ["理由の「けえ」「けぇ」", "他の中国方言と同様に盛ん", "13文", "19文"],
          ["命令の「〜んさい」", "「行きんさい」の形がある", "6文", "8文"],
          ["禁止の「〜んさんな」", "（記述なし）", "4文", "0文"],
          ["文末の「のう」", "（記述なし）", "9文", "14文"],
        ]}
      />
      <P>
        <strong>「ちゃ」と「ちょる」は山口弁だけ、「とる」は広島弁だけに出ました。</strong>
        Wikipedia の説明と同じ向きです。
        一方、理由の「けえ」や、命令の「んさい」は、両方の方言に出ています。
      </P>
      <BarFig
        items={[
          { label: "理由の「けえ」「けぇ」", value: 13 },
          { label: "文末の「〜ちゃ」", value: 10 },
          { label: "文末の「のう」", value: 9 },
          { label: "「〜ちょる」「〜ちょった」", value: 8 },
          { label: "命令の「〜んさい」", value: 6 },
        ]}
        max={14}
        unit="文"
        ariaLabel="辞典の山口弁96文の形ごとの文数。理由のけえ13、文末のちゃ10、文末のう9、ちょる8、んさい6"
        caption="辞典の山口弁の例文96文（2026年11月29日・自社集計。1文が複数の形に当てはまるときは、それぞれに数えています）"
      />
      <SentenceList
        caption="辞典の山口弁で、語尾に特徴のある例文（96文のうちの4文）"
        items={[
          { s: "明日も仕事があるっちゃ。", note: "「っちゃ」は念押しの終助詞。「〜なんだよ」に近い" },
          { s: "外は雨が降っちょるよ。", note: "「降っちょる」は、雨が降っている状態。進行中なら「降りよる」" },
          { s: "ここに座りんさい。", note: "「〜んさい」は、命令のやわらかい言い方" },
          { s: "そがーな事したらいけんよ。", note: "「そがーな」は、そんな。「いけん」は、だめだ" },
        ]}
      />
      <P>
        Wikipedia は、「行きよる」は今そっちへ行く途中、「行っちょる」はすでに着いている、と言い分けると説明しています。
        辞典の「降っちょる」の例は、この完了・結果の意味と合っています。
        広島弁の「〜とる」「〜よる」の言い分けは、
        <Link href="/blog/hiroshima-ben-ware-odore-ninshou" className={LINK}>広島弁の記事</Link>
        で読めます。
      </P>

      <H2 id="s3">「ぶち」は新しい言葉</H2>
      <P>
        山口弁といえば「ぶち」を思い浮かべる人も多いはずです。
        辞典の山口弁では、「ぶち」を含む例文が6文、「ぶり」が1文でした。
        広島弁の例文で「ぶち」が出るのは1文だけです。
      </P>
      <ArticleTable
        caption="辞典の「ぶち」と、Wikipedia「山口弁」の説明（2026年11月29日）"
        heads={["見出し", "辞典の語釈", "辞典の例文", "例文の数"]}
        rows={[
          ["ぶち", "とても、すごく", "今日はぶち暑いっちゃ。", "山口弁で5文（ほかに「ぶちくらす」の1文）"],
          ["ぶり", "とても（「ぶち」より強い）", "今日はぶり寒いっちゃ。", "山口弁で1文"],
          ["ぶちくらす", "殴る、ひどい目にあわせる", "いたずらばっかりしよったらぶちくらすで。", "山口弁で1文"],
        ]}
      />
      <P>
        <strong>Wikipedia は、「ぶち」を伝統的な山口方言ではなく、1970年代ごろから若い世代で使われ始めた新方言と書いています。</strong>
        もとは「ごっぽう」「じょーに」が使われていた、とも書いています。
        辞典の山口弁にも、「じょーに」（たくさん）が載っています。
        一方、下関では「ぶち」があまり使われず、「超」「かなり」が多いとも書いています。
      </P>
      <P>
        辞典で「ぶち」という同じ見出しを持つ方言は、山口弁・広島弁・岡山弁の3つです。
        Wikipedia は、「ぶち」が広島や北部九州にも広がったと書いています。
      </P>

      <H2 id="s4">辞典の語は、中国・四国と九州のどちらと重なるか</H2>
      <P>
        Wikipedia は、山口弁には九州方言との共通点が多いと書いています。
        辞典の山口弁96語の見出しを、ほかの方言の見出しと突き合わせると、どうなるでしょうか。
      </P>
      <BarFig
        items={[
          { label: "広島弁", value: 16 },
          { label: "鳥取弁", value: 11 },
          { label: "岡山弁", value: 11 },
          { label: "伊予弁", value: 9 },
          { label: "長崎弁", value: 5 },
          { label: "大分弁", value: 5 },
          { label: "博多弁", value: 4 },
          { label: "熊本弁", value: 3 },
          { label: "鹿児島弁", value: 1 },
        ]}
        max={17}
        unit="語"
        ariaLabel="辞典の山口弁96語と、同じ見出しを持つ語数。広島弁16、鳥取弁11、岡山弁11、伊予弁9、長崎弁5、大分弁5、博多弁4、熊本弁3、鹿児島弁1"
        caption="辞典の山口弁96語と、同じ見出しを持つ語の数（中国・四国の上位4方言と、九州の5方言・2026年11月29日・自社集計）"
      />
      <P>
        いちばん多いのは広島弁の16語で、九州の5方言は1〜5語でした。
        <strong>辞典の見出しで見る限り、山口弁は九州より、中国の方言との重なりのほうが大きい結果です。</strong>
        ただし、これは語の見出しの一致だけで、Wikipedia が挙げる音便や助動詞「〜きる」のような文法の共通点は数えていません。
      </P>
      <ArticleTable
        caption="辞典の山口弁と広島弁で、同じ見出しの語（16語のうち8語・2026年11月29日）"
        heads={["見出し語", "山口弁の語釈", "広島弁の語釈"]}
        rows={[
          ["ぶち", "とても、すごく", "とても・すごく"],
          ["たいぎい", "面倒くさい、だるい", "面倒くさい・だるい"],
          ["はぶてる", "すねる、ふてくされる", "すねる・ふてくされる"],
          ["ひやい", "冷たい", "冷たい"],
          ["ぬくめる", "温める", "温める"],
          ["ようけ", "たくさん", "たくさん"],
          ["みてる", "なくなる、尽きる", "なくなる・尽きる"],
          ["しわい", "（食べ物が）固くて噛み切れない、しぶとい", "つらい、骨が折れる"],
        ]}
      />
      <P>
        16語のうち、語釈が同じか近い語は15語です。
        意味が違うのは「しわい」の1語で、山口弁は固い、広島弁はつらい意味です。
        同じ見出し語でも、意味が同じとは限りません。
      </P>

      <H2 id="s5">変換ツールに入れると、どう変わるか</H2>
      <P>
        ここまでの語や文を、方言ラボの
        <Link href="/translate/yamaguchi" className={LINK}>山口弁変換</Link>
        に入れました（2026年11月29日・ツールと同じ関数で実行）。
      </P>
      <ArticleTable
        caption="入れた語・文と、変換ツールの出力（2026年11月29日・方言ラボ自社実測）"
        heads={["向き", "入れた語・文", "出力"]}
        rows={[
          ["山口弁→標準語", "今日はぶち暑いっちゃ。", "今日はとても暑いっちゃ。"],
          ["山口弁→標準語", "そがーな話は聞いたことないっちゃ。", "そんな話は聞いたことないっちゃ。"],
          ["山口弁→標準語", "外は雨が降っちょるよ。", "変わらない"],
          ["山口弁→標準語", "もう遅いけえ帰ろうや。", "変わらない"],
          ["標準語→山口弁", "とても", "ぶち"],
          ["標準語→山口弁", "疲れた", "えらい"],
          ["標準語→山口弁", "たくさん", "ようけ"],
        ]}
      />
      <P>
        「ぶち」「そがーな」のように、辞典に見出しがある語は直ります。
        一方、<strong>「っちゃ」「ちょる」「けえ」のような文末や助詞の形は、直りません。</strong>
        同じ限界は、
        <Link href="/blog/hogen-henkan-kawaranai" className={LINK}>方言変換で文が変わらない理由を420通りで数えた記事</Link>
        にまとめています。
      </P>

      <H2 id="sx">日常でよく使う語を、辞典で引く</H2>
      <P>
        「ありがとう」「とても」「だめ」「疲れた」。
        山口弁で、この種の言葉をすぐ知りたい人向けに、辞典の見出し語から7語を並べました（2026年12月26日・方言ラボの辞典）。
      </P>
      <CompactTable
        caption="山口弁の日常語と、辞典の語釈・例文（2026年12月26日・方言ラボの辞典）"
        heads={["場面", "語", "辞典の語釈", "辞典の例文"]}
        rows={[
          ["いらっしゃいませ", "おいでませ", "いらっしゃいませ", "おいでませ、山口へ。"],
          ["ごめんなさい", "めんたし", "ごめんなさい", "めんたし、遅うなってしもうて。"],
          ["おはよう", "おはようございました", "おはようございます（山口独特の挨拶）", "先生、おはようございました！"],
          ["とても", "ぶち", "とても、すごく", "今日はぶち暑いっちゃ。"],
          ["もっと強く", "ぶり", "とても（「ぶち」よりさらに強い強調）", "今日はぶり寒いっちゃ。"],
          ["疲れた", "えらい", "疲れた、しんどい", "今日は仕事でぶちえらいわ。"],
          ["だめ", "いけん", "だめだ、いけない", "そがーな事したらいけんよ。"],
        ]}
      />
      <P>
        <strong>つまずきやすい語：</strong>
        「おはようございました」は、辞典の語釈が「おはようございます（山口独特の挨拶）」です。過去の出来事を言う文ではありません。「えらい」は疲れた・しんどい、の意味です。
      </P>
      <P>
        ここにない語は、
        <Link href="/translate/yamaguchi" className={LINK}>山口弁の変換ツール</Link>
        に標準語を入れると、辞典にある言い方で出ます。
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
        <li>辞典の例文で文末が「〜ちゃ」の文は山口弁10文、広島弁0文。「〜ちょる」は山口弁8文、広島弁0文で、広島弁は「〜とる」が9文。</li>
        <li>「けえ」「んさい」「のう」は、山口弁にも広島弁にも出る。</li>
        <li>「ぶち」は、Wikipedia によると1970年代ごろから広まった新方言。</li>
        <li>辞典の語の重なりは、広島弁16語、九州の5方言は1〜5語。変換ツールは、語は直すが「っちゃ」「ちょる」は直さない。</li>
      </ul>
      <P>
        次にやることは、気になる語を言葉一覧で引いて、例文の語尾も一緒に読むことです。
      </P>
      <P>
        <Link href="/translate/yamaguchi" className="inline-flex min-h-[48px] items-center text-sm font-bold text-primary-text underline underline-offset-2">
          → 山口弁変換と、言葉一覧（意味・例文つき）
        </Link>
      </P>
      <P>
        <Link href="/quiz/yamaguchi" className="inline-flex min-h-[48px] items-center text-sm font-bold text-primary-text underline underline-offset-2">
          → 山口弁検定
        </Link>
      </P>
      <P>
        同じ見出し「こわい」が固いの意味になる方言は、
        <Link href="/blog/shinshu-ben-kowai-zura-ni" className={LINK}>信州弁の「こわい」と文末「に」を数えた記事</Link>
        で読めます。
      </P>

      <P>この記事の数字は、出どころで3つに分かれます。</P>
      <ul className="list-disc pl-6 mb-4 text-base leading-[1.95] space-y-2">
        <li>方言区画、「ちゃ」「ちょる」「とる」「ぶち」「おいでませ」「こわい」の説明、九州との共通点：Wikipedia「山口弁」の記述です。引用元の原典は確認していません。</li>
        <li>辞典の語の重なり（16語・11語・5語など）と、例文の形の数（10文・8文・9文など）：方言ラボの辞典を2026年11月29日に数えた自社集計です。広島弁も同じ数え方で、「〜とる」は「〜とらん」を数えていません。</li>
        <li>変換ツールの結果：同日に自社のツールを実行した出力です。</li>
      </ul>

      <P>
        山口弁の「ほうとくない」「いびしい」（汚い）は、<Link href="/blog/kitanai-hogen-kochanai-kokitanee-babachii" className="text-primary-text underline underline-offset-2">「汚い」の方言の記事</Link>で、他の方言と並べています。
      </P>

      <P>
        山口弁の「めげる」「やぶれる」（壊れる）は、<Link href="/blog/kowareru-hogen-megeru-kowakeru-bokkosu" className="text-primary-text underline underline-offset-2">「壊れる」「壊す」の方言の記事</Link>で、ほかの方言と並べています。
      </P>

      <P>
        山口弁の「はしる」（傷がずきずき痛む）は、<Link href="/blog/itai-hogen-hashiru-yameru-nigaru" className="text-primary-text underline underline-offset-2">「痛い」の方言の記事</Link>で、出雲・岡山・長崎の同じ形と並べています。
      </P>

      <P>
        山口弁の「ぬくい」「ぬくめる」「いかい」「こまい」は、<Link href="/blog/atatakai-hogen-nukui-nukutai-nukka" className="text-primary-text underline underline-offset-2">あたたかい</Link>・<Link href="/blog/ookii-chiisai-hogen-zunee-ikai-koma" className="text-primary-text underline underline-offset-2">大きい・小さい</Link>の方言の記事で、他の方言の語と並べています。
      </P>

      <P>
        山口弁の「ひやい」（冷たい）は<Link href="/blog/tsumetai-hogen-shakkoi-hyakkoi-hiyakoi" className="text-primary-text underline underline-offset-2">冷たいの方言の記事</Link>、「せんみつ」（嘘つき）は<Link href="/blog/uso-usotsuki-hogen-usokogi-oge-suragoto" className="text-primary-text underline underline-offset-2">嘘の方言の記事</Link>、「いぬる」（帰る）は<Link href="/blog/kaeru-hogen-inu-inuru-eno-kaeru" className="text-primary-text underline underline-offset-2">帰るの方言の記事</Link>で、他の方言の語と並べています。
      </P>

      <Note title="確かめたこと、確かめられていないこと">
        <ul className="list-disc pl-5 space-y-1.5">
          <li>
            確かめたこと：Wikipedia「山口弁」の概要・方言区画・音声・文法・語彙の節を2026年11月29日に読みました。辞典の集計と変換ツールの出力は、同日の自社集計・自社実行です。
          </li>
          <li>
            確かめられていないこと：重なった語が借用か同じ起源か、辞典の例文が周防・長門のどちらの言葉か、辞典の山口弁96語の出典、「禁止の〜んさんな」「文末のう」が山口・広島のどちらにどれだけ多いか（Wikipedia に記述がない）。
          </li>
          <li>
            見方の限界：辞典の語数は方言ごとに違います。同じ見出しの語がないことは、その方言にその語がないことを意味しません。
          </li>
        </ul>
        そのため、これらを「山口弁は広島弁に近い」と断定する形では書いていません。
      </Note>

      <P>
        山口弁の「いけん」を含む、「ダメ」の方言は、
        <Link href="/blog/dame-hogen-akan-ikan-iken-oen" className="text-primary-text underline underline-offset-2">「ダメ」の方言を診断35方言と辞典22語で数えた記事</Link>
        で読めます。
      </P>

      <P>
        中国地方の「だ」と「じゃ」の分かれ方は、
        <Link href="/blog/tottori-ben-da-ja-sanin-sanyo" className="text-primary-text underline underline-offset-2">鳥取弁の「だ」と山陽の「じゃ」を数えた記事</Link>
        で、九州側の大分弁との重なりは
        <Link href="/blog/oita-ben-bai-tai-nai-shikoku" className="text-primary-text underline underline-offset-2">大分弁の記事</Link>
        で読めます。
      </P>

      <Sources
        items={[
          {
            label: "Wikipedia「山口弁」概要・方言区画・音声・文法・語彙の節 2026年11月29日取得",
            url: "https://ja.wikipedia.org/wiki/山口弁",
          },
          {
            label: "方言ラボ 山口弁変換ツールの実行結果・辞典の語と例文の集計（2026年11月29日・自社実測）",
            url: "https://hogen.mainichi-lab.com/translate/yamaguchi",
          },
        ]}
      />
    </ArticleShell>
  );
}
