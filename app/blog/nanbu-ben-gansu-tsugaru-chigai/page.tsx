import FaqLd from "@/components/FaqLd";
import type { Metadata } from "next";
import { ogMeta } from "@/lib/og";
import Link from "next/link";
import { ArticleShell, H2, P, Note, Sources } from "@/components/article";
import { getArticle } from "@/lib/articles";
import { ArticleToc } from "@/components/ArticleToc";
import { BarFig } from "@/components/BarFig";
import { ArticleTable, BigNums, SentenceList, CompactTable } from "@/components/ArticleBlocks";

const article = getArticle("nanbu-ben-gansu-tsugaru-chigai")!;

export const metadata: Metadata = {
  title: `${article.title} | 方言ラボ`,
  description: article.description,
  alternates: { canonical: "https://hogen.mainichi-lab.com/blog/nanbu-ben-gansu-tsugaru-chigai" },
  ...ogMeta({ title: `${article.title} | 方言ラボ`, description: article.description, path: "/blog/nanbu-ben-gansu-tsugaru-chigai", type: "article", image: { path: "/og/blog-nanbu-ben-gansu-tsugaru-chigai.jpg", alt: "南部弁と津軽弁の語尾の違い" } }),
};

const LINK = "text-primary-text underline underline-offset-2";

const FAQ: { q: string; a: string }[] = [
  {
    q: "「じぇじぇじぇ」は南部弁ですか？",
    a: "辞典の南部弁には、驚いたときの言葉として「じぇじぇじぇ」と「じゃじゃじゃ」の2語が載っています。Wikipedia「南部弁」は、「じぇじぇじぇ」を、岩手県久慈市の小袖海岸独特の感嘆詞と書き、テレビ小説『あまちゃん』で有名になったと紹介しています。南部弁の全域で言う言葉とまでは、書かれていません。",
  },
  {
    q: "南部弁と津軽弁は、同じ東北弁ですか？",
    a: "どちらも東北方言の北奥羽方言に入ります。ただし Wikipedia「南部弁」は、青森県内の方言は大きく津軽と南部に分かれると書いています。辞典の例文では、文末が「じゃ」の文は津軽弁84文のうち23文、南部弁95文のうち8文でした。",
  },
  {
    q: "辞典の南部弁は、青森・岩手・秋田のどこの言葉ですか？",
    a: "辞典の語には、地域の注記がほとんどありません。地名が出てくるのは、「〜がんす」の語釈の「盛岡の丁寧語」と、「おでんせ」の例文の「岩手」の2か所だけです。Wikipedia は、青森県の南部・岩手県の北部から中部・秋田県の鹿角地方に分けて説明しているため、辞典の語がどの県の言葉かは、この記事では決められません。",
  },
];

