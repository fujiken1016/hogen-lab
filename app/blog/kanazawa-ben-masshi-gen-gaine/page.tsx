import FaqLd from "@/components/FaqLd";
import type { Metadata } from "next";
import { ogMeta } from "@/lib/og";
import Link from "next/link";
import { ArticleShell, H2, P, Note, Sources } from "@/components/article";
import { getArticle } from "@/lib/articles";
import { ArticleToc } from "@/components/ArticleToc";
import { BarFig } from "@/components/BarFig";
import { ArticleTable, BigNums, SentenceList, CompactTable } from "@/components/ArticleBlocks";

const article = getArticle("kanazawa-ben-masshi-gen-gaine")!;

export const metadata: Metadata = {
  title: `${article.title} | 方言ラボ`,
  description: article.description,
  alternates: { canonical: "https://hogen.mainichi-lab.com/blog/kanazawa-ben-masshi-gen-gaine" },
  ...ogMeta({ title: `${article.title} | 方言ラボ`, description: article.description, path: "/blog/kanazawa-ben-masshi-gen-gaine", type: "article", image: { path: "/og/blog-kanazawa-ben-masshi-gen-gaine.jpg", alt: "金沢弁の文末「まっし」「げん」「がいね」" } }),
};

const LINK = "text-primary-text underline underline-offset-2";

const FAQ: { q: string; a: string }[] = [
  {
    q: "「まっし」は、どういう意味ですか？",
    a: "Wikipedia「金沢弁」は、尊敬の「まさる」の命令形が「まっし」で、現在は若い世代にも比較的使われると説明しています。励ましや勧誘に意味が変わってきたという指摘も紹介しています。辞典の語釈は「〜しなさい（優しい命令）」です。",
  },
  {
    q: "石川県の方言は、金沢弁のことですか？",
    a: "Wikipedia「金沢弁」は、「石川県の方言＝金沢弁」とするのは誤りだと書いています。金沢弁は、北陸方言の加賀方言の一種とされています。辞典の金沢弁の語には地域の注記がなく、語が石川県のどこまで通じるかは、辞典からは分かりません。",
  },
  {
    q: "「だら」は、きつい悪口ですか？",
    a: "辞典の語釈は「ばか・あほ」で、例文は「だらなこと言うとらんと、はよしまっし。」です。Wikipedia「金沢弁」は、「だら」を「アホ」「バカ」にあたる蔑称とし、語源を「足らず」とする説明を紹介しています。",
  },
];

