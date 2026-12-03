import FaqLd from "@/components/FaqLd";
import type { Metadata } from "next";
import { ogMeta } from "@/lib/og";
import Link from "next/link";
import { ArticleShell, H2, P, Note, Sources } from "@/components/article";
import { getArticle } from "@/lib/articles";
import { ArticleToc } from "@/components/ArticleToc";
import { BarFig } from "@/components/BarFig";
import { ArticleTable, BigNums, SentenceList } from "@/components/ArticleBlocks";

const article = getArticle("suteru-hogen-hokasu-nageru")!;

export const metadata: Metadata = {
  title: `${article.title} | 方言ラボ`,
  description: article.description,
  alternates: { canonical: "https://hogen.mainichi-lab.com/blog/suteru-hogen-hokasu-nageru" },
  ...ogMeta({ title: `${article.title} | 方言ラボ`, description: article.description, path: "/blog/suteru-hogen-hokasu-nageru", type: "article", image: { path: "/og/blog-suteru-hogen-hokasu-nageru.jpg", alt: "捨てるの方言の分かれ方" } }),
};

const LINK = "text-primary-text underline underline-offset-2";

const FAQ: { q: string; a: string }[] = [
  {
    q: "「ゴミをなげといて」と言われたら、投げていいのですか？",
    a: "北海道・東北の方言では、「なげる」は「捨てる」の意味です。Wikipedia「北海道方言」は、「なげる」について、ゴミ箱やゴミ置き場などに正規に捨てる意味だと書いています。辞典でも、北海道・津軽・南部・秋田の4方言で、「なげる」の語釈が「捨てる」です。",
  },
  {
    q: "「ほかす」と「ほる」は、同じ意味ですか？",
    a: "辞典の語釈では、どちらも「捨てる」です。Wikipedia「紀州弁」も、「ほる・ほかす」を「捨てる・破棄」と書いています。使う方言は少し違い、辞典の「ほかす・ほかる」は京都・大阪・神戸・名古屋・伊予・大分の6方言、「ほる」は伊勢・和歌山・讃岐の3方言でした。",
  },
  {
    q: "同じ「うだる」が、方言で意味が違うことはありますか？",
    a: "あります。辞典の山形弁の「うだる」は、「捨てる」です。一方、Wikipedia「岡山弁」は、「うだる」を、何かが端からこぼれる・垂れる・もれるニュアンスの語と書いています。同じ形でも、意味が離れています。",
  },
];

