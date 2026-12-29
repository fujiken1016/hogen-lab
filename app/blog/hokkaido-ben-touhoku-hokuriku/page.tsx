import FaqLd from "@/components/FaqLd";
import type { Metadata } from "next";
import { ogMeta } from "@/lib/og";
import Link from "next/link";
import { ArticleShell, H2, P, Note, Sources } from "@/components/article";
import { CompactTable } from "@/components/ArticleBlocks";
import { getArticle } from "@/lib/articles";
import { ArticleToc } from "@/components/ArticleToc";
import { BarFig } from "@/components/BarFig";

const article = getArticle("hokkaido-ben-touhoku-hokuriku")!;

export const metadata: Metadata = {
  title: `${article.title} | 方言ラボ`,
  description: article.description,
  alternates: { canonical: "https://hogen.mainichi-lab.com/blog/hokkaido-ben-touhoku-hokuriku" },
  ...ogMeta({ title: `${article.title} | 方言ラボ`, description: article.description, path: "/blog/hokkaido-ben-touhoku-hokuriku", type: "article", image: { path: "/og/blog-hokkaido-ben-touhoku-hokuriku.jpg", alt: "北海道弁は東北と北陸の言葉？" } }),
};

const LINK = "text-primary-text underline underline-offset-2";

// 辞典の北海道弁84語を、辞典の他の方言に同じ見出し語があるかで分けた結果（2026年11月23日・自社集計）
// 東北＝津軽弁・南部弁・秋田弁・仙台弁・山形弁・福島弁 ／ 北陸＝新潟弁・富山弁・金沢弁
const SHARE: [string, number][] = [
  ["東北の方言にも載っている語", 19],
  ["北陸の方言にも載っている語", 5],
  ["それ以外の方言だけに載っている語", 8],
  ["他の方言に載っていない語", 54],
];

// 辞典の例文84文の文末などを数えた結果（2026年11月23日・自社集計）
const ENDINGS: [string, number][] = [
  ["〜べ・〜べさ・〜べや・〜だべ", 13],
  ["〜かい", 6],
  ["〜っしょ", 4],
  ["なまら・なんま", 5],
];

// 変換ツールに入れた結果（2026年11月23日・方言ラボの変換ツールと同じ関数）
const TESTS: [string, string, string][] = [
  ["北海道弁→標準語", "このラーメン、なまらうまいべさ！", "このラーメン、すごくおいしいべさ！（「べさ」は残る）"],
  ["北海道弁→標準語", "したっけ、また明日ね〜。", "それじゃあ、また明日ね〜。"],
  ["北海道弁→標準語", "今朝はしばれるね〜、水道凍るんでないかい。", "今朝は凍えるほど寒いね〜、水道凍るんでないかい。"],
  ["北海道弁→標準語", "ポケットの中でボタン押ささってたわ。", "ポケットの中でボタン押ささってたわ。（変わらない）"],
  ["北海道弁→標準語", "今日は歩きすぎて、なんまこわいわ〜。", "今日は歩きすぎて、なんま疲れたわ〜。（「なんま」は残る）"],
  ["北海道弁→標準語", "いいっしょ", "いいっしょ（変わらない）"],
  ["標準語→北海道弁", "とても寒い", "なまら寒い"],
  ["標準語→北海道弁", "疲れた", "こわい"],
];

const FAQ: { q: string; a: string }[] = [
  {
    q: "北海道弁は、東北弁と同じですか？",
    a: "同じではありません。Wikipedia「北海道方言」は、北海道の方言を、渡島半島を中心とする海岸部方言（浜言葉を含む）と、それ以外の内陸部方言に分け、海岸部は東北の北奥羽方言の色が濃く、内陸部は共通語に近いと説明しています。",
  },
  {
    q: "「なまら」は、北海道の人が日常で使う言葉ですか？",
    a: "Wikipedia「北海道方言」は、最も有名な北海道方言でありながら、日常語として使う人は稀で、若年層が面白半分で使うケースがほとんどだと書いています。主に内陸部で使われ、函館周辺では「がっつ」「だで」など別の言い方があるとも書かれています。ただし、これは同記事の記述で、現在の使用実態の調査にもとづく数字は、この記事では確認できていません。",
  },
  {
    q: "変換ツールで「押ささる」が直らないのはなぜですか？",
    a: "「押ささる」は、意図せず押してしまった、という自発の言い方で、辞典に見出し語として載っています。ただし、「押ささってた」のように動詞の形が変わった文では、見出し語と同じ形ではないため、ツールは置き換えません。この記事の表にあるとおり、辞典の見出し語と同じ形の語だけが直ります。",
  },
];

