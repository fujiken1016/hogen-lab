import type { Metadata } from "next";
import { ogMeta } from "@/lib/og";
import Link from "next/link";
import { ArticleShell, H2, H3, P, Note, Sources, ShindanCta, AmazonBooks } from "@/components/article";
import { getArticle } from "@/lib/articles";

const article = getArticle("hogen-chizu-chousa")!;

export const metadata: Metadata = {
  title: `${article.title} | 方言ラボ`,
  description: article.description,
  alternates: { canonical: "https://hogen.mainichi-lab.com/blog/hogen-chizu-chousa" },
  ...ogMeta({ title: `${article.title} | 方言ラボ`, description: article.description, path: "/blog/hogen-chizu-chousa", type: "article" }),
};

export default function Page() {
  return (
    <ArticleShell article={article}>
      <P>
        SNSでときどき「◯◯の言い方 全国分布図」のような画像が回ってきます。
        色分けされた日本地図を見て「うちの県、これ違うんだけど」と思った経験、
        たぶん誰にでもあるはずです。
      </P>
      <P>
        あの手の地図の多くは、もとをたどると
        <strong>国立国語研究所の全国調査</strong>に行き着きます。
        そして、その調査がいつ・誰に・どうやって行われたのかを知ると、
        「違うんだけど」と感じる理由まで分かるようになります。
      </P>

      <Note title="先に結論です">
        方言の分布図の多くは、国立国語研究所の全国調査にたどり着きます。『日本言語地図』は1957〜1965年に全国約2,400地点で行った臨地調査（主に語彙）、『方言文法全国地図』は全国807地点・文法267項目の調査です。対象者の条件（1903年以前に生まれた、その土地から動いていない人など）を知ると、「うちの県、これ違うんだけど」と感じる理由が見えてきます。
      </Note>

      <H2>『日本言語地図』——全国約2,400地点を歩いた調査</H2>
      <P>
        方言分布図の代表格が『日本言語地図』（Linguistic Atlas of Japan）です。
        <strong>1957年から1965年にかけて、全国約2,400地点で行われた臨地調査</strong>をもとに、
        1966年から1974年にかけて全6集が刊行されました。
      </P>
      <P>
        扱われたのは主に語彙です。
        「かまきり」「じゃがいも」「たんぽぽ」といった身近な語について、
        どの地域でどんな語形が使われているかを1項目1枚の地図に落としていきます。
        たとえば「かまきり」だけで全国に驚くほど多くの呼び名があり、
        その分布が一目で分かる——というのが言語地図の威力です。
        身近な物でも呼び名は分かれます。ばんそうこう・今川焼き・ものもらいの分布は、
        <Link href="/blog/yobina-chiiki-sa" className="text-primary-text underline underline-offset-2">呼び名が地域で変わるもの図鑑</Link>
        にまとめました。
      </P>
      <Note title="「臨地調査」の意味">
        アンケートを郵送したのではありません。
        調査員が各地に出向き、対象者と対面して質問し、
        <strong>発音を聞き取って記録した</strong>調査です。
        2,400地点を人力でまわるという規模を思うと、
        いま私たちが気軽に眺めている分布図の重みが少し変わります。
      </Note>

      <H2>『方言文法全国地図』——文法の地図</H2>
      <P>
        語彙の次は文法です。
        『方言文法全国地図』（Grammar Atlas of Japanese Dialects）は、
        <strong>全国807地点で、文法に関する267項目</strong>を調査したものです。
        1989年から2006年にかけて、全6集が刊行されました。
      </P>
      <P>
        「行かない／行かん」のような打ち消しの形、
        敬語の使い方、「〜ている／〜とる」の使い分けなど、
        語彙より見えにくい部分の地域差が、ここで初めて全国規模で可視化されました。
        東西の境界線の話も、敬語の分布の話も、この地図が土台になっています。
        くわしくは
        東西境界線の記事
        と
        敬語の地域差の記事
        で扱っています。
      </P>
      <P>
        <Link href="/blog/higashi-nishi-kyoukai" className="inline-flex min-h-[48px] items-center text-sm font-bold text-primary-text underline underline-offset-2">
          → 東西境界線の記事
        </Link>
      </P>
      <P>
        <Link href="/blog/hogen-keigo-chiiki" className="inline-flex min-h-[48px] items-center text-sm font-bold text-primary-text underline underline-offset-2">
          → 敬語の地域差の記事
        </Link>
      </P>

      <div className="overflow-x-auto my-5">
        <table className="w-full text-sm border-collapse">
          <caption className="text-left text-sm text-sub leading-relaxed pb-2">
            2つの全国調査を並べると（国立国語研究所の公開情報による。「—」はこの記事で確認していない項目）
          </caption>
          <thead>
            <tr className="border-b border-line text-left align-bottom">
              <th scope="col" className="py-2 pr-3 font-bold whitespace-nowrap">項目</th>
              <th scope="col" className="py-2 pr-3 font-bold">『日本言語地図』</th>
              <th scope="col" className="py-2 font-bold">『方言文法全国地図』</th>
            </tr>
          </thead>
          <tbody>
            {[
              ["調べたもの", "主に語彙（全300図）", "文法・表現法（267項目）"],
              ["地点数", "全国約2,400地点", "全国807地点"],
              ["調査", "1957〜1965年（概要ページは1964年まで）", "—"],
              ["刊行", "1966〜1974年（全6集）", "1989〜2006年（全6集）"],
              ["話者", "1903年以前生まれ・各地点1名の男性（概要ページ）", "—"],
            ].map(([c0, c1, c2]) => (
              <tr key={c0} className="border-b border-line align-top">
                <td className="py-2 pr-3 whitespace-nowrap font-bold">{c0}</td>
                <td className="py-2 pr-3 break-words">{c1}</td>
                <td className="py-2 break-words">{c2}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <H2>誰に聞いたのか——ここが最重要</H2>
      <P>
        分布図を読むときにいちばん大事なのが、調査対象者の条件です。
        この種の全国調査では、
        <strong>その土地で生まれ育ち、長く離れたことのない高年層の男性</strong>を
        中心に対象者を選ぶのが原則でした。
      </P>

      <H3>なぜ高年層だったのか</H3>
      <P>
        目的が<strong>「古い方言の姿を記録すること」</strong>だったからです。
        若い世代は共通語の影響を強く受けているため、
        伝統的な方言を調べたいなら、いちばん古い層に聞くのが合理的でした。
      </P>

      <H3>その結果、何が起きるか</H3>
      <P>
        『日本言語地図』の話者は、国立国語研究所の概要ページによると<strong>1903年（明治36年）以前に生まれた各地点1名の男性</strong>です。
        ことば研究館の解説では、調査時点で65歳以上で、その場所から移動していない人から聞き取った、と説明されています。
        つまりあの地図が写しているのは、
        <strong>100年以上前に身についた言葉</strong>ということになります。
      </P>
      <P>
        だから「うちの県、これ違うんだけど」は、当然なのです。
        地図が間違っているのではなく、
        <strong>地図が写した時点と、いまの自分がずれている</strong>。
        分布図は現在のスナップショットではなく、過去の記録です。
      </P>
      <Note title="男性中心だった点について">
        当時の調査設計には、対象者を男性に偏らせるなど、
        いまの基準では検討の余地がある条件も含まれていました。
        限られた予算と人員のなかで比較可能な条件を揃える必要があった、
        という事情はありますが、
        <strong>データの偏りとして意識しておくべき点</strong>です。
      </Note>

      <H2>同じ町を、半世紀以上追いかけた調査もある</H2>
      <P>
        分布を横に広く見るのが言語地図なら、
        同じ場所を縦に長く見る調査もあります。
        代表例が<strong>山形県鶴岡市の共通語化調査</strong>です。
      </P>
      <P>
        国立国語研究所と統計数理研究所は、
        1950年から鶴岡市で言語調査を行い、その後もおよそ20年おきに同じ調査を繰り返してきました。
        岡崎（愛知）や富良野（北海道）でも同様の追跡調査が行われています。
      </P>
      <P>
        こうした調査があると、
        「方言が減った」という印象論を<strong>数字で確かめられる</strong>ようになります。
        同じ質問を同じ町で何十年もぶつけ続けるという、
        地味さの極みのような作業が、方言研究の背骨になっています。
      </P>

      <H2>いまの調査は、どう変わったか</H2>
      <P>
        近年は、ウェブアンケートやSNSの書き込みを使った言語調査も行われるようになりました。
        短時間で大量のデータを集められるうえ、
        <strong>若い世代の言葉をとらえやすい</strong>という利点があります。
      </P>
      <P>
        一方で弱点もあります。回答者がネットを使う層に偏ること、
        「その土地で生まれ育ったか」を確認しにくいこと、
        書き言葉と話し言葉がまざってしまうこと。
        <strong>スピードと引き換えに、条件の厳密さは下がります</strong>。
        歩いて集めた古いデータと、大量に集まる新しいデータは、
        どちらが優れているというより、得意な問いが違うと考えるのが妥当です。
      </P>

      <H2>分布図を見るときの、3つのチェックポイント</H2>
      <P>
        <strong>① いつの調査か。</strong>
        半世紀前のデータを「いまの分布」として紹介している記事は珍しくありません。
        出典と調査年を確認すると、印象がかなり変わります。
      </P>
      <P>
        <strong>② 誰に聞いたか。</strong>
        高年層に聞いた地図なのか、若年層に聞いた地図なのか。
        同じ項目でも、世代を変えると別の地図ができます。
      </P>
      <P>
        <strong>③ 県単位で塗られていないか。</strong>
        方言の境目は県境と一致しません。
        県ごとにベタ塗りされた地図は分かりやすい代わりに、
        <strong>県内の差を消してしまっています</strong>。
      </P>

      <H2>まとめ</H2>
      <P>
        方言の地図は、誰かの思いつきで色を塗ったものではなく、
        全国を歩いて集めた回答の集積です。
        そこには調査年・対象者・質問文という条件が必ず付いていて、
        条件を知って読むと、地図はぐっと正確に使えるようになります。
      </P>
      <P>
        国立国語研究所は『日本言語地図』の地図画像や
        『方言文法全国地図』のPDFを公開しています。
        自分の地元の項目を1つ探してみると、
        祖父母の世代がどんな言い方をしていたかが、そのまま見つかるはずです。
      </P>

      <P>
        地図で目に留まった地域の言い回しを、実際の文で見てみたいときは、方言ラボの<Link href="/translate" className="text-primary-text underline underline-offset-2">方言変換の一覧</Link>から地域を選んで、標準語の文を入れてみてください。
      </P>

      <AmazonBooks
        slot="AMAZON_HOGEN_CHIZU"
        lead="方言の分布を地図で見たい人、方言の調べ方の基本を押さえたい人には、次の2冊が手に取りやすい入門です。"
        books={[
          { name: "方言の地図帳", meta: "佐藤亮一／講談社学術文庫", asin: "4065166799" },
          { name: "方言学入門", meta: "木部暢子ほか編著／三省堂", asin: "4385363935" },
        ]}
      />

      <ShindanCta
        title="いまのあなたの言葉は、どの土地寄り？"
        body="言葉づかい6問・性格4問の全10問。全国35体のご当地キャラから、あなたの言語感覚に近い相棒を判定します。"
      />

      <Sources
        items={[
          {
            label: "国立国語研究所「日本言語地図(1966-1974年)」概要ページ（調査は1957〜1964年・全国2,400地点・1903年以前生まれの各地点1名の男性。ことば研究館の解説は調査年を1957〜1965年、話者を調査時点で65歳以上と表記しており、年の書き方が資料で分かれる）",
            url: "https://www2.ninjal.ac.jp/hogen/outline/laj/laj_index.html",
          },
          {
            label: "国立国語研究所『日本言語地図』（1957〜1965年に全国約2,400地点で実施した臨地調査、1966〜1974年刊）",
            url: "https://www2.ninjal.ac.jp/past-publications/publication/catalogue/laj_map/",
          },
          {
            label: "国立国語研究所『日本言語地図』地図画像（公開データ）",
            url: "https://mmsrv.ninjal.ac.jp/laj_map/",
          },
          {
            label: "国立国語研究所『方言文法全国地図』（全国807地点・文法事象267項目）",
            url: "https://www2.ninjal.ac.jp/past-publications/publication/catalogue/gaj_map/",
          },
          {
            label: "国立国語研究所「日本語の大規模経年調査に関する総合的研究」（鶴岡・岡崎・富良野の経年調査）",
            url: "https://www.ninjal.ac.jp/research/cr-project/project/a/longitudinal/",
          },
          {
            label: "ことば研究館（国立国語研究所）刊行物紹介『日本言語地図』第1集〜第6集",
            url: "https://kotoba.ninjal.ac.jp/digest/06/d-06-06/",
          },
        ]}
      />
    </ArticleShell>
  );
}
