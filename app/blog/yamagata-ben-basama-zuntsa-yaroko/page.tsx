import FaqLd from "@/components/FaqLd";
import type { Metadata } from "next";
import { ogMeta } from "@/lib/og";
import Link from "next/link";
import { ArticleShell, H2, P, Note, Sources } from "@/components/article";
import { getArticle } from "@/lib/articles";
import { ArticleToc } from "@/components/ArticleToc";
import { BarFig } from "@/components/BarFig";
import { ArticleTable, BigNums, SentenceList, CompactTable } from "@/components/ArticleBlocks";

const article = getArticle("yamagata-ben-basama-zuntsa-yaroko")!;

export const metadata: Metadata = {
  title: `${article.title} | 方言ラボ`,
  description: article.description,
  alternates: { canonical: "https://hogen.mainichi-lab.com/blog/yamagata-ben-basama-zuntsa-yaroko" },
  ...ogMeta({ title: `${article.title} | 方言ラボ`, description: article.description, path: "/blog/yamagata-ben-basama-zuntsa-yaroko", type: "article", image: { path: "/og/blog-yamagata-ben-basama-zuntsa-yaroko.jpg", alt: "山形弁の家族・人の呼び方" } }),
};

const LINK = "text-primary-text underline underline-offset-2";

const FAQ: { q: string; a: string }[] = [
  {
    q: "「ばんつぁ」と「ばさま」は、どう違いますか？",
    a: "山形県の公式サイトの方言辞典は、「ばんつぁ・ばさま」を同じ見出しにまとめて、どちらも「ばあちゃん」と書いています。方言ラボの辞典では、「ばんつぁ」はおばあちゃん、「ばさま」はおばあさんと分けて載せています。2つの使い分けまでは、確かめていません。",
  },
  {
    q: "山形県の中で、言い方は同じですか？",
    a: "Wikipedia「山形弁」は、「県内共通の『山形弁』という方言は存在せず」と書き、庄内方言と内陸方言に大きく分けています。内陸は、最上・村山・置賜に分かれます。辞典の山形弁は、県全体を1つの方言として載せているため、語ごとの地域は書いていません。",
  },
  {
    q: "「かが」は、母のことですか、妻のことですか？",
    a: "山形県の公式サイトの方言辞典は、「かが」を「母・妻」と書いています。方言ラボの辞典も同じ語釈で、例文は「うちのかがは働き者だ。」です。例文の「かが」が母か妻かは、辞典には書かれていません。",
  },
];

