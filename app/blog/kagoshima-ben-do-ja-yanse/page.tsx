import FaqLd from "@/components/FaqLd";
import type { Metadata } from "next";
import { ogMeta } from "@/lib/og";
import Link from "next/link";
import { ArticleShell, H2, P, Note, Sources } from "@/components/article";
import { getArticle } from "@/lib/articles";
import { ArticleToc } from "@/components/ArticleToc";
import { BarFig } from "@/components/BarFig";
import { ArticleTable, BigNums, SentenceList, CompactTable } from "@/components/ArticleBlocks";

const article = getArticle("kagoshima-ben-do-ja-yanse")!;

export const metadata: Metadata = {
  title: `${article.title} | 方言ラボ`,
  description: article.description,
  alternates: { canonical: "https://hogen.mainichi-lab.com/blog/kagoshima-ben-do-ja-yanse" },
  ...ogMeta({ title: `${article.title} | 方言ラボ`, description: article.description, path: "/blog/kagoshima-ben-do-ja-yanse", type: "article", image: { path: "/og/blog-kagoshima-ben-do-ja-yanse.jpg", alt: "鹿児島弁の文末「ど」「じゃ」「やんせ」" } }),
};

const LINK = "text-primary-text underline underline-offset-2";

const FAQ: { q: string; a: string }[] = [
  {
    q: "鹿児島弁の「〜ど」は、どういう意味ですか？",
    a: "Wikipedia「薩隅方言」（「鹿児島弁」の転送先）は、推量には「-ジャロ」もあるが「終止形＋ド」を用いると書き、終助詞「ド」の例として「ネド（無いですよ）」を挙げています。辞典の例文では、「うんまかど」「採れたど」のように、文の終わりに付く形が32文ありました。辞典は、推量かどうかの区別までは書いていません。",
  },
  {
    q: "「ごあす」と「ごわす」は、同じ言葉ですか？",
    a: "辞典の見出しは「ごあす」（ございます）で、例文は「おいは鹿児島出身でごあす。」です。Wikipedia は、丁寧な断定を「ゴワス」（です）と書いています。表記が違うので、辞典の「ごあす」と同じ語かどうかは、確かめていません。",
  },
  {
    q: "鹿児島弁は、ほかの方言と似ていますか？",
    a: "辞典の見出し語で比べると、似ていない側です。鹿児島弁107語のうち、ほかの34方言のどれかにも同じ見出しがある語は、2026年12月1日時点の自社集計で8語（7.5％）でした。比べた35方言のうち、少ないほうから2番目です。",
  },
];