export default function Page() {
  return (
    <ArticleShell article={article}>
      <FaqLd faq={FAQ} />
      <P>
        <strong>先に結論です。</strong>
        <strong>
          辞典の語釈に「捨てる」が入る語は、21の方言に26語ありました。診断フレーズの「捨てておいて」を35方言で並べると、「ほかす」系が13、「なげる」系が7でした。
        </strong>
      </P>
      <BigNums
        caption="方言ラボの辞典（3,368語）と診断フレーズ（35方言）を、2026年11月29日に数えた自社集計です。"
        items={[
          { n: "26", unit: "語", label: "語釈に「捨てる」が入る語" },
          { n: "13", unit: "方言", label: "「ほかす」系の言い方" },
          { n: "7", unit: "方言", label: "「なげる」系の言い方" },
        ]}
      />
      <P>
        「そのゴミ、なげといて」と言われて、投げるつもりで聞く人は少ないでしょう。
        でも、地域が変わると、同じ頼み方でも言葉が変わります。
        この記事では、「捨てる」の方言を、辞典で数えました。
      </P>

      <ArticleToc items={[
        { id: "s1", label: "診断フレーズ「捨てておいて」を35方言で並べる" },
        { id: "s2", label: "「なげる」は、北海道と東北の言葉" },
        { id: "s3", label: "「ほかす」「ほる」は、近畿から西に多い" },
        { id: "s4", label: "「ぶちゃる」「うっちゃる」「うだる」など、1〜2方言だけの語" },
        { id: "s5", label: "変換ツールに入れると、どう変わるか" },
        { id: "s6", label: "よくある質問" },
        { id: "s7", label: "まとめ" },
      ]} />

      <H2 id="s1">診断フレーズ「捨てておいて」を35方言で並べる</H2>
      <P>
        方言ラボの診断には、「「捨てておいて」を自然に言うと？」という質問があります。
        35方言それぞれの答えを、言い方で分けました。
      </P>
      <ArticleTable
        caption="診断フレーズ「捨てておいて」の言い方の分類（35方言・2026年11月29日・自社集計）"
        heads={["言い方", "方言数", "方言"]}
        rows={[
          ["ほかす系（ほかしといて・ほかっといて）", "13", "大阪・京都・神戸・和歌山・伊勢・名古屋・飛騨・金沢・岡山・広島・讃岐・阿波・伊予"],
          ["捨てる（共通語と同じ形）", "11", "博多・熊本・長崎・大分・鹿児島・沖縄・土佐・出雲・鳥取・山口・富山"],
          ["なげる系（なげどいて・投げでけ）", "7", "北海道・津軽・南部・秋田・仙台・山形・福島"],
          ["ぶちゃる", "2", "新潟・信州"],
          ["うっちゃる", "1", "静岡"],
          ["かっぽる", "1", "茨城"],
        ]}
      />
      <BarFig
        items={[
          { label: "ほかす系", value: 13 },
          { label: "共通語と同じ「捨てる」", value: 11 },
          { label: "なげる系", value: 7 },
          { label: "ぶちゃる", value: 2 },
          { label: "うっちゃる", value: 1 },
          { label: "かっぽる", value: 1 },
        ]}
        max={13}
        unit="方言"
        ariaLabel="診断フレーズ「捨てておいて」の言い方別の方言数。ほかす系13、共通語と同じ捨てる11、なげる系7、ぶちゃる2、うっちゃる1、かっぽる1"
        caption="診断フレーズ「捨てておいて」を、言い方で分けた方言数（35方言・2026年11月29日）"
      />
      <P>
        <strong>北海道と東北の7方言は、7つとも「なげる」系でした。</strong>
        同じ言い方が北海道・東北の7方言をすべて埋める例は、「疲れた」の「こえー・こわい」系にもあります（<Link href="/blog/tsukareta-hogen-erai-kowai" className={LINK}>「疲れた」の方言を数えた記事</Link>）。
      </P>

      <H2 id="s2">「なげる」は、北海道と東北の言葉</H2>
      <P>
        辞典で、語釈に「捨てる」が入る「なげる」「投げる」は、北海道・津軽・南部・秋田の4方言にあります。
        仙台・福島は辞典に見出しがなく、診断フレーズだけに「なげどいて」「投げどいて」があります。山形弁は、辞典の語が「うだる」で、診断フレーズは「なげどいてけろ」です。
      </P>
      <SentenceList
        caption="辞典の例文から（「なげる」が捨てるの意味の文）"
        items={[
          { s: "そのゴミ、なげといて〜。", note: "北海道弁。「なげる」は「捨てる」" },
          { s: "このゴミ、なげできてけろじゃ。", note: "津軽弁。「なげで」は「捨てて」" },
          { s: "このゴミ、なげでけれ。", note: "秋田弁。「けれ」は「ください」" },
        ]}
      />
      <P>
        Wikipedia「北海道方言」は、「なげる」について、共通語の「投げる」は任意の方向に無造作に放る意味なので、不法投棄のイメージを持たれがちだが、北海道では、ゴミ箱やゴミ置き場などに正規に捨てる意味だと書いています。
        「雪なげ」は、除雪や排雪を指すとも書いています。
      </P>

      <H2 id="s3">「ほかす」「ほる」は、近畿から西に多い</H2>
      <P>
        「ほかす」と「ほかる」は、辞典の6方言にあります。
        「ほる」は3方言、「ほたる・ほうたる」は2方言です。
      </P>
      <ArticleTable
        caption="辞典の「捨てる」の語と、使う方言（2026年11月29日。複数の語を持つ方言があるため、足しても26語・21方言にはなりません）"
        heads={["語", "方言数", "方言"]}
        rows={[
          ["ほかす・ほかる", "6", "京都・大阪・神戸（ほかす・ほかる）・名古屋（ほかる）・伊予（ほかす）・大分（ほかる）"],
          ["ほる", "3", "伊勢・和歌山・讃岐"],
          ["ほたる・ほうたる", "2", "大分（ほたる）・山口（ほうたる）"],
          ["なげる・投げる", "4", "北海道・津軽・南部・秋田"],
          ["ぶちゃる・びちゃる", "2", "新潟・信州"],
          ["うっちゃる", "2", "茨城・静岡"],
          ["1方言だけの語", "4", "うだる（山形）・かっぽる（茨城）・ふてる（土佐）・すつる（熊本）"],
        ]}
      />
      <P>
        Wikipedia「近畿方言」は、「ほかす」を「放り捨てる」の意味で、「この書類ほかしといて」を例文に挙げています。
        「紀州弁」は「ほる・ほかす」を「捨てる・破棄」、「大分弁」は「ほかる、ほかす」と「ほたる」を捨てるの意味、「山口弁」は「ほうかる・ほうたる」を投げる・投げ捨てると書いています。
      </P>
      <P>
        <strong>辞典の阿波弁には「ほかす」の見出しがありませんが、診断フレーズでは「ほかしといてよ」です。</strong>
        Wikipedia「阿波弁」も、「ほかす」を、関西方言と同じ「捨てる」と書いています。
        辞典に見出しがないことは、その方言で使わないことを意味しません。
      </P>
      <P>
        名古屋弁の「ほかる」は、
        <Link href="/blog/nagoya-ben-gaya-gane-namo" className={LINK}>名古屋弁の語尾を数えた記事</Link>
        の方言に、神戸弁の「ほかす」「ほかる」は、
        <Link href="/blog/kobe-ben-osaka-chigai" className={LINK}>神戸弁と大阪弁の違いを数えた記事</Link>
        にも出てきます。
      </P>

      <H2 id="s4">「ぶちゃる」「うっちゃる」「うだる」など、1〜2方言だけの語</H2>
      <P>
        新潟弁と信州弁の「ぶちゃる」は、診断フレーズも同じ形の「ぶちゃっといて」でした。
        静岡弁の「うっちゃる」は、語釈が「捨てる・放っておく」で、意味が2つあります。
      </P>
      <ArticleTable
        caption="同じ形の語の、語釈の違い（辞典と Wikipedia・2026年11月29日）"
        heads={["語", "辞典の語釈", "ほかの資料"]}
        rows={[
          ["うだる（山形弁）", "捨てる", "Wikipedia「岡山弁」では、端からこぼれる・垂れる・もれるニュアンス"],
          ["うっちゃる（茨城弁・静岡弁）", "捨てる・放っておく", "Wikipedia「熊本弁」に、「うっちょけ」（放っておけ・そこに捨てておけ）と「うっちゃっとけ」の説明あり"],
          ["ほたる（大分弁）", "捨てる・放っておく", "Wikipedia「大分弁」：放っておく、そっとしておく、捨てる"],
        ]}
      />
      <P>
        山形弁の「うだる」は、
        <Link href="/blog/yamagata-udaru-kamasu" className={LINK}>山形弁の「うだる」を1933年の方言集で確かめた記事</Link>
        にあります。
        「ほかる」は、方言変換が文を直せない例として、
        <Link href="/blog/hogen-henkan-kawaranai" className={LINK}>方言変換で文が変わらない理由を数えた記事</Link>
        でも触れています。
      </P>

      <H2 id="s5">変換ツールに入れると、どう変わるか</H2>
      <P>
        方言ラボの変換ツールで、この記事の語を入れました（2026年11月29日・ツールと同じ関数で実行）。
      </P>
      <ArticleTable
        caption="入れた語・文と、変換ツールの出力（2026年11月29日・方言ラボ自社実測）"
        heads={["向き", "入れた語・文", "出力"]}
        rows={[
          ["標準語→北海道弁", "捨てる", "なげる"],
          ["標準語→名古屋弁", "捨てる", "ほかる"],
          ["標準語→熊本弁", "捨てる", "すつる"],
          ["北海道弁→標準語", "そのゴミ、なげといて〜。", "そのゴミ、捨てておいて〜。"],
          ["新潟弁→標準語", "そのごみ、ぶちゃっといてくれる？", "そのごみ、捨てておいてくれる？"],
          ["伊予弁→標準語", "そのゴミ、ほかしといて。", "変わらない"],
          ["津軽弁→標準語", "このゴミ、なげできてけろじゃ。", "変わらない"],
          ["山形弁→標準語", "そのゴミ、うだってきてけろ", "そのゴミ、うだってきてください"],
        ]}
      />
      <P>
        標準語から方言に向けては、辞典にある「捨てる」の語に直ります。
        一方、<strong>方言から標準語に向けては、伊予弁の「ほかしといて」、津軽弁の「なげできて」のような活用した形は直りません。</strong>
        山形弁の「うだってきて」も、「けろ→ください」だけが直っています。
        同じ限界は、
        <Link href="/blog/hogen-henkan-kawaranai" className={LINK}>方言変換で文が変わらない理由を420通りで数えた記事</Link>
        にまとめています。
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
        <li>辞典の語釈に「捨てる」が入る語は、21方言に26語。</li>
        <li>診断フレーズの「捨てておいて」は、ほかす系13・共通語と同じ11・なげる系7・ぶちゃる2・うっちゃる1・かっぽる1。</li>
        <li>北海道と東北の7方言は、7つとも「なげる」系。</li>
        <li>変換ツールは、標準語から方言への向きは直るが、方言から標準語へは、活用した形が直らない例がある。</li>
      </ul>
      <P>
        次にやることは、自分の出身地の「捨てる」を言葉一覧で引いて、例文も一緒に読むことです。
      </P>
      <P>
        <Link href="/translate/hokkaido" className="inline-flex min-h-[48px] items-center text-sm font-bold text-primary-text underline underline-offset-2">
          → 北海道弁変換と、言葉一覧（意味・例文つき）
        </Link>
      </P>
      <P>
        <Link href="/translate/nagoya" className="inline-flex min-h-[48px] items-center text-sm font-bold text-primary-text underline underline-offset-2">
          → 名古屋弁変換と、言葉一覧
        </Link>
      </P>
      <P>
        <Link href="/shindan" className="inline-flex min-h-[48px] items-center text-sm font-bold text-primary-text underline underline-offset-2">
          → 方言タイプ診断（「捨てておいて」の質問もあります）
        </Link>
      </P>

      <P>この記事の数字は、出どころで3つに分かれます。</P>
      <ul className="list-disc pl-6 mb-4 text-base leading-[1.95] space-y-2">
        <li>「なげる」「ほかす」「ほる」「ほたる」の説明：Wikipedia の記述です。引用元の原典は確認していません。</li>
        <li>診断フレーズの分類（35方言）と、辞典の語の数（26語・21方言など）：方言ラボの辞典を2026年11月29日に数えた自社集計です。</li>
        <li>変換ツールの結果：同日に自社のツールを実行した出力です。</li>
      </ul>

      <Note title="確かめたこと、確かめられていないこと">
        <ul className="list-disc pl-5 space-y-1.5">
          <li>
            確かめたこと：Wikipedia「北海道方言」「近畿方言」「紀州弁」「大分弁」「山口弁」「阿波弁」「岡山弁」の該当部分を、2026年11月29日に読みました。分類と集計は、同日の自社集計です。
          </li>
          <li>
            確かめられていないこと：各語の語源、辞典の語がその方言のどの地域の言葉か、辞典に見出しがない方言での使われ方、使う世代。
          </li>
          <li>
            見方の限界：診断フレーズは、方言ごとに言い方を1つだけ載せています。同じ方言にほかの言い方がないことを意味しません。
          </li>
        </ul>
        そのため、「ほかすの地域はここまで」と線を引く形では書いていません。
      </Note>

      <Sources
        items={[
          {
            label: "Wikipedia「北海道方言」語彙の節（「なげる」の記述） 2026年11月29日取得",
            url: "https://ja.wikipedia.org/wiki/北海道方言",
          },
          {
            label: "Wikipedia「近畿方言」語彙の節（「ほかす」の記述） 2026年11月29日取得",
            url: "https://ja.wikipedia.org/wiki/近畿方言",
          },
          {
            label: "Wikipedia「紀州弁」「大分弁」「山口弁」「阿波弁」「岡山弁」語彙の節 2026年11月29日取得",
            url: "https://ja.wikipedia.org/wiki/紀州弁",
          },
          {
            label: "方言ラボ 変換ツールの実行結果・診断フレーズ・辞典の語の集計（2026年11月29日・自社実測）",
            url: "https://hogen.mainichi-lab.com/translate",
          },
        ]}
      />
    </ArticleShell>
  );
}
