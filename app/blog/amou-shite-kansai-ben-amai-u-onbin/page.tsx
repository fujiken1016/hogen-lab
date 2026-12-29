import FaqLd from "@/components/FaqLd";
import type { Metadata } from "next";
import { ogMeta } from "@/lib/og";
import Link from "next/link";
import { ArticleShell, H2, P, Note, Sources } from "@/components/article";
import { getArticle } from "@/lib/articles";
import { ArticleToc } from "@/components/ArticleToc";
import { BarFig } from "@/components/BarFig";
import { CompactTable, BigNums, SentenceList } from "@/components/ArticleBlocks";

const article = getArticle("amou-shite-kansai-ben-amai-u-onbin")!;

export const metadata: Metadata = {
  title: `${article.title} | 方言ラボ`,
  description: article.description,
  alternates: { canonical: "https://hogen.mainichi-lab.com/blog/amou-shite-kansai-ben-amai-u-onbin" },
  ...ogMeta({ title: `${article.title} | 方言ラボ`, description: article.description, path: "/blog/amou-shite-kansai-ben-amai-u-onbin", type: "article", image: { path: "/og/blog-amou-shite-kansai-ben-amai-u-onbin.jpg", alt: "あもうして＝甘くして。ウ音便の話" } }),
};

const LINK = "text-primary-text underline underline-offset-2";

const FAQ: { q: string; a: string }[] = [{"q": "「あもしてよ」「あもうして」は、どういう意味ですか？", "a": "「甘くして」の意味と報じられています。M-1グランプリ2026の決勝（2026年12月20日）を伝えた Lmaga.jp は、「あもうする」を「甘くする」の方言と書きました。出演者が兵庫県出身であることから「察せられる」という書き方で、辞書や調査で確かめた記述ではありません。"},
  {"q": "「あもしてよ」と「あもうして」は、同じ言い方ですか？", "a": "ネタ中の発言として報じられたのは「あもしてくれるね？」「あもしよう」「あもしてよ」です。「あもうする」は記事の説明の表記、「あもうしてる」は審査員のかまいたち山内さんの発言でした。「う」の有無の違いを説明した資料は、確かめられませんでした。"},
  {"q": "「あもうして」は、関西全域で使われていますか？", "a": "確かめられませんでした。「あもうして」の分布を調べた調査は見つかっていません。"},
  {"q": "ウ音便とは何ですか？", "a": "言葉の途中や語尾の音が「う」に変わる現象です。形容詞では「高く→高う」「早く→早う（はよう）」のように、連用形の「く」の音が落ちて「う」になる形があります。平安時代中期ごろから京都（中央）で盛んに使われ、現在も西日本で広く使われる形だと説明されています（Wikipedia「音便」）。"}];

