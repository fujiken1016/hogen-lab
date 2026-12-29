import FaqLd from "@/components/FaqLd";
import type { Metadata } from "next";
import { ogMeta } from "@/lib/og";
import Link from "next/link";
import { ArticleShell, H2, P, Note, Sources } from "@/components/article";
import { getArticle } from "@/lib/articles";
import { ArticleToc } from "@/components/ArticleToc";
import { BarFig } from "@/components/BarFig";
import { CompareFig } from "@/components/ArticleFigs";
import { ArticleTable, BigNums, SentenceList, CompactTable } from "@/components/ArticleBlocks";

const article = getArticle("awa-ben-jo-deyo-ken")!;

export const metadata: Metadata = {
  title: `${article.title} | 方言ラボ`,
  description: article.description,
  alternates: { canonical: "https://hogen.mainichi-lab.com/blog/awa-ben-jo-deyo-ken" },
  ...ogMeta({ title: `${article.title} | 方言ラボ`, description: article.description, path: "/blog/awa-ben-jo-deyo-ken", type: "article", image: { path: "/og/blog-awa-ben-jo-deyo-ken.jpg", alt: "阿波弁の文末「じょ」「でよ」「けん」" } }),
};

const LINK = "text-primary-text underline underline-offset-2";

const FAQ: { q: string; a: string }[] = [
  {
    q: "阿波弁と徳島弁は、同じものですか？",
    a: "Wikipedia「阿波弁」は、阿波弁を徳島県（旧阿波国）の方言とし、徳島弁とも呼ぶと書いています。方言ラボの辞典では、徳島県内のどの地域の語かという注記は、語ごとにはありません。",
  },
  {
    q: "阿波弁の「ひどい」は、悪口ですか？",
    a: "Wikipedia「阿波弁」の語彙集には、「ひどい」を「すごい」の意味で載せている項目があります。ただ、その記事には独自研究を含む可能性の注意書きがあり、辞典にも「ひどい」の項はなく、ほかの資料では確かめられませんでした。悪口かどうかは、今回は断定できません。",
  },
  {
    q: "阿波弁で「ありがとう」は何と言いますか？",
    a: "辞典には「ありがとう」にあたる語が載っていません。載っているのは「どういたしまして」にあたる「どちらいか」で、例文は「ありがとうよ」「どちらいか」のやりとりです。",
  },
];

