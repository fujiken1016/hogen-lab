import FaqLd from "@/components/FaqLd";
import type { Metadata } from "next";
import { ogMeta } from "@/lib/og";
import Link from "next/link";
import { ArticleShell, H2, P, Note, Sources } from "@/components/article";
import { getArticle } from "@/lib/articles";
import { ArticleToc } from "@/components/ArticleToc";
import { BarFig } from "@/components/BarFig";
import { CompareFig } from "@/components/ArticleFigs";
import { ArticleTable, BigNums, SentenceList, CompactTable } from "@/components/ArticleBlocks";

const article = getArticle("toyama-ben-cha-nene-bayaku")!;

export const metadata: Metadata = {
  title: `${article.title} | 方言ラボ`,
  description: article.description,
  alternates: { canonical: "https://hogen.mainichi-lab.com/blog/toyama-ben-cha-nene-bayaku" },
  ...ogMeta({ title: `${article.title} | 方言ラボ`, description: article.description, path: "/blog/toyama-ben-cha-nene-bayaku", type: "article", image: { path: "/og/blog-toyama-ben-cha-nene-bayaku.jpg", alt: "富山弁の文末「ちゃ」と「ねね」「ばやく」" } }),
};

const LINK = "text-primary-text underline underline-offset-2";

const FAQ: { q: string; a: string }[] = [
  {
    q: "富山弁の「だら」は、悪口ですか？",
    a: "辞典の語釈は「ばか・あほ」です。Wikipedia「富山弁」も、「ばか」「あほ」の意味とし、罵倒や侮蔑に使われることが大半だが、仲間内の冗談で使われることもあり、公的な場では避けられると説明しています。言い方や相手との関係で、きつくも軽くもなる語です。",
  },
  {
    q: "富山弁の「ねね」は、何のことですか？",
    a: "辞典の語釈は「赤ちゃん・幼い子」で、例文は「隣のうちにねねが生まれたがやと。」です。Wikipedia「富山弁」も、赤ちゃんや子供の意味と書いています。1919年の『富山県方言』にも載っていると、出典照合の記録に残っています。",
  },
  {
    q: "「〜ちゃ」は、富山県のどこでも使いますか？",
    a: "Wikipedia「富山弁」は、「ちゃ」を確認や念押しを表す語と説明していますが、使う地域の範囲は書いていません。辞典の語にも地域の注記がなく、県内のどこで多く使われるかは、今回は確かめられていません。",
  },
];

