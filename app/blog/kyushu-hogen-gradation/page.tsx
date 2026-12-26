import type { Metadata } from "next";
import { ogMeta } from "@/lib/og";
import Link from "next/link";
import { ArticleShell, H2, H3, P, Note, Sources, ShindanCta } from "@/components/article";
import { getArticle } from "@/lib/articles";
import { ArticleToc } from "@/components/ArticleToc";
import { ArticleTable, BigNums, SentenceList } from "@/components/ArticleBlocks";

const article = getArticle("kyushu-hogen-gradation")!;

export const metadata: Metadata = {
  title: `${article.title} | 方言ラボ`,
  description: article.description,
  alternates: { canonical: "https://hogen.mainichi-lab.com/blog/kyushu-hogen-gradation" },
  ...ogMeta({ title: `${article.title} | 方言ラボ`, description: article.description, path: "/blog/kyushu-hogen-gradation", type: "article" }),
};

export default function Page() {
  return (
    <ArticleShell article={article}>
      <P>
        「九州弁」という言い方をよく見かけます。
        でも九州の中でも、福岡の言葉と鹿児島の言葉では
        <strong>語尾も音の縮み方も大きく違います</strong>。
        大分の言葉は、九州よりむしろ瀬戸内の向こう側に似ていると説明されます。
      </P>
      <P>
        九州のことばは一枚岩ではなく、
        大きく3つの層に分かれると考えられてきました。
        その分け方を知ると、「九州弁」がなぜ通じないのかが見えてきます。
      </P>

      <Note title="先に結論です">
        「九州弁」は一枚岩ではなく、東条操の分類では豊日・肥筑・薩隅の3つの区画に分けられます。福岡と鹿児島の言葉が大きく違って聞こえるのは、このためです。大分の言葉は、九州よりむしろ瀬戸内の向こう側に似ていると説明されます。語尾が「ちゃ」か「ばい」か、音が詰まっているかを聞くと、だいたいの地域の見当がつきます。
      </Note>

      <ArticleToc items={[
        { id: "s1", label: "豊日・肥筑・薩隅——3つの区画" },
        { id: "s2", label: "アクセントも九州の中で割れている" },
        { id: "s3", label: "境界は「線」ではなく「帯」" },
        { id: "s4", label: "九州全体に共通するもの" },
        { id: "needs", label: "場面で引く：九州5方言の言い方" },
        { id: "s5", label: "まとめ：次にやること" },
      ]} />

      <H2 id="s1">豊日・肥筑・薩隅——3つの区画</H2>
      <P>
        方言の区画としてよく参照されるのが、東条操の分類です。
        日本語の方言をまず本土方言と琉球方言に分け、
        本土方言を東部・西部・九州の3つに分ける。
        そして<strong>九州方言をさらに豊日・肥筑・薩隅に分ける</strong>という枠組みです。
      </P>

      <ArticleTable
        caption="九州方言の3区画（東条操の分類。国立国語研究所の解説にもとづく。境界は目安）"
        heads={["区画", "おもな地域", "目立つ特徴"]}
        rows={[
          ["豊日（ほうにち）", "福岡県東部（北九州・筑豊）、大分県、宮崎県の大部分", "中国・四国方言と共通する特徴。「〜ちゃ」「〜っちゃ」"],
          ["肥筑（ひちく）", "福岡県西部（福岡・筑後）、佐賀県、長崎県、熊本県", "「〜ばい」「〜たい」「ばってん」、質問の「〜と？」、目的語の「ば」"],
          ["薩隅（さつぐう）", "鹿児島県（奄美群島を除く）、宮崎県南西部の諸県地方", "母音の脱落。音が縮んで閉音節が発達している"],
        ]}
      />

      <H3>① 豊日方言（ほうにち）</H3>
      <P>
        福岡県東部（北九州・筑豊）、大分県、宮崎県の大部分。
        海を挟んだ中国方言・四国方言と共通する特徴を持つのが特色です。
        「〜ちゃ」「〜っちゃ」のような言い方が知られています。
      </P>
      <P>
        大分の言葉が関西寄りに聞こえることがあるのは、
        気のせいではありません。
        <strong>瀬戸内海は障壁ではなく通り道</strong>だった、という話でもあります。
      </P>

      <H3>② 肥筑方言（ひちく）</H3>
      <P>
        福岡県西部（福岡・筑後）、佐賀県、長崎県、熊本県。
        一般に「九州弁」としてイメージされる特徴の多くは、ここに属します。
      </P>
      <P>
        文末の「〜ばい」「〜たい」、逆接の「ばってん」、
        質問の「〜と？」。
        目的語に「ば」を使う（「これば見て」）のも、この地域の代表的な特徴です。
        博多弁の詳細は
        三大方言の比較記事
        でも扱っています。
      </P>
      <P>
        <Link href="/blog/tohoku-kansai-hakata" className="inline-flex min-h-[48px] items-center text-sm font-bold text-primary-text underline underline-offset-2">
          → 三大方言の比較記事
        </Link>
      </P>
      <SentenceList
        caption="肥筑方言の例（本文で挙げた形。意味は本文の説明にもとづく）"
        items={[
          { s: "雨降っとうばい", note: "降ってるよ。「ばい」は、事実をそのまま差し出す言い方と説明されることが多い" },
          { s: "そうたい", note: "そうなんだよ。「たい」は、納得や強調をともなう言い方と説明される" },
          { s: "これば見て", note: "目的語に「ば」を使う例。肥筑の代表的な特徴のひとつ" },
        ]}
      />
      <Note title="「ばい」と「たい」はどう違うのか">
        ざっくり言えば、<strong>「ばい」は事実をそのまま差し出す言い方</strong>、
        <strong>「たい」は納得や強調をともなう言い方</strong>と説明されることが多い組み合わせです。
        「雨降っとうばい（＝降ってるよ）」「そうたい（＝そうなんだよ）」。
        ただし使い分けの説明は研究者や話者によって揺れがあり、
        <strong>きれいに割り切れる規則があるわけではありません</strong>。
        文末詞は、規則よりも語感で運用されている部分が大きい領域です。
      </Note>

      <H3>③ 薩隅方言（さつぐう）</H3>
      <P>
        鹿児島県（奄美群島を除く）と、宮崎県南西部の諸県地方。
        九州のなかでも、音の面でとくに変化が大きい地域です。
      </P>
      <P>
        目立つのは<strong>母音の脱落</strong>です。
        「犬」が「いん」、「秋が」が「あっが」のように、
        母音が落ちて促音や撥音になる。
        結果として、日本語では珍しい閉音節（子音で終わる音節）が発達しています。
      </P>
      <ArticleTable
        caption="薩隅方言の母音の脱落の例（本文で挙げた2語）"
        heads={["標準語", "薩隅方言", "起きていること"]}
        rows={[
          ["犬", "いん", "母音が落ちて、子音で終わる音節になる"],
          ["秋が", "あっが", "母音が落ちて、促音になる"],
        ]}
      />
      <P>
        音節の数が減るので、聞いているほうは情報が一気に来る感覚になります。
        「鹿児島弁は速い」と言われる理由の一部は、
        <strong>速く話しているのではなく、音が縮んでいる</strong>ことにあります。
      </P>

      <H2 id="s2">アクセントも九州の中で割れている</H2>
      <P>
        アクセントの面でも、九州はきれいに分かれません。
        2拍の和語名詞で比べると、
        <strong>東京方言が3種類、京都方言が4種類の区別を持つのに対し、
        鹿児島方言は2種類</strong>とされています。
      </P>
      <BigNums
        caption="2拍の和語名詞で区別される型の数（国立国語研究所の解説より）"
        items={[
          { n: "3", unit: "種類", label: "東京方言" },
          { n: "4", unit: "種類", label: "京都方言" },
          { n: "2", unit: "種類", label: "鹿児島方言" },
        ]}
      />
      <P>
        拍の数が増えても型が2種類しかない、いわゆる二型アクセントで、
        九州西南部（長崎県南部や鹿児島県の大部分など）に分布します。
      </P>
      <P>
        さらに、宮崎県の都城市・小林市などでは、
        <strong>すべての単語・文節の最後の音節を高く発音する一型アクセント</strong>が記録されています。
        九州中部（宮崎県など）には、語のどこを高くするという決まりがない
        <strong>無アクセント</strong>の地域もあります。
        隣り合った県のあいだで、アクセントの仕組みそのものが違う。
        全国的な分布は
        アクセントの日本地図の記事
        を参照してください。
      </P>
      <P>
        <Link href="/blog/hogen-accent-chizu" className="inline-flex min-h-[48px] items-center text-sm font-bold text-primary-text underline underline-offset-2">
          → アクセントの日本地図の記事
        </Link>
      </P>

      <H2 id="s3">境界は「線」ではなく「帯」</H2>
      <P>
        3区画の話をすると、地図に線を引きたくなります。
        ただし国立国語研究所の解説も、
        <strong>境界線はあくまで目安であり、ことばは境目で急に切り替わるのではなく徐々に変化する</strong>と注意しています。
      </P>
      <ArticleTable
        caption="県境と方言の境目が一致しない例（本文の説明をまとめたもの）"
        heads={["県", "県内での分かれ方"]}
        rows={[
          ["福岡県", "県内で肥筑（西部）と豊日（東部）に分かれる"],
          ["宮崎県", "北部と南西部で、属する区画が違う（南西部の諸県地方は薩隅）"],
        ]}
      />
      <P>
        実際、福岡県は県内で肥筑と豊日に分かれます。
        宮崎県も、北部と南西部で属する区画が違う。
        区画の上で豊日に含まれる宮崎県の言葉は、<Link href="/translate/miyazaki" className="text-primary-text underline underline-offset-2">宮崎弁 変換</Link>で語の置き換えを見られます。
        <strong>県境と方言の境目は一致しない</strong>のが原則です。
        東西の境界でも同じことが起きているのは
        糸魚川‐浜名湖線の記事
        で見たとおりです。
      </P>
      <P>
        <Link href="/blog/higashi-nishi-kyoukai" className="inline-flex min-h-[48px] items-center text-sm font-bold text-primary-text underline underline-offset-2">
          → 糸魚川‐浜名湖線の記事
        </Link>
      </P>
      <Note title="区画は「何を基準にするか」で変わる">
        方言区画は一つに定まっていません。
        アクセントを基準にする分け方（金田一春彦）、
        敬語を基準にする分け方（加藤正信）など、
        <strong>基準が変われば線の位置も数も変わります</strong>。
        「日本の方言はいくつあるか」という問いに一つの答えがないのは、そのためです。
      </Note>
      <ArticleTable
        caption="方言区画の分け方と、その基準（本文で挙げたもの）"
        heads={["分け方", "基準"]}
        rows={[
          ["東条操", "方言の全体を本土方言と琉球方言に分け、本土方言を東部・西部・九州に。九州は豊日・肥筑・薩隅の3区画"],
          ["金田一春彦", "アクセント"],
          ["加藤正信", "敬語"],
        ]}
      />

      <H2 id="s4">九州全体に共通するもの</H2>
      <P>
        分かれてばかりでもありません。共通する特徴もあります。
      </P>
      <ArticleTable
        caption="九州全体に共通する特徴（本文の説明をまとめたもの）"
        heads={["特徴", "中身"]}
        rows={[
          ["否定は「〜ん」", "西日本方言と同じく、「行かん」「知らん」の形"],
          ["母音の無声化が盛ん", "東北・関東・北陸と並んで、九州も母音が無声化しやすい地域とされる。薩隅の母音脱落はその延長線上"],
        ]}
      />
      <P>
        <strong>否定は「〜ん」。</strong>
        西日本方言と同じく、「行かん」「知らん」の形です。
        否定形の全国分布は
        否定形の地域差の記事
        で扱いました。
      </P>
      <P>
        <Link href="/blog/hitei-kei-chiiki" className="inline-flex min-h-[48px] items-center text-sm font-bold text-primary-text underline underline-offset-2">
          → 否定形の地域差の記事
        </Link>
      </P>
      <P>
        <strong>母音の無声化が盛ん。</strong>
        東北・関東・北陸と並んで、九州は母音が無声化しやすい地域とされています。
        薩隅の母音脱落は、その延長線上にある現象と考えると分かりやすくなります。
      </P>

      <H2 id="needs">場面で引く：九州の5方言で、同じ場面の言い方を並べる</H2>
      <P>
        辞典の九州の5方言（博多・熊本・長崎・鹿児島・大分）で、「とても」「疲れた」「だめだ」「驚く」の4つの場面の語を引きました。「—」は、この表では、出典の照合で確認の取れた語を選んだ結果、入れていない欄です（その方言にその言い方がない、という意味ではありません）。
      </P>
      <ArticleTable
        caption="九州5方言の場面別の語（2026年12月27日・方言ラボの辞典）"
        heads={["方言", "とても", "疲れた", "だめだ", "驚く"]}
        rows={[
          ["博多弁", "ばり", "きつか", "つまらん", "たまがる"],
          ["熊本弁", "たいぎゃ・まうごつ", "—", "あからん", "—"],
          ["長崎弁", "ばり", "きつか", "でけん", "—"],
          ["鹿児島弁", "—", "ひんだり", "やっせん", "ひったまがる"],
          ["大分弁", "しんけん", "ひじい", "—", "たまがる"],
        ]}
      />
      <P>
        <strong>つまずきやすい語：</strong>
        <strong>博多弁の「つまらん」は、辞典の語釈が「してはいけない、だめだ」で、辞典の語釈に「面白くない」は入っていません。</strong>例文は「ここで遊んだらつまらんばい。」です。長崎弁の「でけん」も「だめだ・してはいけない」で、語釈に禁止の言い方（してはいけない）も入っています（例文は「廊下ば走ったらでけんよ。」）。鹿児島弁の「やっせん」は「だめだ」で、同じ辞典の「やっせんぼ」（意気地なし・弱虫）とは別の語です。「ばり」は博多弁（ok）と長崎弁（multi）のどちらにも、語釈「とても」で載っています。
      </P>

      <H2 id="s5">まとめ：次にやること</H2>
      <ul className="list-disc pl-6 mb-4 text-base leading-[1.95] space-y-2">
        <li>九州方言は豊日・肥筑・薩隅の3区画に分けられる（東条操の分類）。</li>
        <li>アクセントも九州の中で割れている。2拍名詞の型は、東京3種・京都4種に対し、鹿児島は2種。</li>
        <li>境界線は目安で、県境と方言の境目は一致しない。</li>
      </ul>
      <P>
        「九州弁」でひとくくりにすると、
        瀬戸内寄りの豊日も、「ばい・たい」の肥筑も、
        音が縮む薩隅も、全部同じ棚に入ってしまいます。
        実際には、<strong>九州の中に日本語の多様性がひととおり詰まっている</strong>という見方のほうが実態に近い。
      </P>
      <P>
        次にやることは、九州の言葉を聞くとき、
        語尾が「ちゃ」なのか「ばい」なのか、
        音が詰まっているかどうかを聞いてみることです。
        だいたいどのあたりの人か、見当がつくようになります。
      </P>
      <P>
        肥筑の代表として<Link href="/translate/hakata" className="text-primary-text underline underline-offset-2">博多弁 変換</Link>、
        薩隅の代表として<Link href="/translate/kagoshima" className="text-primary-text underline underline-offset-2">鹿児島弁 変換</Link>に同じ標準語の文を入れて、
        置き換わる語を見比べることもできます（変換されるのは語で、アクセントは再現されません）。
        九州の6方言を1回でまとめて見比べるなら、<Link href="/translate/kyushu" className="text-primary-text underline underline-offset-2">九州弁 変換</Link>が便利です。
      </P>

      <P>
        肥筑のうち長崎県の言葉は、
        <Link href="/blog/nagasaki-reibun-bunmatsu" className="text-primary-text underline underline-offset-2">長崎弁の例文を文末で数えた記事</Link>
        で、「ばい」「たい」の数を確かめています。
      </P>

      <ShindanCta
        title="あなたの言葉は、九州のどのあたり？"
        body="言葉づかい6問・性格4問の全10問。全国35体のご当地キャラから、あなたの言語感覚に近い相棒を判定します。"
      />

      <P>
        鹿児島弁と熊本弁の文末を数えた記事は、
        <Link href="/blog/kagoshima-ben-do-ja-yanse" className="text-primary-text underline underline-offset-2">鹿児島弁の「ど」「じゃ」「やんせ」を数えた記事</Link>
        と、
        <Link href="/blog/kumamoto-ben-bai-tai-ken" className="text-primary-text underline underline-offset-2">熊本弁の「ばい」「たい」を数えた記事</Link>
        です。
      </P>

      <Sources
        items={[
          {
            label:
              "ことば研究館（国立国語研究所）「日本語には方言がいくつありますか」（東条操の方言区画、九州方言＝豊日・肥筑・薩隅、境界線は目安であること）",
            url: "https://kotoba.ninjal.ac.jp/qa/yokuaru/qa-139/",
          },
          {
            label:
              "ことば研究館（国立国語研究所）「方言と共通語の発音にはどのような違いがあるのでしょうか」（2拍名詞のアクセント区別数：東京3・京都4・鹿児島2）",
            url: "https://kotoba.ninjal.ac.jp/qa/yokuaru/qa-147/",
          },
          {
            label: "方言文法研究会『全国方言文法辞典資料集（2）』福岡県福岡市方言・福岡県方言区画図",
            url: "https://hougen.sakura.ne.jp/shuppan/2014/15_125.pdf",
          },
          {
            label: "迫野虔徳「九州方言の動詞の活用」（九州大学学術情報リポジトリ）",
            url: "https://api.lib.kyushu-u.ac.jp/opac_download_md/9399/pa001.pdf",
          },
          {
            label: "ウィキペディア「九州方言」「豊日方言」「肥筑方言」「薩隅方言」「二型アクセント」（区画と特徴の概観として参照）",
            url: "https://ja.wikipedia.org/wiki/%E4%B9%9D%E5%B7%9E%E6%96%B9%E8%A8%80",
          },
        ]}
      />
    </ArticleShell>
  );
}
