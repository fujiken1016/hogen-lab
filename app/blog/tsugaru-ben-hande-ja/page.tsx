import FaqLd from "@/components/FaqLd";
import type { Metadata } from "next";
import { ogMeta } from "@/lib/og";
import Link from "next/link";
import { ArticleShell, H2, P, Note, Sources } from "@/components/article";
import { getArticle } from "@/lib/articles";
import { ArticleToc } from "@/components/ArticleToc";
import { BarFig } from "@/components/BarFig";
import { StepFig } from "@/components/ArticleFigs";
import { ArticleTable, BigNums, SentenceList, CompactTable } from "@/components/ArticleBlocks";

const article = getArticle("tsugaru-ben-hande-ja")!;

export const metadata: Metadata = {
  title: `${article.title} | 方言ラボ`,
  description: article.description,
  alternates: { canonical: "https://hogen.mainichi-lab.com/blog/tsugaru-ben-hande-ja" },
  ...ogMeta({ title: `${article.title} | 方言ラボ`, description: article.description, path: "/blog/tsugaru-ben-hande-ja", type: "article", image: { path: "/og/blog-tsugaru-ben-hande-ja.jpg", alt: "津軽弁の文末「じゃ」と「はんで」" } }),
};

const LINK = "text-primary-text underline underline-offset-2";

const FAQ: { q: string; a: string }[] = [
  {
    q: "津軽弁と南部弁は、同じものですか？",
    a: "同じではありません。Wikipedia「津軽弁」は、津軽と南部の境がはっきりしていて、境をはさんで隣り合う村でも言葉が大きく違う例があると書いています。辞典の津軽弁84語のうち、南部弁にも載っている語は7語でした。",
  },
  {
    q: "「〜っぺ」は、津軽弁の語尾ですか？",
    a: "Wikipedia「津軽弁」は、「〜っぺ」は茨城弁をはじめ宮城県から千葉県にかけての語尾で、津軽は「〜だべ」だと説明しています。辞典の津軽弁の例文84文にも、語尾の「っぺ」は出てきません（「いっぺぇ」は語中の1文だけです）。",
  },
  {
    q: "「な」と「おめ」は、どちらが「あなた」ですか？",
    a: "辞典は、「な」を古風とし、現在は「おめ」が優勢と書いています。辞典の語釈は、Wikipedia「津軽弁」が、「な」は急速に衰退し、「おめ」が使われるようになったと書いているのに合わせてあります。1935年の『青森県方言集』には、「おめ」を使った例が載っています。",
  },
];