export default function Page() {
  return (
    <ArticleShell article={article}>
      <FaqLd faq={FAQ} />
      <P>
        <strong>先に結論です。</strong>
        <strong>辞典の富山弁は、例文95文のうち41文が「ちゃ」で終わっていました。約43％です。</strong>
      </P>
      <BigNums
        caption="方言ラボの辞典の富山弁を、2026年11月28日に数えた自社集計です。"
        items={[
          { n: "95", unit: "文", label: "数えた例文" },
          { n: "41", unit: "文", label: "文末が「ちゃ」" },
          { n: "18", unit: "文", label: "「〜がや」「〜がよ」「〜がけ」など" },
        ]}
      />
      <P>
        Wikipedia「富山弁」は、「ちゃ」を「よ」「ね」にあたる語とし、確認や念押しなどを表すと説明しています。
        この記事では、辞典の例文で文末を数え、その説明と見比べます。
        なお、同記事には、独自研究を含む可能性の注意書きがあります。
      </P>
      <P>
        あわせて、富山県内の方言区画、「ねね」「ばやく」などの語、他の方言との重なり、変換ツールの結果も確かめました。
      </P>

      <ArticleToc items={[
        { id: "s1", label: "富山県の方言は、呉東・呉西・五箇山に分かれる" },
        { id: "s2", label: "文末を数えると、「ちゃ」が4割を超える" },
        { id: "s3", label: "「ちゃ」以外の文末" },
        { id: "s4", label: "「ねね」「ばやく」「だら」を、Wikipedia と見比べる" },
        { id: "s5", label: "辞典の富山弁は、どこの言葉と重なるか" },
        { id: "s6", label: "変換ツールに入れると、どう変わるか" },
        { id: "sx", label: "日常でよく使う語を、辞典で引く" },
        { id: "s7", label: "よくある質問" },
        { id: "s8", label: "まとめ" },
      ]} />

      <H2 id="s1">富山県の方言は、呉東・呉西・五箇山に分かれる</H2>
      <P>
        Wikipedia「富山弁」は、富山弁を北陸方言の一種とし、越中方言とも呼ぶと書いています。
        県内の方言は、呉東・呉西・五箇山の3つに分けられます。
      </P>
      <CompareFig
        cols={[
          { head: "呉東", items: ["東部", "西部"] },
          { head: "呉西", items: ["北部", "南部"] },
          { head: "五箇山", items: ["細分なし"] },
        ]}
        ariaLabel="富山県の方言の区分。呉東は東部と西部、呉西は北部と南部に分けられる場合がある。ほかに五箇山"
        caption="富山県の方言の区分（Wikipedia「富山弁」より・2026年11月28日取得）"
      />
      <P>
        別の分け方として、新川方言・中部方言・氷見方言・五箇山方言の4つに分ける説明もあります。
        一方で、県内の方言差は他県と比べて小さく、呉西は石川県と文化や方言の共通点が多いとされています。
      </P>
      <P>
        <strong>辞典の富山弁の語には、地域の注記がありません。</strong>
        どの語が呉東と呉西のどちらの言葉かは、語ごとには分かりません。
      </P>

      <H2 id="s2">文末を数えると、「ちゃ」が4割を超える</H2>
      <P>
        辞典の富山弁の例文95文を、文末の形で数えました。
        文末が「ちゃ」の文は41文で、95文の約43％です。
      </P>
      <BarFig
        items={[
          { label: "文末が「ちゃ」", value: 41 },
          { label: "「〜がや」「〜がよ」「〜がけ」など", value: 18 },
          { label: "「れ」で終わる命令（〜られ・〜かれなど）", value: 10 },
          { label: "文末が「ね」「ねか」「ねぇ」", value: 8 },
        ]}
        max={42}
        unit="文"
        ariaLabel="辞典の富山弁95文の語尾別の文数。ちゃ41、がや・がよ・がけなど18、れで終わる命令10、ね・ねか・ねぇ8"
        caption="辞典の富山弁の例文95文（2026年11月28日・自社集計。1文に複数の形が出るので、合計は95になりません）"
      />
      <P>
        Wikipedia「富山弁」は、「ちゃ」を「よ」「ね」にあたる語とし、確認や念押しを表すと説明しています。
        辞典の例文には、「刺身がきときとやちゃ」のように、自分の感想や判断を言い切る文があります。
      </P>
      <SentenceList
        caption="辞典の富山弁で、文末が「ちゃ」の例文（41文のうちの3文）"
        items={[
          { s: "この刺身、きときとやちゃ。", note: "「きときと」は新鮮。自分の感想を言い切る" },
          { s: "この餅、やこうてうまいちゃ。", note: "「やこい」はやわらかい。食べた感想" },
          { s: "ほんとやち、うそでないちゃ。", note: "「ほんとやち」は本当だよ。念押し" },
        ]}
      />
      <P>
        <strong>辞典には、「ちゃ」そのものを見出し語にした項目はありません。</strong>
        例文の中で、文末に付く形として41回出てくるだけです。
      </P>

      <H2 id="s3">「ちゃ」以外の文末</H2>
      <P>
        次に多いのは、「〜がや」「〜がよ」「〜がけ」「〜がいね」などの形で、18文あります。
        「指切ったがや」（切ったんだよ）や、「新車買うたがけ」（買ったの？）のように、説明や問いかけをする文です。
      </P>
      <P>
        「れ」で終わる命令は10文でした。
        Wikipedia は、「られ」を「〜しなさい」「〜してください」にあたる語とし、目下や知人に使うと説明しています。
        辞典の例文にも、「早よ食べられ、冷めるちゃ」のように、やわらかい命令が出てきます。
      </P>
      <ArticleTable
        caption="Wikipedia「富山弁」の文末の説明と、辞典の例文（2026年11月28日）"
        heads={["語", "Wikipedia の説明", "辞典の例文"]}
        rows={[
          ["ちゃ", "「よ」「ね」にあたる。確認や念押し", "この餅、やこうてうまいちゃ。"],
          ["られ", "「〜しなさい」「〜してください」。目下や知人に", "早よ食べられ、冷めるちゃ。"],
          ["まいけ", "勧誘。呉西は「まいけ」、呉東は「んまいけ」", "そろそろ帰るまいけ。"],
          ["け", "疑問。「か」よりやわらかい", "指切ったがや、きずばん持っとらんけ？"],
        ]}
      />
      <P>
        「まいけ」は、例文が1文だけです。
        辞典の例文からは、呉西の「まいけ」か呉東の「んまいけ」かまでは分かりません。
      </P>

      <H2 id="s4">「ねね」「ばやく」「だら」を、Wikipedia と見比べる</H2>
      <P>
        辞典の富山弁の語のうち、Wikipedia「富山弁」にも載っている語を並べました。
        意味はおおむね一致していて、「やわやわ」だけ、辞典の語釈に「そろそろ」が加わっています。
      </P>
      <ArticleTable
        caption="辞典の富山弁の語と、Wikipedia「富山弁」の語彙の説明（2026年11月28日）"
        heads={["語", "辞典の語釈", "Wikipedia の説明"]}
        rows={[
          ["ねね", "赤ちゃん・幼い子", "赤ちゃんや子供"],
          ["ばやく", "めちゃくちゃ、散らかっている", "「わやく」「ばやく」はぐちゃぐちゃ"],
          ["だら", "ばか・あほ", "ばか・あほ。罵倒や冗談に使う"],
          ["あやまち", "怪我", "怪我"],
          ["やわやわ", "そろそろ・ゆっくり", "ゆっくり"],
          ["きときと", "新鮮な・生きがいい", "新鮮で活気がある。金沢でも使う"],
        ]}
      />
      <P>
        「ばやく」は、辞典の例文が「部屋がばやくになっとるちゃ。」です。
        「ばやくになる」という言い方で、散らかった状態を表します。
      </P>
      <P>
        「あいそんない」は、辞典に「わびしい、寂しい」と載っていますが、今回読んだ Wikipedia の記述には見つかりませんでした。
        <strong>辞典の語の意味が、すべて Wikipedia で確かめられるわけではありません。</strong>
      </P>

      <H2 id="s5">辞典の富山弁は、どこの言葉と重なるか</H2>
      <P>
        辞典の富山弁95語のうち、同じ見出しが他の方言にも載っているのは24語でした。
        約25％です。
      </P>
      <BarFig
        items={[
          { label: "金沢弁", value: 5 },
          { label: "飛騨弁", value: 5 },
          { label: "伊勢弁", value: 3 },
          { label: "新潟弁", value: 3 },
        ]}
        max={6}
        unit="語"
        ariaLabel="辞典の富山弁95語のうち、他の方言に同じ見出しがある語数。金沢弁5、飛騨弁5、伊勢弁3、新潟弁3"
        caption="辞典の富山弁と同じ見出し語を持つ方言（2026年11月28日・自社集計。1語が複数の方言に載ることがあります）"
      />
      <P>
        金沢弁と重なる5語は、「きときと」「だら」「だやい」「きのどくな」「あたる」です。
        同じ北陸の隣県で、Wikipedia も、呉西は石川県と共通点が多いと書いています。
      </P>
      <P>
        一方、「ねまる」は富山弁を含む6つの方言に載っていますが、意味は2通りに分かれます。
        <strong>富山弁・南部弁・新潟弁・飛騨弁では「座る」、博多弁・長崎弁では「（食べ物が）腐る」です。</strong>
        同じ見出し語でも、意味が同じとは限りません。
      </P>

      <H2 id="s6">変換ツールに入れると、どう変わるか</H2>
      <P>
        ここまでの語や文を、方言ラボの
        <Link href="/translate/toyama" className={LINK}>富山弁変換</Link>
        に入れました（2026年11月28日・ツールと同じ関数で実行）。
      </P>
      <ArticleTable
        caption="入れた語・文と、変換ツールの出力（2026年11月28日・方言ラボ自社実測）"
        heads={["向き", "入れた語・文", "出力"]}
        rows={[
          ["富山弁→標準語", "この刺身、きときとやちゃ。", "この刺身、新鮮なやちゃ。（「やちゃ」は残る）"],
          ["富山弁→標準語", "部屋がばやくになっとるちゃ。", "部屋がめちゃくちゃになっとるちゃ。"],
          ["富山弁→標準語", "早よ食べられ、冷めるちゃ。", "変わらない（「られ」「ちゃ」は残る）"],
          ["富山弁→標準語", "そろそろ帰るまいけ。", "変わらない"],
          ["標準語→富山弁", "ばか", "だら"],
          ["標準語→富山弁", "疲れた", "あー、だやいわ"],
          ["標準語→富山弁", "新鮮", "変わらない（辞典の語釈が「新鮮な」のため）"],
        ]}
      />
      <P>
        「ばやく」は「めちゃくちゃ」に、「きときと」は「新鮮な」に直ります。
        一方、<strong>文末の「ちゃ」「やちゃ」「られ」「まいけ」は、直りません。</strong>
        95文のうち41文が「ちゃ」で終わるので、変換後も半分近くの文で、文末は富山弁のまま残ります。
      </P>
      <P>
        標準語の「新鮮」が「きときと」にならないのは、辞典の語釈が「新鮮な」と形容詞の形で載っているためです。
        この限界は、
        <Link href="/blog/hogen-henkan-kawaranai" className={LINK}>方言変換で文が変わらない理由を420通りで数えた記事</Link>
        にまとめています。
        北陸の隣の新潟弁の文末は、
        <Link href="/blog/niigata-ben-te-rate-suke" className={LINK}>新潟弁の「〜て」を数えた記事</Link>
        で読めます。
      </P>

      <H2 id="sx">日常でよく使う語を、辞典で引く</H2>
      <P>
        「ちゃ」の記事なので、挨拶・返事・だるい、といった日常の言い方を、辞典の富山弁から7語引きました。
        （2026年12月26日・方言ラボの辞典）
      </P>
      <CompactTable
        caption="富山弁の日常語と、辞典の語釈・例文（2026年12月26日・方言ラボの辞典）"
        heads={["場面", "語", "辞典の語釈", "辞典の例文"]}
        rows={[
          ["ありがとう", "きのどくな", "ありがとう・恐縮です", "こんなにもろて、きのどくな〜。"],
          ["こんにちは", "まいどはや", "こんにちは・どうも", "まいどはや、ちょっこし寄ってかれ。"],
          ["いいえ", "なーん", "いいえ・全然（〜ない）", "「重かったろ？」「なーん、平気やちゃ」"],
          ["大丈夫", "つかえん", "大丈夫・構わない", "明日でもつかえんよ、急がんでいいちゃ。"],
          ["だるい", "だやい", "だるい・おっくうだ", "今日はなんか体がだやいわ。"],
          ["新鮮な", "きときと", "新鮮な・生きがいい", "この刺身、きときとやちゃ。"],
          ["ばか", "だら", "ばか・あほ", "なん言うとんが、だらやなぁ。"],
        ]}
      />
      <P>
        <strong>つまずきやすい語：</strong>
        「きのどくな」は「気の毒」ではなく「ありがとう・恐縮です」です。「だいてやる」は「抱いてやる」ではなく「おごってやる」（例文「今日はおれがだいてやるから、遠慮せんと食べられ。」）。「つかえん」は「使えない」ではなく「大丈夫・構わない」、「あたる」は「当たる」ではなく「もらう」です。
      </P>
      <P>
        ここにない語は、
        <Link href="/translate/toyama" className={LINK}>富山弁の変換ツール</Link>
        に標準語を入れると、辞典にある言い方で出ます。
      </P>

      <H2 id="s7">よくある質問</H2>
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

      <H2 id="s8">まとめ：次にやること</H2>
      <ul className="list-disc pl-6 mb-4 text-base leading-[1.95] space-y-2">
        <li>辞典の富山弁の例文95文のうち、文末が「ちゃ」の文が41文（約43％）、「〜がや」などが18文。</li>
        <li>富山県の方言は、呉東・呉西・五箇山に分かれる。辞典の語には地域の注記がない。</li>
        <li>「ねね」「ばやく」「だら」などは、辞典とWikipedia で意味がおおむね一致する。</li>
        <li>変換ツールは、「ばやく」「きときと」などの語は直すが、文末の「ちゃ」「られ」は直さない。</li>
      </ul>
      <P>
        次にやることは、気になる語を言葉一覧で引いて、例文の文末も一緒に読むことです。
      </P>
      <P>
        <Link href="/translate/toyama" className="inline-flex min-h-[48px] items-center text-sm font-bold text-primary-text underline underline-offset-2">
          → 富山弁変換と、言葉一覧（意味・例文つき）
        </Link>
      </P>
      <P>
        <Link href="/quiz/toyama" className="inline-flex min-h-[48px] items-center text-sm font-bold text-primary-text underline underline-offset-2">
          → 富山弁検定
        </Link>
      </P>
      <P>
        東北・北陸のほかの方言との比べ方は、
        <Link href="/blog/hokkaido-ben-touhoku-hokuriku" className={LINK}>北海道弁を東北・北陸の方言と照らして数えた記事</Link>
        にあります。
      </P>

      <P>
        金沢弁の「まっし」「げん」「がいね」は、
        <Link href="/blog/kanazawa-ben-masshi-gen-gaine" className={LINK}>金沢弁の語尾を数えた記事</Link>
        にあります。
      </P>

      <P>この記事の数字は、出どころで3つに分かれます。</P>
      <ul className="list-disc pl-6 mb-4 text-base leading-[1.95] space-y-2">
        <li>方言区画、「ちゃ」「られ」「まいけ」「け」の説明、「ねね」「ばやく」「だら」の意味：Wikipedia「富山弁」の記述です。同記事には独自研究を含む可能性の注意書きがあり、引用元の原典は確認していません。</li>
        <li>辞典の例文の数（41文・18文など）と、他の方言との重なり（24語・5語など）：方言ラボの辞典を2026年11月28日に数えた自社集計です。</li>
        <li>変換ツールの結果：同日に自社のツールを実行した出力です。</li>
      </ul>
      <P>
        富山の「ばやく」「かちゃかちゃ」「あじゃあじゃ」は、<Link href="/blog/mechakucha-hogen-waya-gocha-bayaku" className="text-primary-text underline underline-offset-2">「めちゃくちゃ」の方言の記事</Link>で、ほかの方言と並べて数えています。
      </P>


      <P>
        文末の「ちゃ」を、「ばい」「ど」「に」など他の語尾と並べた数え方は、<Link href="/blog/gobi-bunmatsu-hogen-ichiran-bai-cha-do-ni" className="text-primary-text underline underline-offset-2">方言の語尾を辞典の例文3,368文で数えた記事</Link>にあります。
      </P>

      <P>
        富山弁の「まばやし」（まぶしい）は、<Link href="/blog/mabushii-hogen-hidoroi-ababai-matsupoi" className="text-primary-text underline underline-offset-2">「まぶしい」の方言の記事</Link>で、資料と合わなかった点とあわせて書いています。
      </P>

      <P>
        富山弁の「やめる」（痛む）は、<Link href="/blog/itai-hogen-hashiru-yameru-nigaru" className="text-primary-text underline underline-offset-2">「痛い」の方言の記事</Link>で、北海道・新潟の同じ意味の語と並べています。
      </P>

      <P>
        富山弁の「ぬくとい」（暖かい）は、<Link href="/blog/atatakai-hogen-nukui-nukutai-nukka" className="text-primary-text underline underline-offset-2">あたたかいの方言の記事</Link>で、静岡・飛騨の同じ形と並べています。
      </P>

      <P>
        富山弁の「はっこい」（冷たい）は<Link href="/blog/tsumetai-hogen-shakkoi-hyakkoi-hiyakoi" className="text-primary-text underline underline-offset-2">冷たいの方言の記事</Link>、「あんばよー」「いいがに」（具合よく）は<Link href="/blog/guai-warui-hogen-anbe-guts-nou" className="text-primary-text underline underline-offset-2">具合の方言の記事</Link>にあります。
      </P>

      <Note title="確かめたこと、確かめられていないこと">
        <ul className="list-disc pl-5 space-y-1.5">
          <li>
            確かめたこと：Wikipedia「富山弁」の方言区画・文法・語彙・音声の節を2026年11月28日に読みました。辞典の例文の集計、他方言との重なりの集計、変換ツールの出力は、同日の自社集計・自社実行です。
          </li>
          <li>
            確かめたこと：出典照合の記録に残る、1919年『富山県方言』の「ねね」の記載。原本は今回あらためて開いていません。
          </li>
          <li>
            確かめられていないこと：「ちゃ」「がや」の使われる地域と年代、辞典の「あいそんない」の出典、辞典の富山弁95語すべての出典、辞典の語が呉東と呉西のどちらの言葉か。
          </li>
        </ul>
        そのため、これらを「富山ではこう言う」と断定する形では書いていません。
      </Note>

      <P>
        富山弁の「こちょがしい」を含む、「くすぐったい」の方言は、
        <Link href="/blog/kusuguttai-hogen-kosobai-kochoba" className="text-primary-text underline underline-offset-2">「くすぐったい」の方言を辞典20語で数えた記事</Link>
        で読めます。
      </P>

      <Sources
        items={[
          {
            label: "Wikipedia「富山弁」方言区画・文法・語彙・音声の節 2026年11月28日取得（独自研究を含む可能性の注意書きあり）",
            url: "https://ja.wikipedia.org/wiki/富山弁",
          },
          {
            label: "富山県教育会編『富山県方言』（1919）国立国会図書館デジタルコレクション（出典照合の記録）",
          },
          {
            label: "方言ラボ 富山弁変換ツールの実行結果・辞典の例文の集計（2026年11月28日・自社実測）",
            url: "https://hogen.mainichi-lab.com/translate/toyama",
          },
        ]}
      />
    </ArticleShell>
  );
}