export default function Page() {
  return (
    <ArticleShell article={article}>
      <FaqLd faq={FAQ} />
      <P>
        <strong>先に結論です。</strong>
        <strong>北海道弁の語のうち、辞典の中で東北の方言と重なるものは19語で、北陸の方言と重なる5語より多くなりました。ただし、半数を超える54語は、辞典の他のどの方言にも載っていません。</strong>
        北海道弁84語のうち、津軽弁・南部弁・秋田弁・仙台弁・山形弁・福島弁のどれかにも同じ見出し語がある語は19語、新潟弁・富山弁・金沢弁のどれかにもある語は5語（重複を除く）でした。
      </P>
      <P>
        この記事では、Wikipedia「北海道方言」が書く内陸部方言と海岸部方言の区分、入植者の出身の割合を整理したうえで、辞典の語を他の方言と照らして数えます。
        あわせて、「なまら」の使われ方、文末の「べ」「しょ」「かい」、変換ツールが直せない語尾も、実行結果で確かめました。
      </P>

      <ArticleToc items={[
        { id: "s1", label: "北海道の方言は2つに分かれる" },
        { id: "s2", label: "入植者の4割が東北、2割が北陸" },
        { id: "s3", label: "辞典の北海道弁84語を、他の方言と照らす" },
        { id: "s4", label: "出典を確認できたのは56語" },
        { id: "s5", label: "文末の「べ」「しょ」「かい」と「なまら」" },
        { id: "s6", label: "変換ツールに入れると、どう変わるか" },
        { id: "sx", label: "日常でよく使う語を、辞典で引く" },
        { id: "s7", label: "よくある質問" },
        { id: "s8", label: "まとめ" },
      ]} />

      <H2 id="s1">北海道の方言は2つに分かれる</H2>
      <P>
        Wikipedia「北海道方言」の「概要・区分」の節は、北海道方言を、渡島半島を含む沿岸部各地の海岸部方言と、それ以外の内陸部方言に分けています。
        海岸部方言のうち漁村で話される言葉を「浜言葉」と呼び、内陸部の人にも聞き取りにくいと書かれています。
      </P>
      <ul className="list-disc pl-6 mb-4 text-base leading-[1.95] space-y-2">
        <li>
          <strong>海岸部方言（浜言葉）</strong>：東北方言（特に北奥羽方言）の色が濃く、ズーズー弁の特徴をもちます。函館から東の下海岸の方言が、下北半島の方言を基盤にした函館弁です。
        </li>
        <li>
          <strong>内陸部方言</strong>：東北や北陸の方言を基盤にしながら、各地の入植者が互いに通じるように、共通語に近い形になった方言です。札幌などの道央は、方言が弱く標準語に近いと書かれています。
        </li>
      </ul>
      <P>
        つまり、「北海道弁」と一言で言っても、函館周辺の浜言葉と、札幌の言葉は別のものです。
        辞典の北海道弁は、「なまら」「めんこい」「しばれる」のような、全道的に知られた語が中心です。
        東北弁の特徴は、
        <Link href="/blog/tohoku-kansai-hakata" className={LINK}>東北弁・関西弁・博多弁を比べた記事</Link>
        にあります。
      </P>

      <H2 id="s2">入植者の4割が東北、2割が北陸</H2>
      <P>
        同じ節は、明治以降の入植について、入植者全体の4割が東北地方、2割が北陸地方の出身だったと書いています。
        内陸部では各地の方言が入り混じるなかで、互いに通じる言葉が求められ、東北や北陸の方言を基盤に内陸部方言ができた、という説明です。
        また、北前船で北陸や上方と結ばれた歴史から、語彙には北陸方言や近畿方言の影響もあるとされています。
      </P>
      <P>
        4割・2割という数字の出典は、同記事の中では確認できませんでした。
        この記事では、「Wikipedia がそう書いている」という範囲で使います。
        北海道の地名の由来は別で、アイヌ語に漢字を当てたものが多いことを、
        <Link href="/blog/ainugo-chimei" className={LINK}>北海道の「〜内」「〜別」の記事</Link>
        に書きました。
      </P>

      <H2 id="s3">辞典の北海道弁84語を、他の方言と照らす</H2>
      <P>
        「東北と北陸の言葉が基盤」という説明を、辞典のデータで確かめました。
        方言ラボの辞典には、35の方言が載っています。
        北海道弁84語それぞれについて、他の方言に同じ見出し語があるかを調べました（ひらがな・カタカナの違いは同じ語として数えました）。
      </P>

      <BarFig
        max={54}
        unit="語"
        ariaLabel="辞典の北海道弁84語のうち、東北の方言にも載る語は19語、北陸の方言にも載る語は5語、それ以外の方言だけに載る語は8語、他の方言に載らない語は54語"
        caption="図：辞典の北海道弁84語と、他の方言の見出し語の重なり（2026年11月23日・自社集計。東北と北陸の両方に載る2語は両方に数えた）"
        items={SHARE.map(([l, n]) => ({ label: l, value: n, dim: n < 10 }))}
      />

      <P>
        東北の方言にも載る19語は、「なげる」「しばれる」「めんこい」「けっぱる」「おだつ」などです。
        「なげる」は津軽弁・南部弁・秋田弁に、「しばれる」は津軽弁・南部弁に、「めんこい」は南部弁・仙台弁に、同じ語が載っています。
      </P>
      <P>
        北陸にも載る語は5語（「はんかくさい」「よしかかる」「こわす」「しゃっこい」「あめる」）で、東北より少数でした。
        <strong>向きは、「東北が4割、北陸が2割」という入植者の割合と同じです。</strong>ただし、辞典が収録している方言は東北が6方言、北陸が3方言で、収録数の差も含んでいます。
      </P>
      <P>
        ただし、ここから「この語は東北から来た」とは言えません。
        辞典に収録されていない地域の方言にも同じ語がある可能性があり、載っているかどうかは、辞典の収録範囲に左右されます。
        <strong>数えられたのは「辞典の中での重なり」だけで、語の由来ではありません。</strong>
        たとえば「わや」は、名古屋弁・神戸弁・山口弁にも載っていて、西の方言と重なる語です。
        「こわい」（疲れた）は、南部弁・仙台弁・山形弁・福島弁・茨城弁・信州弁・山口弁にも載っています。
        同じ意味の使われ方は、
        <Link href="/blog/fukushima-kowai-tsukareta" className={LINK}>福島弁の「こわい」を扱った記事</Link>
        で詳しく書きました。
        東北の方言との重なりは、<Link href="/blog/ibaraki-ben-tohoku-kanto" className={LINK}>茨城弁</Link>・<Link href="/blog/sendai-ben-ccha-dakara" className={LINK}>仙台弁</Link>・<Link href="/blog/niigata-ben-te-rate-suke" className={LINK}>新潟弁</Link>でも数えています。
      </P>
      <P>
        一方、半数を超える54語は、辞典の他のどの方言にも載っていません。
        「なまら」「したっけ」「ざんぎ」「ゴミステーション」「どさんこ」のように、北海道で使われる語として知られた言葉が含まれます。
        <strong>北海道弁の特徴は、東北・北陸と重なる語よりも、重ならない語のほうに多く出ている</strong>と読めます。
      </P>

      <H2 id="s4">出典を確認できたのは56語</H2>
      <P>
        辞典の北海道弁84語のうち、出典つきの出典照合の記録に載っているのは57語です（2026年11月23日の集計）。
        このうち56語は出典で語と語釈を確認できた（出典に合わせて直した2語を含む）語で、1語（「あずる」）は出典に届いていません。
      </P>
      <P>
        56語の出典は、Wikipedia「北海道方言」が48語、橋本邦彦「椴法華の方言語彙について」（『北海道言語文化研究』No.9・2011）が6語、方言の地域分布をまとめたJLectが1語、北海道立総合研究機構 林産試験場の樹種紹介が1語です。
      </P>
      <P>
        「あずる」（手こずる、苦労する）は、Wikipedia「北海道方言」に見出しがなく、確認できませんでした。
        同じ記事には「あずましい」（居心地がいい）が載っているので、混同の可能性があります。
        出典照合の記録に載っていない27語は、この記事では出典を確かめていません。
      </P>

      <H2 id="s5">文末の「べ」「しょ」「かい」と「なまら」</H2>
      <P>
        Wikipedia「北海道方言」の文法の節は、代表的な文末表現として、「〜（っ）しょ」（でしょう）、「〜べ」「〜だべ」（推量・勧誘）、「〜べさ」「〜べや」、「〜かい」（疑問・ソフトな断定）を挙げています。
        同記事は、「（だ）べさ」は主に女性、「（だ）べや」は主に男性が使い、「べや」は荒々しい印象を与える、と書いています。
        辞典の例文84文を数えると、次のようになりました。
      </P>

      <BarFig
        max={14}
        unit="文"
        ariaLabel="辞典の北海道弁の例文84文の文末などの数。べ系13文、かい6文、っしょ4文、なまら・なんま5文"
        caption="図：辞典の北海道弁84文に出る文末の形（2026年11月23日・自社集計）"
        items={ENDINGS.map(([l, n]) => ({ label: l, value: n, dim: n < 7 }))}
      />

      <P>
        <strong>「べ」系は13文</strong>で、全体の約15%です。
        「〜べさ」が5文、「〜べや」が2文、「〜だべ」が2文、「〜べ」が4文です。
        「〜っしょ」は4文、「〜かい」は6文でした。
        例は「このラーメン、なまらうまいべさ！」「水道凍るんでないかい」「なんもなんも、気にしないでいいっしょ」です。
      </P>
      <P>
        「なまら」（なんま）は5文に出ます。
        Wikipedia「北海道方言」は、「なまら」について、日常語として使う人は稀で、若年層が面白半分で使うケースがほとんどだと書いています。
      </P>
      <P>
        2010年代に入って、プロ野球選手が使ったり、土産物の商品名に使われたりして、復権しつつあるという記述もあります。
        由来については、同記事は新潟弁が元だと書いていますが、出典は確かめられていません。
        辞典の例文が5文あることは、<strong>日常の使用率を示すものではありません。</strong>
      </P>
      <P>
        もう1つ、Wikipedia は、北海道では尊敬・謙譲の方言が用いられず、敬語の場面では共通語の敬語を使うと書いています。
        京都の「はる」のような、方言の敬語がある地域との違いは、
        <Link href="/blog/kyoto-kotoba-dosu-haru" className={LINK}>京言葉の「どす」「はる」の記事</Link>
        で数えました。
      </P>

      <H2 id="s6">変換ツールに入れると、どう変わるか</H2>
      <P>
        ここまでの語や文を、方言ラボの
        <Link href="/translate/hokkaido" className={LINK}>北海道弁変換</Link>
        に入れました（2026年11月23日・ツールと同じ関数で実行）。
      </P>

      <figure className="overflow-x-auto my-5">
        <table className="w-full text-sm border-collapse max-md:block">
          <caption className="text-left text-sm text-sub leading-relaxed pb-2 max-md:block">
            入れた文と、変換ツールの出力（2026年11月23日・方言ラボ自社実測）
          </caption>
          <thead className="max-md:sr-only">
            <tr className="border-b border-line text-left align-bottom">
              <th scope="col" className="py-2 pr-3 font-bold">向き</th>
              <th scope="col" className="py-2 pr-3 font-bold">入れた文</th>
              <th scope="col" className="py-2 font-bold">出力</th>
            </tr>
          </thead>
          <tbody className="max-md:block">
            {TESTS.map(([d, i, o]) => (
              <tr key={d + i} className="border-b border-line align-top max-md:block max-md:py-2">
                <td data-l="向き" className="py-2 pr-3 max-md:block max-md:pr-0 max-md:py-0.5 max-md:font-bold max-md:whitespace-normal">{d}</td>
                <td data-l="入れた文" className="py-2 pr-3 max-md:block max-md:pr-0 max-md:py-0.5 max-md:before:block max-md:before:text-[13px] max-md:before:text-sub max-md:before:content-[attr(data-l)]">{i}</td>
                <td data-l="出力" className="py-2 max-md:block max-md:pr-0 max-md:py-0.5 max-md:before:block max-md:before:text-[13px] max-md:before:text-sub max-md:before:content-[attr(data-l)]">{o}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </figure>

      <P>
        「なまらうまい」は「すごくおいしい」に、「したっけ」は「それじゃあ」に、「しばれる」は「凍えるほど寒い」に直ります。
        一方、<strong>文末の「べさ」「しょ」と、動詞の活用した形（「押ささってた」）は直りません。</strong>
      </P>
      <P>
        「なんまこわい」は、「こわい」だけが「疲れた」になり、「なんま」が残りました。
        標準語から北海道弁へ入れた「疲れた」は「こわい」になります。
        辞典の語釈どおりですが、道外の人が「こわい」と読むと、「怖い」の意味に取り違えやすい語です。
      </P>
      <P>
        この限界は、
        <Link href="/blog/hogen-henkan-kawaranai" className={LINK}>方言変換で文が変わらない理由を420通りで数えた記事</Link>
        にまとめています。
        「おだつ」（調子に乗る）のように、地域をまたいで使われる語は、
        <Link href="/blog/chousi-ni-noru-hogen" className={LINK}>「調子に乗る」の方言を全国で並べた記事</Link>
        で見られます。
      </P>

      <H2 id="sx">日常でよく使う語を、辞典で引く</H2>
      <P>
        「なまら」だけでなく、別れ際・気にしないで・大変だ、といった日常の言い方を、辞典から7語だけ並べました。
        （2026年12月26日・方言ラボの辞典）
      </P>
      <CompactTable
        caption="北海道弁の日常語と、辞典の語釈・例文（2026年12月26日・方言ラボの辞典）"
        heads={["場面", "語", "辞典の語釈", "辞典の例文"]}
        rows={[
          ["とても", "なまら", "とても、すごく", "このラーメン、なまらうまいべさ！"],
          ["じゃあね", "したっけ", "それじゃあ・じゃあね", "したっけ、また明日ね〜。"],
          ["気にしないで", "なんも", "いいえ、気にしないで", "なんもなんも、気にしないでいいっしょ"],
          ["寒い", "しばれる", "凍えるほど寒い", "今朝はしばれるね〜、水道凍るんでないかい。"],
          ["かわいい", "めんこい", "かわいい", "この子犬、なまらめんこいべさ"],
          ["どうしたの", "なした", "どうしたの", "なした？顔色悪いんでないかい。"],
          ["大変だ", "ゆるくない", "大変だ、楽ではない", "毎朝の雪かきはゆるくないわ"],
        ]}
      />
      <P>
        <strong>つまずきやすい語：</strong>
        「はく」は、辞典の語釈が「手袋を身につける」で、例文は「しばれるから手袋はいて行きなさい」です。靴や靴下の話とは限りません。「なんも」は「何も」ではなく「いいえ、気にしないで」です。「なして」（どうして・なぜ）と「なした」（どうしたの）は一字違いで、聞き返す形が変わります。
      </P>
      <P>
        ここにない語は、
        <Link href="/translate/hokkaido" className={LINK}>北海道弁の変換ツール</Link>
        に標準語を入れると、辞典にある言い方で出ます。
      </P>

      <H2 id="s7">よくある質問</H2>
      {FAQ.map((f) => (
        <div key={f.q} className="mb-4">
          <h3 className="text-lg font-bold mb-1.5">{f.q}</h3>
          <P>{f.a}</P>
        </div>
      ))}

      <H2 id="s8">まとめ：次にやること</H2>
      <P>
        北海道の方言は、東北の色が濃い海岸部（浜言葉）と、共通語に近い内陸部に分かれます。
        辞典の北海道弁84語のうち、東北の方言にも載る語は19語、北陸は5語でした（辞典の収録方言は東北6、北陸3）。
        一方で54語は他のどの方言にも載らず、北海道らしさはそちらに多く出ています。
        変換ツールは、語は直しますが、文末の「べさ」「しょ」や活用した形は直しません。
      </P>
      <P>
        次にやることは、気になる語を言葉一覧で引いて、例文の文末も一緒に読むことです。
      </P>
      <P>
        <Link href="/translate/hokkaido" className="inline-flex min-h-[48px] items-center text-sm font-bold text-primary-text underline underline-offset-2">
          → 北海道弁変換と、言葉一覧（意味・例文つき）
        </Link>
      </P>
      <P>
        <Link href="/quiz/hokkaido" className="inline-flex min-h-[48px] items-center text-sm font-bold text-primary-text underline underline-offset-2">
          → 北海道弁検定
        </Link>
      </P>

      <ul className="list-disc pl-6 mb-4 text-base leading-[1.95] space-y-2">
        <li>北陸の富山弁の文末は、<Link href="/blog/toyama-ben-cha-nene-bayaku" className="text-primary-text underline underline-offset-2">富山弁の「ちゃ」を数えた記事</Link>で読めます。</li>
      </ul>
      <P>
        北海道の「わや」は<Link href="/blog/mechakucha-hogen-waya-gocha-bayaku" className="text-primary-text underline underline-offset-2">「めちゃくちゃ」の方言の記事</Link>で、「なして」は<Link href="/blog/doushite-naze-hogen-nashite-naigote-nandeyanen" className="text-primary-text underline underline-offset-2">「どうして」「なぜ」の方言の記事</Link>で、「おだつ」は<Link href="/blog/fuzakeru-hogen-ichibiru-hotaeru-chibakeru" className="text-primary-text underline underline-offset-2">「ふざける」の方言の記事</Link>で、ほかの方言と並べています。
      </P>


      <P>
        北海道弁の「やむ」（痛む）は、<Link href="/blog/itai-hogen-hashiru-yameru-nigaru" className="text-primary-text underline underline-offset-2">「痛い」の方言の記事</Link>で、新潟・富山の「やめる」と並べています。
      </P>

      <P>
        北海道弁の「ちゃんこい」（小さい）と「こまい」（細かい）は、<Link href="/blog/ookii-chiisai-hogen-zunee-ikai-koma" className="text-primary-text underline underline-offset-2">大きい・小さいの方言の記事</Link>で、他の方言の語と並べています。
      </P>

      <P>
        北海道弁の「しゃっこい」（冷たい）は<Link href="/blog/tsumetai-hogen-shakkoi-hyakkoi-hiyakoi" className="text-primary-text underline underline-offset-2">冷たいの方言の記事</Link>、「やむ」（病気になる）は<Link href="/blog/guai-warui-hogen-anbe-guts-nou" className="text-primary-text underline underline-offset-2">具合の方言の記事</Link>で、他の方言の語と並べています。
      </P>

      <Note title="確かめたこと、確かめられていないこと">
        <ul className="list-disc pl-5 space-y-1.5">
          <li>
            確かめたこと：Wikipedia「北海道方言」の本文を2026年11月23日に取得し、概要・区分、文法の文末表現、敬語、「なまら」の記述を読みました。辞典の他方言との重なりの集計、例文の文末の集計、変換ツールの出力は、同日の自社集計・自社実行です。
          </li>
          <li>
            確かめたこと：出典照合の記録（北海道弁57語）の出典の内訳。橋本邦彦の論文などの記載は、出典照合の記録に残る照合結果によるもので、今回あらためて原本を開いてはいません。
          </li>
          <li>
            確かめられていないこと：入植者の「4割が東北、2割が北陸」の出典、「なまら」の現在の使用率と由来、辞典に載っていない方言での語の分布、辞典の北海道弁27語の出典。重なりの数は、語の由来を示すものではありません。
          </li>
        </ul>
        そのため、これらを「この語は東北から来た」と断定する形では書いていません。
      </Note>

      <P>
        北海道弁の「もちょこい」を含む、「くすぐったい」の方言は、
        <Link href="/blog/kusuguttai-hogen-kosobai-kochoba" className="text-primary-text underline underline-offset-2">「くすぐったい」の方言を辞典20語で数えた記事</Link>
        で読めます。
      </P>

      <P>
        北海道弁の「したっけ」は、
        <Link href="/blog/jaane-hogen-hona-shitakke-aba" className="text-primary-text underline underline-offset-2">「じゃあね」の言い方を35方言で数えた記事</Link>
        で読めます。
      </P>

      <P>
        「しばれる」など北の「寒い」の言い方は、
        <Link href="/blog/samui-hogen-shibareru-sabui-hiisan" className="text-primary-text underline underline-offset-2">「寒い」の方言</Link>で35方言と並べて数えています。
      </P>

      <Sources
        items={[
          {
            label: "Wikipedia「北海道方言」概要・区分、文法（代表的な文末表現・敬語）、語彙・単語（なまら）の節 2026年11月23日取得",
            url: "https://ja.wikipedia.org/wiki/北海道方言",
          },
          {
            label: "橋本邦彦「椴法華の方言語彙について」『北海道言語文化研究』No.9（北海道言語研究会・2011）pp.115-124（出典照合の記録）",
            url: "https://u.muroran-it.ac.jp/hlc/2011/08Hashimoto.pdf",
          },
          {
            label: "北海道立総合研究機構 林産試験場『林産試だより』樹種紹介「イチイ」（同記録の記録）",
            url: "https://www.hro.or.jp/upload/49980/1080604.pdf",
          },
          {
            label: "方言ラボ 北海道弁変換ツールの実行結果・辞典の集計（2026年11月23日・自社実測）",
            url: "https://hogen.mainichi-lab.com/translate/hokkaido",
          },
        ]}
      />
    </ArticleShell>
  );
}
