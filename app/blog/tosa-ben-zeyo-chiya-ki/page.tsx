import FaqLd from "@/components/FaqLd";
import type { Metadata } from "next";
import { ogMeta } from "@/lib/og";
import Link from "next/link";
import { ArticleShell, H2, P, Note, Sources } from "@/components/article";
import { getArticle } from "@/lib/articles";
import { ArticleToc } from "@/components/ArticleToc";
import { BarFig } from "@/components/BarFig";
import { ArticleTable, BigNums, SentenceList, CompactTable } from "@/components/ArticleBlocks";

const article = getArticle("tosa-ben-zeyo-chiya-ki")!;

export const metadata: Metadata = {
  title: `${article.title} | 方言ラボ`,
  description: article.description,
  alternates: { canonical: "https://hogen.mainichi-lab.com/blog/tosa-ben-zeyo-chiya-ki" },
  ...ogMeta({ title: `${article.title} | 方言ラボ`, description: article.description, path: "/blog/tosa-ben-zeyo-chiya-ki", type: "article", image: { path: "/og/blog-tosa-ben-zeyo-chiya-ki.jpg", alt: "土佐弁の語尾「ぜよ」「ちや」「き」の数" } }),
};

const LINK = "text-primary-text underline underline-offset-2";

const FAQ: { q: string; a: string }[] = [
  {
    q: "土佐弁の「ぜよ」は、本当に使いますか？",
    a: "Wikipedia「土佐弁」は、世間では語尾に「ぜよ」を付けるイメージがあるが、実際にはほとんど使われず、「がや」「がぁやきぃ」を付けることのほうが多いと書いています。この記述に出典の注記は付いていません。辞典の例文98文では、「ぜよ」は6文、「ちや」は16文でした。「がや」の例文は0文です。",
  },
  {
    q: "「ちや」と、「なんちゃあない」の「ちゃあ」は、同じ言葉ですか？",
    a: "別の言葉として説明されています。Wikipedia は、「ちや」を土佐弁に特徴的な終助詞のひとつとして挙げています。一方、「なんちゃあない」「誰っちゃあおりゃあせん」の「ちゃあ」は、疑問詞の後に付いて「も」にあたり、否定の言葉と一緒に使う形です。辞典の例文に「ちゃあ」の形は0文でした。",
  },
  {
    q: "土佐弁は、高知県全体の言葉ですか？",
    a: "Wikipedia は、高知県の方言を大きく西部と、東部・中部に分け、本項の「土佐弁」は東部・中部の言葉と書いています。西部（四万十市・土佐清水市・宿毛市など）の言葉は、別に「幡多弁」と呼ばれます。辞典の語には地域の注記がなく、どちらの言葉かは分かりません。",
  },
];

