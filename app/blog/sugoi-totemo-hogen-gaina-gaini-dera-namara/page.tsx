import Link from "next/link";
import type { Metadata } from "next";
import { ogMeta } from "@/lib/og";
import { ArticleShell, H2, P, Note, Sources, WordCard } from "@/components/article";
import { getArticle } from "@/lib/articles";

const article = getArticle("sugoi-totemo-hogen-gaina-gaini-dera-namara")!;

export const metadata: Metadata = {
  title: `${article.title} | 方言ラボ`,
  description: article.description,
  alternates: { canonical: "https://hogen.mainichi-lab.com/blog/sugoi-totemo-hogen-gaina-gaini-dera-namara" },
  ...ogMeta({ title: `${article.title} | 方言ラボ`, description: article.description, path: "/blog/sugoi-totemo-hogen-gaina-gaini-dera-namara", type: "article" }),
};

export default function Page() {
  return (
    <ArticleShell article={article}>
      <P>
        「でら暑い」「なまらうまい」「ぶち疲れた」。
        どれも「とても」「すごく」の意味ですが、地方ごとに言い方が違います。
      </P>
      <P>
        方言ラボの辞典から、語釈が「とても」「すごく」「すごい」「非常に」の語を拾いました。
        数えると<strong>30語・38項目・26方言</strong>です。
        中でも「がい」で始まる語は、伊勢・出雲・鳥取・讃岐・伊予の5方言に載っていました。
      </P>

      <H2>「がい」型：がいな・がいに</H2>

      <WordCard
        word="がいな"
        dialect="伊勢弁・出雲弁・鳥取弁"
        meaning="すごい、大きい"
        example="昨日の雷、がいな音やったなあ。（伊勢弁）"
      >
        辞典で、同じ形がいちばん多く載っている語です。伊勢弁・出雲弁・鳥取弁の3方言にあります。
        語釈はどれも「すごい」と「大きい」の両方を含み、鳥取弁の例文は「がいなスイカ」で、大きさを言っています。
      </WordCard>

      <WordCard
        word="がいに"
        dialect="讃岐弁・伊予弁"
        meaning="とても、すごく"
        example="今日はがいに暑いなぁ。（讃岐弁）"
      >
        讃岐弁と伊予弁の2方言です。「がいな」が名詞の前に付くのに対し、「がいに」は「暑い」のような言葉の前に付く使い方で載っています。
        形は似ていますが、同じ語源だと言える資料は確かめられていません。
      </WordCard>

      <H2>「ごっつ」型：ごっつい・ごっつ</H2>

      <WordCard
        word="ごっつい／ごっつ"
        dialect="大阪弁・阿波弁／神戸弁"
        meaning="すごい、とても"
        example="この店のラーメン、ごっつうまいで。（神戸弁）"
      >
        「ごっつい」は大阪弁と阿波弁、「ごっつ」は神戸弁に載っています。
        大阪弁の例文は「ごっつい人だかり」、阿波弁は「ごっついかわいい犬」で、同じ「ごっつい」でも使い方が少し違います。
      </WordCard>

      <H2>東海・北陸・関東の「とても」</H2>

      <P>
        東海では名古屋弁の「でら」「どえりゃあ」の2語、静岡弁の「ばか」「がんこ」の2語が載っています。
        静岡弁の「ばか」は新潟弁にも載っていて、新潟弁の例文は「ばかうんめーて」です。
        新潟弁はほかに「ごうぎ」「こって」もあり、1つの方言に「すごく」を言う語が3つ載っています。
        北陸では金沢弁の「たった」（例：今日はたった寒いわ）が載っています。
      </P>

      <H2>西日本の「とても」</H2>

      <WordCard
        word="もんげー／ぶち"
        dialect="岡山弁"
        meaning="ものすごい／とても、非常に"
        example="台風でもんげー風が吹いとるで。（岡山弁）"
      >
        岡山弁には「もんげー」と「ぶち」の2語があり、例文は「ぶちえらそうじゃな」です。
        山口弁には「ぶり」があり、語釈に「『ぶち』よりさらに強い強調」とあります。
      </WordCard>

      <P>
        九州は熊本弁が3語で最多です。「ばさろ」（とても・たくさん）、「まうごつ」（とても）、「たいぎゃ」（とても、本当に）が載っています。
        そのほか、博多弁と長崎弁には「ばさらか」、博多弁には「いさぎよー」、大分弁には「とうてん」があります。
      </P>

      <H2>東北・北海道・沖縄の「とても」</H2>

      <P>
        北海道弁は「なまら」（例：なまらうまいっしょ、このラーメン）と「たいした」の2語、津軽弁は「たんげ」、
        仙台弁と福島弁は「いぎなり」です。仙台弁の「いぎなり」は「とても、または急に」と、2つの意味で載っています。
        沖縄方言の「いっぺー」は「とても・たくさん」で、土佐弁と茨城弁の「うんと」も同じく「とても、たくさん」の意味です。
      </P>

      <H2>聞いた言葉から、地方の見当をつける</H2>
      <P>
        会話で聞いた語を引きたい人向けの早見です。なまら＝北海道弁、たんげ＝津軽弁、いぎなり＝仙台弁・福島弁、でら・どえりゃあ＝名古屋弁、もんげー＝岡山弁、いっぺー＝沖縄方言。いずれも上の辞典の記録で、ほかの地方で使わないという意味ではありません。
      </P>
      <P>
        自分で使うなら、辞典の例文は友達どうしの口調が中心です。目上の人や仕事の相手には「とても」のままが無難です。文ごと言い換えたいときは、<Link href="/translate" className="text-primary-text underline underline-offset-2">方言の変換ツール</Link>に標準語を入れて確かめられます。
      </P>

      <Note title="数え方">
        方言ラボの辞典の語釈に「とても」「すごく」「すごい」「非常に」「ものすごく」を含み、程度を強める使い方の語を拾いました。
        「たくさん」の意味だけの語、「大変だ」「疲れた」の意味の語、「驚く」の意味の語は除いています。
        同じ語が複数の方言に載るときは、方言ごとに1項目と数えました。
      </Note>

      <P>
        「がいな」は大きいの意味も持ちます。大きい・小さいの語は、<Link href="/blog/ookii-chiisai-hogen-zunee-ikai-koma" className="text-primary-text underline underline-offset-2">辞典の28語を数えた記事</Link>にあります。
      </P>

      <Note title="確かめたこと、確かめられていないこと">
        <ul className="list-disc pl-5 space-y-1.5">
          <li>
            確かめたこと：方言ラボの辞典に、上の30語が語釈と例文つきで載っていること（2026年12月9日・自社の辞典データを集計）。
          </li>
          <li>
            確かめられていないこと：各語がいまもその地方で使われているか、ほかの地方でも使われていないか。辞典に載っていないだけで、実際には広く使う語がある可能性があります。
          </li>
          <li>
            確かめられていないこと：「がいな」と「がいに」、「ぶち」と「ぶり」のような似た形が、同じ語源かどうか。
          </li>
        </ul>
        そのため、「この語はこの県だけの言葉」とは書いていません。
      </Note>

      <Sources
        items={[
          {
            label: "方言ラボ 辞典データの集計（2026年12月9日・自社実測）",
            url: "https://hogen.mainichi-lab.com/dict",
          },
        ]}
      />
    </ArticleShell>
  );
}