export default function Page() {
  return (
    <ArticleShell article={article}>
      <FaqLd faq={FAQ} />
      <P>
        <strong>先に結論です。</strong>
        <strong>辞典の阿波弁は、例文97文のうち17文が「〜んじょ」で終わり、12文が「〜でよ」で終わっていました。</strong>
      </P>
      <BigNums
        caption="方言ラボの辞典の阿波弁を、2026年11月28日に数えた自社集計です。"
        items={[
          { n: "97", unit: "文", label: "数えた例文" },
          { n: "17", unit: "文", label: "文末が「〜んじょ」" },
          { n: "12", unit: "文", label: "文末が「〜でよ」" },
          { n: "13", unit: "文", label: "理由の「けん」が出る" },
        ]}
      />
      <P>
        この記事では、「〜じょ」「〜でよ」「〜けん」を辞典の例文で数えたうえで、Wikipedia「阿波弁」の説明と見比べます。
        Wikipedia は、「じょ」を主に女性が使う語と書いています。
        なお、同記事には、独自研究を含む可能性の注意書きがあります。
      </P>
      <P>
        あわせて、近畿・四国の方言との重なり、意味別の言葉の一覧、変換ツールの結果も確かめました。
      </P>

      <ArticleToc items={[
        { id: "s1", label: "阿波弁は、近畿に近い四国の方言" },
        { id: "s2", label: "文末を数えると" },
        { id: "s3", label: "「けん」と「ほなけん」" },
        { id: "s4", label: "辞典の阿波弁は、どこの言葉と重なるか" },
        { id: "s5", label: "意味別に見る、阿波弁の言葉" },
        { id: "s6", label: "変換ツールに入れると、どう変わるか" },
        { id: "sx", label: "日常でよく使う語を、辞典で引く" },
        { id: "s7", label: "よくある質問" },
        { id: "s8", label: "まとめ" },
      ]} />

      <H2 id="s1">阿波弁は、近畿に近い四国の方言</H2>
      <P>
        Wikipedia「阿波弁」は、阿波弁を四国方言の1つとし、四国の中で近畿方言の影響を最も強く受けていると書いています。
        南部の海部地域は、大阪方言の影響が特に強いとも説明されています。
      </P>
      <CompareFig
        cols={[
          { head: "東部・南部", items: ["京阪式"] },
          { head: "北西部", items: ["讃岐式"] },
          { head: "山間部の一部", items: ["垂井式"] },
        ]}
        ariaLabel="徳島県内のアクセントの型。東部・南部は京阪式、北西部は讃岐式、山間部の一部は垂井式"
        caption="徳島県内のアクセントの型（Wikipedia「阿波弁」より・2026年11月28日取得）"
      />
      <P>
        断定の言い方も、地域で分かれます。
        「や」は、海部郡・板野郡・鳴門市・徳島市の吉野川北岸などで比較的多く、沿岸部ほどその傾向が強まります。
        「じゃ」は北西部・山間部で多く、「だ」も使われます。
        女性は、全県的に「じゃ」「だ」「や」の代わりに「じょ」を使うと書かれ、「徳島ラーメンは美味しいんじょ？」が例に挙がっています。
      </P>
      <P>
        音の面では、1拍の語を2拍に伸ばす特徴があります。
        「蚊」は「カァ」、「木」は「キィ」になります。
      </P>
      <P>
        <strong>辞典の阿波弁の語には、地域の注記がありません。</strong>
        「〜じょ」や「〜でよ」が県内のどこで多く使われるかは、語ごとには分かりません。
      </P>

      <H2 id="s2">文末を数えると</H2>
      <P>
        辞典の阿波弁の例文97文を、文末の形で数えました。
        一番多かったのは「〜んじょ」の17文で、97文の約18％です。
        次が、「〜でよ」で終わる12文でした。
      </P>
      <BarFig
        items={[
          { label: "文末が「〜んじょ」", value: 17 },
          { label: "「けん」（理由）が出る文", value: 13 },
          { label: "文末が「〜でよ」", value: 12 },
          { label: "文末が「〜よ」（「でよ」を除く）", value: 9 },
          { label: "「〜なあ」「〜なぁ」", value: 9 },
          { label: "「〜よる」「〜よった」（〜ている）", value: 8 },
        ]}
        max={18}
        unit="文"
        ariaLabel="辞典の阿波弁97文の語尾別の文数。んじょ17、けん13、でよ12、よ9、なあ9、よる8"
        caption="辞典の阿波弁の例文97文（2026年11月28日・自社集計。1文に複数の形が出るので、合計は97になりません）"
      />
      <P>
        辞典は、「〜じょ」の語釈を「〜だよ（念押しの語尾）」としています。
        例文は、「明日は雨が降るんじょ。」のように、理由や状況を言い添える文です。
      </P>
      <SentenceList
        caption="辞典の阿波弁で、文末が「〜んじょ」「〜でよ」の例文（29文のうちの4文）"
        items={[
          { s: "明日は雨が降るんじょ。", note: "「〜んじょ」。語釈は「〜だよ（念押し）」" },
          { s: "テレビがめげてしもたんじょ。", note: "「めげる」は壊れる。「〜んじょ」で状況を伝える" },
          { s: "阿波踊りはほんまにおもっしょいでよ。", note: "「〜でよ」。「おもっしょい」はおもしろい" },
          { s: "そんなことせられんでよ。", note: "「〜でよ」。「せられん」はしてはいけない" },
        ]}
      />
      <P>
        「〜でよ」は、辞典の語としては載っておらず、例文の中に12回出てきます。
        Wikipedia の語彙の例文にも、「めげるでよ」のように「でよ」が出ています。
        辞典の語釈には男女の別がありませんが、Wikipedia は「じょ」を主に女性が使うと書き、「美味しいんじょ？」と同じ形の例を挙げています。
        <strong>辞典の17文が、女性の言い方として載っているかどうかは、確かめられていません。</strong>
      </P>

      <H2 id="s3">「けん」と「ほなけん」</H2>
      <P>
        理由を言う「けん」は、97文のうち13文に出ます。
        「暗うなってきたけん、そろそろいぬわ。」のように、文の途中で理由を言う形です。
      </P>
      <P>
        辞典には、「ほなけん」（だから）と「ほなけんど」（そうだけど、でも）も載っています。
        どちらも「ほな」に「けん」「けんど」が付いた形に見えますが、成り立ちは辞典には書かれていません。
      </P>
      <ArticleTable
        caption="辞典の阿波弁の「ほなけん」「ほなけんど」（方言ラボ・2026年11月28日）"
        heads={["語", "辞典の語釈", "辞典の例文"]}
        rows={[
          ["ほなけん", "だから", "ほなけん、言うたやろ。"],
          ["ほなけんど", "そうだけど、でも", "ほなけんど、やっぱり気になるんじょ。"],
        ]}
      />
      <P>
        2つの例文は、前の話を受けて言い始める形です。
        <strong>「だから」と「でも」が、1文字ちがいの「ほなけん」「ほなけんど」で言い分けられる</strong>
        のは、辞典の中でも目立つ点です。
      </P>

      <H2 id="s4">辞典の阿波弁は、どこの言葉と重なるか</H2>
      <P>
        辞典の阿波弁97語のうち、同じ見出しが他の方言にも載っているのは43語でした。
        重なりが一番多いのは、神戸弁と讃岐弁の12語ずつです。
      </P>
      <BarFig
        items={[
          { label: "神戸弁", value: 12 },
          { label: "讃岐弁", value: 12 },
          { label: "伊勢弁", value: 8 },
          { label: "大阪弁", value: 6 },
          { label: "岡山弁", value: 5 },
          { label: "伊予弁", value: 5 },
          { label: "和歌山弁・山口弁（各4）", value: 4 },
        ]}
        max={12}
        unit="語"
        ariaLabel="辞典の阿波弁97語のうち、他の方言に同じ見出しがある語数。神戸弁12、讃岐弁12、伊勢弁8、大阪弁6、岡山弁5、伊予弁5、和歌山弁4、山口弁4"
        caption="辞典の阿波弁と同じ見出し語を持つ方言（2026年11月28日・自社集計。1語が複数の方言に載ることがあります）"
      />
      <P>
        近畿の5方言（大阪・京都・神戸・和歌山・伊勢）のどれかと重なる語は23語でした。
        四国の讃岐・伊予・土佐の3方言のどれかと重なる語は16語です。
        比べる方言の数が5と3で違うので、数だけで「近畿のほうが近い」とは言えません。
      </P>
      <P>
        それでも、「ごっつい」「あんじょう」「ぬくい」が大阪弁にも載っているなど、近畿方言の影響が強いというWikipedia の説明とは、矛盾しません。
        <strong>これは辞典の見出しの重なりで、その語がどの県でどれだけ使われるかを示す数字ではありません。</strong>
      </P>

      <H2 id="s5">意味別に見る、阿波弁の言葉</H2>
      <P>
        辞典の阿波弁97語のうち、「一覧」で探されやすい、体の感覚・性格・副詞の言葉を選びました。
      </P>
      <ArticleTable
        caption="辞典の阿波弁から、意味別に選んだ語（方言ラボ・2026年11月28日）"
        heads={["分類", "語（辞典の語釈）"]}
        rows={[
          ["疲れ・だるさ", "せこい（疲れた、体が苦しい）／しんだい（疲れた、だるい）／ひだるい（お腹がすいた）／ずつない（腹一杯などで苦しい）"],
          ["寒暖・温度", "ぬくい（暖かい）／ひやこい（冷たい）／あばばい（まぶしい）"],
          ["人の性格", "おじくそ・おじみそ（臆病者）／へらこい（ずる賢い）／がい（気が強い、頑固）／たっすい（頼りない）"],
          ["子ども・人", "ごんた（わんぱくな子）／おとんぼ（末っ子）／おせ（大人）／わかいし（若い人）"],
          ["副詞（とても・長い間など）", "ごっつい（とても、すごい）／えっと（長い間）／せんど（長い間、さんざん）／あんじょう（うまく、上手に）"],
          ["あいさつ・応答", "どちらいか（どういたしまして）／ほなけん（だから）／べっちょない（大丈夫）／いける（大丈夫、問題ない）"],
        ]}
      />
      <P>
        「えっと」は、辞典の阿波弁では「長い間」の意味です。
        同じ「えっと」が、広島弁では「たくさん」の意味で載っています。
        同じ見出しでも、意味が同じとは限りません。
      </P>

      <H2 id="s6">変換ツールに入れると、どう変わるか</H2>
      <P>
        ここまでの語や文を、方言ラボの
        <Link href="/translate/awa" className={LINK}>阿波弁変換</Link>
        に入れました（2026年11月28日・ツールと同じ関数で実行）。
      </P>
      <ArticleTable
        caption="入れた語・文と、変換ツールの出力（2026年11月28日・方言ラボ自社実測）"
        heads={["向き", "入れた語・文", "出力"]}
        rows={[
          ["阿波弁→標準語", "阿波踊りはほんまにおもっしょいでよ。", "阿波踊りはほんまにおもしろいでよ。（「でよ」は残る）"],
          ["阿波弁→標準語", "ほなけん、言うたやろ。", "だから、言うたやろ。"],
          ["阿波弁→標準語", "きにょうはえらい雨やったなあ。", "昨日はえらい雨やったなあ。"],
          ["阿波弁→標準語", "明日は雨が降るんじょ。", "変わらない（「んじょ」は残る）"],
          ["標準語→阿波弁", "とても", "ごっつい"],
          ["標準語→阿波弁", "疲れた", "せこい"],
          ["標準語→阿波弁", "大丈夫", "いける"],
          ["標準語→阿波弁", "かわいい", "変わらない"],
        ]}
      />
      <P>
        「おもっしょい」は「おもしろい」に、「ほなけん」は「だから」に、「きにょう」は「昨日」に直ります。
        一方、<strong>文末の「でよ」「んじょ」は、直りません。</strong>
        97文のうち29文は、この2つのどちらかで終わります。
      </P>
      <P>
        標準語の「かわいい」は変わりません。
        辞典には「かいらしい」（かわいらしい）があり、「かわいい」そのものは載っていないためです。
        この限界は、
        <Link href="/blog/hogen-henkan-kawaranai" className={LINK}>方言変換で文が変わらない理由を420通りで数えた記事</Link>
        にまとめています。
      </P>

      <H2 id="sx">日常でよく使う語を、辞典で引く</H2>
      <P>
        お礼への返し・大丈夫・疲れた・夕方、といった日常の言い方を、辞典の阿波弁から7語だけ並べました。
        （2026年12月26日・方言ラボの辞典）
      </P>
      <CompactTable
        caption="阿波弁の日常語と、辞典の語釈・例文（2026年12月26日・方言ラボの辞典）"
        heads={["場面", "語", "辞典の語釈", "辞典の例文"]}
        rows={[
          ["どういたしまして", "どちらいか", "どういたしまして", "「ありがとうよ」「どちらいか」"],
          ["大丈夫", "いける", "大丈夫、問題ない", "これ、まだ食べてもいける？"],
          ["疲れた", "しんだい", "疲れた、だるい", "今日は仕事が忙しゅうて、ほんましんだいわ。"],
          ["おもしろい", "おもっしょい", "おもしろい", "阿波踊りはほんまにおもっしょいでよ。"],
          ["暖かい", "ぬくい", "暖かい", "今日はぬくいけん散歩日和じゃ。"],
          ["夕方", "ばんげ", "夕方、晩", "ばんげになったら涼しゅうなるけん。"],
          ["お願い", "〜つかい", "〜してください", "ちょっと待っとってつかい。"],
        ]}
      />
      <P>
        <strong>つまずきやすい語：</strong>
        「いぬ」は「犬」ではなく「帰る」（例文「暗うなってきたけん、そろそろいぬわ。」）で、辞典の大阪弁・神戸弁・岡山弁・讃岐弁にも「帰る」で載っています。「かく」は「描く・書く」ではなく「（机などを）担いで運ぶ」（例文「机かくの、ちょっと手伝って。」）で、辞典の大分弁の「かく」は「担ぐ・持ち上げる」です。「あばばい」は「まぶしい」（例文「朝日があばばいなぁ。」）で、辞典の伊勢弁にも同じ語釈で載っています。
      </P>
      <P>
        ここにない語は、
        <Link href="/translate/awa" className="text-primary-text underline underline-offset-2">阿波弁の変換ツール</Link>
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
        <li>辞典の阿波弁の例文97文のうち、「〜んじょ」が17文、「〜でよ」が12文、理由の「けん」が13文。</li>
        <li>阿波弁は、四国の中で近畿方言の影響が最も強いと説明されている。辞典の見出しも、神戸弁・讃岐弁と各12語で重なる。</li>
        <li>「ほなけん」（だから）と「ほなけんど」（でも）は、辞典の中で対になっている。</li>
        <li>変換ツールは、「おもっしょい」「ほなけん」などの語は直すが、文末の「でよ」「んじょ」は直さない。</li>
      </ul>
      <P>
        次にやることは、気になる語を言葉一覧で引いて、例文の文末も一緒に読むことです。
      </P>
      <P>
        <Link href="/translate/awa" className="inline-flex min-h-[48px] items-center text-sm font-bold text-primary-text underline underline-offset-2">
          → 阿波弁変換と、言葉一覧（意味・例文つき）
        </Link>
      </P>
      <P>
        <Link href="/quiz/awa" className="inline-flex min-h-[48px] items-center text-sm font-bold text-primary-text underline underline-offset-2">
          → 阿波弁検定
        </Link>
      </P>
      <P>
        隣の讃岐の言葉は、
        <Link href="/blog/sanuki-okiru-makeru" className={LINK}>讃岐弁の「おきる」と「まける」を読んだ記事</Link>
        にあります。
      </P>

      <P>この記事の数字は、出どころで3つに分かれます。</P>
      <ul className="list-disc pl-6 mb-4 text-base leading-[1.95] space-y-2">
        <li>阿波弁の分類、アクセント、断定の言い方、音の特徴：Wikipedia「阿波弁」の記述です。同記事には、独自研究を含む可能性の注意書きがあり、引用元の原典は確認していません。</li>
        <li>辞典の例文の数（17文・12文・13文など）と、他の方言との重なり（43語・12語など）：方言ラボの辞典を2026年11月28日に数えた自社集計です。</li>
        <li>変換ツールの結果：同日に自社のツールを実行した出力です。</li>
      </ul>

      <P>
        四国4方言の語が、辞典の見出しでどこまで重なるかは、<Link href="/blog/shikoku-4hogen-tosa-dake-chigau" className="text-primary-text underline underline-offset-2">四国4方言の語の重なりを6組数えた記事</Link>にまとめています。
      </P>

      <P>
        「〜つかい」（〜してください）は、<Link href="/blog/kudasai-hogen-kero-nanshou-tsukaasai-yanse" className="text-primary-text underline underline-offset-2">「〜してください」の方言の記事</Link>で、他の地方の言い方と並べています。
      </P>

      <P>
        阿波弁の「めげる」「くだける」（壊れる）は、<Link href="/blog/kowareru-hogen-megeru-kowakeru-bokkosu" className="text-primary-text underline underline-offset-2">「壊れる」「壊す」の方言の記事</Link>で、ほかの方言と並べています。
      </P>

      <P>
        阿波弁の「あばばい」（まぶしい）は、<Link href="/blog/mabushii-hogen-hidoroi-ababai-matsupoi" className="text-primary-text underline underline-offset-2">「まぶしい」の方言14語を形で分けた記事</Link>で、伊勢弁・讃岐弁の似た形と並べています。
      </P>

      <P>
        阿波弁の「ぬくい」「おっきょい」「こんまい」は、<Link href="/blog/atatakai-hogen-nukui-nukutai-nukka" className="text-primary-text underline underline-offset-2">あたたかいの方言の記事</Link>と<Link href="/blog/ookii-chiisai-hogen-zunee-ikai-koma" className="text-primary-text underline underline-offset-2">大きい・小さいの方言の記事</Link>で、他の方言の語と並べています。
      </P>

      <P>
        阿波弁の「ひやこい」（冷たい）は<Link href="/blog/tsumetai-hogen-shakkoi-hyakkoi-hiyakoi" className="text-primary-text underline underline-offset-2">冷たいの方言の記事</Link>、「おげ」「おげった」（嘘）は<Link href="/blog/uso-usotsuki-hogen-usokogi-oge-suragoto" className="text-primary-text underline underline-offset-2">嘘の方言の記事</Link>、「いぬ」「もんてくる」（帰る）は<Link href="/blog/kaeru-hogen-inu-inuru-eno-kaeru" className="text-primary-text underline underline-offset-2">帰るの方言の記事</Link>にあります。
      </P>

      <Note title="確かめたこと、確かめられていないこと">
        <ul className="list-disc pl-5 space-y-1.5">
          <li>
            確かめたこと：Wikipedia「阿波弁」の分類・アクセント・文法・語彙の節を2026年11月28日に読みました。辞典の例文の集計、他方言との重なりの集計、変換ツールの出力は、同日の自社集計・自社実行です。
          </li>
          <li>
            確かめられていないこと：「〜じょ」「〜でよ」の使われる地域と年代、辞典の「〜んじょ」の例文が女性の言い方かどうか、「ひどい」の意味、辞典の阿波弁97語すべての出典、辞典の語が徳島県内のどの地域の言葉か。
          </li>
        </ul>
        そのため、これらを「徳島ではこう言う」と断定する形では書いていません。
      </Note>

      <Sources
        items={[
          {
            label: "Wikipedia「阿波弁」分類・アクセント・文法・語彙の節 2026年11月28日取得（独自研究を含む可能性の注意書きあり）",
            url: "https://ja.wikipedia.org/wiki/阿波弁",
          },
          {
            label: "平山輝男ほか『日本のことばシリーズ36 徳島県のことば』明治書院（1997）（Wikipedia「阿波弁」が挙げる文献。原本は未確認）",
          },
          {
            label: "方言ラボ 阿波弁変換ツールの実行結果・辞典の例文の集計（2026年11月28日・自社実測）",
            url: "https://hogen.mainichi-lab.com/translate/awa",
          },
        ]}
      />
    </ArticleShell>
  );
}
