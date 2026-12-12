import type { Metadata } from "next";
import Link from "next/link";
import { ogMeta } from "@/lib/og";
import { ArticleShell, H2, P, Note, Sources, WordCard } from "@/components/article";
import { getArticle } from "@/lib/articles";

const article = getArticle("suteru-hogen-hokasu-nageru-uccharu")!;

export const metadata: Metadata = {
  title: `${article.title} | 方言ラボ`,
  description: article.description,
  // J1506: 同じ主題の「suteru-hogen-hokasu-nageru」に評価をまとめる（canonical のみ。URL は残す・可逆）
  alternates: { canonical: "https://hogen.mainichi-lab.com/blog/suteru-hogen-hokasu-nageru" },
  ...ogMeta({ title: `${article.title} | 方言ラボ`, description: article.description, path: "/blog/suteru-hogen-hokasu-nageru", type: "article" }),
};

export default function Page() {
  return (
    <ArticleShell article={article}>
      <Note title="この記事の詳しい版があります">
        この記事の数え方と語は、
        <Link href="/blog/suteru-hogen-hokasu-nageru" className="text-primary-text underline underline-offset-2">「捨てる」の方言を辞典26語と診断35方言で数えた記事</Link>
        にまとめました。診断フレーズ35方言の分類、Wikipedia との照合、変換ツールの結果もそちらにあります。
      </Note>
      <P>
        「そのゴミ、ほかしといて」「このゴミ、なげといて」。どちらも「捨てておいて」の意味ですが、関西と東北では言い方がまったく違います。
      </P>
      <P>
        方言ラボの辞典から、語釈が「捨てる」の語を拾いました。数えると<strong>14語・26項目・21方言</strong>です。
        いちばん多いのは「ほかす・ほかる・ほる」など「ほ」で始まる型で、5語・12項目・10方言に載っていました。
        次いで「なげる」型が5項目・4方言で、東北と北海道に集まっています。
      </P>

      <H2>「ほ」型：ほかす・ほかる・ほる</H2>

      <WordCard
        word="ほかす"
        dialect="大阪弁・京都弁・神戸弁・伊予弁"
        meaning="捨てる"
        example="その袋、ほかしといて。（大阪弁）"
      >
        4方言に同じ形が載っていて、辞典でいちばん多い語です。京都弁と神戸弁の例文は、どちらも「ほかしといてくれる？」と頼む形です。
      </WordCard>

      <P>
        同じ系統の語が、ほかの地方にも散らばっています。「ほかる」は名古屋弁・神戸弁・大分弁、「ほる」は讃岐弁・伊勢弁・和歌山弁、
        山口弁の「ほうたる」は語釈が「放り投げる、投げ捨てる」、大分弁の「ほたる」は「捨てる・放っておく」です。
        神戸弁には「ほかす」と「ほかる」の両方が載っています。
      </P>

      <H2>「なげる」型：北海道・東北</H2>

      <WordCard
        word="なげる"
        dialect="津軽弁・北海道弁・秋田弁・南部弁"
        meaning="捨てる"
        example="このゴミ、なげでけれ。（秋田弁）"
      >
        4方言に載っています。南部弁には「投げる」と「なげる」の両方があり、例文は「そのゴミ、投げどいでけんだ」です。
        共通語の「投げる」と同じ字ですが、語釈はどれも「捨てる」です。
      </WordCard>

      <H2>「うっちゃる」型と「ぶちゃる」型</H2>

      <P>
        「うっちゃる」は茨城弁と静岡弁に載っていて、どちらも語釈は「捨てる・放っておく」です。
        新潟弁の「ぶちゃる」と「びちゃる」、信州弁の「ぶちゃる」は、辞典では3項目・2方言で、例文は「そのごみ、ぶちゃっといて」のような形です。
      </P>

      <H2>1方言だけに載っている語</H2>

      <P>
        土佐弁の「ふてる」、山形弁の「うだる」、茨城弁の「かっぽる」（語釈は「放り捨てる」）、熊本弁の「すつる」は、辞典では1方言ずつです。
        熊本弁の「すつる」は、共通語の「捨てる」の古い形に近い音です。例文は「いらんもんはもうすつるばい」です。
      </P>

      <Note title="数え方">
        方言ラボの辞典の語釈に「捨てる」を含む語を拾いました（「放り捨てる」「投げ捨てる」「捨てる・放っておく」を含みます）。
        同じ語が複数の方言に載るときは、方言ごとに1項目と数えました。
        茨城弁のように、1つの方言に2語が載るときは、語ごとに数えています。
      </Note>

      <Note title="確かめたこと、確かめられていないこと">
        <ul className="list-disc pl-5 space-y-1.5">
          <li>
            確かめたこと：方言ラボの辞典に、上の14語が語釈と例文つきで載っていること（2026年12月10日・自社の辞典データを集計）。
          </li>
          <li>
            確かめられていないこと：各語がいまもその地方で使われているか。辞典に載っていないだけで、実際には広く使う地方がある可能性があります。
          </li>
          <li>
            確かめられていないこと：「ほかす」「ほかる」「ほる」が同じ語源かどうか。形が似ているだけで、語源の裏づけは取っていません。
          </li>
        </ul>
        そのため、「この語はこの県だけの言葉」とは書いていません。
      </Note>

      <Sources
        items={[
          {
            label: "方言ラボ 辞典データの集計（2026年12月10日・自社実測）",
            url: "https://hogen.mainichi-lab.com/dict",
          },
        ]}
      />
    </ArticleShell>
  );
}