export default function Page() {
  return (
    <ArticleShell article={article}>
      <FaqLd faq={FAQ} />
      <P>
        <strong>先に結論です。</strong>
        <strong>
          辞典の山形弁92語のうち、人や家族を呼ぶ語は11語ありました。祖父母の呼び方が4語、子どもの呼び方が4語です。11語のうち9語は、山形県の公式サイトの方言辞典にも、同じ見出し・近い語釈で載っていました。
        </strong>
      </P>
      <BigNums
        caption="方言ラボの辞典（3,368語）の山形弁92語を、2026年12月1日に数えた自社集計です。"
        items={[
          { n: "11", unit: "語", label: "人・家族を呼ぶ語（92語中）" },
          { n: "9", unit: "語", label: "山形県公式サイトの方言辞典にも載る語" },
          { n: "8", unit: "語", label: "福島弁にも同じ見出しがある語" },
        ]}
      />
      <P>
        「ばんつぁにお土産を買ってきた」「元気なやろこだごど」。
        山形弁には、おばあちゃんや男の子を呼ぶ、独特の語があります。
        この記事では、辞典の語を数えて、山形県の公式サイトと Wikipedia で確かめました。
      </P>

      <ArticleToc items={[
        { id: "s1", label: "人を呼ぶ11語を、分けて並べる" },
        { id: "s2", label: "山形県の公式辞典と、照らし合わせる" },
        { id: "s3", label: "「山形弁」は1つではない" },
        { id: "s4", label: "文の終わりの形と、例文の数" },
        { id: "s5", label: "変換ツールで、呼び方はどう変わるか" },
        { id: "sx", label: "日常でよく使う語を、辞典で引く" },
        { id: "s6", label: "よくある質問" },
        { id: "s7", label: "まとめ" },
      ]} />

      <H2 id="s1">人を呼ぶ11語を、分けて並べる</H2>
      <P>
        辞典の山形弁92語から、人や家族を呼ぶ語を選びました。
        分けると、祖父母が4語、子どもが4語、そのほかが3語です。
      </P>
      <ArticleTable
        caption="辞典の山形弁で、人・家族を呼ぶ11語（2026年12月1日・自社集計）"
        heads={["区分", "語", "語釈・例文"]}
        rows={[
          ["祖父母（4語）", "づんつぁ・づさま／ばんつぁ・ばさま", "おじいちゃん・おじいさん／おばあちゃん・おばあさん（づんつぁ、今日も畑さ行ってらった。）"],
          ["母・兄など（2語）", "かが／あんつぁ", "母・妻／お兄さん・若い男（隣のあんつぁに手伝ってもらった。）"],
          ["子ども（4語）", "やろこ／へなこ／んぼこ／おぼご", "男の子／女の子／子ども／赤ちゃん（元気なやろこだごど）"],
          ["若者（1語）", "わげしゅ", "若者（祭りはわげしゅの出番だ。）"],
        ]}
      />
      <BarFig
        items={[
          { label: "祖父母", value: 4 },
          { label: "子ども", value: 4 },
          { label: "母・兄など", value: 2 },
          { label: "若者", value: 1 },
        ]}
        max={4}
        unit="語"
        ariaLabel="辞典の山形弁で人・家族を呼ぶ11語の区分。祖父母4、子ども4、母・兄など2、若者1"
        caption="山形弁の人・家族を呼ぶ11語の区分（2026年12月1日）"
      />
      <P>
        <strong>祖父母の呼び方は、2語ずつ、4語あります。</strong>
        「づんつぁ」と「づさま」はおじいちゃん・おじいさん、「ばんつぁ」と「ばさま」はおばあちゃん・おばあさんです。
        92語のうち、11語は約12％です。
      </P>

      <H2 id="s2">山形県の公式辞典と、照らし合わせる</H2>
      <P>
        11語を、山形県の公式サイト「やまがた子育て応援サイト」の山形弁講座「方言辞典」と照らしました。
        公式サイトの表は、名詞・代名詞、動詞・形容詞等、会話語の3つです。
      </P>
      <ArticleTable
        caption="辞典の山形弁11語と、山形県公式サイトの方言辞典（2026年12月1日に開いて確かめた）"
        heads={["語", "山形県公式サイトの記載"]}
        rows={[
          ["ばさま・ばんつぁ", "見出し「ばんつぁ・ばさま」＝ばあちゃん"],
          ["づんつぁ・づさま", "見出し「づんつぁ・づさま」＝じいちゃん"],
          ["あんつぁ", "兄貴・男の子"],
          ["かが", "母・妻"],
          ["やろこ", "男の子"],
          ["へなこ", "女の子"],
          ["んぼこ", "見出し「んぼこ・わらす」＝子ども"],
          ["おぼご", "記載なし（別の資料で確認。下の文）"],
          ["わげしゅ", "記載なし（出典は未照合）"],
        ]}
      />
      <P>
        公式サイトに載っていたのは、9語です。語釈は近い言い方で、「あんつぁ」は公式が「兄貴・男の子」、辞典が「お兄さん・若い男」と、少し違います。
        「おぼご」は、公式サイトにありません。
        方言ラボの出典照合の記録には、1944年の『東北の方言』（小林好日）が出典として載っています。
        その本には、小児を指す語として、山形県でも「オボコ」と「ワラシ」を並べて使い、庄内地方は「オボコ」だけだと書かれている、という記録です。辞典の語釈「赤ちゃん」と同じ意味かどうかは、確かめていません。
      </P>
      <P>
        <strong>「わげしゅ」だけは、出典を確かめられていません。</strong>
        辞典の語釈は「若者」で、例文は「祭りはわげしゅの出番だ。」です。
        出典が取れていない語は、断定に使わないことにしています。
      </P>

      <H2 id="s3">「山形弁」は1つではない</H2>
      <P>
        Wikipedia「山形弁」は、県内の方言を、庄内方言と内陸方言に大きく分けています。
        内陸方言は、さらに3つです。
      </P>
      <ul className="list-disc pl-6 mb-4 text-base leading-[1.95] space-y-1.5">
        <li><strong>庄内方言</strong>：庄内地方</li>
        <li><strong>最上方言</strong>：最上地方（新庄弁）</li>
        <li><strong>村山方言</strong>：村山地方</li>
        <li><strong>置賜方言</strong>：置賜地方</li>
      </ul>
      <P>
        Wikipedia は、県内共通の「山形弁」という方言は存在せず、と書いています。
        そのため、辞典の「ばんつぁ」や「やろこ」が、県のどこで使われるかは、辞典からは分かりません。
        「おぼご」のように、庄内地方は「オボコ」だけ、という記録がある語もあります。
      </P>
      <P>
        Wikipedia の山形弁の項には、ばさま・ばんつぁ・づんつぁ・あんつぁ・かが・やろこ・へなこの7語は、書かれていませんでした。
        そのため、この記事の語は、辞典と山形県公式サイトの2つで確かめています。
        同じ東北の方言の重なりは、
        <Link href="/blog/tohoku-6hogen-kasanari" className={LINK}>東北6方言の見出し語の重なりを数えた記事</Link>
        にあります。
      </P>

      <H2 id="s4">文の終わりの形と、例文の数</H2>
      <P>
        Wikipedia は、山形弁の文の終わりの形として、次を挙げています。
        辞典の例文の数と、並べました。
      </P>
      <ArticleTable
        caption="山形弁の形と、Wikipedia の説明・辞典の例文の数（Wikipedia は2026年12月1日に読んだ）"
        heads={["形", "Wikipedia の説明", "辞典の例文"]}
        rows={[
          ["〜っす", "丁寧を表す。置賜地方では「っし」とも言う", "7文（えぶりで目えしみるっす。 など）"],
          ["〜べ", "内陸方言の推量。意志・勧誘も表す", "3文（のだばるべ。 など）"],
          ["〜ずー（だず）", "強意の「-ずー」。村山弁の例として「んだず」が別に挙がる", "1文（おれもそう思ってだず。）"],
          ["〜ごど", "記述なし", "文末が「ごど」の文は6文（なんぼめんごいごど。 など）"],
        ]}
      />
      <SentenceList
        caption="辞典の例文から（「っす」「べ」「ごど」の文）"
        items={[
          { s: "えぶりで目えしみるっす。", note: "「っす」の丁寧な言い方。えぶり＝けむり" },
          { s: "疲れたがらちょっとのだばるべ。", note: "「べ」。意志の言い方。のだばる＝横になる" },
          { s: "この猫っこ、なんぼめんごいごど。", note: "「ごど」。めんごい＝かわいい" },
        ]}
      />
      <P>
        <strong>文末が「ごど」の例文は6文あり、Wikipedia の読んだ範囲には説明がありません。</strong>
        辞典の語尾は、Wikipedia の説明と合う形が多い一方で、説明のない形も、はっきり多くあります。
      </P>

      <H2 id="s5">変換ツールで、呼び方はどう変わるか</H2>
      <P>
        方言ラボの変換ツールで、この記事の語と文を入れました（2026年12月1日・ツールと同じ関数で実行）。
      </P>
      <ArticleTable
        caption="入れた語・文と、変換ツールの出力（2026年12月1日・方言ラボ自社実測）"
        heads={["向き", "入れた語・文", "出力"]}
        rows={[
          ["標準語→山形弁", "おばあちゃん", "ばんつぁ"],
          ["標準語→山形弁", "おじいさん", "づさま"],
          ["標準語→山形弁", "男の子", "やろこ"],
          ["標準語→山形弁", "お母さん", "お母さん（変わらない）"],
          ["山形弁→標準語", "ばんつぁにお土産買ってきた。", "おばあちゃんにお土産買ってきた。"],
          ["山形弁→標準語", "隣のあんつぁに手伝ってもらった。", "隣のお兄さんに手伝ってもらった。"],
          ["山形弁→標準語", "うちのかがは働き者だ。", "うちのかがは働き者だ。（変わらない）"],
          ["山形弁→標準語", "宿題さねど、母ちゃんにごしゃがれっぞ。", "宿題さねど、母ちゃんにごしゃがれっぞ。（変わらない）"],
        ]}
      />
      <P>
        <strong>呼び方の語は直りますが、「かが」は直りません。</strong>
        理由は、ツールの仕組みを確かめていないため、分かりません。
        「ごしゃぐ」は、「ごしゃがれる」の形になると、見出しに合わず直りません。
        同じ限界は、
        <Link href="/blog/hogen-henkan-kawaranai" className={LINK}>方言変換で文が変わらない理由を数えた記事</Link>
        にまとめています。
      </P>
      <P>
        見出し語の重なりでは、山形弁92語のうち、ほかの方言にも同じ見出しがある語は24語（26.1％）です。
        いちばん多いのは福島弁の8語で、南部弁・秋田弁が6語ずつでした。
        山形弁の「うだる」「かます」は、
        <Link href="/blog/yamagata-udaru-kamasu" className={LINK}>山形弁の「うだる」「かます」を読んだ記事</Link>
        にあります。
      </P>

      <H2 id="sx">日常でよく使う語を、辞典で引く</H2>
      <P>
        人の呼び方の記事なので、ここでは呼び方以外の日常の言い方を、辞典の山形弁から7語引きました。
        （2026年12月26日・方言ラボの辞典）
      </P>
      <CompactTable
        caption="山形弁の日常語と、辞典の語釈・例文（2026年12月26日・方言ラボの辞典）"
        heads={["場面", "語", "辞典の語釈", "辞典の例文"]}
        rows={[
          ["ありがとう", "おしょうしな", "ありがとう", "わざわざ来てけで、おしょうしな。"],
          ["相づち", "んだ", "そうだ・そうだね（相づち）", "んだんだ、おれもそう思ってだず。"],
          ["おいしい", "んめ", "おいしい", "今年の米はとりわけんめな。"],
          ["かわいい", "めんごい", "かわいい", "この猫っこ、なんぼめんごいごど。"],
          ["大丈夫", "さすけね", "差し支えない・大丈夫", "そのぐらいの傷ならさすけね。"],
          ["だめだ", "やくたね", "役に立たない、だめだ", "そったなやり方じゃやくたねぞ"],
          ["怒る", "ごしゃぐ", "怒る・叱る", "宿題さねど、母ちゃんにごしゃがれっぞ。"],
        ]}
      />
      <P>
        <strong>つまずきやすい語：</strong>
        「ありがとう」が辞典に2語あります。「おしょうしな」は注記なし、「もっけだ」は「（庄内）」と注記された語です。山形県のどこで聞くかで変わる可能性がありますが、辞典の注記から言えるのはここまでです。「け」は「食べろ」（辞典の注記は「「く」は食べる」）で、例文は「遠慮さねで、ほれ、け！」。「うだる」は捨てる、「かます」はかき混ぜる、です。
      </P>
      <P>
        ここにない語は、
        <Link href="/translate/yamagata" className={LINK}>山形弁の変換ツール</Link>
        に標準語を入れると、辞典にある言い方で出ます。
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
        <li>辞典の山形弁92語のうち、人・家族を呼ぶ語は11語。祖父母4語・子ども4語・母と兄2語・若者1語。</li>
        <li>11語のうち9語は、山形県公式サイトの方言辞典にも載る（語釈は近い言い方）。「おぼご」は別の資料、「わげしゅ」は未照合。</li>
        <li>Wikipedia は、県内共通の山形弁は存在せず、庄内と内陸に分かれると書く。語ごとの地域は、辞典からは分からない。</li>
        <li>変換ツールは、「ばんつぁ」「あんつぁ」などは直すが、「かが」は直さない。</li>
      </ul>
      <P>
        次にやることは、家族の呼び方を、辞典の言葉一覧で引いて、例文も一緒に読むことです。
      </P>
      <P>
        <Link href="/translate/yamagata" className="inline-flex min-h-[48px] items-center text-sm font-bold text-primary-text underline underline-offset-2">
          → 山形弁変換と、言葉一覧（意味・例文つき）
        </Link>
      </P>
      <P>
        <Link href="/shindan" className="inline-flex min-h-[48px] items-center text-sm font-bold text-primary-text underline underline-offset-2">
          → 方言タイプ診断
        </Link>
      </P>

      <P>この記事の数字は、出どころで4つに分かれます。</P>
      <ul className="list-disc pl-6 mb-4 text-base leading-[1.95] space-y-2">
        <li>方言区画と「っす」「べ」「ず」の説明：Wikipedia の記述です。引用元の原典は確認していません。</li>
        <li>「ばんつぁ」「やろこ」などの語釈の照合：山形県の公式サイト「やまがた子育て応援サイト」山形弁講座「方言辞典」を、2026年12月1日に開いて確かめました。</li>
        <li>辞典の語・文の数（92語・11語・24語・26.1％など）と、区分：方言ラボの辞典を同日に数えた自社集計です。</li>
        <li>変換ツールの結果：同日に自社のツールを実行した出力です。</li>
      </ul>

      <P>
        山形弁の「おぼご」「んぼこ」は、<Link href="/blog/akachan-kodomo-hogen-oboko-yaya-warabe" className="text-primary-text underline underline-offset-2">「赤ちゃん」「子ども」の方言の記事</Link>で、赤ちゃんと子どもの語として並べています。
      </P>

      <P>
        山形弁の「あっつぇ」（暑い）は、<Link href="/blog/atsui-hogen-nuge-ikireru-nukka" className="text-primary-text underline underline-offset-2">暑いの方言の記事</Link>で、新潟弁の「あっちぇ」と並べています。
      </P>

      <P>
        山形弁の「てんつこき」（嘘つき）は<Link href="/blog/uso-usotsuki-hogen-usokogi-oge-suragoto" className="text-primary-text underline underline-offset-2">嘘の方言の記事</Link>、「あんべ」（具合）は<Link href="/blog/guai-warui-hogen-anbe-guts-nou" className="text-primary-text underline underline-offset-2">具合の方言の記事</Link>、「つったえ」（冷たい）は<Link href="/blog/tsumetai-hogen-shakkoi-hyakkoi-hiyakoi" className="text-primary-text underline underline-offset-2">冷たいの方言の記事</Link>で、他の方言の語と並べています。
      </P>

      <Note title="確かめたこと、確かめられていないこと">
        <ul className="list-disc pl-5 space-y-1.5">
          <li>
            確かめたこと：山形県公式サイトの方言辞典で9語の語釈、Wikipedia「山形弁」で方言区画と文末の形を、2026年12月1日に確かめました。
          </li>
          <li>
            確かめられていないこと：「わげしゅ」の出典、語ごとの使われる地域（庄内・最上・村山・置賜）、「ばんつぁ」と「ばさま」の使い分け、「かが」が母か妻か、若い世代での使われ方。
          </li>
          <li>
            見方の限界：辞典の例文は、1語に1文です。実際の会話で、どの呼び方がどれだけ使われるかを示す数字ではありません。
          </li>
        </ul>
        そのため、「山形ではこう呼ぶ」と地域を決める書き方は、していません。
      </Note>

      <P>
        山形の「めじょけね」（かわいそう）は、
        <Link href="/blog/kawaisou-hogen-mejoke-mogose-gurashika" className="text-primary-text underline underline-offset-2">「かわいそう」の方言を辞典12語で数えた記事</Link>
        で、ほかの方言と並べて数えています。
      </P>

      <Sources
        items={[
          {
            label: "山形県「やまがた子育て応援サイト」山形弁講座「方言辞典」 2026年12月1日取得",
            url: "https://kosodate.pref.yamagata.jp/dialect/dictionary",
          },
          {
            label: "Wikipedia「山形弁」方言区画・文法の節 2026年12月1日取得",
            url: "https://ja.wikipedia.org/wiki/山形弁",
          },
          {
            label: "方言ラボ 変換ツールの実行結果・辞典の語の集計（2026年12月1日・自社実測）",
            url: "https://hogen.mainichi-lab.com/translate/yamagata",
          },
        ]}
      />
    </ArticleShell>
  );
}
