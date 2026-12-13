import FaqLd from "@/components/FaqLd";
import type { Metadata } from "next";
import { ogMeta } from "@/lib/og";
import Link from "next/link";
import { ArticleShell, H2, P, Note, Sources } from "@/components/article";
import { getArticle } from "@/lib/articles";
import { ArticleToc } from "@/components/ArticleToc";
import { BarFig } from "@/components/BarFig";
import { CompactTable, BigNums, SentenceList } from "@/components/ArticleBlocks";

const article = getArticle("oide-hogen-kinsai-kinshai-nasai")!;

export const metadata: Metadata = {
  title: `${article.title} | 方言ラボ`,
  description: article.description,
  alternates: { canonical: "https://hogen.mainichi-lab.com/blog/oide-hogen-kinsai-kinshai-nasai" },
  ...ogMeta({ title: `${article.title} | 方言ラボ`, description: article.description, path: "/blog/oide-hogen-kinsai-kinshai-nasai", type: "article", image: { path: "/og/blog-oide-hogen-kinsai-kinshai-nasai.jpg", alt: "「おいで」の方言の分かれ方" } }),
};

const LINK = "text-primary-text underline underline-offset-2";

const FAQ: { q: string; a: string }[] = [{"q": "「きんさい」は、広島弁だけですか？", "a": "辞典は、広島弁と飛騨弁の両方に「きんさい」を載せています。Wikipedia「広島弁」は、「〜さい」を「〜しなさい」の意味で、標準語の「しなさい」より強制度は低いと書き、例に「はよ寝んさい」（早く寝なさい）を挙げています。「家」を意味する「かた」の項には、「うちかたきんさい」（私の家に来なさい）の例があります。Wikipedia「飛騨弁」は、「きんさい」を「いらっしゃい」の意味と書いています。博多弁は、辞典も診断フレーズも「きんしゃい」です。"},
  {"q": "「きなっせ」は、辞典に載っていますか？", "a": "診断フレーズの熊本弁は「こっちきなっせ」ですが、辞典に「きなっせ」の見出し語はありません。辞典の語釈に「来なさい」「来てください」「おいで」が入る語は、11方言に13語で、熊本弁はその中に入っていません。診断フレーズと辞典は、載せている語が違うため、足し合わせて見る必要があります。"},
  {"q": "「来い」系と「来なさい」系は、どちらが丁寧ですか？", "a": "この記事では、丁寧さの違いは確かめていません。辞典の語釈は、「来い」「おいで」としているだけで、丁寧さの違いは書いていません。Wikipedia「広島弁」は、「〜さい」の形が標準語の命令より弱いと書いていますが、「来い」系との比較は書いていません。"}];

