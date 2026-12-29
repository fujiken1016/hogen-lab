import FaqLd from "@/components/FaqLd";
import type { Metadata } from "next";
import { ogMeta } from "@/lib/og";
import Link from "next/link";
import { ArticleShell, H2, P, Note, Sources } from "@/components/article";
import { getArticle } from "@/lib/articles";
import { ArticleToc } from "@/components/ArticleToc";
import { BarFig } from "@/components/BarFig";
import { ArticleTable, BigNums, SentenceList, CompactTable } from "@/components/ArticleBlocks";

const article = getArticle("shinshu-ben-kowai-zura-ni")!;

export const metadata: Metadata = {
  title: `${article.title} | 方言ラボ`,
  description: article.description,
  alternates: { canonical: "https://hogen.mainichi-lab.com/blog/shinshu-ben-kowai-zura-ni" },
  ...ogMeta({ title: `${article.title} | 方言ラボ`, description: article.description, path: "/blog/shinshu-ben-kowai-zura-ni", type: "article", image: { path: "/og/blog-shinshu-ben-kowai-zura-ni.jpg", alt: "信州弁の「こわい」と文末の「に」「ずら」" } }),
};

const LINK = "text-primary-text underline underline-offset-2";

const FAQ: { q: string; a: string }[] = [
  {
    q: "「ずら」は、長野県のどこでも使いますか？",
    a: "Wikipedia「長野県方言」は、「ずら」を中信・南信方言と、東信の佐久地域で推量に使うと説明しています。北信などでの使われ方は、読んだ範囲には書かれていません。辞典の例文には地域の注記がなく、県内のどこで多く使うかは確かめられていません。",
  },
  {
    q: "信州弁の「こわい」は、怖いという意味ではないのですか？",
    a: "Wikipedia「長野県方言」は、「こわい」を東信・中信・南信では「硬い」、北信・東信・中信では「濃厚な」の意味とし、恐怖の意味では「おっかない」を使うとも書いています。辞典の語釈は「（ご飯などが）固い」です。",
  },
  {
    q: "「ずく」とは何ですか？",
    a: "辞典の語釈は「やる気・根気」で、例文は「ずく出して、はあ片付けるか。」です。Wikipedia は、全県で使われ、共通語で定義しにくい名詞だと書いています。「ずくなし」は、辞典で「やる気のない人・怠け者」です。",
  },
];