export default function Page() {
  return (
    <ArticleShell article={article}>
      <FaqLd faq={FAQ} />
      <P>
        <strong>先に結論です。</strong>
        <strong>辞典の土佐弁の例文98文のうち、文末が「ちや」の文は16文、理由の「き」は15文、「ぜよ」は6文でした。</strong>
      </P>
      <BigNums
        caption="方言ラボの辞典の土佐弁を、2026年11月29日に数えた自社集計です。"
        items={[
          { n: "98", unit: "文", label: "数えた土佐弁の例文" },
          { n: "16", unit: "文", label: "文末が「ちや」の文" },
          { n: "6", unit: "文", label: "「ぜよ」の文" },
        ]}
      />
      <P>
        土佐弁といえば、「〜ぜよ」を思い浮かべる人が多いはずです。
        ところが Wikipedia「土佐弁」は、「ぜよ」は実際にはほとんど使われないと書いています。
        この記事では、辞典の例文で、語尾の形を数えました。
      </P>

      <ArticleToc items={[
        { id: "s1", label: "土佐弁は、高知県のどこの言葉か" },
        { id: "s2", label: "「ぜよ」「ちや」「き」を数える" },
        { id: "s3", label: "進行の「ゆう」と、完了の「ちゅう」" },
        { id: "s4", label: "「おまん」「おんしゃ」など、人を指す言葉" },
        { id: "s5", label: "変換ツールに入れると、どう変わるか" },
        { id: "sx", label: "日常でよく使う語を、辞典で引く" },
        { id: "s6", label: "よくある質問" },
        { id: "s7", label: "まとめ" },
      ]} />

      <H2 id="s1">土佐弁は、高知県のどこの言葉か</H2>
      <P>
        Wikipedia「土佐弁」は、土佐弁を高知市をはじめ、高知県の中部・東部で話される方言と書いています。
        四国方言に分類されますが、高知県は四国山地で隔てられ、四国の中でも独自の位置にあるとも書いています。
      </P>
      <ArticleTable
        caption="Wikipedia「土佐弁」の区画の説明（2026年11月29日取得）"
        heads={["区画", "範囲", "Wikipedia の説明"]}
        rows={[
          ["東部・中部方言", "西部以外の地域", "「土佐弁」と呼ぶ。京阪式アクセント（北部の山間部は垂井式）"],
          ["西部方言", "四万十市・土佐清水市・宿毛市・大月町・三原村など", "「幡多弁」と呼ぶ。東京式アクセント"],
          ["東部の沿岸", "室戸市から東洋町", "徳島県の阿波弁や近畿方言の影響を受ける"],
        ]}
      />
      <P>
        <strong>辞典の土佐弁の語には、中部・東部か西部かの注記がありません。</strong>
        そのため、この記事の数字は、辞典に載っている範囲の数え方として読んでください。
      </P>

      <H2 id="s2">「ぜよ」「ちや」「き」を数える</H2>
      <P>
        辞典の土佐弁98文を、形ごとに数えました。
        1文が複数の形に当てはまるときは、それぞれに数えています。
      </P>
      <BarFig
        items={[
          { label: "文末が「ちや」", value: 16 },
          { label: "理由の「き」", value: 15 },
          { label: "完了の「ちゅう」「ちょった」", value: 12 },
          { label: "進行の「ゆう」「よる」", value: 8 },
          { label: "文末が「ぜよ」", value: 6 },
          { label: "推量の「ろう」", value: 3 },
          { label: "疑問の「が？」", value: 3 },
        ]}
        max={17}
        unit="文"
        ariaLabel="辞典の土佐弁98文の形ごとの文数。文末のちや16、理由のき15、完了のちゅう12、進行のゆう8、ぜよ6、推量のろう3、疑問のが3"
        caption="辞典の土佐弁の例文98文（2026年11月29日・自社集計）"
      />
      <P>
        <strong>「ぜよ」は6文で、「ちや」の16文の半分以下でした。</strong>
        Wikipedia の説明と、辞典の例文の数を、並べて見ます。
      </P>
      <ArticleTable
        caption="Wikipedia「土佐弁」の説明と、辞典の例文の数（2026年11月29日）"
        heads={["形", "Wikipedia の説明", "辞典の例文"]}
        rows={[
          ["〜ちや", "土佐弁に特徴的な終助詞", "16文"],
          ["〜ぜよ", "世間のイメージに反して、ほとんど使われない", "6文"],
          ["〜き（理由）", "「から」「ので」にあたる。きに・きん・き・け・けんを使う", "15文（「き」のみ。「きに」は0文）"],
          ["〜ろう（推量）", "終止形に付く「ろー」", "3文"],
          ["〜が？（疑問）", "「の」にあたる準体助詞・終助詞", "3文"],
          ["〜がや", "「ぜよ」より多く付くと書く", "0文"],
          ["〜ぞね・〜のーし", "終助詞の例として挙げる", "0文"],
        ]}
      />
      <SentenceList
        caption="辞典の土佐弁で、語尾に特徴のある例文（98文のうちの4文）"
        items={[
          { s: "夕べはこじゃんと飲んだちや。", note: "「ちや」は文末の終助詞。「こじゃんと」は、とても" },
          { s: "明日は雨やき、はよ帰りや。", note: "「やき」は「だから」。「帰りや」は、動詞の連用形＋「や」のやわらかい命令" },
          { s: "これが本場のカツオのたたきぜよ。", note: "「ぜよ」の例文。辞典の「ぜよ」の6文のうち、食べ物の話は2文" },
          { s: "今から何しゆうが？", note: "「が？」は疑問。「しゆう」は、している最中" },
        ]}
      />
      <P>
        数に偏りがある点には、注意が要ります。
        辞典の例文は、方言の特徴がよく出るように書かれたものです。
        そのため、辞典の例文で「ぜよ」が少ないことは、実際の会話で少ないことの証拠とまでは言えません。
        ただ、「ぜよ」が必ずしも多数派ではないという Wikipedia の説明とは、矛盾しない結果です。
      </P>

      <H2 id="s3">進行の「ゆう」と、完了の「ちゅう」</H2>
      <P>
        Wikipedia「土佐弁」は、土佐弁では進行と完了を言い分けると説明しています。
        進行は「やりゆうき」（今やっているよ）、完了は「やっちゅうき」（もう済ませているよ）です。
        辞典の例文でも、この言い分けを数えました。
      </P>
      <ArticleTable
        caption="辞典の土佐弁の例文で、進行と完了の形（2026年11月29日・自社集計）"
        heads={["意味", "形", "例文の数", "辞典の例文"]}
        rows={[
          ["進行（している最中）", "〜ゆう・〜よる・〜よう・〜よった", "8文", "あの店にはぎっちり行きゆう。"],
          ["完了（してしまっている）", "〜ちゅう・〜ちょった", "12文", "強風で看板がかやっちゅう。"],
          ["準備（しておく）", "〜ちょく・〜ちょいて", "5文", "遠足の弁当かまえちょきや。"],
        ]}
      />
      <P>
        <strong>辞典の見出し「〜しゆう／〜しちゅう」の例文は、1文の中で進行と完了を並べています。</strong>
        「雨が降りゆう。あ、道はもう乾いちゅう。」です。
        降っている最中と、すでに乾いている状態を、語尾だけで言い分けています。
        共通語の「降っている」「乾いている」は、どちらも「〜ている」で、語尾では区別できません。
      </P>
      <P>
        Wikipedia は、完了を明示できるのは西日本方言によくある特徴だとも書いています。
        同じような言い分けは、
        <Link href="/blog/hiroshima-ben-ware-odore-ninshou" className={LINK}>広島弁の「〜とる」「〜よる」を数えた記事</Link>
        でも読めます。
      </P>

      <H2 id="s4">「おまん」「おんしゃ」など、人を指す言葉</H2>
      <P>
        Wikipedia は、土佐弁の人称代名詞として、一人称に「おら」「わし」「僕らぁー」「あて」「うち」、二人称に「おまん」「おんし」「われ」「おまさん」を挙げています。
        辞典の見出しに載っているのは、そのうちの一部です。
      </P>
      <ArticleTable
        caption="Wikipedia「土佐弁」の人称代名詞と、辞典の見出し（2026年11月29日）"
        heads={["言葉", "Wikipedia の説明", "辞典の見出し・語釈"]}
        rows={[
          ["おまん", "男女の二人称。「ら」を付けると複数", "おまん＝あなた・きみ"],
          ["おんし", "男の二人称。例の「おんしゃー」は非難の気持ちがある", "おんしゃ＝お前（例文は感心する場面）"],
          ["おまさん", "目上の人に使う二人称", "おまさん＝あなた（目上にも使える）"],
          ["あて", "女の一人称。高齢者が使い、最近は少ない", "あて＝私（主に女性）"],
          ["おらんく", "「おら」の家（よさこい節の例）", "おらんく＝私の家、うち"],
          ["われ・わし・僕らぁー", "男の二人称／一人称", "見出しなし"],
        ]}
      />
      <P>
        <strong>辞典の例文「おんしゃ、なかなかやるにゃあ。」は感心する場面ですが、Wikipedia の例では「おんしゃー」に非難の気持ちがあるとされます。</strong>
        同じ言葉でも、場面や口調で意味が変わることがある、ということです。
        どちらが一般的かまでは、この記事では確かめられていません。
      </P>
      <P>
        ドラマやマンガで見る土佐弁が、どう作られたかは、
        <Link href="/blog/media-to-hogen" className={LINK}>テレビの方言と役割語を読んだ記事</Link>
        にあります。
        Wikipedia の「関連した人物・作品」の節には、ドラマ・マンガ・ゲームなど多くの作品が並んでいます。
      </P>

      <H2 id="s5">変換ツールに入れると、どう変わるか</H2>
      <P>
        ここまでの語や文を、方言ラボの
        <Link href="/translate/tosa" className={LINK}>土佐弁変換</Link>
        に入れました（2026年11月29日・ツールと同じ関数で実行）。
      </P>
      <ArticleTable
        caption="入れた語・文と、変換ツールの出力（2026年11月29日・方言ラボ自社実測）"
        heads={["向き", "入れた語・文", "出力"]}
        rows={[
          ["土佐弁→標準語", "夕べはこじゃんと飲んだちや。", "夕べはとても飲んだちや。"],
          ["土佐弁→標準語", "おまんはどこから来たが？", "あなたはどこから来たが？"],
          ["土佐弁→標準語", "これが本場のカツオのたたきぜよ。", "変わらない"],
          ["土佐弁→標準語", "雨が降りゆう。あ、道はもう乾いちゅう。", "変わらない"],
          ["標準語→土佐弁", "とても", "こじゃんと"],
          ["標準語→土佐弁", "本当に", "まっこと"],
          ["標準語→土佐弁", "疲れた", "んだれた"],
        ]}
      />
      <P>
        「こじゃんと」「おまん」のように、辞典に見出しがある語は直ります。
        一方、<strong>「ちや」「ぜよ」「ゆう」「ちゅう」のような文末の形は、直りません。</strong>
        同じ限界は、
        <Link href="/blog/hogen-henkan-kawaranai" className={LINK}>方言変換で文が変わらない理由を420通りで数えた記事</Link>
        にまとめています。
      </P>

      <H2 id="sx">日常でよく使う語を、辞典で引く</H2>
      <P>
        「ありがとう」「とても」「だめ」「疲れた」。
        土佐弁で、この種の言葉をすぐ知りたい人向けに、辞典の見出し語から7語を並べました（2026年12月26日・方言ラボの辞典）。
      </P>
      <CompactTable
        caption="土佐弁の日常語と、辞典の語釈・例文（2026年12月26日・方言ラボの辞典）"
        heads={["場面", "語", "辞典の語釈", "辞典の例文"]}
        rows={[
          ["とても", "こじゃんと", "とても・たくさん", "夕べはこじゃんと飲んだちや。"],
          ["本当に", "まっこと", "本当に", "まっこと、今日はえい天気やにゃあ。"],
          ["疲れた", "だれる", "疲れる", "今日はこじゃんとだれたにゃあ。"],
          ["大丈夫", "だいじない", "差し支えない、大丈夫だ", "熱も下がったき、もうだいじないぜよ。"],
          ["すぐに", "ざんじ", "すぐに", "待っちょきや、ざんじ行くき。"],
          ["それなら", "ほいたら", "それなら・じゃあ", "ほいたら、また明日。"],
          ["案外・思ったより", "ぞんがい", "案外、思ったより", "ぞんがい早う着いたねや。"],
        ]}
      />
      <P>
        <strong>つまずきやすい語：</strong>
        「えずい」は、土佐弁の辞典の語釈が「ひどい、恐ろしい」です。博多弁にも同じ見出しがあり、そちらは「怖い」です。「あげる」は、土佐弁では「吐く」の意味です。
      </P>
      <P>
        ここにない語は、
        <Link href="/translate/tosa" className={LINK}>土佐弁の変換ツール</Link>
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
        <li>辞典の例文98文のうち、文末が「ちや」は16文、理由の「き」は15文、「ぜよ」は6文。「がや」は0文。</li>
        <li>進行の「ゆう」「よる」は8文、完了の「ちゅう」「ちょった」は12文。「雨が降りゆう。あ、道はもう乾いちゅう。」で言い分けが読める。</li>
        <li>人称は、辞典に「おまん」「おんしゃ」「おまさん」「あて」「おらんく」が載る。</li>
        <li>変換ツールは、「こじゃんと」「おまん」などの語は直すが、文末の「ちや」「ぜよ」は直さない。</li>
      </ul>
      <P>
        次にやることは、気になる語を言葉一覧で引いて、例文の語尾も一緒に読むことです。
      </P>
      <P>
        <Link href="/translate/tosa" className="inline-flex min-h-[48px] items-center text-sm font-bold text-primary-text underline underline-offset-2">
          → 土佐弁変換と、言葉一覧（意味・例文つき）
        </Link>
      </P>
      <P>
        <Link href="/quiz/tosa" className="inline-flex min-h-[48px] items-center text-sm font-bold text-primary-text underline underline-offset-2">
          → 土佐弁検定
        </Link>
      </P>
      <P>
        四国の4つの方言で、辞典の語がどれだけ重なるかは、
        <Link href="/blog/shikoku-4hogen-tosa-dake-chigau" className={LINK}>四国4方言の語の重なりを6組で数えた記事</Link>
        で読めます。
      </P>

      <P>この記事の数字は、出どころで3つに分かれます。</P>
      <ul className="list-disc pl-6 mb-4 text-base leading-[1.95] space-y-2">
        <li>土佐弁の区画、「ちや」「ぜよ」「き」「ゆう」「ちゅう」「が」「ろー」の説明、人称代名詞の一覧、「ぜよ」はほとんど使われないという記述：Wikipedia「土佐弁」の記述です。「ぜよ」に関する記述に出典の注記は付いておらず、原典は確認していません。</li>
        <li>例文の形の数（16文・15文・6文・12文・8文など）：方言ラボの辞典を2026年11月29日に数えた自社集計です。</li>
        <li>変換ツールの結果：同日に自社のツールを実行した出力です。</li>
      </ul>
      <P>
        土佐の「いごっそう」は、<Link href="/blog/ganko-iji-waru-hogen-igosso-mokkosu-ikezu" className="text-primary-text underline underline-offset-2">「頑固者」「意地悪」の方言の記事</Link>で、津軽のじょっぱり・熊本のもっこすと並べています。「ほたえる」「ばぶれる」は<Link href="/blog/fuzakeru-hogen-ichibiru-hotaeru-chibakeru" className="text-primary-text underline underline-offset-2">「ふざける」の方言の記事</Link>にあります。
      </P>


      <P>
        「ぜよ」を、他の方言の語尾と並べた数え方は、<Link href="/blog/gobi-bunmatsu-hogen-ichiran-bai-cha-do-ni" className="text-primary-text underline underline-offset-2">方言の語尾を辞典の例文3,368文で数えた記事</Link>にあります。
      </P>

      <P>
        土佐弁の「ねぶたい」（眠い）は、<Link href="/blog/nemui-hogen-nebutai-nebuttee-arigataku-naru" className="text-primary-text underline underline-offset-2">「眠い・寝る」の方言の記事</Link>で、和歌山・広島・長崎の同じ形と並べています。
      </P>

      <P>
        土佐弁の「ひどろい」（まぶしい）は、<Link href="/blog/mabushii-hogen-hidoroi-ababai-matsupoi" className="text-primary-text underline underline-offset-2">「まぶしい」の方言の記事</Link>で、信州・飛騨・出雲の同じ形と並べています。
      </P>

      <P>
        土佐弁の「いぬる」（帰る）は<Link href="/blog/kaeru-hogen-inu-inuru-eno-kaeru" className="text-primary-text underline underline-offset-2">帰るの方言の記事</Link>、「のうが悪い」（具合が悪い）は<Link href="/blog/guai-warui-hogen-anbe-guts-nou" className="text-primary-text underline underline-offset-2">具合の方言の記事</Link>で、他の方言の語と並べています。
      </P>

      <Note title="確かめたこと、確かめられていないこと">
        <ul className="list-disc pl-5 space-y-1.5">
          <li>
            確かめたこと：Wikipedia「土佐弁」の概説・文法・語彙の節を2026年11月29日に読みました。辞典の集計と変換ツールの出力は、同日の自社集計・自社実行です。
          </li>
          <li>
            確かめられていないこと：「ぜよ」がほとんど使われないという記述の根拠、辞典の例文が中部・東部と西部のどちらの言葉か、辞典の土佐弁98語の出典、辞典の例文の選び方が実際の使われ方を反映しているか。
          </li>
          <li>
            見方の限界：辞典の例文は、方言の特徴が出るように書かれたものです。例文の数は、実際の会話での多さを表すものではありません。
          </li>
        </ul>
        そのため、これらを「土佐弁で『ぜよ』は使わない」と断定する形では書いていません。
      </Note>

      <P>
        「まっこと」など「本当に？」の言い方は、
        <Link href="/blog/hontou-ni-hogen-honma-honto-makkoto" className="text-primary-text underline underline-offset-2">「本当に？」の方言</Link>で35方言と並べて数えています。
      </P>

      <Sources
        items={[
          {
            label: "Wikipedia「土佐弁」概説・区画・文法・語彙の節 2026年11月29日取得（参考文献に土居重俊「四国方言の概説」、吉田則夫「高知県の方言」、飯豊毅一ほか編『講座方言学8』）",
            url: "https://ja.wikipedia.org/wiki/土佐弁",
          },
          {
            label: "方言ラボ 土佐弁変換ツールの実行結果・辞典の例文の集計（2026年11月29日・自社実測）",
            url: "https://hogen.mainichi-lab.com/translate/tosa",
          },
        ]}
      />
    </ArticleShell>
  );
}