export default function Page() {
  return (
    <ArticleShell article={article}>
      <FaqLd faq={FAQ} />
      <P>
        <strong>先に結論です。</strong>
        <strong>
          診断フレーズの「こっちにおいで」を35方言で並べると、「おいで」のままが14方言、「来い」系（こい・きいや・こんね）が12方言、「来なさい」にあたる「きんさい」「きなっせ」などの系統が7方言、「こられ」系が2方言でした。「来なさい」系と「こられ」系の9方言のうち、5方言は日本海側（出雲・鳥取・新潟・金沢・富山）でした。
        </strong>
      </P>
      <BigNums
        caption="方言ラボの診断フレーズ（35方言）と辞典（3,368語）を、2026年12月3日に数えた自社集計です。"
        items={[
          { n: "9", unit: "方言", label: "「来なさい」系（7）と「こられ」系（2）の方言数（35方言中）" },
          { n: "4/5", unit: "", label: "中国で「来なさい」系・「こられ」系になる方言（5方言中）" },
          { n: "13", unit: "語", label: "辞典の語釈に「来なさい」「来てください」「おいで」が入る語（11方言）" }
        ]}
      />
      <P>
        「こっちきんさい」「こっちきなっせ」「こっちきまっし」。
        来てほしいときの言い方は、地域で顔ぶれが大きく変わります。
        この記事では、診断フレーズと辞典の語を数えて、Wikipedia の説明と並べました。
      </P>

      <ArticleToc items={[
        { id: "s1", label: "診断フレーズ「こっちにおいで」を35方言で並べる" },
        { id: "s2", label: "「来なさい」の形は、中国と甲信越・北陸に集まる" },
        { id: "s3", label: "辞典の語と、Wikipedia を照らす" },
        { id: "s4", label: "岡山の「こられえ」と、金沢の「まっし」" },
        { id: "s5", label: "変換ツールに入れると、どう変わるか" },
      ]} />

      <H2 id="s1">診断フレーズ「こっちにおいで」を35方言で並べる</H2>
      <P>
        方言ラボの診断には、『「こっちにおいで」と呼ぶなら？』という質問があります。
        35方言それぞれの答えを、言い方で分けました。
      </P>
      <CompactTable
        caption="診断フレーズ「こっちにおいで」の言い方の分類（35方言・2026年12月3日・自社集計）"
        heads={["言い方", "方言数", "方言（診断フレーズの答え）"]}
        short={["言い方", "方言数", "方言"]}
        rows={[["「おいで」のまま", "14", "大阪（こっちおいでや）・北海道・仙台・名古屋・京都（おいでよし）・沖縄・信州・静岡・神戸・讃岐（おいでまい）・伊予・福島・阿波・伊勢（おいでに）"], ["「来い」系", "12", "津軽（こっちさこ）・秋田（こっちさこい）・山形・茨城・南部・土佐（きいや）・山口（きいや、のんた）・和歌山（きいよ）・長崎（こんね）・大分（こんかえ）・鹿児島（こけけ）・飛騨（こいま）"], ["「来なさい」系", "7", "博多（きんしゃい）・広島（きんさい）・熊本（きなっせ）・新潟（きなせや）・金沢（きまっし）・出雲（きてごしない）・鳥取（きないや）"], ["「こられ」系", "2", "岡山（こられえ）・富山（こられ）"]]}
      />
      <BarFig
        items={[
          { label: "「おいで」のまま", value: 14 },
          { label: "「来い」系", value: 12 },
          { label: "「来なさい」系", value: 7 },
          { label: "「こられ」系", value: 2, dim: true }
        ]}
        max={14}
        unit="方言"
        ariaLabel="診断フレーズ「こっちにおいで」の言い方別の方言数。おいでのまま14、来い系12、来なさい系7、こられ系2"
        caption="診断フレーズ「こっちにおいで」を、言い方で分けた方言数（35方言・2026年12月3日）"
      />
      <P>
        <strong>「来なさい」系は7方言、「こられ」系は2方言で、合わせて9方言でした。</strong>
        9方言のうち、出雲・鳥取・新潟・金沢・富山の5方言は日本海側です（九州の博多・熊本は含めていません）。
        残りは、博多・熊本の九州2方言と、広島・岡山の2方言です。
        診断フレーズは、方言ごとに言い方を1つだけ載せています。同じ方言にほかの言い方がないことは意味しません。
      </P>

      <H2 id="s2">「来なさい」の形は、中国と甲信越・北陸に集まる</H2>
      <CompactTable
        caption="地方ごとの「こっちにおいで」の言い方（診断フレーズ・2026年12月3日）"
        heads={["地方", "方言数", "言い方の内訳"]}
        short={["地方", "方言数", "内訳"]}
        rows={[["北海道・東北", "7", "おいで3（北海道・仙台・福島）・来い系4（津軽・秋田・山形・南部）"], ["関東", "1", "茨城は「こっちゃこー」（来い系）"], ["甲信越・北陸", "4", "来なさい系2（新潟・金沢）・富山は「こられ」・信州は「おいで」"], ["東海", "4", "おいで3（名古屋・静岡・伊勢）・飛騨は「こいま」（来い系）"], ["近畿", "4", "おいで3（大阪・京都・神戸）・和歌山は「きいよ」（来い系）"], ["中国", "5", "来なさい系3（出雲・鳥取・広島）・岡山は「こられ」・山口は「きいや」（来い系）"], ["四国", "4", "おいで3（讃岐・伊予・阿波）・土佐は「きいや」（来い系）"], ["九州・沖縄", "6", "来なさい系2（博多・熊本）・来い系3（長崎・大分・鹿児島）・沖縄は「おいで」"]]}
      />
      <P>
        中国の5方言のうち4方言、甲信越・北陸の4方言のうち3方言が、「来なさい」系か「こられ」系でした。
        近畿・四国・東海は、4方言のうち3方言が「おいで」のままです。
        北海道・東北は、7方言のうち4方言が「来い」系です。
        中国の方言は、<Link href="/blog/hiroshima-ben-ware-odore-ninshou" className={LINK}>広島弁の二人称を数えた記事</Link>、<Link href="/blog/izumo-ben-zuzu-tohoku" className={LINK}>出雲弁の語尾を数えた記事</Link>、<Link href="/blog/tottori-ben-da-ja-sanin-sanyo" className={LINK}>鳥取弁の「だ」と山陽の「じゃ」の記事</Link>にあります。
      </P>

      <H2 id="s3">辞典の語と、Wikipedia を照らす</H2>
      <P>
        辞典の語釈に「来なさい」「来てください」「おいで」が入る語は、11方言に13語ありました。
        うち秋田・南部の「あべ」は「一緒に行こう・おいで」で、誘いの語です。表は、そのほか主な6語を、Wikipedia と並べました。
      </P>
      <CompactTable
        caption="「来なさい」にあたる語と、Wikipedia などの記述（Wikipedia は2026年12月3日に読んだ）"
        heads={["語（方言）", "辞典の語釈", "出典の照合"]}
        short={["", "語釈", "照合"]}
        rows={[["きんさい（広島）", "来なさい、おいで", "Wikipedia「広島弁」：「〜さい」は「〜しなさい」の意で、標準語より強制度は低い（例は「はよ寝んさい」）。「かた＝家」の項に「うちかたきんさい」の例がある"], ["きんさい（飛騨）", "いらっしゃい、来なさい", "Wikipedia「飛騨弁」の語彙：「いらっしゃい」の意味"], ["きんしゃい（博多）", "いらっしゃい、来なさい", "「きんしゃい」そのものは載っていない。文法の例に「ちいと来てんしゃい」（ちょっと来てみなさい）がある"], ["おいない（伊勢）", "いらっしゃい、おいでよ", "出典照合の記録：Wikipedia「伊勢弁」に「おいない」「おいないさ」＝いらっしゃい"], ["こらんしょ（福島）", "来てください", "出典照合の記録：Wikipedia「福島弁」は「どうぞこちらへ」（辞典の語釈とは幅が違う）"], ["きやんせ（鹿児島）", "来てください", "出典照合の記録：『鹿児島方言集』（1906）に「きゃんせ＝オイデナサイ」"]]}
      />
      <P>
        <strong>飛騨弁は、診断フレーズが「こっちこいま」（来い系）で、辞典の語が「きんさい」（来なさい系）です。</strong>
        同じ方言に、2つの言い方が載っているということです。
        辞典の「きんさい」は、広島弁と飛騨弁で、形が同じでした。
        福島の「こらんしょ」は、辞典の語釈が「来てください」で、Wikipedia が「どうぞこちらへ」と書くため、語釈に幅があります。
        鹿児島の「こけけ」「きやんせ」は、<Link href="/blog/kyushu-hogen-gradation" className={LINK}>九州弁を3区画で読んだ記事</Link>にもあります。
      </P>

      <H2 id="s4">岡山の「こられえ」と、金沢の「まっし」</H2>
      <P>
        岡山弁の診断フレーズは、「こっちこられえ」です。
        Wikipedia「岡山弁」は、「しろ」にあたる命令のやや丁寧な形が、旧国で違うと書いています。
      </P>
      <CompactTable
        caption="岡山県の「○○しなさい」にあたる形（Wikipedia「岡山弁」・2026年12月3日に読んだ）"
        heads={["地域（旧国）", "形"]}
        short={["地域", "形"]}
        rows={[["備前（東南部）", "○○せられー"], ["備中（西部）", "○○しねー"], ["美作（東北部）", "○○しんちゃい"]]}
      />
      <P>
        「こられえ」は、備前の「せられー」に形が似ています。
        ただし、診断フレーズは、岡山県のどの地域の言い方かを書いていません。
        辞典の岡山弁には、「おいでんせえ」（いらっしゃい）が載っています。
        岡山弁の区画と語は、<Link href="/blog/okayama-bizen-bitchu-mimasaka" className={LINK}>岡山弁の語を備前・備中・美作で見た記事</Link>にあります。
      </P>
      <P>
        金沢弁の「きまっし」は、金沢弁の命令の形です。
        「まっし」の意味と使い方は、<Link href="/blog/kanazawa-ben-masshi-gen-gaine" className={LINK}>金沢弁の「まっし」を数えた記事</Link>で、辞典の例文と Wikipedia を並べました。
        富山弁の「こられ」は、<Link href="/blog/toyama-ben-cha-nene-bayaku" className={LINK}>富山弁の「ちゃ」を数えた記事</Link>にあります。
      </P>

      <H2 id="s5">変換ツールに入れると、どう変わるか</H2>
      <P>
        方言ラボの変換ツールで、この記事の語を入れました（2026年12月3日・ツールと同じ関数で実行）。
      </P>
      <CompactTable
        caption="入れた語・文と、変換ツールの出力（2026年12月3日・方言ラボ自社実測）"
        heads={["向き", "入れた語・文", "出力"]}
        short={["向き", "入力", "出力"]}
        rows={[["標準語→広島弁", "おいで", "きんさい"], ["標準語→博多弁", "おいで", "こっちきんしゃい"], ["標準語→熊本弁", "おいで", "こっちきなっせ"], ["標準語→金沢弁", "おいで", "こっちきまっし"], ["標準語→新潟弁", "おいで", "こっちきなせや"], ["標準語→岡山弁", "おいで", "こっちこられえ"], ["標準語→出雲弁", "おいで", "こっちきてごしない"], ["標準語→鹿児島弁", "おいで", "こけけ"], ["広島弁→標準語", "また家に遊びにきんさいよ。", "また家に遊びに来なさいよ。"], ["博多弁→標準語", "遠慮せんで、はよ入ってきんしゃい。", "遠慮せんで、はよ入っていらっしゃい。"]]}
      />
      <P>
        「おいで」の1語は、博多・熊本・金沢・新潟・岡山・出雲では診断フレーズと同じ形に直ります。
        広島弁だけは、診断フレーズの「こっちきんさい」ではなく、「きんさい」だけになります。
        <strong>広島弁と博多弁の文を標準語にすると、「来なさい」「いらっしゃい」と、意味の合う形に直りました。</strong>
        ただし、語の並びが方言に特有の文は、この記事では試していません。
        同じ限界は、<Link href="/blog/hogen-henkan-kawaranai" className={LINK}>方言変換で文が変わらない理由を数えた記事</Link>にまとめています。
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
        <li>診断フレーズの「こっちにおいで」35方言のうち、「おいで」のままが14方言、「来い」系が12方言、「来なさい」系が7方言、「こられ」系が2方言。</li>
        <li>「来なさい」系と「こられ」系は、中国の5方言のうち4方言、甲信越・北陸の4方言のうち3方言に出る。</li>
        <li>辞典の語釈に「来なさい」「来てください」「おいで」が入る語は11方言に13語。飛騨弁は、診断フレーズが「こいま」、辞典の語が「きんさい」で、2つの言い方が載っている。</li>
        <li>Wikipedia は、広島弁の「〜さい」を「〜しなさい」の意で、命令の強さは標準語より弱いと書いている。</li>
      </ul>
      <P>
        次にやることは、自分の地元の「おいで」を、「おいで」「来い」「来なさい」のどれに近いか、並べてみることです。
      </P>
      <P>
        <Link href="/translate/hiroshima" className="inline-flex min-h-[48px] items-center text-sm font-bold text-primary-text underline underline-offset-2">
          → 広島弁変換と、言葉一覧（意味・例文つき）
        </Link>
      </P>
      <P>
        <Link href="/translate/kanazawa" className="inline-flex min-h-[48px] items-center text-sm font-bold text-primary-text underline underline-offset-2">
          → 金沢弁変換と、言葉一覧
        </Link>
      </P>
      <P>
        <Link href="/shindan" className="inline-flex min-h-[48px] items-center text-sm font-bold text-primary-text underline underline-offset-2">
          → 方言診断（全10問。「おいで」は出題フレーズの1つ）
        </Link>
      </P>

      <P>この記事の数字は、出どころで3つに分かれます。</P>
      <ul className="list-disc pl-6 mb-4 text-base leading-[1.95] space-y-2">
        <li>「〜さい」「きんさい」などの説明：Wikipedia の記述です。引用元の原典は確認していません。</li>
        <li>診断フレーズ・辞典の語の数（9方言・13語など）と、言い方の分類：方言ラボの診断フレーズと辞典を、2026年12月3日に数えた自社集計です。出典の照合の記録は、辞典の出典照合の記録から引いたものです。</li>
        <li>変換ツールの結果：同日に自社のツールを実行した出力です。</li>
      </ul>

      <Note title="確かめたこと、確かめられていないこと">
        <ul className="list-disc pl-5 space-y-1.5">
          <li>
            確かめたこと：Wikipedia「広島弁」「飛騨弁」「岡山弁」「博多弁」の該当部分を、2026年12月3日に読みました。分類と集計は、同日の自社集計です。
          </li>
          <li>
            確かめられていないこと：「きなっせ」「きまっし」「こられ」の丁寧さの違い、「来い」系と「来なさい」系の分かれ目、辞典の語の出典のうち未了のもの、診断フレーズに載っていない呼び方。
          </li>
          <li>
            見方の限界：診断フレーズは、方言ごとに言い方を1つだけ載せています。実際の会話でどれだけ使われるかを示す数字ではありません。
          </li>
        </ul>
        そのため、「この地域は〇〇と言う」とは書かず、診断フレーズと辞典の分かれ方として書いています。
      </Note>

      <P>
        旅先や帰省先で最初に聞く「いらっしゃい」「帰る」「ごちそう」の方言は、
        <Link href="/blog/tabisaki-kisei-hogen-irasshai-inu-gochisou" className="text-primary-text underline underline-offset-2">辞典の語を地方ごとに数えた記事</Link>
        にまとめています。
      </P>

      <Sources
        items={[
          {
            label: "Wikipedia「広島弁」語彙・文法の節 2026年12月3日取得",
            url: "https://ja.wikipedia.org/wiki/広島弁",
          },
          {
            label: "Wikipedia「飛騨弁」語彙の節 2026年12月3日取得",
            url: "https://ja.wikipedia.org/wiki/飛騨弁",
          },
          {
            label: "Wikipedia「岡山弁」文法の節 2026年12月3日取得",
            url: "https://ja.wikipedia.org/wiki/岡山弁",
          },
          {
            label: "Wikipedia「博多弁」文法の節 2026年12月3日取得",
            url: "https://ja.wikipedia.org/wiki/博多弁",
          },
          {
            label: "Wikipedia「伊勢弁」「福島弁」の語彙（方言ラボの出典照合の記録を引用）",
            url: "https://ja.wikipedia.org/wiki/伊勢弁",
          },
          {
            label: "『鹿児島方言集』鹿児島県教育会 編（1906）NDL 資料ID 992476（出典照合の記録を引用）",
            url: "https://lab.ndl.go.jp/dl/book/992476",
          },
          {
            label: "方言ラボ 変換ツールの実行結果・診断フレーズと辞典の集計（2026年12月3日・自社実測）",
            url: "https://hogen.mainichi-lab.com/translate/hiroshima",
          },
        ]}
      />
    </ArticleShell>
  );
}
