import Link from "next/link";
import type { Metadata } from "next";
import { ogMeta } from "@/lib/og";
import { ArticleShell, H2, P, Note, Sources, WordCard } from "@/components/article";
import { getArticle } from "@/lib/articles";

const article = getArticle("hayaku-sugu-hogen-chatto-shanshan-zanji")!;

export const metadata: Metadata = {
  title: `${article.title} | 方言ラボ`,
  description: article.description,
  alternates: { canonical: "https://hogen.mainichi-lab.com/blog/hayaku-sugu-hogen-chatto-shanshan-zanji" },
  ...ogMeta({ title: `${article.title} | 方言ラボ`, description: article.description, path: "/blog/hayaku-sugu-hogen-chatto-shanshan-zanji", type: "article" }),
};

export default function Page() {
  return (
    <ArticleShell article={article}>
      <P>
        「ちゃっと支度しやあ」「しゃんしゃん歩きまい」「ざんじ行くき」。
        どれも「急いで」「すぐに」の意味ですが、言っている地方がばらばらです。
      </P>
      <P>
        方言ラボの辞典から、語釈が「急いで」「さっさと」「すぐに」「急ぐ」の語を拾いました。
        数えると<strong>11語・17項目・12方言</strong>です。
        「急ぐ」を言う語が、東北から九州まで散らばっているのが分かります。
      </P>

      <H2>「さっさと」型：ちゃっと・しゃんしゃん・ちゃっちゃど</H2>

      <WordCard
        word="ちゃっと"
        dialect="名古屋弁・和歌山弁・信州弁"
        meaning="急いで、すぐに／素早く／さっと"
        example="遅刻するで、ちゃっと支度しやあ。（名古屋弁）"
      >
        辞典で同じ形が最も離れて載っている語です。名古屋弁、和歌山弁、信州弁の3方言に、同じ「ちゃっと」があります。
        語釈は名古屋弁が「急いで、すぐに」、和歌山弁が「素早く、すぐに」、信州弁が「さっと・すぐに」で、細かい言い方は少しずつ違います。
      </WordCard>

      <WordCard
        word="しゃんしゃん"
        dialect="讃岐弁・鳥取弁・新潟弁"
        meaning="さっさと、てきぱきと"
        example="バスが来るで、しゃんしゃん歩きまい。（讃岐弁）"
      >
        こちらも3方言に載っています。讃岐弁と鳥取弁と新潟弁で、例文はどれも「歩く」「支度する」といった動作に付いています。
        辞典の語釈は「早く、てきぱきと」「さっさと」で、急ぐというより手際よく進める感じです。
      </WordCard>

      <WordCard
        word="ちゃっちゃど"
        dialect="秋田弁・山形弁"
        meaning="さっさと、早く／手早く"
        example="遊んでねぇで、ちゃっちゃどやれっ。（秋田弁）"
      >
        秋田弁と山形弁に載っています。山形弁にはほかに「わらわら（急いで、さっさと）」もあり、
        辞典では山形弁だけで、これに「そんま（すぐに）」を加えた3語が並びます。
      </WordCard>

      <H2>「すぐに」型：ざんじ・じっき・いっき・そんま</H2>

      <P>
        「早く」ではなく「すぐ後に」を言う語は、四国・東海・九州・東北・北陸に1語ずつ散らばっています。
      </P>

      <WordCard
        word="ざんじ"
        dialect="土佐弁"
        meaning="すぐに"
        example="待っちょきや、ざんじ行くき。"
      >
        土佐弁だけの語として載っています。例文は「待っていて、すぐ行くから」にあたる言い方です。
      </WordCard>

      <WordCard
        word="じっき／いっき"
        dialect="伊勢弁／鹿児島弁"
        meaning="すぐに"
        example="じっき戻るで、ここで待っとって。（伊勢弁）"
      >
        「じっき」は伊勢弁、「いっき」は鹿児島弁の語で、音も意味も近いのに地方は離れています。
        形が似ているだけで、同じ語源だと言える資料は確かめられていません。
      </WordCard>

      <WordCard
        word="そんま"
        dialect="山形弁・新潟弁"
        meaning="すぐに"
        example="わがったら、そんま準備すっからね。（新潟弁）"
      >
        山形弁と新潟弁の2方言です。同じ「すぐに」でも、「ちゃっと」「しゃんしゃん」とはちがい、動作の速さではなく「間を置かずに」を言っています。
      </WordCard>

      <H2>「急ぐ・慌てる」型：きおう・あせがる・うるだぐ</H2>

      <P>
        動詞で「急ぐ」を言う語も3つありました。
        土佐弁の「きおう」（例：そんなにきおわんでも間に合うき）、博多弁の「あせがる」（例：そげんあせがらんでも間に合うばい）、
        秋田弁の「うるだぐ」（例：時間あるがら、そんなにうるだぐな）です。
        3つの例文は、どれも「急がなくても大丈夫」と相手をなだめる場面に使われていました。
      </P>

      <H2>言われたら、急かされている？</H2>
      <P>
        「ちゃっと支度しやあ」「ちゃっちゃどやれっ」は、相手に動作を早くしてほしいときの例文です。一方、「ざんじ行くき」「じっき戻るで」は、自分がすぐ動くと伝える例文でした。同じ「早く・すぐ」でも、誰が急ぐのかは文で見分けます。
      </P>
      <P>
        逆に「急がなくていい」と返したいなら、土佐弁の「そんなにきおわんでも間に合うき」、博多弁の「そげんあせがらんでも間に合うばい」が辞典の例文にあります。ほかの言い方は<Link href="/translate" className="text-primary-text underline underline-offset-2">方言の変換ツール</Link>で試せます。
      </P>

      <Note title="数え方">
        方言ラボの辞典の語釈に「早く」「急いで」「さっさと」「すぐに」「急ぐ」「慌てる（急ぐの意味のもの）」を含む語を拾いました。
        「くすぐったい」「すぐそば」「まっすぐ」のように、「すぐ」の字が入っていても別の意味の語は除いています。
        同じ語が複数の方言に載るときは、方言ごとに1項目と数えました。
      </Note>

      <Note title="確かめたこと、確かめられていないこと">
        <ul className="list-disc pl-5 space-y-1.5">
          <li>
            確かめたこと：方言ラボの辞典に、上の11語が語釈と例文つきで載っていること（2026年12月9日・自社の辞典データを集計）。
          </li>
          <li>
            確かめられていないこと：各語がいまもその地方で使われているか、ほかの地方でも使われていないか。辞典に載っていないだけで、実際には広く使う語がある可能性があります。
          </li>
          <li>
            確かめられていないこと：「じっき」と「いっき」のような似た形が、同じ語源かどうか。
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