export default function Page() {
  return (
    <ArticleShell article={article}>
      <FaqLd faq={FAQ} />
      <P>
        <strong>先に結論です。</strong>
        <strong>
          辞典の鹿児島弁107語の例文を、文の終わりで分けると、「ど」で終わる文が32文で、いちばん多くなりました。次が「じゃ」の11文、「やんせ」「もんせ」の5文です。
        </strong>
      </P>
      <BigNums
        caption="方言ラボの辞典（3,368語）の鹿児島弁107語を、2026年12月1日に数えた自社集計です。"
        items={[
          { n: "32", unit: "文", label: "文末が「ど」の例文（107文中）" },
          { n: "11", unit: "文", label: "文末が「じゃ」の例文" },
          { n: "7.5", unit: "％", label: "ほかの方言にも同じ見出しがある語の割合" },
        ]}
      />
      <P>
        「今朝はわっぜさんかね」「また遊びにきやんせ」。
        鹿児島弁は、語尾の形がはっきりしています。
        この記事では、辞典の例文を数えて、Wikipedia の説明と並べました。
      </P>

      <ArticleToc items={[
        { id: "s1", label: "例文107文の、文の終わりを数える" },
        { id: "s2", label: "「ど」と「じゃ」は、どう使い分けるか" },
        { id: "s3", label: "「やんせ」「もんせ」「ごあす」「もす」" },
        { id: "s4", label: "「おい」「おはん」と、「どん」の付く語" },
        { id: "s5", label: "ほかの方言と、見出し語が重ならない" },
        { id: "s6", label: "変換ツールで、語尾はどう変わるか" },
        { id: "sx", label: "日常でよく使う語を、辞典で引く" },
        { id: "s7", label: "よくある質問" },
        { id: "s8", label: "まとめ" },
      ]} />

      <H2 id="s1">例文107文の、文の終わりを数える</H2>
      <P>
        辞典の鹿児島弁は、107語です。
        1語ごとに、例文が1つ付いています。
        その107文を、最後の言葉で分けました。
      </P>
      <ArticleTable
        caption="辞典の鹿児島弁107文を、文の終わりで分けた数（2026年12月1日・自社集計）"
        heads={["文の終わり", "文数", "例文の一部"]}
        rows={[
          ["ど", "32", "こん芋焼酎はうんまかど。／畑でからいもがずんばい採れたど。"],
          ["ね・な・なあ・かー", "16", "今朝はわっぜさんかね。／今夜の月はきょらさなー。"],
          ["じゃ", "11", "おいどんは薩摩んもんじゃ。／ピーマンはいっすかんじゃ。"],
          ["が", "9", "そげん慌てんでもよかが。／台所にあまめの出たが！"],
          ["やんせ・もんせ", "5", "また鹿児島に遊びにきやんせ。／鹿児島に、よう、おじゃったもんせ。"],
          ["ごあす・もす・もした", "3", "おいは鹿児島出身でごあす。／よろしくお願いしもす。"],
          ["そのほか", "31", "動詞や名詞で終わる文。「ちょけ」「ひっとべ」など"],
        ]}
      />
      <BarFig
        items={[
          { label: "ど", value: 32 },
          { label: "そのほか", value: 31, dim: true },
          { label: "ね・な・なあ・かー", value: 16 },
          { label: "じゃ", value: 11 },
          { label: "が", value: 9 },
          { label: "やんせ・もんせ", value: 5 },
          { label: "ごあす・もす・もした", value: 3 },
        ]}
        max={32}
        unit="文"
        ariaLabel="辞典の鹿児島弁107文の文の終わり。どが32、そのほかが31、ね・な・なあ・かーが16、じゃが11、がが9、やんせ・もんせが5、ごあす・もす・もしたが3"
        caption="鹿児島弁107文の文の終わり（2026年12月1日）"
      />
      <P>
        <strong>「ど」で終わる文は32文で、107文の約3割です。</strong>
        辞典の例文では、「うんまかど」「採れたど」のように、言い切った文の終わりに付いています。
      </P>

      <H2 id="s2">「ど」と「じゃ」は、どう使い分けるか</H2>
      <P>
        Wikipedia「薩隅方言」は、断定の言い方として、「ジャ」「ジャッ」「ジャイ」を挙げています。
        どれも「ジャル」から生じたと書かれています。
      </P>
      <ul className="list-disc pl-6 mb-4 text-base leading-[1.95] space-y-1.5">
        <li><strong>断定</strong>：「ジャ」「ジャッ」「ジャイ」</li>
        <li><strong>推量</strong>：「終止形＋ド」を用いる</li>
        <li><strong>終助詞</strong>：「ド」（例「ネド」＝無いですよ）</li>
      </ul>
      <P>
        辞典の例文でも、「じゃ」と「ど」は並んで出てきます。
        「じゃっど」を含む例文は、7文ありました。
      </P>
      <SentenceList
        caption="辞典の例文から（「ど」「じゃ」「じゃっど」の文）"
        items={[
          { s: "こん芋焼酎はうんまかど。", note: "「ど」で終わる文。うんまか＝おいしい" },
          { s: "おいどんは薩摩んもんじゃ。", note: "「じゃ」で終わる文。断定の形" },
          { s: "夕飯はおかべの味噌汁じゃっど。", note: "「じゃ」＋「ど」。おかべ＝豆腐" },
        ]}
      />
      <P>
        ただし、辞典は、「ど」が推量なのか、念押しなのかを分けていません。
        例文の「採れたど」「行たど」は、過去の出来事を言う文です。
        <strong>辞典から言えるのは、「ど」が文の終わりに付く形として、いちばん多いところまでです。</strong>
      </P>

      <H2 id="s3">「やんせ」「もんせ」「ごあす」「もす」</H2>
      <P>
        丁寧な言い方や、呼びかけの言い方を、辞典から8語選びました。
        Wikipedia は、丁寧の言い方として、「モス」（「ます」にあたる）と、丁寧な断定の「ゴワス」（「です」）を挙げています。
      </P>
      <ArticleTable
        caption="辞典の鹿児島弁で、丁寧・呼びかけの言い方（2026年12月1日・自社集計）"
        heads={["語", "語釈", "例文"]}
        rows={[
          ["おじゃったもんせ", "いらっしゃいませ・ようこそ", "鹿児島に、よう、おじゃったもんせ。"],
          ["きやんせ", "来てください", "また鹿児島に遊びにきやんせ。"],
          ["きばいやんせ", "がんばってください", "明日の試合、きばいやんせ！"],
          ["たもいやんせ", "ください・してください", "ちっと待っちたもいやんせ。"],
          ["ごあす", "ございます", "おいは鹿児島出身でごあす。"],
          ["こんちゃらごあす", "こんにちは", "こんちゃらごあす、よか天気でごあすなー。"],
          ["〜もす", "〜します（丁寧の助動詞）", "よろしくお願いしもす。"],
          ["あいがとさげもした", "ありがとうございました", "せわんなりもした。あいがとさげもした。"],
        ]}
      />
      <P>
        8語のうち、「やんせ」「もんせ」で終わる語は4語です。
        「もす」「もした」を含む語は2語です。
        Wikipedia には、「オジャッタモンセ」（いらっしゃいませ）の記述があり、辞典の「おじゃったもんせ」と合います。
        「やんせ」の使い方の説明は、読んだ範囲にありませんでした。
      </P>

      <H2 id="s4">「おい」「おはん」と、「どん」の付く語</H2>
      <P>
        人を呼ぶ言葉は、辞典から5語を選びました。
        Wikipedia の人称の説明とも、並べて確かめました。
      </P>
      <ArticleTable
        caption="辞典の鹿児島弁の人称と、Wikipedia の記述（Wikipedia は2026年12月1日に読んだ）"
        heads={["語", "辞典の語釈", "Wikipedia の記述"]}
        rows={[
          ["おい", "おれ、僕", "「オイ」：男性の一人称（俺）"],
          ["おいどん", "おれ、おれたち", "「オイドン」：俺共（複数）。俺殿（単数）の項もある"],
          ["おはん", "あなた", "「オハン」：あなた"],
          ["あたい", "私（女性）", "「アタイ／アテ」：一人称（私）"],
          ["〜どん", "〜さん（親しみを込めた敬称）", "敬称の「ドン」（例：○○ドン）"],
        ]}
      />
      <P>
        「ドン」は、敬称としても、複数を表す語としても使われます。
        Wikipedia は、複数化の接尾語として、「〜ドン」「〜ドマ」を挙げています。
        辞典の例文では、「西郷どんはかごんまん誇いじゃ」のように、人の名前に付いています。
      </P>
      <P>
        辞典の「あたい」は「私（女性）」と書かれています。
        Wikipedia は、「アタイ／アテ」を一人称と書くだけで、女性に限るとは書いていません。
        女性に限るかどうかは、確かめていません。
      </P>

      <H2 id="s5">ほかの方言と、見出し語が重ならない</H2>
      <P>
        辞典の見出し語を、ほかの34方言と照らしました。
        鹿児島弁の107語のうち、同じ見出しが別の方言にもある語は、8語だけです。
      </P>
      <ArticleTable
        caption="辞典の鹿児島弁で、ほかの方言にも同じ見出しがある8語（2026年12月1日・自社集計）"
        heads={["語", "ほかにある方言"]}
        rows={[
          ["あんべ", "津軽弁・南部弁・山形弁"],
          ["いけん", "鳥取弁・出雲弁・山口弁"],
          ["かしわ", "名古屋弁・神戸弁"],
          ["きばる", "京都弁・神戸弁"],
          ["だれる", "土佐弁"],
          ["そげん", "博多弁"],
          ["がね", "熊本弁"],
          ["ばんかた", "福島弁"],
        ]}
      />
      <P>
        2026年12月1日時点の自社集計では、比べた35方言のうち、見出し語が重なる割合が低いのは、沖縄方言の1.4％と、鹿児島弁の7.5％です。
        3番目に低い金沢弁でも18.6％でした。
      </P>
      <P>
        <strong>同じ九州でも、熊本弁は27.5％（同時点の実測）で、鹿児島弁とは差があります。</strong>
        九州の方言の分かれ方は、
        <Link href="/blog/kyushu-hogen-gradation" className={LINK}>九州弁を3区画で読んだ記事</Link>
        にあります。
        鹿児島弁の「ずんばい」を含む、「たくさん」の方言は、
        <Link href="/blog/takusan-hogen-yoke-ippe-etto" className={LINK}>「たくさん」の方言を辞典39語で数えた記事</Link>
        で読めます。
      </P>

      <H2 id="s6">変換ツールで、語尾はどう変わるか</H2>
      <P>
        方言ラボの変換ツールで、この記事の語と文を入れました（2026年12月1日・ツールと同じ関数で実行）。
      </P>
      <ArticleTable
        caption="入れた語・文と、変換ツールの出力（2026年12月1日・方言ラボ自社実測）"
        heads={["向き", "入れた語・文", "出力"]}
        rows={[
          ["標準語→鹿児島弁", "どうして", "ないごて"],
          ["標準語→鹿児島弁", "とても", "わっぜ"],
          ["標準語→鹿児島弁", "ありがとう", "あいがとさげもした"],
          ["標準語→鹿児島弁", "ありがとうございました", "ありがとうございました（変わらない）"],
          ["標準語→鹿児島弁", "頑張ってください", "頑張ってたもいやんせ"],
          ["鹿児島弁→標準語", "こん店のラーメン、わっぜうんまかど。", "こん店のラーメン、すごくおいしいど。"],
          ["鹿児島弁→標準語", "また鹿児島に遊びにきやんせ。", "また鹿児島に遊びに来てください。"],
          ["鹿児島弁→標準語", "おいどんは薩摩んもんじゃ。", "おれは薩摩んもんじゃ。"],
          ["鹿児島弁→標準語", "よろしくお願いしもす。", "よろしくお願いしもす。（変わらない）"],
        ]}
      />
      <P>
        <strong>辞典に見出しがある語は直り、文末の「ど」「じゃ」は残ります。</strong>
        「うんまかど」は「おいしいど」に、「薩摩んもんじゃ」は、そのままの形です。
        「おいどん」は「おれ」に直りました。
      </P>
      <P>
        「ありがとうございました」は、標準語から鹿児島弁へ変わりません。
        「ありがとう」だけが、「あいがとさげもした」になります。
        「もす」の文も、標準語に直りません。
        同じ限界は、
        <Link href="/blog/hogen-henkan-kawaranai" className={LINK}>方言変換で文が変わらない理由を数えた記事</Link>
        にまとめています。
      </P>

      <H2 id="sx">日常でよく使う語を、辞典で引く</H2>
      <P>
        「ありがとう」「とても」「だめ」「疲れた」。
        鹿児島弁で、この種の言葉をすぐ知りたい人向けに、辞典の見出し語から7語を並べました（2026年12月26日・方言ラボの辞典）。
      </P>
      <CompactTable
        caption="鹿児島弁の日常語と、辞典の語釈・例文（2026年12月26日・方言ラボの辞典）"
        heads={["場面", "語", "辞典の語釈", "辞典の例文"]}
        rows={[
          ["ありがとう", "あいがとさげもした", "ありがとうございました", "せわんなりもした。あいがとさげもした。"],
          ["こんにちは", "こんちゃらごあす", "こんにちは", "こんちゃらごあす、よか天気でごあすなー。"],
          ["ようこそ", "おじゃったもんせ", "いらっしゃいませ・ようこそ", "鹿児島に、よう、おじゃったもんせ。"],
          ["とても", "わっぜ", "とても・すごく", "こん店のラーメン、わっぜうんまかど。"],
          ["本当に", "まこて", "本当に", "まこてよか眺めじゃなあ。"],
          ["だめ", "やっせん", "だめだ", "そげんこっじゃ、やっせんど。"],
          ["疲れた", "ひんだり", "だるい・疲れた", "一日歩きどおしでひんだりじゃ。"],
        ]}
      />
      <P>
        <strong>つまずきやすい語：</strong>
        「おやっとさあ」は、辞典の語釈が「お疲れ様（万能挨拶）」です。「だれる」は「疲れる」の意味で、土佐弁にも同じ見出しがあります。
      </P>
      <P>
        ここにない語は、
        <Link href="/translate/kagoshima" className={LINK}>鹿児島弁の変換ツール</Link>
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
        <li>辞典の鹿児島弁107文のうち、文末が「ど」の文は32文、「じゃ」は11文、「やんせ」「もんせ」は5文。</li>
        <li>Wikipedia は、断定を「ジャ」、推量を「終止形＋ド」（「-ジャロ」もある）と書く。辞典は、推量かどうかを分けていない。</li>
        <li>見出し語が、ほかの方言にもある割合は7.5％（2026年12月1日時点）で、35方言のうち少ないほうから2番目。</li>
        <li>変換ツールは、語は直すが、文末の「ど」「じゃ」「もす」は残す。</li>
      </ul>
      <P>
        次にやることは、変換ツールに、自分の言いたい一文を入れて、語と語尾のどちらが変わるかを見ることです。
      </P>
      <P>
        <Link href="/translate/kagoshima" className="inline-flex min-h-[48px] items-center text-sm font-bold text-primary-text underline underline-offset-2">
          → 鹿児島弁変換と、言葉一覧（意味・例文つき）
        </Link>
      </P>
      <P>
        <Link href="/translate/kyushu" className="inline-flex min-h-[48px] items-center text-sm font-bold text-primary-text underline underline-offset-2">
          → 九州弁変換（九州の6方言を1回で見比べる）
        </Link>
      </P>
      <P>
        <Link href="/shindan" className="inline-flex min-h-[48px] items-center text-sm font-bold text-primary-text underline underline-offset-2">
          → 方言タイプ診断
        </Link>
      </P>

      <P>この記事の数字は、出どころで3つに分かれます。</P>
      <ul className="list-disc pl-6 mb-4 text-base leading-[1.95] space-y-2">
        <li>「ジャ」「ド」「モス」「ゴワス」「オイドン」などの説明：Wikipedia の記述です。引用元の原典は確認していません。</li>
        <li>辞典の語・文の数（107語・32文・8語・7.5％など）と、文末の分類：方言ラボの辞典を2026年12月1日に数えた自社集計です。</li>
        <li>変換ツールの結果：同日に自社のツールを実行した出力です。</li>
      </ul>
      <P>
        鹿児島の「ないごて」は、<Link href="/blog/doushite-naze-hogen-nashite-naigote-nandeyanen" className="text-primary-text underline underline-offset-2">「どうして」「なぜ」の方言の記事</Link>で、出典照合の記録と並べて数えています。「ちんがら」は<Link href="/blog/mechakucha-hogen-waya-gocha-bayaku" className="text-primary-text underline underline-offset-2">「めちゃくちゃ」の方言の記事</Link>にあります。
      </P>


      <P>
        「きやんせ」「たもいやんせ」（ください）は、<Link href="/blog/kudasai-hogen-kero-nanshou-tsukaasai-yanse" className="text-primary-text underline underline-offset-2">「〜してください」の方言の記事</Link>で、他の地方の言い方と並べています。文末の「ど」は、<Link href="/blog/gobi-bunmatsu-hogen-ichiran-bai-cha-do-ni" className="text-primary-text underline underline-offset-2">方言の語尾を辞典の例文3,368文で数えた記事</Link>でも数えています。
      </P>

      <P>
        鹿児島弁の「こまんか」（小さい）は、<Link href="/blog/ookii-chiisai-hogen-zunee-ikai-koma" className="text-primary-text underline underline-offset-2">大きい・小さいの方言の記事</Link>で、熊本・長崎の「こまか」と並べています。
      </P>

      <P>
        鹿児島弁の「ちんたか」（冷たい）は<Link href="/blog/tsumetai-hogen-shakkoi-hyakkoi-hiyakoi" className="text-primary-text underline underline-offset-2">冷たいの方言の記事</Link>、「あんべ」（体調）は<Link href="/blog/guai-warui-hogen-anbe-guts-nou" className="text-primary-text underline underline-offset-2">具合の方言の記事</Link>で、他の方言の語と並べています。
      </P>

      <Note title="確かめたこと、確かめられていないこと">
        <ul className="list-disc pl-5 space-y-1.5">
          <li>
            確かめたこと：Wikipedia「薩隅方言」（「鹿児島弁」の転送先）の文法・人称・音声の節を、2026年12月1日に読みました。分類と集計は、同日の自社集計です。
          </li>
          <li>
            確かめられていないこと：「ど」の意味の区別（推量・念押し）、「やんせ」「もんせ」の使い分け、各語の語源、薩摩・大隅・離島での違い、若い世代での使われ方。
          </li>
          <li>
            見方の限界：辞典の例文は、1語に1文です。実際の会話で「ど」「じゃ」がどれだけ使われるかを示す数字ではありません。
          </li>
        </ul>
        そのため、「鹿児島弁は〇割がこの語尾」とは書いていません。
      </Note>

      <Sources
        items={[
          {
            label: "Wikipedia「薩隅方言」文法・人称・音声の節（「鹿児島弁」の転送先） 2026年12月1日取得",
            url: "https://ja.wikipedia.org/wiki/薩隅方言",
          },
          {
            label: "方言ラボ 変換ツールの実行結果・辞典の語の集計（2026年12月1日・自社実測）",
            url: "https://hogen.mainichi-lab.com/translate/kagoshima",
          },
        ]}
      />
    </ArticleShell>
  );
}
