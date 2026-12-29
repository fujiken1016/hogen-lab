import type { Metadata } from "next";
import { ogMeta } from "@/lib/og";
import Link from "next/link";
import { ArticleShell, H2, H3, P, Note, Sources, ShindanCta, AmazonBooks } from "@/components/article";
import { getArticle } from "@/lib/articles";
import { CompactTable } from "@/components/ArticleBlocks";

const article = getArticle("higashi-nishi-kyoukai")!;

export const metadata: Metadata = {
  title: `${article.title} | 方言ラボ`,
  description: article.description,
  alternates: { canonical: "https://hogen.mainichi-lab.com/blog/higashi-nishi-kyoukai" },
  ...ogMeta({ title: `${article.title} | 方言ラボ`, description: article.description, path: "/blog/higashi-nishi-kyoukai", type: "article" }),
};

export default function Page() {
  return (
    <ArticleShell article={article}>
      <P>
        方言の話をしていると、かなりの確率で「東と西で違う」という話になります。
        うどんのつゆ、エスカレーターの立ち位置、そして言葉。
        このうち言葉の東西差だけは、研究者が全国を歩いて地図に落とし込んだ
        <strong>実測のデータ</strong>があります。
      </P>
      <P>
        その地図を眺めると、東西を分ける線がバラバラに散らばるのではなく、
        新潟県の糸魚川から静岡県の浜名湖へ抜けるあたりに束になって集まります。
        これが<strong>糸魚川‐浜名湖線</strong>と呼ばれるものです。
      </P>

      <Note title="先に結論です">
        言葉の東西差は、新潟県の糸魚川から静岡県の浜名湖へ抜けるあたりに、項目ごとの境目の線（等語線）が束になって集まります。これが糸魚川‐浜名湖線です。「いる／おる」「〜ない／〜ん」「〜だ／〜じゃ・〜や」などが東西で入れ替わります。ただしアクセントの境界はこの線と一致せず、線の引き方にも幅があるので、「どの1本が正解か」は決まっていません。
      </Note>

      <H2>そもそも「境界線」はどうやって引くのか</H2>
      <P>
        方言学では、ある言い方が使われる範囲と使われない範囲の境目に線を引きます。これを
        <strong>等語線（とうごせん）</strong>といいます。
        「いる」と「おる」の境目、「〜ない」と「〜ん」の境目、というふうに、項目ごとに1本ずつ引いていく。
      </P>
      <P>
        当然ながら、この線は項目ごとにバラバラの位置になります。ところが日本の場合、
        文法にかかわる等語線の多くが、中部地方のある一帯で重なります。
        線が1本だけあるのではなく、<strong>たくさんの線がそこに集まっている</strong>——
        だから「境界線」と呼ばれるわけです。
      </P>
      <Note title="この線の呼び名について">
        糸魚川‐浜名湖線は、東条操（とうじょう・みさお）が1927年にまとめた方言区画をはじめ、
        東西を分ける目安として長く使われてきました。
        ただし研究者によって重視する項目が違うため、線の引き方には幅があり、
        「どの1本が正解か」が決まっているわけではありません。
      </Note>

      <H2>東と西で入れ替わる、代表的な言い方</H2>
      <P>
        国立国語研究所の『日本言語地図』『方言文法全国地図』で扱われた項目のうち、
        東西で対立するものを並べてみます。左が東日本側、右が西日本側の代表的な形です。
      </P>
      <P>
        『日本言語地図』がいつ・どこで・どんな方法で集められたデータなのかは、<Link href="/blog/hogen-chizu-chousa" className="text-primary-text underline underline-offset-2">方言の地図は、どうやって作られたのか</Link>にまとめています。
      </P>

      <H3>① 存在の動詞：いる／おる</H3>
      <P>
        「誰かいる？」の「いる」が、西では「おる」になります。
        「おらん」「おるで」の形で耳にしたことがあるはずです。
        この対立はかなりきれいに東西で分かれ、東西差を説明するときの定番の例になっています。
      </P>

      <H3>② 打ち消し：〜ない／〜ん</H3>
      <P>
        「行かない」と「行かん」。西日本の「ん」は古い打ち消しの助動詞「ぬ」の流れをくむ形で、
        関西の「〜へん」もこの系統から発達したと説明されます。
        <strong>東の「ない」のほうが新しい</strong>という点は、方言のイメージを裏切るところです。
      </P>

      <H3>③ 断定：〜だ／〜じゃ・〜や</H3>
      <P>
        「そうだ」に対して「そうじゃ」「そうや」。
        西日本のなかでも「じゃ」は中国・四国・九州に、「や」は近畿に多いという内部差があります。
        つまり<strong>西日本もひとかたまりではありません</strong>。
      </P>

      <H3>④ 形容詞の連用形：高く／高う</H3>
      <P>
        「高くなる」が「高うなる（たこうなる）」に変わるウ音便は、西日本に広く見られます。
        「おはようございます」が全国共通なのは、
        京都で使われていたこのウ音便の形が、あいさつとして全国に広まったからだと説明されます。
        <strong>東日本の人も、朝だけは西日本の文法を使っている</strong>ことになります。
        M-1グランプリ2026で話題になった「あもうして」（報じられた意味は「甘くして」）と、この形の関係は、<Link href="/blog/amou-shite-kansai-ben-amai-u-onbin" className="text-primary-text underline underline-offset-2">「あもしてよ」「あもうして」の記事</Link>で見比べています。
      </P>

      <H3>⑤ 進行形：〜てる／〜とる</H3>
      <P>
        「やってる」と「やっとる」。
        西日本の一部では、これに加えて「〜よる（進行中）」と「〜とる（完了・結果）」を
        使い分ける地域があります。「雨が降りよる（今降っている最中）」と
        「雨が降っとる（降った結果、地面が濡れている）」の区別です。
        標準語より情報量が多い文法を持っている、と言えます。
      </P>

      <H3>5項目を1枚にまとめると</H3>
      <div className="overflow-x-auto my-5">
        <table className="w-full text-sm border-collapse">
          <caption className="text-left text-sm text-sub leading-relaxed pb-2">
            東西で入れ替わる言い方の早見表（本文の5項目。国立国語研究所の全国地図で扱われた項目の例）
          </caption>
          <thead>
            <tr className="border-b border-line text-left align-bottom">
              <th scope="col" className="py-2 pr-3 font-bold whitespace-nowrap">項目</th>
              <th scope="col" className="py-2 pr-3 font-bold">東日本側</th>
              <th scope="col" className="py-2 font-bold">西日本側</th>
            </tr>
          </thead>
          <tbody>
            {[
              ["存在の動詞", "いる", "おる（おらん・おるで）"],
              ["打ち消し", "〜ない", "〜ん（関西の〜へんも同系統とされる）"],
              ["断定", "〜だ", "〜じゃ（中国・四国・九州）／〜や（近畿）"],
              ["形容詞の連用形", "高く", "高う（たこう）"],
              ["進行", "〜てる", "〜とる（一部は〜よる／〜とるを使い分ける）"],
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

      <H2>アクセントの境界とは、位置がずれる</H2>
      <P>
        ここが面白いところです。文法の東西境界は糸魚川‐浜名湖線あたりに集まりますが、
        <strong>アクセントの境界はそれと一致しません</strong>。
        京阪式アクセントの範囲は近畿とその周辺に限られ、中国地方や九州の多くは東京式です。
      </P>
      <P>
        文法では「西」なのに、アクセントでは「東京と同じ」。
        そんな地域がふつうに存在します。方言を「東西」の2つに割り切れないのは、
        <strong>項目ごとに違う地図ができる</strong>からです。アクセントの分布については
        アクセントの日本地図の記事
        でくわしく扱っています。
      </P>
      <P>
        <Link href="/blog/hogen-accent-chizu" className="inline-flex min-h-[48px] items-center text-sm font-bold text-primary-text underline underline-offset-2">
          → アクセントの日本地図の記事
        </Link>
      </P>

      <H2>境界の県では、実際どうなっているのか</H2>
      <P>
        線の上に住んでいる人はどうしているのか、という疑問が出てきます。
        新潟・長野・静岡・岐阜あたりが該当しますが、実際に起きているのは
        <strong>「県のなかで割れる」</strong>ということです。
      </P>
      <P>
        新潟県糸魚川市は、市内で東西の特徴が入れ替わると言われる土地として有名です。
        静岡県も、西部（遠州）は名古屋方面と共通する特徴を持ち、
        東部（伊豆・駿河）は関東寄りになります。
        岐阜県も飛騨と美濃で様子が違います。
        愛知県の名古屋弁は、アクセントは東京式で文法は関西的と言われます。
        語尾を数えた結果は、<Link href="/blog/nagoya-ben-gaya-gane-namo" className="text-primary-text underline underline-offset-2">名古屋弁の記事</Link>にあります。
        新潟県の中の方言の分かれ方は、<Link href="/blog/niigata-ben-te-rate-suke" className="text-primary-text underline underline-offset-2">新潟弁の記事</Link>で扱っています。
      </P>
      <Note title="線ではなく「帯」">
        地図に引くと1本の線に見えますが、現地では
        東の特徴と西の特徴がまじり合う<strong>幅のある地帯</strong>が広がっています。
        村ごと・世代ごとに濃度が違うため、「この橋を渡ったら関西弁」というような
        きれいな切り替わりは起きません。
      </Note>

      <P>
        境目にある静岡県の言い回しと、西側の代表である関西の言い回しを並べて見たいときは、方言ラボの<Link href="/translate/shizuoka" className="text-primary-text underline underline-offset-2">静岡弁 変換</Link>と<Link href="/translate/kansai" className="text-primary-text underline underline-offset-2">大阪弁 変換</Link>に同じ標準語の文を入れて、置き換わり方を比べてみてください。
      </P>

      <H2>なぜ、そこに集まったのか</H2>
      <P>
        理由については、いくつかの説が挙げられます。
        よく言われるのは<strong>地形</strong>です。この一帯には北アルプスの山脈が走り、
        人の行き来が制限されてきました。言葉は人が運ぶものなので、
        人が通りにくい場所には境目ができやすい、という理屈です。
      </P>
      <P>
        もうひとつは<strong>歴史的な区分</strong>です。古代の東国・西国という意識、
        近世の藩の配置など、行政の区切りが人の交流の範囲をつくってきました。
        ただし、どの要因がどれくらい効いたのかを数字で示すのは難しく、
        <strong>「これが原因だ」と断定できる段階ではありません</strong>。
        方言が分かれる仕組みそのものについては
        方言はなぜ生まれるのかの記事
        にまとめています。
      </P>
      <P>
        <Link href="/blog/naze-hogen-umareru" className="inline-flex min-h-[48px] items-center text-sm font-bold text-primary-text underline underline-offset-2">
          → 方言はなぜ生まれるのかの記事
        </Link>
      </P>

      <H2>「〜している」の語も、辞典で引く</H2>
      <P>
        東西の境目で入れ替わる言い方に、「〜している」があります。西日本の語として辞典に載っている5語を並べました。
      </P>
      <CompactTable
        caption="「〜している」の語（2026年12月30日・方言ラボの辞典）"
        heads={["場面", "語（方言）", "辞典の語釈", "辞典の例文"]}
        rows={[
          ["完了・継続", "〜しとう（神戸弁）", "〜している（完了・継続）", "あの店の場所、知っとう？"],
          ["進行中", "〜よう（神戸弁）", "〜しつつある（進行中）", "外、雨降りようで。はよ帰ろ。"],
          ["進行", "〜ちょる（出雲弁）", "〜している（進行）", "なにしちょーかね？飯食っちょーとこだわ。"],
          ["完了・存続", "〜ちょる（山口弁）", "〜している（完了・存続。進行中は「〜よる」）", "外は雨が降っちょるよ。"],
          ["取ってある", "とっとっと（長崎弁）", "取ってある（確保している）", "この席、とっとっと？"],
        ]}
      />
      <P>
        <strong>つまずきやすい語：</strong>
        山口の「〜ちょる」は、語釈が「〜している（完了・存続。進行中は「〜よる」）」で、例文は「外は雨が降っちょるよ。」です。出雲の「〜ちょる」は語釈が「〜している（進行）」で、同じ形でも語釈の区分が違います。神戸は「〜しとう」が完了・継続、「〜よう」が進行中と分かれています。長崎の「とっとっと」は「取ってある（確保している）」で、例文は「この席、とっとっと？」です。
      </P>

      <H2>まとめ</H2>
      <P>
        糸魚川‐浜名湖線は、誰かが決めた行政の線ではなく、
        全国を歩いて集めたことばのデータが結果として描いた線です。
        「いる／おる」「ない／ん」「だ／や」——たった数項目でも、
        自分がどちら側の日本語を話しているかは、だいたい見当がつきます。
      </P>
      <P>
        そして境界の県に住む人ほど、「自分は標準語だと思っていた言い方が、実は西の形だった」
        という発見をしやすいはずです。線の上に立っているというのは、
        <strong>両方の日本語を持っている</strong>ということでもあります。
      </P>

      <AmazonBooks
        slot="AMAZON_HOGEN_HIGASHINISHI"
        lead="県境をまたぐ方言の分布を、全国の地図で眺めたい人に。"
        books={[
          { name: "方言の地図帳", meta: "佐藤亮一／講談社学術文庫", asin: "4065166799" },
        ]}
      />

      <ShindanCta
        title="あなたの日本語は、東と西のどちら寄り？"
        body="言葉づかい6問・性格4問の全10問。「いる／おる」のような選択から、あなたの言語感覚に近い土地のキャラを判定します。"
      />

      <Sources
        items={[
          {
            label: "国立国語研究所『日本言語地図』地図画像（全国約2,400地点の臨地調査にもとづく言語地図）",
            url: "https://mmsrv.ninjal.ac.jp/laj_map/",
          },
          {
            label: "国立国語研究所『方言文法全国地図』（全国807地点・文法事象267項目の調査）",
            url: "https://www2.ninjal.ac.jp/past-publications/publication/catalogue/gaj_map/",
          },
          {
            label: "岩手県立図書館 企画展示「おらほのことば」第2章 方言と方言研究（東条操の方言区画・等語線の解説）",
            url: "https://www.library.pref.iwate.jp/ex/oraho/oraho/hougen01.html",
          },
          {
            label: "ウィキペディア日本語版「方言区画論」（東条操『大日本方言地図・国語の方言区画』1927年ほかの整理）",
            url: "https://ja.wikipedia.org/wiki/%E6%96%B9%E8%A8%80%E5%8C%BA%E7%94%BB%E8%AB%96",
          },
          { label: "各方言形の意味・用法は各種国語辞典および方言辞典の記述による" },
        ]}
      />
    </ArticleShell>
  );
}