export default function Page() {
  return (
    <ArticleShell article={article}>
      <FaqLd faq={FAQ} />
      <P>
        <strong>先に結論です。</strong>
        <strong>辞典の南部弁95語のうち、東北のほかの5方言のどれかと同じ見出しを持つ語は28語でした。いちばん多く重なる相手は、東北では仙台弁の8語です。</strong>
      </P>
      <BigNums
        caption="方言ラボの辞典の南部弁を、2026年11月29日に数えた自社集計です。"
        items={[
          { n: "95", unit: "語", label: "数えた南部弁の語" },
          { n: "28", unit: "語", label: "東北の他5方言と重なる語" },
          { n: "5", unit: "文", label: "「〜がんす」の例文" },
        ]}
      />
      <P>
        南部弁は、江戸時代に南部氏が治めた地域の言葉です。
        青森県の東半分と、岩手県の北部から中部にまたがります。
        この記事では、辞典の語と例文を、津軽弁・秋田弁と並べて数えました。
      </P>

      <ArticleToc items={[
        { id: "s1", label: "南部弁は、どこの言葉か" },
        { id: "s2", label: "辞典の語を、東北の方言と突き合わせる" },
        { id: "s3", label: "津軽弁・秋田弁と、文末を並べて数える" },
        { id: "s4", label: "「がんす」「なっす」「なはん」を読む" },
        { id: "s5", label: "変換ツールに入れると、どう変わるか" },
        { id: "sx", label: "日常でよく使う語を、辞典で引く" },
        { id: "s6", label: "よくある質問" },
        { id: "s7", label: "まとめ" },
      ]} />

      <H2 id="s1">南部弁は、どこの言葉か</H2>
      <P>
        Wikipedia「南部弁」は、南部氏の領地だった地域の方言を南部弁と呼び、東北方言の北奥羽方言に分類されると書いています。
        青森・岩手・秋田の3県にまたがるため、「南部弁」と言うとき、どの県の人が言うかで範囲が変わるとも書いています。
      </P>
      <ArticleTable
        caption="Wikipedia「南部弁」の範囲の説明（2026年11月29日取得）"
        heads={["県", "範囲", "Wikipedia の説明"]}
        rows={[
          ["青森県", "県の東半分", "下北・上北・三八（三戸郡）の3つに分ける。下北は他との差が大きい"],
          ["岩手県", "北部から中部", "県南部は仙台藩だった地域で、別の「南奥羽方言」"],
          ["秋田県", "鹿角地方（鹿角市・小坂町）", "もとは南部氏の領地で、他の秋田弁とは区別される"],
        ]}
      />
      <P>
        <strong>岩手県の南部は、南部弁ではありません。</strong>
        Wikipedia は、岩手県内の方言を、旧南部藩の北部・中部と、旧仙台藩の南部に分けています。
        仙台弁の記事は、
        <Link href="/blog/sendai-ben-ccha-dakara" className={LINK}>「だから」は同意の言葉と読む仙台弁の記事</Link>
        にあります。
      </P>

      <H2 id="s2">辞典の語を、東北の方言と突き合わせる</H2>
      <P>
        辞典の南部弁95語の見出しを、ほかの方言の見出しと突き合わせました。
        重なりが多い順に並べると、いちばん多いのは意外にも、東北ではなく北海道弁の10語です。
        東北の中では、仙台弁が8語、秋田弁と津軽弁が7語でした。
      </P>
      <BarFig
        items={[
          { label: "北海道弁", value: 10 },
          { label: "仙台弁", value: 8 },
          { label: "秋田弁", value: 7 },
          { label: "津軽弁", value: 7 },
          { label: "福島弁", value: 6 },
          { label: "山形弁", value: 6 },
          { label: "新潟弁", value: 4 },
          { label: "茨城弁", value: 3 },
        ]}
        max={11}
        unit="語"
        ariaLabel="辞典の南部弁95語と、同じ見出しを持つ語数。北海道弁10、仙台弁8、秋田弁7、津軽弁7、福島弁6、山形弁6、新潟弁4、茨城弁3"
        caption="辞典の南部弁95語と、同じ見出しを持つ語の数（上位8方言・2026年11月29日・自社集計）"
      />
      <P>
        <strong>隣の津軽弁との重なりは7語で、仙台弁の8語より少なくなりました。</strong>
        Wikipedia「東北方言」は、北海道の海岸部の方言を、北奥羽方言に近いと書いています。
        重なりが多い順は、この説明と食い違うものではありません。
        ただし、重なる語が借用なのか同じ起源なのかは、見出しの一致だけでは決められません。
      </P>
      <ArticleTable
        caption="辞典の南部弁と仙台弁で、同じ見出しの8語（2026年11月29日）"
        heads={["見出し語", "南部弁の語釈", "仙台弁の語釈"]}
        rows={[
          ["こわい", "疲れた・だるい", "疲れた、体がだるい"],
          ["めんこい", "かわいい", "かわいい"],
          ["すける", "手伝う", "手伝う"],
          ["おごご", "漬物", "漬物"],
          ["おしょすい", "恥ずかしい", "恥ずかしい"],
          ["いずい", "しっくりこない・心地悪い", "しっくりこない、違和感がある"],
          ["ほでなす", "馬鹿者、愚か者", "ばか者、間抜け"],
          ["たごまる", "丸まってしまう", "服がよれて一か所に固まる"],
        ]}
      />
      <P>
        8語のうち、語釈が同じか近いのは7語です。
        「たごまる」だけは、丸まるのか、服がよれるのか、場面が違います。
        南部弁・仙台弁・山形弁・福島弁の「こわい」は、どれも疲れたの意味です。
        標準語の「疲れた」を変換ツールに入れても、この4方言はすべて「こわい」になります。
        福島の「こわい」は、
        <Link href="/blog/fukushima-kowai-tsukareta" className={LINK}>福島弁の「こわい」を読んだ記事</Link>
        にあります。
      </P>

      <H2 id="s3">津軽弁・秋田弁と、文末を並べて数える</H2>
      <P>
        次に、辞典の例文を、津軽弁84文・南部弁95文・秋田弁93文で数えました。
        同じ数え方を3方言に当てています。
        1文が複数の形に当てはまるときは、それぞれに数えています。
      </P>
      <ArticleTable
        caption="辞典の例文で、形ごとに数えた文の数（2026年11月29日・自社集計）"
        heads={["形", "津軽弁（84文）", "南部弁（95文）", "秋田弁（93文）"]}
        rows={[
          ["文末が「じゃ」", "23文", "8文", "6文"],
          ["文末が「べ」", "0文", "5文", "6文"],
          ["理由の「はんで」", "11文", "3文", "1文"],
          ["理由の「がら」", "0文", "7文", "8文"],
          ["「〜がんす」", "0文", "5文", "0文"],
        ]}
      />
      <P>
        <strong>津軽弁の例文は「じゃ」と「はんで」が多く、南部弁は「べ」と「がんす」が目立ちます。</strong>
        津軽弁の記事では、「はんで」を理由の言い方として読みました。
        その記事は、
        <Link href="/blog/tsugaru-ben-hande-ja" className={LINK}>津軽弁の「じゃ」「はんで」を数えた記事</Link>
        です。
      </P>
      <BarFig
        items={[
          { label: "津軽弁の文末「じゃ」", value: 23 },
          { label: "南部弁の文末「じゃ」", value: 8 },
          { label: "秋田弁の文末「じゃ」", value: 6 },
        ]}
        max={24}
        unit="文"
        ariaLabel="辞典の例文で文末が「じゃ」の文の数。津軽弁84文のうち23、南部弁95文のうち8、秋田弁93文のうち6"
        caption="文末が「じゃ」の例文（津軽弁84文・南部弁95文・秋田弁93文・2026年11月29日・自社集計）"
      />
      <P>
        Wikipedia「南部弁」は、理由の言い方として、青森県の南部地方に「すけ／しけ」、下北に「すて」、三戸郡に「へんで」、岩手県では主に「から」を挙げています。
        岩手県北部には「はんて」もあるとしています。
        辞典の例文に「すけ」「すて」の形は0文で、理由は「がら」が7文、「はんで」が3文です。
        <strong>辞典の「はんで」は、Wikipedia の「はんて」と同じ語とは、表記が違うため断定できません。</strong>
      </P>

      <H2 id="s4">「がんす」「なっす」「なはん」を読む</H2>
      <P>
        辞典の南部弁には、「がんす」で終わる語が5語あります。
        「〜がんす」「おもさげながんす」「おはよがんす」「ありがとがんす」「おばんでがんす」で、どれも丁寧なあいさつや返事です。
        辞典は「〜がんす」を、「盛岡の丁寧語」と説明しています。
      </P>
      <SentenceList
        caption="辞典の南部弁で、丁寧な言い方の例文（95文のうちの4文）"
        items={[
          { s: "おかげさまで元気でがんす。", note: "「〜でがんす」は「〜です」。辞典は盛岡の丁寧語と説明" },
          { s: "わざわざ来てけで、ありがとがんす。", note: "「けで」は「くれて」。「ありがとがんす」は、ありがとうございます" },
          { s: "おはよがんす、今日も冷えるなっす", note: "「なっす」は文末の丁寧な言い方。辞典で「なっす」を含む文は、この1文だけ" },
          { s: "あのなはん、ちょっと聞いでけろ", note: "「あのなはん」は「あのね」。「けろ」は「してください」" },
        ]}
      />
      <P>
        Wikipedia「南部弁」は、岩手県の中北部で、主に女性が親しみを込めて言う「なはん」と、男女とも使う丁寧な「なっす」を挙げています。
        一方、<strong>Wikipedia の「南部弁」「東北方言」の記事には、「がんす」は出てきません。</strong>
        そのため、「がんす」が南部弁のどの地域で、どの世代が使うのかは、この記事では確かめられていません。
      </P>

      <H2 id="s5">変換ツールに入れると、どう変わるか</H2>
      <P>
        ここまでの文や語を、方言ラボの
        <Link href="/translate/iwate" className={LINK}>南部弁変換</Link>
        に入れました（2026年11月29日・ツールと同じ関数で実行）。
      </P>
      <ArticleTable
        caption="入れた語・文と、変換ツールの出力（2026年11月29日・方言ラボ自社実測）"
        heads={["向き", "入れた語・文", "出力"]}
        rows={[
          ["南部弁→標準語", "わらしずいぶんおがったなや。", "子どもずいぶんおがったなや。"],
          ["南部弁→標準語", "重ぇはんでたないでけろ。", "重ぇはんでたないでしてください。"],
          ["南部弁→標準語", "おかげさまで元気でがんす。", "変わらない"],
          ["南部弁→標準語", "お茶っこ飲むべ", "変わらない"],
          ["標準語→南部弁", "疲れた", "こわい"],
          ["標準語→南部弁", "捨てる", "投げる"],
          ["標準語→南部弁", "ありがとう", "ありがとうがんす"],
        ]}
      />
      <P>
        「わらし」「けろ」のように、辞典に見出しがある語は直ります。
        一方、<strong>「がんす」「べ」「じゃ」のような文末の形は、直りません。</strong>
        「重ぇはんでたないでけろ」は、「けろ」だけが「してください」に変わり、「たないで」が残りました。
        同じ限界は、
        <Link href="/blog/hogen-henkan-kawaranai" className={LINK}>方言変換で文が変わらない理由を420通りで数えた記事</Link>
        にまとめています。
      </P>

      <H2 id="sx">日常でよく使う語を、辞典で引く</H2>
      <P>
        「がんす」の語尾の次に、日常の言い方を知りたい人向けに、辞典の南部弁から7語だけ並べました。
        （2026年12月26日・方言ラボの辞典）
      </P>
      <CompactTable
        caption="南部弁の日常語と、辞典の語釈・例文（2026年12月26日・方言ラボの辞典）"
        heads={["場面", "語", "辞典の語釈", "辞典の例文"]}
        rows={[
          ["かわいい", "めんこい", "かわいい", "このわらしっこ、めんこいなぁ。"],
          ["がんばる", "けっぱる", "がんばる", "明日の試合、最後までけっぱれよ！"],
          ["ひどく冷え込む", "しばれる", "ひどく冷え込む", "今朝はえらいしばれるなぁ、道こおってるぞ。"],
          ["大変だ", "ゆるぐね", "大変だ、楽ではない", "この坂道上るのはゆるぐねぇ"],
          ["だめだ", "わがね", "だめだ", "それだば、わがねじゃ。"],
          ["どうして", "なして", "どうして・なぜ", "なして来ながったのや？"],
          ["恥ずかしい", "おしょすい", "恥ずかしい", "みんなの前で歌うのはおしょすい。"],
        ]}
      />
      <P>
        <strong>つまずきやすい語：</strong>
        「ねまる」は南部弁では「座る、くつろぐ」（例文「こたつさねまって茶っこ飲むべ」）ですが、辞典の博多弁・長崎弁では「（食べ物が）腐る」です。「ちょす」は「触る・いじる」（例文「それ、ちょすなって言ったべ。」）で、北海道弁・山形弁にも同じ語釈で載っています。「あべ」は「行こう・おいで」（例文「はやぐあべ、バス来るぞ。」）で、辞典の秋田弁にも同じ形があります。
      </P>
      <P>
        ここにない語は、
        <Link href="/translate/iwate" className="text-primary-text underline underline-offset-2">南部弁の変換ツール</Link>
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
        <li>辞典の南部弁95語のうち、東北の他5方言と重なるのは28語。いちばん多い相手は北海道弁の10語で、東北では仙台弁の8語。</li>
        <li>例文で文末が「じゃ」の文は、津軽弁23文、南部弁8文、秋田弁6文。南部弁は「べ」が5文、「〜がんす」が5文。</li>
        <li>「がんす」は辞典で盛岡の丁寧語とされるが、Wikipedia の記事には出てこない。</li>
        <li>変換ツールは、「わらし」「けろ」などの語は直すが、文末の「がんす」「べ」は直さない。</li>
      </ul>
      <P>
        次にやることは、気になる語を言葉一覧で引いて、例文の語尾も一緒に読むことです。
      </P>
      <P>
        <Link href="/translate/iwate" className="inline-flex min-h-[48px] items-center text-sm font-bold text-primary-text underline underline-offset-2">
          → 南部弁変換と、言葉一覧（意味・例文つき）
        </Link>
      </P>
      <P>
        <Link href="/quiz/iwate" className="inline-flex min-h-[48px] items-center text-sm font-bold text-primary-text underline underline-offset-2">
          → 南部弁検定
        </Link>
      </P>
      <P>
        東北の6方言どうしの重なりを数えた記事は、
        <Link href="/blog/tohoku-6hogen-kasanari" className={LINK}>東北6方言の語の重なりを15組で数えた記事</Link>
        で読めます。
        秋田弁の「かだる」「たぐ」は、
        <Link href="/blog/akita-kadaru-tagu" className={LINK}>秋田弁の古い方言集を読んだ記事</Link>
        にあります。
      </P>

      <P>この記事の数字は、出どころで3つに分かれます。</P>
      <ul className="list-disc pl-6 mb-4 text-base leading-[1.95] space-y-2">
        <li>南部弁の範囲、「なはん」「なっす」「すけ」「すて」「へんで」「はんて」の説明、「じぇじぇじぇ」の説明、北海道海岸部方言の位置づけ：Wikipedia「南部弁」「東北方言」の記述です。引用元の原典は確認していません。</li>
        <li>辞典の語の重なり（28語・10語・8語など）と、例文の形の数（8文・5文・7文など）：方言ラボの辞典を2026年11月29日に数えた自社集計です。津軽弁・秋田弁も同じ数え方です。</li>
        <li>変換ツールの結果：同日に自社のツールを実行した出力です。</li>
      </ul>

      <P>
        津軽弁で落花生を指す「かんとまめ」は、<Link href="/blog/kantomame-tsugaru-ben-rakkasei-peanuts" className="text-primary-text underline underline-offset-2">津軽弁の資料4つで書き方を確かめた記事</Link>にあります。南部弁の「けろ」「けんだ」（ください）は、<Link href="/blog/kudasai-hogen-kero-nanshou-tsukaasai-yanse" className="text-primary-text underline underline-offset-2">「〜してください」の方言の記事</Link>で他の地方と並べています。
      </P>

      <P>
        南部弁の「おぼっこ」（赤ちゃん）と「わらし」（子ども）は、<Link href="/blog/akachan-kodomo-hogen-oboko-yaya-warabe" className="text-primary-text underline underline-offset-2">「赤ちゃん」「子ども」の方言の記事</Link>で、ほかの方言と並べています。
      </P>

      <P>
        南部弁の「まつぽい」（まぶしい）は、<Link href="/blog/mabushii-hogen-hidoroi-ababai-matsupoi" className="text-primary-text underline underline-offset-2">「まぶしい」の方言の記事</Link>で、福島弁の似た形と並べています。
      </P>

      <P>
        南部弁の「ぬぐだまる」「ちゃっこい」は、<Link href="/blog/atatakai-hogen-nukui-nukutai-nukka" className="text-primary-text underline underline-offset-2">あたたかいの方言の記事</Link>と<Link href="/blog/ookii-chiisai-hogen-zunee-ikai-koma" className="text-primary-text underline underline-offset-2">大きい・小さいの方言の記事</Link>で、他の方言の語と並べています。
      </P>

      <P>
        南部弁の「はっけぇ」（冷たい）と「しばれる」は<Link href="/blog/tsumetai-hogen-shakkoi-hyakkoi-hiyakoi" className="text-primary-text underline underline-offset-2">冷たいの方言の記事</Link>、「ほらふぎ」「うそまげる」は<Link href="/blog/uso-usotsuki-hogen-usokogi-oge-suragoto" className="text-primary-text underline underline-offset-2">嘘の方言の記事</Link>、「あんべ」は<Link href="/blog/guai-warui-hogen-anbe-guts-nou" className="text-primary-text underline underline-offset-2">具合の方言の記事</Link>にあります。
      </P>

      <Note title="確かめたこと、確かめられていないこと">
        <ul className="list-disc pl-5 space-y-1.5">
          <li>
            確かめたこと：Wikipedia「南部弁」「東北方言」を2026年11月29日に読みました。辞典の集計と変換ツールの出力は、同日の自社集計・自社実行です。
          </li>
          <li>
            確かめられていないこと：重なった語が借用か同じ起源か、辞典の「がんす」の使用地域と世代、辞典の南部弁95語の出典、語が青森・岩手・秋田のどの県の言葉か、辞典の「はんで」と Wikipedia の「はんて」が同じ語か。
          </li>
          <li>
            見方の限界：辞典の語数は方言ごとに違います。同じ見出しの語がないことは、その方言にその語がないことを意味しません。
          </li>
        </ul>
        そのため、これらを「南部弁は仙台弁に近い」と断定する形では書いていません。
      </Note>

      <Sources
        items={[
          {
            label: "Wikipedia「南部弁」範囲・区分・文法の節 2026年11月29日取得（参考文献に平山輝男ほか編『日本のことばシリーズ』青森県・岩手県、飯豊毅一ほか編『講座方言学4』）",
            url: "https://ja.wikipedia.org/wiki/南部弁",
          },
          {
            label: "Wikipedia「東北方言」概要・下位方言の節 2026年11月29日取得",
            url: "https://ja.wikipedia.org/wiki/東北方言",
          },
          {
            label: "方言ラボ 南部弁変換ツールの実行結果・辞典の語と例文の集計（2026年11月29日・自社実測）",
            url: "https://hogen.mainichi-lab.com/translate/iwate",
          },
        ]}
      />
    </ArticleShell>
  );
}
