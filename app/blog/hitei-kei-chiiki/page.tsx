import type { Metadata } from "next";
import { ogMeta } from "@/lib/og";
import Link from "next/link";
import { ArticleShell, H2, H3, P, Note, Sources, ShindanCta } from "@/components/article";
import { getArticle } from "@/lib/articles";
import { ArticleToc } from "@/components/ArticleToc";
import { ArticleTable, BigNums, SentenceList } from "@/components/ArticleBlocks";

const article = getArticle("hitei-kei-chiiki")!;

export const metadata: Metadata = {
  title: `${article.title} | 方言ラボ`,
  description: article.description,
  alternates: { canonical: "https://hogen.mainichi-lab.com/blog/hitei-kei-chiiki" },
  ...ogMeta({ title: `${article.title} | 方言ラボ`, description: article.description, path: "/blog/hitei-kei-chiiki", type: "article" }),
};

export default function Page() {
  return (
    <ArticleShell article={article}>
      <P>
        「行かない」「行かん」「行かへん」「行かねぇ」。
        意味はどれも同じ、ただの打ち消しです。
        それなのに、この一語で<strong>出身地がかなり絞り込めてしまう</strong>。
        否定の形は、方言のなかでも指紋のような部分です。
      </P>
      <P>
        しかも否定形は、単語のように意識して覚えるものではありません。
        気を抜いた瞬間に出る。だからこそ、上京してから最初に指摘される方言が
        「〜へん」だったり「〜ん」だったりします。
      </P>

      <P>
        「行かない」を実際に置き換えてみたい人は、方言ラボの<Link href="/translate/kansai" className="text-primary-text underline underline-offset-2">大阪弁 変換</Link>や<Link href="/translate/hakata" className="text-primary-text underline underline-offset-2">博多弁 変換</Link>で、否定形がどう変わるか試せます。
      </P>

      <ArticleToc items={[
        { id: "s1", label: "「行かん」の意味は？ 紛らわしい「いかん」との違い" },
        { id: "s2", label: "大きな線は「ない」と「ん」" },
        { id: "s3", label: "関西の「〜へん」はどこから来たのか" },
        { id: "s4", label: "いま広がっている「〜やん」" },
        { id: "s5", label: "過去の否定でも、地域が割れる" },
        { id: "s6", label: "そのほかの否定形" },
        { id: "s7", label: "まとめ：次にやること" },
      ]} />

      <H2 id="s1">「行かん」の意味は？ 紛らわしい「いかん」との違い</H2>
      <P>
        「行かん」は、「行かない」にあたる西日本・九州の言い方です。意味は打ち消しで、
        「行かぬ」が縮まった形と説明されます（次の節でくわしく扱います）。
      </P>
      <SentenceList
        caption="同じ音でも別の語（本文で挙げた3つ。博多弁辞典・古文の説明にもとづく）"
        items={[
          { s: "行かん", note: "「行かない」にあたる西日本・九州の言い方。打ち消し" },
          { s: "それはいかん", note: "「いけない・だめ」の意味。博多弁辞典では、行くの打消とは別の見出し" },
          { s: "いざ行かん", note: "古文の「ん」は打消ではなく、「行こう」という意志の助動詞「む」" },
        ]}
      />
      <P>
        同じ音の「いかん」には、別の意味もあります。博多弁辞典（博多弁推進会）は「いかん」を二つ立てていて、
        一つは〔行くの打消〕の「行かない」、もう一つは「いけない・だめ」です。
        「それはいかん」の「いかん」は行くの否定ではなく、別の語として載っています。
      </P>
      <P>
        もう一つ、古文の「いざ行かん」の「ん」は打消ではなく、「行こう」という意志を表す古い助動詞「む」です。
        現代の方言の「行かん」（行かない）とは別物なので、文脈で見分けます。
      </P>

      <H2 id="s2">大きな線は「ない」と「ん」</H2>
      <P>
        いちばん太い境目は、<strong>東の「ない」と西の「ん」</strong>です。
        西日本の「ん」は、古い打ち消しの助動詞「ぬ」から続く形とされ、
        「行かぬ」→「行かん」という流れで説明されます。
        東の「ない」のほうが、実は後から広まった新しい形です。
      </P>
      <P>
        この境目は、いる／おる、だ／や、といった他の東西差と重なりながら、
        だいたい同じあたりを通ります。線がどこを走っているかは
        東西境界線の記事
        でくわしく扱いました。
      </P>
      <P>
        <Link href="/blog/higashi-nishi-kyoukai" className="inline-flex min-h-[48px] items-center text-sm font-bold text-primary-text underline underline-offset-2">
          → 東西境界線の記事
        </Link>
      </P>
      <BigNums
        caption="国立国語研究所『方言文法全国地図』の規模（第4集の否定表現は16項目・全55面）"
        items={[
          { n: "807", unit: "地点", label: "面接調査をした全国の地点数" },
          { n: "267", unit: "項目", label: "調べた文法・表現法の項目" },
          { n: "16", unit: "項目", label: "第4集に含まれる否定表現" },
        ]}
      />
      <Note title="全国の否定形を、まとめて見た地図がある">
        国立国語研究所『方言文法全国地図』は、
        <strong>全国807地点で文法・表現法267項目を面接調査</strong>した結果を地図化したものです。
        第4集（表現法編I）には、
        「行きはしなかった」のような<strong>否定表現16項目</strong>を含む55面の地図が収められています。
        分布を自分の目で確かめたい人は、PDF版が公開されているので直接見るのが早いです。
      </Note>

      <H2 id="s3">関西の「〜へん」はどこから来たのか</H2>
      <P>
        関西の否定といえば「行かへん」「食べへん」。
        この「へん」の出どころについては、
        <strong>「〜はせぬ」が縮まったという説</strong>がよく挙げられます。
        「ありはせぬ」→「ありゃせん」→「あらへん」のような変化を想定する説明です。
      </P>
      <SentenceList
        caption="「〜はせぬ」が縮まったという説の想定する変化（説明のひとつで、決着はしていない）"
        items={[
          { s: "ありはせぬ", note: "もとの形として想定される" },
          { s: "ありゃせん", note: "縮まった途中の形" },
          { s: "あらへん", note: "関西の「へん」の形" },
        ]}
      />
      <P>
        ただし、ここは断定を避けたいところです。
        「へん」の成立過程については研究者のあいだでも複数の見方があり、
        <strong>一つの筋道で決着がついているわけではありません</strong>。
        「そう説明されることが多い」くらいの温度で覚えておくのが安全です。
      </P>

      <H3>「メーヘン」から「ミーヒン」へ</H3>
      <P>
        面白いのは、関西のなかでも世代で形が動いていることです。
        大修館書店の国語教室で紹介されている調査では、
        「見ない」にあたる形が
        <strong>老年層では「メーヘン」中心なのに対し、壮年層では「ミーヒン」が72.6%と優勢</strong>になっている、
        という結果が報告されています。
      </P>
      <P>
        関西弁は変わらない、というイメージがありますが、
        実際には親と子で違う形を使っている。
        方言が古い形のまま止まっているわけではない、という良い例です。
      </P>

      <H2 id="s4">いま広がっている「〜やん」</H2>
      <P>
        さらに新しい動きもあります。同じ紹介記事によると、
        若年層（19〜29歳）では「見やん」にあたる「ミヤン」が24.6%現れ、
        <strong>老年層・壮年層にはほとんど見られない</strong>とされています。
        「来やん」「しやん」も同様です。
      </P>
      <BigNums
        caption="世代別の出現率（大修館書店 WEB国語教室が紹介する調査にもとづく）"
        items={[
          { n: "72.6", unit: "%", label: "壮年層で優勢な「見ない」の「ミーヒン」" },
          { n: "24.6", unit: "%", label: "若年層（19〜29歳）に現れる「ミヤン」" },
        ]}
      />
      <P>
        ここからが本題です。この「〜やん」、
        <strong>和歌山県・三重県・奈良県南部では、いまも老年層が使っている</strong>と紹介されています。
        つまり大阪の若者に現れた新しい形は、まったくの新発明ではなく、
        周辺部にもとからあった形が中心部へ流れ込んだ、と考えられるわけです。
      </P>
      <Note title="周圏論の「逆流」">
        京都から地方へ言葉が広がるという方言周圏論の考え方からすると、
        これは向きが逆です。周辺に残っていた形が中心部に入ってくる。
        鉄道網による通学圏の拡大や、周辺部からの人口流入、
        SNSで話し言葉と書き言葉の境目が薄れたことなどが要因として挙げられていますが、
        <strong>いずれも推定であって、証明された原因ではありません</strong>。
        周圏論そのものは「方言はなぜ生まれるのか」の記事で解説しています。
        <Link href="/blog/naze-hogen-umareru" className="mt-1 inline-flex min-h-[48px] items-center text-sm font-bold text-primary-text underline underline-offset-2">
          → 方言はなぜ生まれるのかの記事
        </Link>
      </Note>

      <H2 id="s5">過去の否定でも、地域が割れる</H2>
      <P>
        現在形だけでなく、過去の否定も地域差が大きい部分です。
        「行かなかった」に対して、
        西日本には<strong>「行かなんだ」</strong>という形があります。
        「〜なんだ」は近世の上方でよく使われた形で、
        いまも近畿・中国・四国などの年配層に残っています。
      </P>
      <ArticleTable
        caption="過去の否定の形と、使われる層（本文の説明をまとめたもの）"
        heads={["形", "どこで・誰が"]}
        rows={[
          ["行かなんだ", "近世の上方でよく使われた形。いまも近畿・中国・四国などの年配層に残る"],
          ["行かんかった", "若い世代で優勢になっている地域が多い"],
        ]}
      />
      <P>
        一方、若い世代では<strong>「行かんかった」</strong>が優勢になっている地域が多く、
        ここでも世代交代が進んでいます。
        同じ県内で、祖父母は「行かなんだ」、孫は「行かんかった」という状態は珍しくありません。
      </P>

      <H2 id="s6">そのほかの否定形</H2>
      <P>
        <strong>「〜ねぇ」（東北・関東）</strong>——「ない」の変化形。
        「行かねぇ」「知らねぇ」。乱暴な言い方というより、
        その地域ではふつうの形として使われてきました。
      </P>
      <P>
        <strong>「〜せん」（中部〜西日本の一部）</strong>——
        「行きゃせん」「知らせん」のように、
        「〜はせぬ」系の形が短くなったものが残っている地域があります。
      </P>
      <P>
        <strong>「〜ん」（九州）</strong>——九州は基本的に「ん」の領域です。
        ただし九州のなかでも文末の付き方は地域で大きく違います。くわしくは
        九州方言の記事
        へ。
      </P>
      <P>
        <Link href="/blog/kyushu-hogen-gradation" className="inline-flex min-h-[48px] items-center text-sm font-bold text-primary-text underline underline-offset-2">
          → 九州方言の記事
        </Link>
      </P>

      <ArticleTable
        caption="否定形の地域差の早見表（本文で取り上げた形。使われる範囲は目安で、世代や県内でも違う）"
        heads={["形", "おもな地域", "ひとこと"]}
        rows={[
          ["〜ない", "東日本を中心に広く", "標準語と同じ。「ぬ」より新しい形と説明される"],
          ["〜ねぇ", "東北・関東", "「ない」の変化形。ふつうの形として使われてきた"],
          ["〜ん", "西日本・九州", "「ぬ」から続く形とされる。九州は基本的に「ん」"],
          ["〜へん", "関西", "「〜はせぬ」が縮まったという説があるが、決着はしていない"],
          ["〜せん", "中部〜西日本の一部", "「行きゃせん」のように「〜はせぬ」系が短くなった形"],
          ["〜やん", "大阪の若年層。和歌山・三重・奈良南部の老年層", "周辺部にあった形が中心に入った、と説明される"],
        ]}
      />

      <H2 id="s7">まとめ：次にやること</H2>
      <P>
        否定形は、語彙のように「知っているかどうか」ではなく、
        <strong>体に染みついた文法</strong>です。
        だから引っ越しても最後まで残りやすく、
        逆に言えば、いちばん自分の出どころを言い当てられる部分でもあります。
      </P>
      <ul className="list-disc pl-6 mb-4 text-base leading-[1.95] space-y-2">
        <li>いちばん太い境目は、東の「ない」と西の「ん」。</li>
        <li>関西の「へん」は「〜はせぬ」が縮まったという説があるが、決着はしていない。</li>
        <li>壮年層では「ミーヒン」が優勢で、若年層には「ミヤン」が現れるなど、形は世代で動いている。</li>
      </ul>
      <P>
        そして、その否定形もまた動いています。
        「メーヘン」が「ミーヒン」になり、「ミヤン」が現れる。
        方言は保存された標本ではなく、
        いまも形を変えている生きた仕組みです。
      </P>
      <P>
        次にやることは、自分が「行かない」をどう言うかを、家族や友だちと言い比べてみることです。
        方言ラボの大阪弁変換に文を入れて、置き換わる語を見てみるのもひとつの手です。
      </P>
      <P>
        <Link href="/translate/kansai" className="inline-flex min-h-[48px] items-center text-sm font-bold text-primary-text underline underline-offset-2">
          → 大阪弁変換で「行かない」を置き換えてみる
        </Link>
      </P>

      <ShindanCta
        title="あなたの否定形は、どっち寄り？"
        body="「行かない」か「行かん」か。言葉づかい6問・性格4問の全10問で、全国35体のご当地キャラからあなたの相棒を判定します。"
      />

      <Sources
        items={[
          {
            label:
              "国立国語研究所『方言文法全国地図』（全国807地点・文法／表現法267項目の面接調査、1989〜2006年刊）",
            url: "https://www2.ninjal.ac.jp/past-publications/publication/catalogue/gaj_map/",
          },
          {
            label: "国立国語研究所『方言文法全国地図』PDF版ダウンロード（各図の地図・凡例を公開）",
            url: "https://www2.ninjal.ac.jp/hogen/dp/gaj-pdf/gaj-pdf_index.html",
          },
          {
            label:
              "ことば研究館（国立国語研究所）「研究成果の紹介：『方言文法全国地図』第4集 表現法編I」（否定表現16項目・全55面）",
            url: "https://kotoba.ninjal.ac.jp/mado/01/01-06/",
          },
          {
            label: "Weblio辞書「行かん」（博多弁辞典・博多弁推進会の見出し「いかん①」「いかん②」）2026年11月26日取得",
            url: "https://www.weblio.jp/content/行かん",
          },
          {
            label:
              "大修館書店 WEB国語教室「大阪のおっちゃんは『見やん』『来やん』て『言わへんねん』——大阪の若者の間で広がる否定の『〜ヤン』」（世代別使用率・周辺部からの流入）",
            url: "https://www.taishukan.co.jp/kokugo/media/blog/?act=detail&id=119",
          },
        ]}
      />
    </ArticleShell>
  );
}
