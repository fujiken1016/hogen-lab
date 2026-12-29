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

const article = getArticle("izumo-ben-zuzu-tohoku")!;

export const metadata: Metadata = {
  title: `${article.title} | 方言ラボ`,
  description: article.description,
  alternates: { canonical: "https://hogen.mainichi-lab.com/blog/izumo-ben-zuzu-tohoku" },
  ...ogMeta({ title: `${article.title} | 方言ラボ`, description: article.description, path: "/blog/izumo-ben-zuzu-tohoku", type: "article", image: { path: "/og/blog-izumo-ben-zuzu-tohoku.jpg", alt: "出雲弁と東北の方言の語の重なり" } }),
};

const LINK = "text-primary-text underline underline-offset-2";

const FAQ: { q: string; a: string }[] = [
  {
    q: "出雲弁は、本当にズーズー弁ですか？",
    a: "Wikipedia「出雲方言」は、出雲弁を雲伯方言に属するとし、「西のズーズー弁」とも呼ばれると書いています。イ段・ウ段の母音が中舌母音で発音され、カ行・ガ行・ハ行を除くほとんどのウ段音がイ段音と統合するという説明です。辞典は仮名で書かれているので、音そのものは今回確かめられていません。",
  },
  {
    q: "「だんだん」は、出雲だけの言葉ですか？",
    a: "辞典で「だんだん」を見出し語に持つ方言は、出雲弁・鳥取弁・伊予弁の3つです。鳥取弁の語釈には「主に西部」と添えてあります。Wikipedia「出雲方言」には、語彙の節がありません。",
  },
  {
    q: "辞典の出雲弁は、出雲地方だけの言葉ですか？",
    a: "辞典の語には、地域の注記がありません。例文に「松江」が出てきますが、語が出雲地方だけで使われるのか、島根県の他の地域でも使われるのかは、辞典からは分かりません。",
  },
];