export default function Page() {
  return (
    <ArticleShell article={article}>
      <FaqLd faq={FAQ} />
      <P>
        <strong>先に結論です。</strong>
        <strong>
          M-1グランプリ2026の決勝で、豪快キャプテンのネタ中に「あもしてよ」などの言い方が出て話題になりました。Lmaga.jp は記事中で「あもうする」と書き、「甘くする」の方言と報じています。
        </strong>
        「く」が「う」になる部分は、「高く→高う」「早く→早う」と同じ、形容詞のウ音便の型に並べられます。「あま→あも」の部分は音便では説明できず、この記事の推定です。国立国語研究所の全国地図139図では、「高くなる」を「たこうなる」系で答えた地点は近畿以西や北陸に広く、関東・甲信などは「たかく」系が中心でした。
      </P>
      <BigNums
        caption="確かめた資料（2026年12月30日に開いて照合）。"
        items={[
          { n: "1", unit: "本", label: "報道（Lmaga.jp・2026年12月20日）：「あもうする＝甘くする」と報じた記事" },
          { n: "807", unit: "地点", label: "『方言文法全国地図』の調査地点（1979〜1982年・全国）" },
          { n: "0", unit: "語", label: "方言ラボの辞典にある「あもう」系の語（まだ載っていません）" }
        ]}
      />
      <P>
        M-1グランプリ2026の決勝で、「あもしてよ」「あもうして」という言い方が話題になりました。
        報じられた意味は「甘くして」です。
        この記事では、報じられた内容と、形の並べ方（ウ音便）、全国地図での分かれ方を、確かめられた範囲だけ書きます。
      </P>

      <ArticleToc items={[
        { id: "s1", label: "何が話題になったか：報じられた内容" },
        { id: "s2", label: "「甘くして」と「あもうして」の形を並べて見る" },
        { id: "s3", label: "全国地図139図で見る「高くなる」：西に「たこう」系、東に「たかく」系" },
        { id: "s4", label: "使う地域は、確認できず" },
      ]} />

      <H2 id="s1">何が話題になったか：報じられた内容</H2>
      <CompactTable
        caption="報じられた内容（Lmaga.jp 2026年12月20日の記事）"
        heads={["項目", "報じられた内容"]}
        short={["項目", "内容"]}
        rows={[["場面", "M-1グランプリ2026の決勝（2026年12月20日）。豪快キャプテンの1本目、すき焼きのネタ"], ["ネタ中の言い方", "味つけの話で、「あもしてくれるね？」「あもしよう」「あもしてよ」の形が出た"], ["記事の説明", "「関西弁の5文字」と紹介。兵庫県出身であることから、「あもうする」は「甘くする」の方言と「察せられる」と書いた（表記は「あもうする」）"], ["審査員", "かまいたち山内さんが「あもうしてる」と、苦笑まじりに触れ、97点をつけた"], ["SNS", "「聞いたことないけど理解できる」「通じるんやろか」といった反応が並んだ"]]}
      />
      <P>
        <strong>報じられた意味は「甘くする」で、辞書や調査で確かめた記述ではなく、出演者の出身地から読み取る形の説明でした。</strong>
        この記事も、同じ範囲までしか確かめていません。
      </P>

      <H2 id="s2">「甘くして」と「あもうして」の形を並べて見る</H2>
      <CompactTable
        caption="形容詞の「〜く」が「〜う」になる例（Wikipedia「音便」の例と、報じられた形）"
        heads={["もとの形", "ウ音便の形", "のばした形", "出どころ"]}
        short={["もと", "ウ音便", "のばす", "出どころ"]}
        rows={[["高く", "高う", "たこう", "Wikipedia「音便」（高う）・139図の凡例（takoonaru）"], ["早く", "はやう", "はよう（ハヨー）", "Wikipedia「音便」"], ["久しく", "ひさしう", "ひさしゅう（ヒサシュー）", "Wikipedia「音便」"], ["甘く", "あまう（推定）", "あもう（推定）", "報じられた「あもうする」から取り出した形。途中の形は推定"]]}
      />
      <P>
        <strong>「〜く」が「〜う」に変わる形容詞のウ音便は、平安時代中期ごろから京都（中央）で盛んに使われ、いまも西日本で広く使われる形です。</strong>
        「高く→高う」「早く→早う（はよう）」「久しく→久しゅう」が、その例です。
      </P>
      <P>
        「甘く」を、この型に並べると、「く」が「う」になる部分は、他の語と同じ形です。
        「あま」が「あも」になる部分は、音便では説明できません。
        「早く→はよう」のように、「う」の前の音が変わる例はありますが、「あもう」について書いた辞書の記述は確かめられていません。途中の形（あまう）も含めて、この記事の推定です。
      </P>
      <P>
        東と西の文法の違いは、<Link href="/blog/higashi-nishi-kyoukai" className={LINK}>東西の境目の記事</Link>でも5項目に分けて読めます。
        「おいしい」を言う語の分かれ方は、<Link href="/blog/oishii-hogen-umai-ume-maasan" className={LINK}>「おいしい」の方言の記事</Link>にあります。
      </P>

      <H2 id="s3">全国地図139図で見る「高くなる」：西に「たこう」系、東に「たかく」系</H2>
      <CompactTable
        caption="『方言文法全国地図』139図「高くなる（〜なる形）」の凡例（一部）"
        heads={["凡例の番号", "答えの形", "記号の色（図）"]}
        short={["凡例番号", "答えの形", "色"]}
        rows={[["1〜24番", "takakunaru など（「たかくなる」の型）", "青系"], ["25〜60番ほか", "takoonaru・takonaru・takaanaru など（「たこうなる」などウ音便とみられる型）", "橙系"], ["71〜81番", "tagekunaru など（東北の型）", "緑系"]]}
      />
      <P>
        <strong>139図で、橙系（「たこうなる」などウ音便とみられる型）は近畿・中国・四国・九州・北陸に広がり、青系（「たかくなる」の型）は関東・甲信と、東北・北海道の一部に広がっていました。</strong>
        東北には、緑系の「たげくなる」など別の形も多く出ていました。地図の記号を目で見て読んだ大づかみの分かれ方で、地点ごとの数は数えていません。
      </P>
      <P>
        同じ調査は、全国807地点で、文法の267項目を、生え抜きの高年層の男性に聞いたものです（1979〜1982年）。
        「物の値段がだんだん高くなる」と言うときの「高くなる」を聞いた図で、「甘くして」を聞いた図ではありません。
        また、今の若い人の言い方を表す地図でもありません。
      </P>

      <H2 id="s4">使う地域は、確認できず</H2>
      <CompactTable
        caption="確かめられたこと・確かめられていないこと"
        heads={["項目", "状態"]}
        short={["項目", "状態"]}
        rows={[["「あもうして」の意味（甘くして）", "報道で確認（Lmaga.jp・出身から「察せられる」という書き方）"], ["形の変わり方（ウ音便の型）", "他の語と並べて説明できる。「あもう」個別の辞書の記述は未確認"], ["西日本に、ウ音便とみられる型が広いこと", "全国地図139図（「高くなる」）で確認（目視）"], ["「あもうして」を使う地域", "確認できず"], ["方言ラボの辞典", "「あもう」はまだ載っていない（2026年12月30日時点）"]]}
      />
      <P>
        <strong>「あもうして」を、どこの言葉と言い切れる資料は、今回は確かめられませんでした。</strong>
        兵庫県の言葉の地域差は、<Link href="/blog/hyogo-ben-banshu-tajima-awaji-tanba" className={LINK}>兵庫弁の記事</Link>で、播州・但馬・淡路・丹波に分けて読めます。
        辞典に載せるかどうかは、確かな出典が見つかってから決めます。
      </P>

      <H2 id="s5">よくある質問</H2>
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

      <H2 id="s6">まとめ：次にやること</H2>
      <ul className="list-disc pl-6 mb-4 text-base leading-[1.95] space-y-2">
        <li>「あもしてよ」「あもうして」は、M-1グランプリ2026で話題になった言い方で、報じられた意味は「甘くして」。</li>
        <li>「く」が「う」になる部分は、「高く→高う」「早く→はよう」と同じウ音便の型。「あま→あも」は音便では説明できず、推定。</li>
        <li>全国地図139図で、「高くなる」は近畿以西と北陸に「たこう」系が広く、関東・甲信は「たかく」系。</li>
        <li>「あもうして」を使う地域は、確かめられていない。</li>
      </ul>
      <P>
        次にやることは、自分の周りで聞く「〜う」の形（「はよう」「たこう」など）を探してみることです。方言ラボの変換ツール（関西弁）に文を入れて、辞典の語と比べることもできます。
      </P>
      <P>
        <Link href="/translate/kansai" className="inline-flex min-h-[48px] items-center text-sm font-bold text-primary-text underline underline-offset-2">
          → 関西弁変換と、言葉一覧（意味・例文つき）
        </Link>
      </P>
      <P>
        <Link href="/shindan" className="inline-flex min-h-[48px] items-center text-sm font-bold text-primary-text underline underline-offset-2">
          → 方言診断（全10問）
        </Link>
      </P>

      <P>この記事の数字は、出どころで4つに分かれます。</P>
      <ul className="list-disc pl-6 mb-4 text-base leading-[1.95] space-y-2">
        <li>「あもうして」の場面・意味の報道：Lmaga.jp「『M-1』の豪快キャプテンネタ、謎ワード“あもしてよ”にツッコミ続出」（2026年12月20日）を、2026年12月30日に開いて確認。</li>
        <li>ウ音便の説明と例：Wikipedia「音便」を、2026年12月30日に開いて確認。</li>
        <li>「高くなる」の分布：国立国語研究所『方言文法全国地図』第3集 139図（PDF版・凡例つき）を、2026年12月30日に開いて確認。</li>
        <li>辞典にない語であること：方言ラボの辞典のデータを、2026年12月30日に検索して確認。</li>
      </ul>

      <Note title="確かめたこと、確かめられていないこと">
        <ul className="list-disc pl-5 space-y-1.5">
          <li>
            確かめたこと：報道の内容（場面・表記・意味の書き方）、ウ音便の説明と例、139図の凡例と分布の大づかみ（目視）。
          </li>
          <li>
            確かめられていないこと：「あもう」個別の辞書の記述、「あま→あも」の変化の説明、「あもうして」を使う地域、「甘く」の全国分布（第3集の形容詞の図〔136〜144図〕の題に「甘く」はありません。他の巻は確かめていません）、使う世代。
          </li>
        </ul>
        そのため、「関西弁」と言い切らず、「報じられた意味」と「同じ型の語の分布」を分けて書いています。
      </Note>

      <Sources
        items={[
          {
            label: "Lmaga.jp「『M-1』の豪快キャプテンネタ、謎ワード“あもしてよ”にツッコミ続出」（2026年12月20日・2026年12月30日 に確認）",
            url: "https://www.lmaga.jp/news/2026/12/1132760/",
          },
          {
            label: "国立国語研究所『方言文法全国地図』第3集 139図「高くなる（〜なる形）」PDF（2026年12月30日 に確認）",
            url: "https://www2.ninjal.ac.jp/hogen/dp/gaj-pdf/gaj-map-legend/vol3/GAJ3-139.pdf",
          },
          {
            label: "国立国語研究所『方言文法全国地図』の解説ページ（調査の概要）",
            url: "https://www2.ninjal.ac.jp/past-publications/publication/catalogue/gaj_map/",
          },
          {
            label: "Wikipedia「音便」（形容詞の連用形・ウ音便）",
            url: "https://ja.wikipedia.org/wiki/%E9%9F%B3%E4%BE%BF",
          },
        ]}
      />
    </ArticleShell>
  );
}