export default function Page() {
  return (
    <ArticleShell article={article}>
      <FaqLd faq={FAQ} />
      <P>
        <strong>先に結論です。</strong>
        <strong>辞典の「こわい」は、北海道・東北の5つの方言と茨城弁で「疲れた」、信州弁と山口弁で「固い」でした。</strong>
        信州弁の例文100文では、文末が「に」の文が19文、「ずら」の文は2文でした。
      </P>
      <BigNums
        caption="方言ラボの辞典の「こわい」と信州弁を、2026年11月29日に数えた自社集計です。"
        items={[
          { n: "8", unit: "方言", label: "「こわい」が載っている方言" },
          { n: "6", unit: "方言", label: "語釈が「疲れた」" },
          { n: "19", unit: "文", label: "信州弁で文末が「に」" },
        ]}
      />
      <P>
        Wikipedia「長野県方言」は、信州弁の「こわい」を「硬い」の意味と書いています。
        この記事では、同じ見出し語が他の方言でどう載っているかを数え、信州弁の語尾も例文で確かめました。
        運営している方言ラボの辞典と変換ツールの結果を使っています。
      </P>

      <ArticleToc items={[
        { id: "s1", label: "Wikipedia が地域を書いている信州弁の語" },
        { id: "s2", label: "「こわい」は、方言で意味が分かれる" },
        { id: "s3", label: "文末を数えると、「ずら」より「に」が多い" },
        { id: "s4", label: "誘うときの言い方は4つ" },
        { id: "s5", label: "辞典の信州弁は、どこの言葉と重なるか" },
        { id: "s6", label: "変換ツールに入れると、どう変わるか" },
        { id: "sx", label: "日常でよく使う語を、辞典で引く" },
        { id: "s7", label: "よくある質問" },
        { id: "s8", label: "まとめ" },
      ]} />

      <H2 id="s1">Wikipedia が地域を書いている信州弁の語</H2>
      <P>
        Wikipedia「長野県方言」は、馬瀬良雄が2003年に示した区画を、いちばん一般的な区画として紹介しています。
        奥信濃・北信・東信・中信・南信の5つです。
        語ごとに地域を書いているものを、表にまとめました。
      </P>
      <ArticleTable
        caption="Wikipedia「長野県方言」が、使う地域を書いている語（2026年11月29日取得）"
        heads={["語", "意味", "Wikipedia が書く地域"]}
        rows={[
          ["ずら", "推量（〜だろう）", "中信・南信、東信の佐久地域"],
          ["まいか", "勧誘（〜しよう）", "南信、中信南部"],
          ["しない", "勧誘の新方言", "長野地域。須坂市で1940年ころ発生とされる"],
          ["こわい", "硬い", "東信・中信・南信"],
          ["こわい", "濃厚な", "北信・東信・中信"],
          ["ごしたい", "とても疲れた", "北信・東信・中信。北信北部・諏訪・上伊那を中心に点々と分布"],
        ]}
      />
      <P>
        <strong>辞典の信州弁の語には、地域の注記がありません。</strong>
        そのため、辞典の語がどの地域の言葉かは、語ごとには分かりません。
      </P>

      <H2 id="s2">「こわい」は、方言で意味が分かれる</H2>
      <P>
        辞典で「こわい」を見出し語に持つ方言は、8つあります。
        語釈は、2通りに分かれました。
      </P>
      <ArticleTable
        caption="辞典の「こわい」と、各方言の語釈・例文（2026年11月29日）"
        heads={["方言", "辞典の語釈", "辞典の例文"]}
        rows={[
          ["北海道弁", "疲れた、体がだるい", "今日は歩きすぎて、なんまこわいわ〜。"],
          ["南部弁", "疲れた・だるい", "今日は歩きすぎて、あーこえー。"],
          ["仙台弁", "疲れた、体がだるい", "今日は畑仕事してこえがった〜。"],
          ["山形弁", "疲れた・体がだるい", "一日畑さ出てだがら、なんぼがこわい。"],
          ["福島弁", "疲れた", "畑仕事して、あーこえー。"],
          ["茨城弁", "疲れた・くたびれた", "今日は一日畑仕事で、あーこわい。"],
          ["信州弁", "（ご飯などが）固い", "このごはん、ちっとこわいね。"],
          ["山口弁", "（ご飯などが）固い", "今日のご飯はちいとこわいね。"],
        ]}
      />
      <P>
        <strong>「疲れた」が6方言、「固い」が2方言で、恐怖の意味の「こわい」は辞典にありません。</strong>
        福島弁の「こわい」は、
        <Link href="/blog/fukushima-kowai-tsukareta" className={LINK}>福島弁の「こわい」と疲れたを読んだ記事</Link>
        で詳しく書きました。
        信州弁では「疲れた」を、辞典は「えらい」で載せています。
      </P>
      <SentenceList
        caption="辞典の信州弁で、共通語と同じ形の語の例文（100文のうちの3文）"
        items={[
          { s: "このごはん、ちっとこわいね。", note: "「こわい」は固い。ご飯の固さを言う" },
          { s: "今日は仕事でえらいだに。", note: "「えらい」は疲れた・大変だ。Wikipedia は「とても」の意味もあると書く" },
          { s: "花に水くれるの忘れちゃっただ。", note: "「くれる」は、水や餌をやる" },
        ]}
      />

      <H2 id="s3">文末を数えると、「ずら」より「に」が多い</H2>
      <P>
        辞典の信州弁には、「〜ずら」が見出し語として載っています。
        その例文を含む信州弁の例文100文を、文末の形で数えました。
        文末が「に」の文は19文で、そのうち11文が「だに」で終わります。
      </P>
      <BarFig
        items={[
          { label: "文末が「に」（「だに」を含む）", value: 19 },
          { label: "「ね」「ねえ」「ねー」「なあ」「な」", value: 13 },
          { label: "「だ」「だよ」「だい」", value: 11 },
          { label: "文末が「じ」", value: 7 },
          { label: "「わ」「わい」", value: 7 },
          { label: "文末が「ずら」", value: 2 },
        ]}
        max={20}
        unit="文"
        ariaLabel="辞典の信州弁100文の文末別の文数。に19、ね・ねえ・ねー・なあ・な13、だ・だよ・だい11、じ7、わ・わい7、ずら2"
        caption="辞典の信州弁の例文100文（2026年11月29日・自社集計。1文は最初に当てはまる形に1回だけ数え、残りは図にない形です）"
      />
      <P>
        「ずら」で終わる例文は、「明日は晴れるずら。」と「一人だけ得するなんて、こすいずら。」の2文だけです。
        Wikipedia は「だに」を「…だよ」の意味とし、南信州・上伊那南部に挙げています。
        辞典の例文で見ると、<strong>「ずら」の10倍近い文が、「に」で終わっています。</strong>
      </P>
      <P>
        「じ」で終わる7文は、「働くじ」「いいじ」のような言い切りです。
        Wikipedia は「だじ」を、東筑摩で使う「だで」の変種として書いていますが、「じ」だけの項目はありません。
      </P>

      <H2 id="s4">誘うときの言い方は4つ</H2>
      <P>
        辞典の信州弁には、人を誘う言い方が4通り載っています。
        4つとも、Wikipedia に説明があります。
      </P>
      <ArticleTable
        caption="辞典の信州弁の「誘う言い方」と、Wikipedia の説明（2026年11月29日）"
        heads={["言い方", "辞典の例文", "Wikipedia の説明"]}
        rows={[
          ["いかまいか", "祭り、みんなでいかまいか。", "「まいか」は南信・中信南部で勧誘に使う"],
          ["いかず", "そろそろ祭り見にいかず。", "「…ず」は全県で「…しましょう」の意。勧誘と意思を表す。南信は意思のみ"],
          ["〜しない？", "一緒に行くしない？", "勧誘・推量・同意を求める新方言。長野地域で、用法に地域差がある。須坂市で1940年ころ発生とされる"],
          ["するしない", "今度いっしょにランチするしない。", "「しない？（するしない？）」と書かれている"],
        ]}
      />
      <P>
        Wikipedia は、「しない？」を新方言とし、発生当時の若い世代が今も使い続けているかは不明と書いています。
        辞典の例文には、使う地域や年代の注記がありません。
      </P>

      <H2 id="s5">辞典の信州弁は、どこの言葉と重なるか</H2>
      <P>
        辞典の信州弁100語のうち、同じ見出しが他の方言にも載っているのは28語です。
        東海の4方言（静岡・名古屋・飛騨・伊勢）と重なる語が、20語を占めました。
      </P>
      <BarFig
        items={[
          { label: "静岡弁", value: 9 },
          { label: "名古屋弁", value: 7 },
          { label: "飛騨弁", value: 6 },
          { label: "鳥取弁", value: 5 },
          { label: "伊勢弁", value: 4 },
        ]}
        max={10}
        unit="語"
        ariaLabel="辞典の信州弁と同じ見出し語を持つ語数。静岡弁9、名古屋弁7、飛騨弁6、鳥取弁5、伊勢弁4"
        caption="辞典の信州弁100語と、同じ見出しを持つ語の数（上位5方言・2026年11月29日・自社集計。1語が複数の方言に載ることがあります）"
      />
      <P>
        静岡弁と重なる9語には、「ずら」も入っています。
        静岡の「いまに」「おえる」は、
        <Link href="/blog/shizuoka-imani-oeru" className={LINK}>静岡弁の「いまに」を1910年の辞典で読んだ記事</Link>
        にあります。
        一方で、同じ見出しでも意味が違う語がありました。
      </P>
      <ArticleTable
        caption="辞典の信州弁と、同じ見出しで意味が違う語（2026年11月29日）"
        heads={["見出し語", "信州弁の語釈", "他の方言の語釈"]}
        rows={[
          ["こわい", "（ご飯などが）固い", "北海道弁・仙台弁など：疲れた、体がだるい"],
          ["おやき", "信州の郷土料理、具材を包んで焼いたもの", "北海道弁：今川焼・大判焼き"],
          ["おぞい", "質が悪い・粗末だ", "出雲弁：恐ろしい、こわい"],
        ]}
      />

      <H2 id="s6">変換ツールに入れると、どう変わるか</H2>
      <P>
        ここまでの語や文を、方言ラボの
        <Link href="/translate/shinshu" className={LINK}>信州弁変換</Link>
        に入れました（2026年11月29日・ツールと同じ関数で実行）。
      </P>
      <ArticleTable
        caption="入れた語・文と、変換ツールの出力（2026年11月29日・方言ラボ自社実測）"
        heads={["向き", "入れた語・文", "出力"]}
        rows={[
          ["信州弁→標準語", "このごはん、ちっとこわいね。", "このごはん、ちっと固いね。"],
          ["信州弁→標準語", "ずく出して、はあ片付けるか。", "やる気出して、はあ片付けるか。"],
          ["信州弁→標準語", "仕事はなから終わっただに。", "仕事はだいたい終わっただに。（「だに」は残る）"],
          ["信州弁→標準語", "明日は晴れるずら。", "変わらない"],
          ["標準語→信州弁", "固い", "こわい"],
          ["標準語→信州弁", "疲れた", "えらい"],
          ["標準語→信州弁", "ごめんなさい", "かにや"],
        ]}
      />
      <P>
        語は直りますが、<strong>文末の「に」「だに」「ずら」は直りません。</strong>
        100文のうち19文が「に」で終わるので、標準語にしても語尾が残る文が多くなります。
        同じ限界は、
        <Link href="/blog/hogen-henkan-kawaranai" className={LINK}>方言変換で文が変わらない理由を420通りで数えた記事</Link>
        にまとめています。
      </P>

      <H2 id="sx">日常でよく使う語を、辞典で引く</H2>
      <P>
        「こわい」の記事なので、感謝・謝罪・疲れた・さようなら、といった別の場面の言い方を、辞典の信州弁から7語引きました。
        （2026年12月26日・方言ラボの辞典）
      </P>
      <CompactTable
        caption="信州弁の日常語と、辞典の語釈・例文（2026年12月26日・方言ラボの辞典）"
        heads={["場面", "語", "辞典の語釈", "辞典の例文"]}
        rows={[
          ["感謝", "おかたしけ", "心から感謝しています", "手伝ってくれて、おかたしけ。"],
          ["ごめんなさい", "かにや", "ごめんなさい", "遅れちまって、かにやかにや。"],
          ["とても疲れた", "ごしたい", "とても疲れた", "今日はごしたいから、先に寝るわ。"],
          ["疲れた・大変", "えらい", "疲れた、大変だ", "今日は仕事でえらいだに。"],
          ["とても", "めた", "やたら・とても", "このそば、めたうまいだに。"],
          ["大丈夫", "あんじゃない", "心配ない・大丈夫", "そのくらいの傷ならあんじゃないよ。"],
          ["さようなら", "あばね", "さようなら、バイバイ", "ほんなら、あばね、また明日。"],
        ]}
      />
      <P>
        <strong>つまずきやすい語：</strong>
        「とぶ」は「飛ぶ」ではなく「走る」で、例文は「遅刻するで、とんでけ！」です。「いただきました」は食べ始めの挨拶ではなく「ごちそうさまでした」です。「おかたしけ」（心から感謝）と「かにや」（ごめんなさい）は、どちらも短い語ですが、場面は逆です。
      </P>
      <P>
        ここにない語は、
        <Link href="/translate/shinshu" className={LINK}>信州弁の変換ツール</Link>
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
        <li>辞典の「こわい」は8方言に載り、「疲れた」が6方言、「固い」が信州弁と山口弁の2方言。</li>
        <li>信州弁の例文100文のうち、文末が「に」の文が19文（「だに」で11文）、「ずら」は2文。</li>
        <li>誘う言い方は4通り。Wikipedia に説明があるのは、「まいか」「ず」「しない？」の3つの形。</li>
        <li>変換ツールは、「こわい」「ずく」などの語は直すが、文末の「に」「ずら」は直さない。</li>
      </ul>
      <P>
        次にやることは、気になる語を言葉一覧で引いて、例文の語尾も一緒に読むことです。
      </P>
      <P>
        <Link href="/translate/shinshu" className="inline-flex min-h-[48px] items-center text-sm font-bold text-primary-text underline underline-offset-2">
          → 信州弁変換と、言葉一覧（意味・例文つき）
        </Link>
      </P>
      <P>
        <Link href="/quiz/shinshu" className="inline-flex min-h-[48px] items-center text-sm font-bold text-primary-text underline underline-offset-2">
          → 信州弁検定
        </Link>
      </P>
      <P>
        隣の新潟弁は、
        <Link href="/blog/niigata-ben-te-rate-suke" className={LINK}>新潟弁の「〜て」を数えた記事</Link>
        で読めます。
      </P>

      <P>この記事の数字は、出どころで3つに分かれます。</P>
      <ul className="list-disc pl-6 mb-4 text-base leading-[1.95] space-y-2">
        <li>方言区画、「ずら」「まいか」「しない」「こわい」「ごしたい」「ずく」の説明：Wikipedia「長野県方言」の記述です。引用元の原典は確認していません。</li>
        <li>辞典の語数・重なり（8方言・28語・20語など）と、例文の文末の数（19文・2文など）：方言ラボの辞典を2026年11月29日に数えた自社集計です。</li>
        <li>変換ツールの結果：同日に自社のツールを実行した出力です。</li>
      </ul>

      <P>
        文末の「に」を、他の方言の語尾と並べた数え方は、<Link href="/blog/gobi-bunmatsu-hogen-ichiran-bai-cha-do-ni" className="text-primary-text underline underline-offset-2">方言の語尾を辞典の例文3,368文で数えた記事</Link>にあります。
      </P>

      <P>
        信州弁の「ひどろい」（まぶしい）は、<Link href="/blog/mabushii-hogen-hidoroi-ababai-matsupoi" className="text-primary-text underline underline-offset-2">「まぶしい」の方言の記事</Link>で、飛騨・出雲・土佐の同じ形と並べています。
      </P>

      <P>
        信州弁の「ぼこ」（赤ん坊・子ども）は、<Link href="/blog/akachan-kodomo-hogen-oboko-yaya-warabe" className="text-primary-text underline underline-offset-2">「赤ちゃん」「子ども」の方言の記事</Link>で、ほかの方言と並べています。
      </P>

      <P>
        信州弁の「のっとい」（暖かい）は、<Link href="/blog/atatakai-hogen-nukui-nukutai-nukka" className="text-primary-text underline underline-offset-2">あたたかいの方言の記事</Link>で、茨城弁の「のっこい」と並べています。
      </P>

      <P>
        信州弁の「つべてー」「しみる」（冷たい・冷え込み）は<Link href="/blog/tsumetai-hogen-shakkoi-hyakkoi-hiyakoi" className="text-primary-text underline underline-offset-2">冷たいの方言の記事</Link>、「けえる」（帰る）は<Link href="/blog/kaeru-hogen-inu-inuru-eno-kaeru" className="text-primary-text underline underline-offset-2">帰るの方言の記事</Link>、「なっちょ」は<Link href="/blog/guai-warui-hogen-anbe-guts-nou" className="text-primary-text underline underline-offset-2">具合の方言の記事</Link>にあります。
      </P>

      <Note title="確かめたこと、確かめられていないこと">
        <ul className="list-disc pl-5 space-y-1.5">
          <li>
            確かめたこと：Wikipedia「長野県方言」の区画・文法・語彙の節を2026年11月29日に読みました（記事の後半の一部は読んでいません）。辞典の集計と変換ツールの出力は、同日の自社集計・自社実行です。
          </li>
          <li>
            確かめられていないこと：「ずら」「だに」の使われる地域と年代、辞典の信州弁100語の出典、辞典の語が県内のどの地域の言葉か。
          </li>
          <li>
            見方の限界：辞典の語数は方言ごとに違います。同じ見出しの語がないことは、その方言にその語がないことを意味しません。
          </li>
        </ul>
        そのため、これらを「信州ではこう言う」と断定する形では書いていません。
      </Note>

      <P>
        「疲れた」の言い方が、「こわい」「えらい」などに分かれる様子は、
        <Link href="/blog/tsukareta-hogen-erai-kowai" className="text-primary-text underline underline-offset-2">「疲れた」の方言を35方言で数えた記事</Link>
        で読めます。
      </P>

      <P>
        隣の飛騨弁の文末は、
        <Link href="/blog/hida-ben-yasa-maika" className="text-primary-text underline underline-offset-2">飛騨弁の「やさ」「まいか」を数えた記事</Link>
        で読めます。
      </P>

      <P>
        信州弁の「くつばったい」を含む、「くすぐったい」の方言は、
        <Link href="/blog/kusuguttai-hogen-kosobai-kochoba" className="text-primary-text underline underline-offset-2">「くすぐったい」の方言を辞典20語で数えた記事</Link>
        で読めます。
      </P>

      <P>
        信州弁と見出し語がいちばん重なる静岡弁の文末は、
        <Link href="/blog/shizuoka-ben-ra-dani-jan" className="text-primary-text underline underline-offset-2">静岡弁の語尾を辞典90語で数えた記事</Link>
        にあります。
      </P>

      <Sources
        items={[
          {
            label: "Wikipedia「長野県方言」区画・文法・語彙の節 2026年11月29日取得（出典に馬瀬良雄『信州のことば』など）",
            url: "https://ja.wikipedia.org/wiki/信州弁",
          },
          {
            label: "方言ラボ 信州弁変換ツールの実行結果・辞典の語と例文の集計（2026年11月29日・自社実測）",
            url: "https://hogen.mainichi-lab.com/translate/shinshu",
          },
        ]}
      />
    </ArticleShell>
  );
}