export default function Page() {
  return (
    <ArticleShell article={article}>
      <FaqLd faq={FAQ} />
      <P>
        <strong>先に結論です。</strong>
        <strong>辞典の津軽弁は、例文84文のうち23文が「〜じゃ」で終わり、11文に理由を言う「はんで」が出ていました。</strong>
      </P>
      <BigNums
        caption="方言ラボの辞典の津軽弁を、2026年11月28日に数えた自社集計です。"
        items={[
          { n: "84", unit: "文", label: "数えた例文" },
          { n: "23", unit: "文", label: "文末が「〜じゃ」" },
          { n: "11", unit: "文", label: "「はんで」で理由を言う" },
        ]}
      />
      <P>
        Wikipedia「津軽弁」は、「どさ」「ゆさ」をよく知られた津軽弁の表現とし、「どごさ行ぐの」「湯さ行ぐどご」の省略形と説明しています。
        同じ記事は、文末の「じゃ」を、動詞・形容詞に付いて意味を強める語と説明しています。
        この記事では、その2語が辞典にどう載っているかを見たうえで、文末の「じゃ」「はんで」「だっきゃ」などを数えます。
      </P>
      <P>
        あわせて、Wikipedia の説明との比べ方、津軽と南部の違い、他の方言との重なり、変換ツールの結果も確かめました。
      </P>

      <ArticleToc items={[
        { id: "s1", label: "「どさ」「ゆさ」は、辞典にどう載っているか" },
        { id: "s2", label: "文末を数えると、「〜じゃ」が一番多い" },
        { id: "s3", label: "「はんで」は、1932年の資料にもある" },
        { id: "s4", label: "Wikipedia の説明と、辞典の例文を見比べる" },
        { id: "s5", label: "津軽と南部は、別の言葉" },
        { id: "s6", label: "辞典の津軽弁は、どこの言葉と重なるか" },
        { id: "s7", label: "変換ツールに入れると、どう変わるか" },
        { id: "sx", label: "日常でよく使う語を、辞典で引く" },
        { id: "s8", label: "よくある質問" },
        { id: "s9", label: "まとめ" },
      ]} />

      <H2 id="s1">「どさ」「ゆさ」は、辞典にどう載っているか</H2>
      <P>
        辞典には、「どさ」と「ゆさ」が別々の語として載っています。
        「どさ」の語釈は「どこへ行くの？」、例文は「どさ」「ゆさ」の2語のやりとりです。
        「ゆさ」の語釈は「銭湯・お風呂」です。
      </P>
      <ArticleTable
        caption="辞典の津軽弁の「どさ」「ゆさ」（方言ラボ・2026年11月28日）"
        heads={["語", "辞典の語釈", "辞典の例文"]}
        rows={[
          ["どさ", "どこへ行くの？", "「どさ」「ゆさ」"],
          ["ゆさ", "銭湯・お風呂", "これからゆさ、行ぐべし。"],
        ]}
      />
      <P>
        <strong>辞典は、「どさ」の返事が「ゆさ」になる、2語だけの会話を例文にしています。</strong>
        ただ、辞典には語の成り立ちが書かれていません。
        Wikipedia は、いきなり「どさ」と言っても通じないと思われる、と注記しています。
      </P>
      <P>
        「ゆさ」は、出典照合の記録で、Wikipedia「津軽弁」の語彙の節に載る語として確認済みです。
        「どさ」は、出典照合の記録に項目がなく、出典の照合は済んでいません。
      </P>

      <H2 id="s2">文末を数えると、「〜じゃ」が一番多い</H2>
      <P>
        辞典の津軽弁の例文84文を、文末の形で数えました。
        一番多かったのは、文末が「じゃ」で終わる23文です。84文の約27％にあたります。
      </P>
      <BarFig
        items={[
          { label: "文末が「〜じゃ」", value: 23 },
          { label: "「はんで」（理由）", value: 11 },
          { label: "「〜てら」「〜でら」（〜ている）", value: 6 },
          { label: "「けろ」「てけ」「けで」（依頼）", value: 6 },
          { label: "文末が「〜な」", value: 5 },
          { label: "「〜んず」（〜のだ・〜か）", value: 4 },
          { label: "「〜だっきゃ」", value: 3 },
        ]}
        max={24}
        unit="文"
        ariaLabel="辞典の津軽弁84文の語尾別の文数。じゃ23、はんで11、てら6、けろ6、な5、んず4、だっきゃ3"
        caption="辞典の津軽弁の例文84文（2026年11月28日・自社集計。1文に複数の形が出るので、合計は84になりません）"
      />
      <P>
        「じゃ」で終わる文の中身を見ると、強調の言い方が目立ちます。
        「たんげしばれるじゃ」（とても凍えるほど寒い）、「わったどもらったじゃ」（たくさんもらった）のように、驚きや実感を伝える文です。
      </P>
      <SentenceList
        caption="辞典の津軽弁で、文末が「じゃ」の例文（23文のうちの3文）"
        items={[
          { s: "今朝はたんげしばれるじゃ", note: "「たんげ」（とても）＋「しばれる」（凍えるほど寒い）" },
          { s: "りんご、わったどもらったじゃ。", note: "「わったど」（たくさん）" },
          { s: "わも一緒に行ぐじゃ", note: "「わ」（私）＋「行ぐ」" },
        ]}
      />
      <P>
        <strong>Wikipedia「津軽弁」は、この「じゃ」を、文末の動詞・形容詞に付いて意味を強める語（「でぁ」とも）と書き、「さびじゃ（寒いな）」を例にしています。</strong>
        辞典の例文でも、強調や実感を伝える文が目立ちます。
        どの年代がよく使うかは、確かめていません。
      </P>

      <H2 id="s3">「はんで」は、1932年の資料にもある</H2>
      <P>
        理由を言う「はんで」は、11文に出ます。
        「明日早いはんで、もう寝るじゃ」のように、「だから」の意味で、文の途中に入ります。
      </P>
      <P>
        出典照合の記録には、1932年の『東奥日用語辭典及靑森縣方言集』の記録があります。
        同書は、「ハデ」を「であるからの意」、「シタハデ」を「それだから」と載せています。
        南部地方の特殊な語を示す△印は、付いていません。
      </P>
      <StepFig
        steps={[
          { title: "1932年の資料", sub: "「ハデ」（であるからの意）" },
          { title: "辞典の津軽弁", sub: "「はんで」（〜だから・理由）" },
          { title: "辞典の例文11文", sub: "「明日早いはんで、もう寝るじゃ」など" },
        ]}
        ariaLabel="1932年の資料の「ハデ」から、辞典の「はんで」、例文11文までの流れ"
        caption="語形は、1932年の資料が「ハデ」、辞典が「はんで」と、「ん」の有無が違います（出典照合の記録。原本は今回あらためて開いていません）。"
      />
      <P>
        ここで注意したいのは、語形が完全には一致していないことです。
        Wikipedia「津軽弁」は、理由の「はで」を、室町時代の京都で使われた「ほどに」が「ほでえ」「ほで」「はで」と変化したものと説明しています。
        辞典の「はんで」の「ん」がどこから来たかは、確認できていません。
      </P>

      <H2 id="s4">Wikipedia の説明と、辞典の例文を見比べる</H2>
      <P>
        Wikipedia「津軽弁」の文法の節から、辞典の例文で確かめられるものを並べました。
      </P>
      <ArticleTable
        caption="Wikipedia「津軽弁」の説明と、辞典の例文（2026年11月28日・自社集計）"
        heads={["Wikipedia の説明", "辞典の例文"]}
        rows={[
          ["意志・推量は「う」「よう」ではなく「べ」", "「これからゆさ、行ぐべし。」（べ）と「んだびょん」（推量の語尾）の2文"],
          ["「〜ている」にあたる形は「てら」「でら」", "「外で遊んでら」「畑さ行ってら」など6文"],
          ["文末の動詞・形容詞に付いて意味を強める「じゃ」（「でぁ」とも）", "文末が「じゃ」の例文は23文"],
          ["「〜っぺ」は茨城弁をはじめ宮城県から千葉県にかけての語尾。津軽は「〜だべ」", "語尾の「っぺ」は0文。「だべ」も0文"],
          ["「し」「す」、「ち」「つ」、「じ」「ず」を区別しない", "辞典の語は、ひらがなの表記で、発音の区別までは示していない"],
        ]}
      />
      <P>
        「べ」「びょん」の形が出る例文は、2文ありました。
        一方、「〜っぺ」は0文、「だべ」も0文でした。
        <strong>津軽弁の語尾を「っぺ」で想像すると、辞典の例文とも、Wikipedia の説明ともずれます。</strong>
      </P>

      <H2 id="s5">津軽と南部は、別の言葉</H2>
      <P>
        青森県の方言は、津軽地方と南部地方で大きく違います。
        1932年の『東奥日用語辭典及靑森縣方言集』も、凡例で、青森県の方言は津軽地方と南部地方で大いに異なると書いています。
        Wikipedia「津軽弁」は、境がはっきりしていて、境をはさんだ隣村どうしでも言葉が違う例があると説明しています。
      </P>
      <ArticleTable
        caption="津軽弁と南部弁（Wikipedia「津軽弁」・1932年の資料の凡例より）"
        heads={["区分", "地域", "資料の説明"]}
        rows={[
          ["津軽弁", "青森県の西部（津軽地方）", "北奥羽方言。弘前は丁寧で上品な言い方とされる"],
          ["南部弁", "青森県の東部（南部地方）", "津軽との境は明瞭。1932年の資料は、南部特有の語に△印を付けた"],
        ]}
      />
      <P>
        辞典の語には、津軽の中のどの町の言葉かという注記がありません。
        南部弁との違いは、
        <Link href="/translate/tsugaru" className={LINK}>津軽弁変換</Link>
        と、南部弁の変換ページを並べると、語ごとに確かめられます。
      </P>

      <H2 id="s6">辞典の津軽弁は、どこの言葉と重なるか</H2>
      <P>
        辞典の津軽弁84語のうち、同じ見出しが他の方言にも載っているのは18語でした。
        <strong>残りの66語は、辞典の中では津軽弁にだけ載っています。</strong>
      </P>
      <BarFig
        items={[
          { label: "南部弁", value: 7 },
          { label: "北海道弁", value: 5 },
          { label: "秋田弁", value: 5 },
          { label: "福島弁", value: 5 },
          { label: "山形弁", value: 3 },
        ]}
        max={8}
        unit="語"
        ariaLabel="辞典の津軽弁84語のうち、他の方言に同じ見出しがある語数。南部弁7、北海道弁5、秋田弁5、福島弁5、山形弁3"
        caption="辞典の津軽弁と同じ見出し語を持つ方言（2026年11月28日・自社集計。1語が複数の方言に載ることがあります）"
      />
      <P>
        重なりが一番多いのは南部弁の7語で、「しばれる」「けっぱる」「あんべ」「けっつ」などです。
        北海道弁とも、「あずましい」「しゃっこい」「しばれる」の3語を含む5語が重なります。
      </P>
      <P>
        一方、「けやぐ」（友達）、「じょっぱり」（頑固者）、「わんつか」（少し）は、他の方言には載っていません。
        <strong>これは辞典の見出しの重なりで、その語が実際にどの地域でどれだけ使われるかを示す数字ではありません。</strong>
      </P>

      <H2 id="s7">変換ツールに入れると、どう変わるか</H2>
      <P>
        ここまでの語や文を、方言ラボの津軽弁変換に入れました（2026年11月28日・ツールと同じ関数で実行）。
      </P>
      <ArticleTable
        caption="入れた語・文と、変換ツールの出力（2026年11月28日・方言ラボ自社実測）"
        heads={["向き", "入れた語・文", "出力"]}
        rows={[
          ["津軽弁→標準語", "ゆさ行ぐべし", "銭湯行ぐべし（「行ぐべし」は残る）"],
          ["津軽弁→標準語", "おめ、どさ行ぐんず？", "あなた、どさ行ぐんず？（「どさ」「んず」は残る）"],
          ["津軽弁→標準語", "までぇに拭いでけろじゃ", "丁寧に拭いでけろじゃ（「けろじゃ」は残る）"],
          ["津軽弁→標準語", "明日早いはんで、もう寝るじゃ", "変わらない"],
          ["標準語→津軽弁", "とても", "たんげ"],
          ["標準語→津軽弁", "友達", "けやぐ"],
          ["標準語→津軽弁", "ありがとう", "ありがとごす"],
        ]}
      />
      <P>
        「ゆさ」は「銭湯」に、「おめ」は「あなた」に、「までぇに」は「丁寧に」に直ります。
        一方、<strong>文末の「じゃ」「んず」「べし」と、理由の「はんで」は、直りません。</strong>
        「どさ」は、語釈が「どこへ行くの？」という文の形なので、「どさ行ぐ」の中では置き換わりませんでした。
      </P>
      <P>
        津軽弁の文末が変換で残ることは、
        <Link href="/blog/hogen-henkan-kawaranai" className={LINK}>方言変換で文が変わらない理由を420通りで数えた記事</Link>
        にもまとめています。
        同じ東北の仙台弁の文末は、
        <Link href="/blog/sendai-ben-ccha-dakara" className={LINK}>仙台弁の「〜っちゃ」を数えた記事</Link>
        で読めます。
      </P>

      <H2 id="sx">日常でよく使う語を、辞典で引く</H2>
      <P>
        挨拶・おいしい・かわいい・だめ、といった場面ごとに、辞典の津軽弁から7語を引きました。
        （2026年12月26日・方言ラボの辞典）
      </P>
      <CompactTable
        caption="津軽弁の日常語と、辞典の語釈・例文（2026年12月26日・方言ラボの辞典）"
        heads={["場面", "語", "辞典の語釈", "辞典の例文"]}
        rows={[
          ["ありがとう", "ありがとごす", "ありがとうございます", "手伝ってけで、ありがとごす"],
          ["おはよう", "おはようごす", "おはようございます", "おはようごす、今日も寒いの。"],
          ["とても", "たんげ", "すごく、とても", "今日はたんげさみな"],
          ["だめ", "まいね", "だめだ、いけない", "そったらことしてまいねじゃ"],
          ["おいしい", "め", "おいしい", "このりんご、め！"],
          ["かわいい", "めごい", "かわいい", "めごいわらしだっきゃ"],
          ["じゃあね", "へば", "じゃあね", "へばな、また明日。"],
        ]}
      />
      <P>
        <strong>つまずきやすい語：</strong>
        「め」は「目」ではなく「おいしい」で、例文は「このりんご、め！」です。「ける」は「蹴る」ではなく「あげる・くれる」（例文「余ったりんご、おめさける。」）。「じゃんぼ」は津軽弁では髪の毛ですが、辞典の茨城弁には「葬式」の意味で載っています。「ありがとごす」と「ありがどごす」は、辞典に両方の形があります。
      </P>
      <P>
        ここにない語は、
        <Link href="/translate/tsugaru" className={LINK}>津軽弁の変換ツール</Link>
        に標準語を入れると、辞典にある言い方で出ます。
      </P>

      <H2 id="s8">よくある質問</H2>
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

      <H2 id="s9">まとめ：次にやること</H2>
      <ul className="list-disc pl-6 mb-4 text-base leading-[1.95] space-y-2">
        <li>辞典の津軽弁の例文84文のうち、文末が「じゃ」の文が23文、「はんで」で理由を言う文が11文。</li>
        <li>「どさ」「ゆさ」は、辞典では別々の語。「どさ」の例文は、2語だけの会話になっている。</li>
        <li>「〜っぺ」は、辞典の例文に0文。Wikipedia も、津軽は「〜だべ」と説明している。</li>
        <li>変換ツールは、「ゆさ」「おめ」などの語は直すが、文末の「じゃ」「んず」と「はんで」は直さない。</li>
      </ul>
      <P>
        次にやることは、気になる語を言葉一覧で引いて、例文の文末も一緒に読むことです。
      </P>
      <P>
        <Link href="/translate/tsugaru" className="inline-flex min-h-[48px] items-center text-sm font-bold text-primary-text underline underline-offset-2">
          → 津軽弁変換と、言葉一覧（意味・例文つき）
        </Link>
      </P>
      <P>
        <Link href="/quiz/tsugaru" className="inline-flex min-h-[48px] items-center text-sm font-bold text-primary-text underline underline-offset-2">
          → 津軽弁検定
        </Link>
      </P>

      <P>この記事の数字は、出どころで3つに分かれます。</P>
      <ul className="list-disc pl-6 mb-4 text-base leading-[1.95] space-y-2">
        <li>津軽と南部の違い、「べ」「てら」「〜っぺ」の説明：Wikipedia「津軽弁」の記述です。引用元の原典は確認していません。</li>
        <li>辞典の例文の数（23文・11文など）と、他の方言との重なり（18語・7語など）：方言ラボの辞典を2026年11月28日に数えた自社集計です。</li>
        <li>変換ツールの結果：同日に自社のツールを実行した出力です。</li>
      </ul>

      <P>
        東北6方言の語が、辞典の見出しでどこまで重なるかは、<Link href="/blog/tohoku-6hogen-kasanari" className="text-primary-text underline underline-offset-2">東北6方言の語の重なりを15組数えた記事</Link>にまとめています。南部弁との違いは、<Link href="/blog/nanbu-ben-gansu-tsugaru-chigai" className="text-primary-text underline underline-offset-2">南部弁の「がんす」「べ」と文末「じゃ」を数えた記事</Link>で読めます。
      </P>
      <P>
        津軽の「じょっぱり」は、<Link href="/blog/ganko-iji-waru-hogen-igosso-mokkosu-ikezu" className="text-primary-text underline underline-offset-2">「頑固者」「意地悪」の方言の記事</Link>で、熊本のもっこす・土佐のいごっそうと並べています。「かちゃましい」は<Link href="/blog/mechakucha-hogen-waya-gocha-bayaku" className="text-primary-text underline underline-offset-2">「めちゃくちゃ」の方言の記事</Link>にあります。
      </P>


      <P>
        津軽弁で落花生（ピーナッツ）を指す「かんとまめ」「かんとめ」は、<Link href="/blog/kantomame-tsugaru-ben-rakkasei-peanuts" className="text-primary-text underline underline-offset-2">津軽弁の資料4つで書き方を確かめた記事</Link>で、ほかの地方の呼び名と並べています。
      </P>

      <P>
        津軽弁の「ねぷて」（眠い）と「ありがたくなる」（眠くなる）は、<Link href="/blog/nemui-hogen-nebutai-nebuttee-arigataku-naru" className="text-primary-text underline underline-offset-2">「眠い・寝る」の方言の記事</Link>で、他の方言と並べています。
      </P>

      <P>
        津軽弁の「わらはんど」（子どもたち）は、<Link href="/blog/akachan-kodomo-hogen-oboko-yaya-warabe" className="text-primary-text underline underline-offset-2">「赤ちゃん」「子ども」の方言の記事</Link>で、南部弁の「わらし」と並べています。
      </P>

      <P>
        津軽弁の「ぬぐだまる」（温まる）は、<Link href="/blog/atatakai-hogen-nukui-nukutai-nukka" className="text-primary-text underline underline-offset-2">あたたかいの方言の記事</Link>で、南部弁の同じ語と並べています。
      </P>

      <P>
        津軽弁の「しゃっこい」（冷たい）は<Link href="/blog/tsumetai-hogen-shakkoi-hyakkoi-hiyakoi" className="text-primary-text underline underline-offset-2">冷たいの方言の記事</Link>、「うそこぎ」（嘘つき）は<Link href="/blog/uso-usotsuki-hogen-usokogi-oge-suragoto" className="text-primary-text underline underline-offset-2">嘘の方言の記事</Link>、「あんべ」（具合）は<Link href="/blog/guai-warui-hogen-anbe-guts-nou" className="text-primary-text underline underline-offset-2">具合の方言の記事</Link>で、他の方言の語と並べています。
      </P>

      <Note title="確かめたこと、確かめられていないこと">
        <ul className="list-disc pl-5 space-y-1.5">
          <li>
            確かめたこと：Wikipedia「津軽弁」の方言区画・音韻・文法の節を2026年11月28日に読みました。辞典の例文の集計、他方言との重なりの集計、変換ツールの出力は、同日の自社集計・自社実行です。
          </li>
          <li>
            確かめたこと：出典照合の記録に残る、1932年『東奥日用語辭典及靑森縣方言集』の「ハデ」「シタハデ」と、1935年『青森県方言集』の「おめ」の記載。原本は今回あらためて開いていません。
          </li>
          <li>
            確かめられていないこと：文末の「じゃ」を使う年代、「どさ」「ゆさ」の2語会話の使われ方、辞典の津軽弁84語すべての出典、辞典の語が津軽のどの地域の言葉か。
          </li>
        </ul>
        そのため、これらを「津軽ではこう言う」と断定する形では書いていません。
      </Note>

      <P>
        津軽弁の「わったど」を含む、「たくさん」の方言は、
        <Link href="/blog/takusan-hogen-yoke-ippe-etto" className="text-primary-text underline underline-offset-2">「たくさん」の方言を辞典39語で数えた記事</Link>
        で読めます。
      </P>

      <P>
        津軽弁の「へば」は、
        <Link href="/blog/jaane-hogen-hona-shitakke-aba" className="text-primary-text underline underline-offset-2">「じゃあね」の言い方を35方言で数えた記事</Link>
        で読めます。
      </P>

      <Sources
        items={[
          {
            label: "Wikipedia「津軽弁」方言区画・音韻・文法・語彙の節 2026年11月28日取得",
            url: "https://ja.wikipedia.org/wiki/津軽弁",
          },
          {
            label: "東奥日報社編輯局編『東奥日用語辭典及靑森縣方言集』（1932）国立国会図書館デジタルコレクション（出典照合の記録）",
          },
          {
            label: "青森県立青森高等女学校国語科『青森県方言集』（1935）国立国会図書館デジタルコレクション（出典照合の記録）",
          },
          {
            label: "方言ラボ 津軽弁変換ツールの実行結果・辞典の例文の集計（2026年11月28日・自社実測）",
            url: "https://hogen.mainichi-lab.com/translate/tsugaru",
          },
        ]}
      />
    </ArticleShell>
  );
}