export default function Page() {
  return (
    <ArticleShell article={article}>
      <FaqLd faq={FAQ} />
      <P>
        <strong>先に結論です。</strong>
        <strong>辞典の金沢弁の例文102文のうち、「まっし」「まっしま」で終わる文は9文、「げん」は8文、「がいね」「がいや」「がや」は7文でした。</strong>
        いちばん多い文末は「わ」の28文です。
      </P>
      <BigNums
        caption="方言ラボの辞典の金沢弁を、2026年11月29日に数えた自社集計です。"
        items={[
          { n: "9", unit: "文", label: "文末が「まっし」「まっしま」" },
          { n: "8", unit: "文", label: "文末が「げん」" },
          { n: "7", unit: "文", label: "文末が「がいね」「がや」など" },
        ]}
      />
      <P>
        Wikipedia「金沢弁」は、「まっし」「げん」「がいね」について、それぞれ説明を書いています。
        この記事では、方言ラボの辞典の例文で文末を数え、その説明と見比べました。
        なお、同記事には、独自研究を含む可能性の注意書きがあります。
      </P>

      <ArticleToc items={[
        { id: "s1", label: "「まっし」は、尊敬の命令形" },
        { id: "s2", label: "文末を数えると、「わ」が3割近い" },
        { id: "s3", label: "「げん」と「がいね」は、Wikipedia にどう書かれているか" },
        { id: "s4", label: "「だら」「あたる」を、Wikipedia と見比べる" },
        { id: "s5", label: "辞典の金沢弁は、どこの言葉と重なるか" },
        { id: "s6", label: "変換ツールに入れると、どう変わるか" },
        { id: "sx", label: "日常でよく使う語を、辞典で引く" },
        { id: "s7", label: "よくある質問" },
        { id: "s8", label: "まとめ" },
      ]} />

      <H2 id="s1">「まっし」は、尊敬の命令形</H2>
      <P>
        Wikipedia「金沢弁」は、金沢弁を北陸方言の加賀方言の一種とし、富山弁（特に呉西）と共通する表現が多いと書いています。
        尊敬の言い方には、「まさる」と、丁寧の「みす」があります。
      </P>
      <ArticleTable
        caption="Wikipedia「金沢弁」の敬語の説明（2026年11月29日取得）"
        heads={["形", "Wikipedia の説明", "出典として書かれているもの"]}
        rows={[
          ["まさる", "尊敬。現在は高齢層が中心", "加藤2001"],
          ["まっし", "「まさる」の命令形。若い世代にも比較的使われる", "加藤2001"],
          ["みす", "丁寧。共通語の「ます」にあたる", "岩井1959"],
          ["あそばせ", "丁寧な命令。花街の接客で多く使われた", "出典の表記なし"],
        ]}
      />
      <P>
        辞典の金沢弁の例文には、「まっし」で終わる文が8文、「まっしま」で終わる文が1文あります。
        「冷めんうちに食べまっし。」のような勧めの文のほか、「はよしまっし」「はよやりまっし」と、せかす文が2文です。
      </P>
      <SentenceList
        caption="辞典の金沢弁で、文末が「まっし」「まっしま」の例文（9文のうちの3文）"
        items={[
          { s: "冷めんうちに食べまっし。", note: "料理を勧める言い方" },
          { s: "今朝は道がきんかんなまなまや、気ぃつけまっし。", note: "道の凍結を知らせて、注意する" },
          { s: "ごたむいとらんと、はよやりまっし。", note: "文句を言わずに、せかす" },
        ]}
      />

      <H2 id="s2">文末を数えると、「わ」が3割近い</H2>
      <P>
        辞典の金沢弁の例文102文を、文末の形で数えました。
        文末が「わ」の文が28文で、約27％です。
        次に多いのが、「ね」「よ」「な」「て」などで終わる19文でした。
      </P>
      <BarFig
        items={[
          { label: "文末が「わ」", value: 28 },
          { label: "「ね」「よ」「な」「て」など", value: 19 },
          { label: "「や」「やね」「やなぁ」", value: 13 },
          { label: "文末が「まっし」「まっしま」", value: 9 },
          { label: "文末が「げん」", value: 8 },
          { label: "「がいね」「がいや」「がや」", value: 7 },
        ]}
        max={30}
        unit="文"
        ariaLabel="辞典の金沢弁102文の文末別の文数。わ28、ね・よ・な・てなど19、や・やね・やなぁ13、まっし9、げん8、がいね・がいや・がや7"
        caption="辞典の金沢弁の例文102文（2026年11月29日・自社集計。1文は最初に当てはまる形に1回だけ数え、残り18文は図にない形です）"
      />
      <P>
        <strong>「まっし」「げん」「がいね」を合わせても24文で、「わ」の28文より少なくなります。</strong>
        「わ」と、「ね」「よ」「な」「て」などの終助詞を合わせると、例文の半分近くになります。
      </P>

      <H2 id="s3">「げん」と「がいね」は、Wikipedia にどう書かれているか</H2>
      <P>
        Wikipedia「金沢弁」は、準体助詞（「の」にあたる語）の「がや」から、「が」「がん」「げ」「げん」などが生じたとしています。
        出典は野間2015です。
        若い世代では「ん」が主に使われるとも書いています。
      </P>
      <ArticleTable
        caption="Wikipedia「金沢弁」の語尾の説明と、辞典の例文（2026年11月29日）"
        heads={["語尾", "Wikipedia の説明", "辞典の例文"]}
        rows={[
          ["げん", "「がや」から生じた形のひとつ。若い世代の「ノダ」にあたる形式の表にも載る", "明日は休みなげん。"],
          ["がいね／がいや", "終助詞「いや／いね」を「が」などの後ろに付けた強調の形として書かれている（出典の表記なし）", "さっきからゆーとるがいね。"],
          ["がや", "準体助詞「が」に近い形。「がや」から「が」「がん」「げ」「げん」などが生じたとされる（野間2015）", "うちのあんか、もう働いとるがや。"],
          ["け", "疑問を表す終助詞。富山弁と共通とも書かれている", "元気にしとっけ？"],
        ]}
      />
      <P>
        辞典の例文では、「げん」が8文、「がいね」「がいや」「がや」が7文です。
        <strong>どちらが若い世代の言い方かは、辞典の例文からは分かりません。</strong>
        辞典の語には、年代の注記がないためです。
      </P>

      <H2 id="s4">「だら」「あたる」を、Wikipedia と見比べる</H2>
      <P>
        辞典の金沢弁の語のうち、Wikipedia「金沢弁」の語彙の節にも載っている語を並べました。
        意味はどれも一致しています。
      </P>
      <ArticleTable
        caption="辞典の金沢弁の語と、Wikipedia「金沢弁」の語彙の説明（2026年11月29日）"
        heads={["語", "辞典の語釈・例文", "Wikipedia の説明"]}
        rows={[
          ["だら", "ばか・あほ。「だらなこと言うとらんと、はよしまっし。」", "「アホ」「バカ」にあたる蔑称。語源は「足らず」"],
          ["あたる", "もらえる・いただく。「隣の家からお菓子あたったわ。」", "「ボーナスがあたる」のように、「もらえる」の意味"],
          ["りくつな", "よくできた・巧みな。「手作りけ？りくつなもんやねぇ。」", "共通語と違い、プラスの意味で使う"],
          ["きんかんなまなま", "路面が凍ってつるつるの状態", "路面凍結。暖冬と融雪装置の普及で、死語になりつつある"],
        ]}
      />
      <P>
        辞典にある「きときと」は、今回読んだ Wikipedia の語彙の節には見つかりませんでした。
        <strong>辞典の語の意味が、すべて Wikipedia で確かめられるわけではありません。</strong>
      </P>

      <H2 id="s5">辞典の金沢弁は、どこの言葉と重なるか</H2>
      <P>
        辞典の金沢弁102語のうち、同じ見出しが他の方言にも載っているのは19語でした。
        約19％です。
        いちばん多いのは、同じ北陸の富山弁の5語でした。
      </P>
      <BarFig
        items={[
          { label: "富山弁", value: 5 },
          { label: "静岡弁", value: 4 },
          { label: "飛騨弁", value: 3 },
          { label: "出雲弁", value: 3 },
        ]}
        max={6}
        unit="語"
        ariaLabel="辞典の金沢弁と同じ見出し語を持つ語数。富山弁5、静岡弁4、飛騨弁3、出雲弁3"
        caption="辞典の金沢弁102語と、同じ見出しを持つ語の数（上位4方言・2026年11月29日・自社集計）"
      />
      <P>
        富山弁と重なる5語は、「きときと」「だら」「だやい」「きのどくな」「あたる」です。
        富山弁の側から数えた結果は、
        <Link href="/blog/toyama-ben-cha-nene-bayaku" className={LINK}>富山弁の「ちゃ」を数えた記事</Link>
        にあります。
        一方で、同じ見出しでも意味が違う語がありました。
      </P>
      <ArticleTable
        caption="辞典の金沢弁と、同じ見出しで意味が違う語（2026年11月29日）"
        heads={["見出し語", "金沢弁の語釈", "静岡弁の語釈"]}
        rows={[
          ["だら", "ばか・あほ", "〜でしょ？・〜だよね？"],
          ["うら", "わたし（自分を指す一人称）", "先端、裏側"],
        ]}
      />
      <P>
        <strong>「だら」は、金沢弁では「ばか」、静岡弁では「〜でしょ？」です。</strong>
        静岡弁の側は、
        <Link href="/blog/shizuoka-imani-oeru" className={LINK}>静岡弁を1910年の辞典で読んだ記事</Link>
        で読めます。
      </P>

      <H2 id="s6">変換ツールに入れると、どう変わるか</H2>
      <P>
        ここまでの語や文を、方言ラボの
        <Link href="/translate/kanazawa" className={LINK}>金沢弁変換</Link>
        に入れました（2026年11月29日・ツールと同じ関数で実行）。
      </P>
      <ArticleTable
        caption="入れた語・文と、変換ツールの出力（2026年11月29日・方言ラボ自社実測）"
        heads={["向き", "入れた語・文", "出力"]}
        rows={[
          ["金沢弁→標準語", "この魚、きときとやぞ。", "この魚、新鮮なやぞ。（「やぞ」は残る）"],
          ["金沢弁→標準語", "今日はなんかだやいわー。", "今日はなんか疲れた〜。"],
          ["金沢弁→標準語", "冷めんうちに食べまっし。", "変わらない"],
          ["金沢弁→標準語", "明日は休みなげん。", "変わらない"],
          ["金沢弁→標準語", "さっきからゆーとるがいね。", "変わらない"],
          ["標準語→金沢弁", "ばか", "だら"],
          ["標準語→金沢弁", "疲れた", "だやい"],
          ["標準語→金沢弁", "ありがとう", "あんやと"],
        ]}
      />
      <P>
        語は直りますが、<strong>文末の「まっし」「げん」「がいね」は直りません。</strong>
        「まっし」「げん」「がいね」の文は24文あり、102文の約24％です。
        同じ限界は、
        <Link href="/blog/hogen-henkan-kawaranai" className={LINK}>方言変換で文が変わらない理由を420通りで数えた記事</Link>
        にまとめています。
      </P>

      <H2 id="sx">日常でよく使う語を、辞典で引く</H2>
      <P>
        「ありがとう」「とても」「だめ」「疲れた」。
        金沢弁で、この種の言葉をすぐ知りたい人向けに、辞典の見出し語から7語を並べました（2026年12月26日・方言ラボの辞典）。
      </P>
      <CompactTable
        caption="金沢弁の日常語と、辞典の語釈・例文（2026年12月26日・方言ラボの辞典）"
        heads={["場面", "語", "辞典の語釈", "辞典の例文"]}
        rows={[
          ["ありがとう", "あんやと", "ありがとう", "いつもあんやとねー。"],
          ["恐縮を込めたありがとう", "きのどくな", "ありがとう（恐縮を込めた感謝）", "まー、こんなにもろて、きのどくなー。"],
          ["丁寧なありがとう", "ごきみっつぁん", "（丁寧な）ありがとう", "あらぁ、ごきみっつぁんな。"],
          ["こんにちは", "こんね", "こんにちは", "こんね、お邪魔しますわ。"],
          ["だめ", "だちゃかん", "だめだ", "ほんなことしとったら、だちゃかんて。"],
          ["とても", "がんこ", "とても・すごく", "今日はがんこ寒いわ。"],
          ["つらい", "てきない", "つらい・しんどい", "熱っぽくて、なんかてきないがや。"],
        ]}
      />
      <P>
        <strong>つまずきやすい語：</strong>
        「がんこ」は、辞典の語釈が「とても・すごく」で、「がんこ寒い」は「とても寒い」の意味です。頑固者のことではありません。静岡弁にも、同じ見出しがあります。
      </P>
      <P>
        ここにない語は、
        <Link href="/translate/kanazawa" className={LINK}>金沢弁の変換ツール</Link>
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
        <li>辞典の金沢弁の例文102文のうち、「まっし」「まっしま」は9文、「げん」は8文、「がいね」「がいや」「がや」は7文。いちばん多いのは「わ」の28文。</li>
        <li>Wikipedia は、「まっし」を「まさる」の命令形、「げん」を「がや」から生じた形のひとつと説明している。年代は辞典からは分からない。</li>
        <li>「だら」「あたる」「りくつな」「きんかんなまなま」は、辞典と Wikipedia で意味が一致する。</li>
        <li>変換ツールは、「きときと」「だやい」などの語は直すが、文末の「まっし」「げん」「がいね」は直さない。</li>
      </ul>
      <P>
        次にやることは、気になる語を言葉一覧で引いて、例文の文末も一緒に読むことです。
      </P>
      <P>
        <Link href="/translate/kanazawa" className="inline-flex min-h-[48px] items-center text-sm font-bold text-primary-text underline underline-offset-2">
          → 金沢弁変換と、言葉一覧（意味・例文つき）
        </Link>
      </P>
      <P>
        <Link href="/quiz/kanazawa" className="inline-flex min-h-[48px] items-center text-sm font-bold text-primary-text underline underline-offset-2">
          → 金沢弁検定
        </Link>
      </P>

      <P>この記事の数字は、出どころで3つに分かれます。</P>
      <ul className="list-disc pl-6 mb-4 text-base leading-[1.95] space-y-2">
        <li>敬語・語尾・語彙の説明、加賀方言との関係：Wikipedia「金沢弁」の記述です。同記事には独自研究を含む可能性の注意書き（2008年4月付）があり、引用元の原典は確認していません。</li>
        <li>辞典の例文の数（28文・9文・8文・7文など）と、他の方言との重なり（19語・5語など）：方言ラボの辞典を2026年11月29日に数えた自社集計です。</li>
        <li>変換ツールの結果：同日に自社のツールを実行した出力です。</li>
      </ul>
      <P>
        金沢の「やくちゃもない」「ちゃがちゃが」「むさんこ」は、<Link href="/blog/mechakucha-hogen-waya-gocha-bayaku" className="text-primary-text underline underline-offset-2">「めちゃくちゃ」の方言の記事</Link>で、いちがいもんは<Link href="/blog/ganko-iji-waru-hogen-igosso-mokkosu-ikezu" className="text-primary-text underline underline-offset-2">「頑固者」の方言の記事</Link>で数えています。
      </P>


      <Note title="確かめたこと、確かめられていないこと">
        <ul className="list-disc pl-5 space-y-1.5">
          <li>
            確かめたこと：Wikipedia「金沢弁」の音韻・文法・語彙・加賀方言・敬語の節を2026年11月29日に読みました。辞典の集計と変換ツールの出力は、同日の自社集計・自社実行です。
          </li>
          <li>
            確かめられていないこと：「げん」「がいね」の使われる年代、辞典の金沢弁102語の出典、辞典の語が金沢市内と石川県の他の地域のどちらの言葉か。
          </li>
          <li>
            見方の限界：辞典の語数は方言ごとに違います。同じ見出しの語がないことは、その方言にその語がないことを意味しません。
          </li>
        </ul>
        そのため、これらを「金沢ではこう言う」と断定する形では書いていません。
      </Note>

      <P>
        「だら」の仲間（富山・鳥取・出雲）は、
        <Link href="/blog/baka-hogen-dara-tawake-ango" className="text-primary-text underline underline-offset-2">「ばか」の方言を辞典26語で数えた記事</Link>
        で読めます。
      </P>

      <P>
        金沢弁の「きまっし」は、
        <Link href="/blog/oide-hogen-kinsai-kinshai-nasai" className="text-primary-text underline underline-offset-2">「おいで」の言い方を35方言で数えた記事</Link>
        で読めます。
      </P>

      <Sources
        items={[
          {
            label: "Wikipedia「金沢弁」音韻・文法・語彙・加賀方言・敬語の節 2026年11月29日取得（独自研究を含む可能性の注意書きあり）",
            url: "https://ja.wikipedia.org/wiki/金沢弁",
          },
          {
            label: "方言ラボ 金沢弁変換ツールの実行結果・辞典の例文の集計（2026年11月29日・自社実測）",
            url: "https://hogen.mainichi-lab.com/translate/kanazawa",
          },
        ]}
      />
    </ArticleShell>
  );
}