export default function Page() {
  return (
    <ArticleShell article={article}>
      <FaqLd faq={FAQ} />
      <P>
        <strong>先に結論です。</strong>
        <strong>辞典の出雲弁92語のうち、北海道・東北の7つの方言と同じ見出しで重なる語は3語でした。中国地方の他の4つの方言とは14語です。</strong>
      </P>
      <BigNums
        caption="方言ラボの辞典の出雲弁を、2026年11月29日に数えた自社集計です。"
        items={[
          { n: "92", unit: "語", label: "数えた出雲弁の語" },
          { n: "3", unit: "語", label: "北海道・東北7方言と重なる語" },
          { n: "14", unit: "語", label: "中国の他4方言と重なる語" },
        ]}
      />
      <P>
        出雲弁は「西のズーズー弁」と呼ばれます。
        Wikipedia「出雲方言」が説明しているのは、主に音の似かたです。
        この記事では、方言ラボの辞典の語と例文を使って、語彙と語尾でも東北に近いのかを数えました。
      </P>

      <ArticleToc items={[
        { id: "s1", label: "出雲弁が東北弁と似ているとされる点" },
        { id: "s2", label: "辞典の語を、地方ごとに並べて数える" },
        { id: "s3", label: "東北と重なる3語を読む" },
        { id: "s4", label: "重なりが多いのは、鳥取弁と山口弁" },
        { id: "s5", label: "語尾を数える：「わ」が31文" },
        { id: "s6", label: "ズーズー弁が飛び地になった理由は、3つの説がある" },
        { id: "s7", label: "変換ツールに入れると、どう変わるか" },
        { id: "sx", label: "日常でよく使う語を、辞典で引く" },
        { id: "s8", label: "よくある質問" },
        { id: "s9", label: "まとめ" },
      ]} />

      <H2 id="s1">出雲弁が東北弁と似ているとされる点</H2>
      <P>
        Wikipedia「出雲方言」は、島根県の旧出雲国で話される方言で、雲伯方言に属すると説明しています。
        東北方言と似ているとされる点は、音とアクセントのほか、文法にもあります。
      </P>
      <ArticleTable
        caption="Wikipedia「出雲方言」の説明と、東北方言との関係（2026年11月29日取得）"
        heads={["項目", "Wikipedia の説明", "東北方言との関係"]}
        rows={[
          ["母音", "イ段・ウ段が中舌母音。多くのウ段音がイ段音と統合する", "東北方言より激しいとされる"],
          ["アクセント", "北奥羽式アクセント", "北奥羽方言と同じ"],
          ["断定", "「-だ」。山陰一帯の特徴", "東日本方言と共通"],
          ["ワ行四段動詞の音便", "促音便またはア音便", "東日本方言と共通。西日本のウ音便と対照的"],
          ["進行と結果の区別", "ほとんど区別しない", "東日本方言と共通"],
        ]}
      />
      <P>
        <strong>ここに挙がっているのは、音・アクセント・文法です。</strong>
        語彙の節は、Wikipedia の出雲弁の記事にはありません。
        そこで、語彙を辞典で数えます。
      </P>

      <H2 id="s2">辞典の語を、地方ごとに並べて数える</H2>
      <P>
        辞典の出雲弁92語の見出しを、他の34の方言の見出しと突き合わせました。
        同じ見出しが載っている語は36語です。
        その36語を、載っていた方言の地方ごとに分けたのが、下の表です。
      </P>
      <ArticleTable
        caption="辞典の出雲弁の語と、地方ごとの重なり（2026年11月29日・自社集計。同じ語が複数の地方に載ることがあります）"
        heads={["地方", "比べた方言の数", "出雲弁と重なる語"]}
        rows={[
          ["中国（鳥取・岡山・広島・山口）", "4", "14語"],
          ["東海", "4", "9語"],
          ["四国", "4", "8語"],
          ["九州・沖縄", "6", "8語"],
          ["甲信越・北陸", "4", "7語"],
          ["北海道・東北", "7", "3語"],
          ["近畿", "4", "2語"],
          ["関東（茨城）", "1", "0語"],
        ]}
      />
      <P>
        北海道・東北は、比べた方言が7つで、いちばん多い地方です。
        <strong>それでも重なる語は3語で、中国地方の14語を大きく下回りました。</strong>
        ただし、辞典の語数は方言ごとに違い、同じ見出しの語が載っているかは、辞典に何を載せたかにも左右されます。
      </P>

      <H2 id="s3">東北と重なる3語を読む</H2>
      <P>
        東北と重なる3語は、秋田弁の「まめ」「おべる」と、福島弁の「きんにょ」です。
        語釈を並べると、意味が同じなのは2語でした。
      </P>
      <ArticleTable
        caption="辞典の出雲弁と、東北の方言で同じ見出しの語（2026年11月29日）"
        heads={["見出し語", "出雲弁の語釈", "東北の方言の語釈"]}
        rows={[
          ["まめ（秋田弁）", "元気、丈夫", "元気・達者"],
          ["きんにょ（福島弁）", "昨日", "昨日"],
          ["おべる（秋田弁）", "驚く、びっくりする", "覚える・分かる"],
        ]}
      />
      <P>
        「おべる」は、同じ綴りで意味が違います。
        出雲弁の例文は「急に雷が鳴っておべたがね。」です。
        <strong>同じ見出し語でも、意味が同じとは限りません。</strong>
        北海道・東北のほかの方言（北海道・津軽・南部・仙台・山形）とは、1語も重なりませんでした。
      </P>

      <H2 id="s4">重なりが多いのは、鳥取弁と山口弁</H2>
      <P>
        方言別に見ると、出雲弁と重なる語がいちばん多いのは、鳥取弁と山口弁の7語ずつです。
        その次が、伊予弁の5語、伊勢弁の4語でした。
      </P>
      <BarFig
        items={[
          { label: "鳥取弁", value: 7 },
          { label: "山口弁", value: 7 },
          { label: "伊予弁", value: 5 },
          { label: "伊勢弁", value: 4 },
        ]}
        max={8}
        unit="語"
        ariaLabel="辞典の出雲弁と同じ見出し語を持つ語数。鳥取弁7、山口弁7、伊予弁5、伊勢弁4"
        caption="辞典の出雲弁92語と、同じ見出しを持つ語の数（上位4方言・2026年11月29日・自社集計）"
      />
      <P>
        鳥取弁と重なる7語は、語釈もほぼ同じです。
      </P>
      <ArticleTable
        caption="辞典の出雲弁と鳥取弁で同じ見出しの7語（2026年11月29日）"
        heads={["見出し語", "出雲弁の語釈", "鳥取弁の語釈"]}
        rows={[
          ["だらず", "ばか・あほ", "ばか、愚か者"],
          ["がいな", "大きい、すごい", "大きい、すごい"],
          ["えらい", "疲れた・しんどい／とても", "疲れた、しんどい"],
          ["いけん", "だめ・よくない", "だめ、いけない"],
          ["だんだん", "ありがとう", "ありがとう（主に西部）"],
          ["ごす", "くれる、～してくれる", "くれる"],
          ["ばんじまして", "夕方の挨拶（こんばんは）", "こんばんは"],
        ]}
      />
      <P>
        山口弁との7語にも、「えらい」「いけん」「いかい」が入っています。
      </P>

      <H2 id="s5">語尾を数える：「わ」が31文</H2>
      <P>
        次に、辞典の出雲弁の例文92文を、文末の形で数えました。
        文末が「わ」の文が31文で、いちばん多くなりました。
        「〜かね」「〜がね」「〜だか」で終わる文が、その次の16文です。
      </P>
      <BarFig
        items={[
          { label: "文末が「わ」", value: 31 },
          { label: "「〜かね」「〜がね」「〜だか」", value: 16 },
          { label: "「ね」「ねえ」「ねー」", value: 11 },
          { label: "文末が「よ」", value: 4 },
          { label: "「のう」「のー」", value: 3 },
        ]}
        max={32}
        unit="文"
        ariaLabel="辞典の出雲弁92文の文末別の文数。わ31、かね・だか16、ね系11、よ4、のう3"
        caption="辞典の出雲弁の例文92文（2026年11月29日・自社集計。1文は最初に当てはまる形に1回だけ数え、残り27文は図にない形です）"
      />
      <P>
        Wikipedia「出雲方言」は、理由は「けん・だけん」、逆接は「ども・だども」が盛んだと書いています。
        辞典の例文と見比べると、理由の「けん」は7文ありましたが、逆接の「ども」は1文もありませんでした。
      </P>
      <ArticleTable
        caption="Wikipedia「出雲方言」の接続助詞の説明と、辞典の例文（2026年11月29日）"
        heads={["形", "Wikipedia の説明", "辞典の例文の数"]}
        rows={[
          ["けん（理由）", "盛んに使われる", "7文"],
          ["ども・だども（逆接）", "多用される", "0文"],
          ["だか・だかね（断定＋疑問）", "記述なし", "7文"],
        ]}
      />
      <SentenceList
        caption="辞典の出雲弁で、語尾に特徴のある例文（92文のうちの3文）"
        items={[
          { s: "ネギがなんなったけん、買いに行くとこだわ。", note: "理由の「けん」と、文末の「だわ」" },
          { s: "こぎゃん沢山もろてもええだかね。", note: "「だかね」は、確かめる言い方" },
          { s: "朝からはいごんして、どげしたかね。", note: "「どげ」は「どう」。「そげ」「こげ」の仲間" },
        ]}
      />
      <P>
        「そげ」「どげ」を含む文は12文、「こぎゃん」「そぎゃん」「あぎゃん」を含む文は3文ありました。
        <strong>「〜げ」「〜ぎゃん」の形のこそあど言葉は、合わせて15文に出てきます。92文のうち、6文に1文ほどです。</strong>
      </P>

      <H2 id="s6">ズーズー弁が飛び地になった理由は、3つの説がある</H2>
      <P>
        東北と出雲は離れているのに、なぜ似た音があるのか。
        Wikipedia「出雲方言」は、次の3つの説を挙げています。
        どれが正しいかは、この記事では決めません。
      </P>
      <CompareFig
        cols={[
          { head: "移住説", items: ["古代出雲の住民が", "東北へ移住した"] },
          { head: "基層言語説", items: ["日本海側で広く話された", "言葉の特徴が残った"] },
          { head: "遺伝・神話説", items: ["出雲と東北は遺伝的に近い", "国譲り神話と関係づける"] },
        ]}
        ariaLabel="ズーズー弁が飛び地状に分布する理由の3つの説。移住説、基層言語説、遺伝・神話説"
        caption="Wikipedia「出雲方言」が挙げる成り立ちの説（2026年11月29日取得）"
      />
      <P>
        基層言語説は、小泉保（1998）と上村幸雄（1975）が出典に挙げられています。
        遺伝・神話説の出典は、近畿・大社会の2016年総会です。
        Wikipedia の出雲方言の記事には、要出典の注記が1か所あります（エ段の発音の説明）。
      </P>

      <H2 id="s7">変換ツールに入れると、どう変わるか</H2>
      <P>
        ここまでの語を、方言ラボの
        <Link href="/translate/izumo" className={LINK}>出雲弁変換</Link>
        に入れました（2026年11月29日・ツールと同じ関数で実行）。
      </P>
      <ArticleTable
        caption="入れた語・文と、変換ツールの出力（2026年11月29日・方言ラボ自社実測）"
        heads={["向き", "入れた語・文", "出力"]}
        rows={[
          ["出雲弁→標準語", "朝からはいごんして、どげしたかね。", "朝から大騒ぎして、どげしたかね。（「どげ」「かね」は残る）"],
          ["出雲弁→標準語", "この坂上るのはしわいことだわ。", "この坂上るのはつらいことだわ。（「だわ」は残る）"],
          ["出雲弁→標準語", "今日は仕事がえらかったわ〜。", "変わらない（「えらかった」の形が辞典にない）"],
          ["標準語→出雲弁", "ありがとう", "だんだん"],
          ["標準語→出雲弁", "ばか", "だらず"],
          ["標準語→出雲弁", "疲れた", "えらい"],
        ]}
      />
      <P>
        語は直りますが、<strong>文末の「だわ」「かね」や、「どげ」などは直りません。</strong>
        92文のうち31文が「わ」で終わるので、標準語にしても、語尾は出雲弁のまま残る文が多くなります。
        同じ限界は、
        <Link href="/blog/hogen-henkan-kawaranai" className={LINK}>方言変換で文が変わらない理由を420通りで数えた記事</Link>
        にまとめています。
      </P>

      <H2 id="sx">日常でよく使う語を、辞典で引く</H2>
      <P>
        東北との重なりの記事なので、日常の挨拶・だめ・たくさん、といった言い方を、辞典の出雲弁から7語引きました。
        （2026年12月26日・方言ラボの辞典）
      </P>
      <CompactTable
        caption="出雲弁の日常語と、辞典の語釈・例文（2026年12月26日・方言ラボの辞典）"
        heads={["場面", "語", "辞典の語釈", "辞典の例文"]}
        rows={[
          ["ありがとう", "だんだん", "ありがとう", "いつもお世話になーまして、だんだんね。"],
          ["元気ですか", "まめなかね", "元気ですか", "おばちゃん、まめなかね？まめにしちょーかね。"],
          ["だめ", "いけん", "だめ・よくない", "そげなことしちゃいけんわ。"],
          ["ばか", "だらず", "ばか・あほ", "そげなことすーだないが、このだらずが。"],
          ["たくさん", "えっぱい", "たくさん", "みかんをえっぱいもらったわ。"],
          ["冷たい", "ちべたい", "冷たい", "井戸の水はちべたいねえ。"],
          ["大きい", "いかい", "大きい", "畑でいかい大根がとれたわ。"],
        ]}
      />
      <P>
        <strong>つまずきやすい語：</strong>
        「めーわくする」は「迷惑する」ではなく「ありがたく思う、恐縮する」です（例文「わざわざ来てもろてめーわくするわ。」）。「ためらう」は「体を労わる、養生する」、「ごす」は「くれる、〜してくれる」、「しわい」は「つらい、しんどい」です。
      </P>
      <P>
        ここにない語は、
        <Link href="/translate/izumo" className={LINK}>出雲弁の変換ツール</Link>
        に標準語を入れると、辞典にある言い方で出ます。
      </P>

      <H2 id="s8">よくある質問</H2>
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

      <H2 id="s9">まとめ：次にやること</H2>
      <ul className="list-disc pl-6 mb-4 text-base leading-[1.95] space-y-2">
        <li>出雲弁が「西のズーズー弁」と呼ばれる根拠は、音・アクセント・文法の説明。語彙の説明は、Wikipedia にはない。</li>
        <li>辞典の出雲弁92語のうち、北海道・東北7方言と重なるのは3語（意味が同じなのは2語）。中国の他4方言とは14語。</li>
        <li>例文92文のうち、文末が「わ」の文が31文。理由の「けん」は7文、逆接の「ども」は0文。</li>
        <li>変換ツールは、語は直すが、文末の「だわ」「かね」は直さない。</li>
      </ul>
      <P>
        次にやることは、気になる語を言葉一覧で引いて、例文の語尾も一緒に読むことです。
      </P>
      <P>
        <Link href="/translate/izumo" className="inline-flex min-h-[48px] items-center text-sm font-bold text-primary-text underline underline-offset-2">
          → 出雲弁変換と、言葉一覧（意味・例文つき）
        </Link>
      </P>
      <P>
        <Link href="/quiz/izumo" className="inline-flex min-h-[48px] items-center text-sm font-bold text-primary-text underline underline-offset-2">
          → 出雲弁検定
        </Link>
      </P>
      <P>
        東北との重なりを同じやり方で数えた記事は、
        <Link href="/blog/ibaraki-ben-tohoku-kanto" className={LINK}>茨城弁は東北か関東かを数えた記事</Link>
        にあります。
        「だんだん」を伊予弁の側から読む記事は、
        <Link href="/blog/iyo-ben-zonamoshi" className={LINK}>伊予弁の「ぞなもし」を数えた記事</Link>
        です。
      </P>

      <P>この記事の数字は、出どころで3つに分かれます。</P>
      <ul className="list-disc pl-6 mb-4 text-base leading-[1.95] space-y-2">
        <li>出雲弁の区分・音声・アクセント・文法・成り立ちの説：Wikipedia「出雲方言」の記述です。要出典の注記が1か所あり、引用元の原典は確認していません。</li>
        <li>辞典の語数と重なり（92語・36語・14語・3語など）、例文の文末の数（31文・16文・7文など）：方言ラボの辞典を2026年11月29日に数えた自社集計です。</li>
        <li>変換ツールの結果：同日に自社のツールを実行した出力です。</li>
      </ul>

      <P>
        「汚い」の方言（きちゃない）は、<Link href="/blog/kitanai-hogen-kochanai-kokitanee-babachii" className="text-primary-text underline underline-offset-2">「汚い」の方言の記事</Link>で、辞典の14語を形で分けています。
      </P>

      <P>
        出雲弁の「ひどろしい」（まぶしい）は、<Link href="/blog/mabushii-hogen-hidoroi-ababai-matsupoi" className="text-primary-text underline underline-offset-2">「まぶしい」の方言の記事</Link>で、信州・飛騨・土佐の同じ形と並べています。
      </P>

      <P>
        出雲弁の「はしる」（傷がずきずき痛む）は、<Link href="/blog/itai-hogen-hashiru-yameru-nigaru" className="text-primary-text underline underline-offset-2">「痛い」の方言の記事</Link>で、岡山・山口・長崎の同じ形と並べています。
      </P>

      <P>
        出雲弁の「いかい」「がいな」（大きい）は、<Link href="/blog/ookii-chiisai-hogen-zunee-ikai-koma" className="text-primary-text underline underline-offset-2">大きい・小さいの方言の記事</Link>で、他の方言の語と並べています。
      </P>

      <P>
        出雲弁の「えのー」（帰る）は<Link href="/blog/kaeru-hogen-inu-inuru-eno-kaeru" className="text-primary-text underline underline-offset-2">帰るの方言の記事</Link>、「えすこ」（良い具合）は<Link href="/blog/guai-warui-hogen-anbe-guts-nou" className="text-primary-text underline underline-offset-2">具合の方言の記事</Link>にあります。
      </P>

      <Note title="確かめたこと、確かめられていないこと">
        <ul className="list-disc pl-5 space-y-1.5">
          <li>
            確かめたこと：Wikipedia「出雲方言」の音声・アクセント・文法・成り立ちの節を2026年11月29日に読みました。辞典の集計と変換ツールの出力は、同日の自社集計・自社実行です。
          </li>
          <li>
            確かめられていないこと：出雲弁の音そのもの（辞典は仮名書きのため）、辞典の語がすべて出雲地方の言葉か、辞典の出雲弁92語の出典、重なった語が借用か同じ起源か。
          </li>
          <li>
            見方の限界：辞典の語数は方言ごとに違います。同じ見出しの語がないことは、その方言にその語がないことを意味しません。
          </li>
        </ul>
        そのため、これらを「出雲ではこう言う」「東北とは違う」と断定する形では書いていません。
      </Note>

      <P>
        「だらず」の仲間は、
        <Link href="/blog/baka-hogen-dara-tawake-ango" className="text-primary-text underline underline-offset-2">「ばか」の方言を辞典26語で数えた記事</Link>
        で読めます。
      </P>

      <P>
        隣の鳥取弁の文末は、
        <Link href="/blog/tottori-ben-da-ja-sanin-sanyo" className="text-primary-text underline underline-offset-2">鳥取弁の「だ」と山陽の「じゃ」を数えた記事</Link>
        で読めます。
      </P>

      <Sources
        items={[
          {
            label: "Wikipedia「出雲方言」音声・アクセント・文法・成り立ちの節 2026年11月29日取得（要出典の注記が1か所。脚注に国立国語研究所『方言研究の部屋』）",
            url: "https://ja.wikipedia.org/wiki/出雲弁",
          },
          {
            label: "方言ラボ 出雲弁変換ツールの実行結果・辞典の語と例文の集計（2026年11月29日・自社実測）",
            url: "https://hogen.mainichi-lab.com/translate/izumo",
          },
        ]}
      />
    </ArticleShell>
  );
}
