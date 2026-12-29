import FaqLd from "@/components/FaqLd";
import type { Metadata } from "next";
import { ogMeta } from "@/lib/og";
import Link from "next/link";
import { ArticleShell, H2, P, Note, Sources } from "@/components/article";
import { getArticle } from "@/lib/articles";
import { ArticleToc } from "@/components/ArticleToc";
import { BarFig } from "@/components/BarFig";
import { ArticleTable, BigNums, SentenceList, CompactTable } from "@/components/ArticleBlocks";

const article = getArticle("hiroshima-ben-ware-odore-ninshou")!;

export const metadata: Metadata = {
  title: `${article.title} | 方言ラボ`,
  description: article.description,
  alternates: { canonical: "https://hogen.mainichi-lab.com/blog/hiroshima-ben-ware-odore-ninshou" },
  ...ogMeta({ title: `${article.title} | 方言ラボ`, description: article.description, path: "/blog/hiroshima-ben-ware-odore-ninshou", type: "article", image: { path: "/og/blog-hiroshima-ben-ware-odore-ninshou.jpg", alt: "広島弁の「われ」「おどれ」は怒っている？" } }),
};

const LINK = "text-primary-text underline underline-offset-2";

const FAQ: { q: string; a: string }[] = [
  {
    q: "広島弁の「われ」は、けんかを売る言葉ですか？",
    a: "辞典の語釈は「おまえ、あなた」で、例文は行き先を聞く「われ、どこ行きよるんな。」です。「おどれ」「おんどりゃ」は、辞典も乱暴な二人称、強い口調としています。「われ」は、Wikipedia が書く「わりゃ」（元はおそらく「我は」）に近い語で、都市部では威嚇、田舎では親しい相手に使われるとされます。1933年の資料は、「われ」を「君」にあたる二人称として載せています。語そのものより、場面と口調で決まる語として読むのが安全です。",
  },
  {
    q: "広島弁と備後弁は、同じものですか？",
    a: "同じではありません。Wikipedia「広島弁」は、広島県の方言を、西部（旧安芸国）の安芸弁と東部（旧備後国）の備後弁に分けています。辞典の語には地域の注記がなく、どの語が県内のどこの言葉かは、語ごとには分かりません。",
  },
  {
    q: "理由を言うときは、「けえ」と「けん」のどちらですか？",
    a: "Wikipedia「広島弁」は、どちらも理由を表す語として挙げています。辞典の広島弁の例文87文では、「けえ」「けぇ」が19文に出る一方、理由の「けん」は出てきませんでした（「いけんよ」の語中の1文だけです）。",
  },
];

export default function Page() {
  return (
    <ArticleShell article={article}>
      <FaqLd faq={FAQ} />
      <P>
        <strong>先に結論です。</strong>
        <strong>辞典の広島弁には二人称が3語（われ・おどれ・おんどりゃ）あり、87文の例文のうち19文が「けえ」で理由を言っていました。</strong>
      </P>
      <BigNums
        caption="方言ラボの辞典の広島弁を、2026年11月28日に数えた自社集計です。"
        items={[
          { n: "87", unit: "文", label: "数えた例文" },
          { n: "19", unit: "文", label: "「けえ」「けぇ」で理由を言う" },
          { n: "3", unit: "語", label: "二人称の見出し語" },
        ]}
      />
      <P>
        「われ」「おどれ」と聞くと、けんかの場面を思い浮かべる人もいます。
        辞典で、乱暴・強い口調の注記があるのは「おどれ」「おんどりゃ」で、「われ」にはありません。
        近い形の「わりゃ」を、Wikipedia「広島弁」は、都市部では威嚇、海沿いや田舎では高齢者が親しい相手への日常語と書いています。
        この記事では、二人称の3語を辞典の語釈と例文で並べ、その説明と見比べます。
      </P>
      <P>
        あわせて、広島県内の方言の区分、文末の数え方、他の方言との重なり、変換ツールの結果も確かめました。
      </P>

      <ArticleToc items={[
        { id: "s1", label: "二人称は「われ」「おどれ」「おんどりゃ」の3語" },
        { id: "s2", label: "同じ二人称でも、例文の場面は違う" },
        { id: "s3", label: "広島県内は、安芸と備後に分かれる" },
        { id: "s4", label: "文末と理由を数えると" },
        { id: "s5", label: "「ぶち」の仲間は、どれくらいあるか" },
        { id: "s6", label: "辞典の広島弁は、どこの言葉と重なるか" },
        { id: "s7", label: "変換ツールに入れると、どう変わるか" },
        { id: "sx", label: "日常でよく使う語を、辞典で引く" },
        { id: "s8", label: "よくある質問" },
        { id: "s9", label: "まとめ" },
      ]} />

      <H2 id="s1">二人称は「われ」「おどれ」「おんどりゃ」の3語</H2>
      <P>
        辞典の広島弁には、相手を呼ぶ語が3つ載っています。
        語釈と例文を、そのまま並べます。
      </P>
      <ArticleTable
        caption="辞典の広島弁の二人称（方言ラボ・2026年11月28日）"
        heads={["語", "辞典の語釈", "辞典の例文"]}
        rows={[
          ["われ", "おまえ、あなた", "われ、どこ行きよるんな。"],
          ["おどれ", "お前（乱暴な二人称）", "おどれ、いいかげんにせえよ。"],
          ["おんどりゃ", "お前（強い口調の二人称）", "おんどりゃ、なめとんのか。"],
        ]}
      />
      <P>
        「われ」だけ、語釈に「乱暴」「強い口調」の注記がありません。
        例文も、叱る文ではなく、行き先を聞く文です。
      </P>
      <P>
        Wikipedia「広島弁」は、「おどりゃー」「おどれ」を「お前」の意としたうえで、けんかのときに相手を威嚇するための言葉と説明しています。
        日常会話ではまず使われない、とも書いています。
        「あんた」「あんたあ」は「あなた」の意として挙げています。
      </P>
      <P>
        同じ記事は、「わりゃ」も「お前は」の意と書いています。
        都市部では威嚇に使われ、海沿いや田舎では、高齢者が親しい相手に日常的に使うと説明されています。
        同じ項は、「わりゃ」の元はおそらく古語の「我（われ）は」だと書いています。
        <strong>「われ」そのものの見出しは、見つかりませんでした。</strong>
      </P>
      <P>
        一方、辞典の出典照合の記録には、広島県が調べた1933年の資料の記録があります。
      </P>
      <ArticleTable
        caption="『廣島縣方言の研究』（村岡淺夫編・1933）の記載（方言ラボの出典照合の記録。原本は今回あらためて開いていません）"
        heads={["見出し", "標準語の欄", "使用地の欄"]}
        rows={[
          ["ワレ", "君", "各地に點在"],
          ["オドレ", "貴樣", "縣下各地"],
        ]}
      />
      <P>
        <strong>1933年の時点で、「われ」は各地に点在、「おどれ」は県内各地で使われると記録されていた、ということです。</strong>
        この資料は2語とも二人称として載せていて、威嚇の語かどうかまでは、出典照合の記録からは分かりません。
      </P>

      <H2 id="s2">同じ二人称でも、例文の場面は違う</H2>
      <P>
        辞典の例文87文のうち、相手を呼ぶ語が出てくるのは6文でした。
        内訳は、「われ」が2文、「あんた」が2文、「おどれ」と「おんどりゃ」が1文ずつです。
      </P>
      <SentenceList
        caption="辞典の広島弁の例文のうち、二人称が出る6文（全文）"
        items={[
          { s: "われ、どこ行きよるんな。", note: "行き先を聞く。「われ」は、語釈に乱暴の注記がない" },
          { s: "ほんまにわれはずんぼじゃのう。", note: "聞こえないふりをする人への、あきれた言い方" },
          { s: "あんた、なにいよーるんなら。", note: "「あんた」でも、問いただす口調" },
          { s: "よいよあんたはしょうがない人じゃねえ。", note: "「あんた」を、あきれ半分に使う" },
          { s: "おどれ、いいかげんにせえよ。", note: "語釈が「乱暴な二人称」。叱る場面" },
          { s: "おんどりゃ、なめとんのか。", note: "語釈が「強い口調」。詰め寄る場面" },
        ]}
      />
      <P>
        6文のうち、語釈に乱暴・強い口調の注記があるのは「おどれ」と「おんどりゃ」の2文です。
        <strong>「われ」と「あんた」の4文は、語そのものより、続く言い方で温度が決まっています。</strong>
      </P>

      <H2 id="s3">広島県内は、安芸と備後に分かれる</H2>
      <P>
        Wikipedia「広島弁」は、広島県の方言を、旧安芸国の安芸弁と、旧備後国の備後弁に分けています。
        違いの例として、アクセントの型と、「ばかり」の言い方を挙げています。
      </P>
      <ArticleTable
        caption="広島県内の方言の区分（Wikipedia「広島弁」より・2026年11月28日取得）"
        heads={["区分", "地域", "アクセント", "「ばかり」", "分類"]}
        rows={[
          ["安芸弁（広島弁）", "西部（旧安芸国）", "中輪東京式", "バッカリ", "西中国方言"],
          ["備後弁（福山弁）", "東部（旧備後国）", "内輪東京式", "バー", "東山陽方言（岡山弁と同じ）"],
        ]}
      />
      <P>
        広島弁は、山口弁や石見弁と近い西中国方言に位置づけられています。
        備後弁は、岡山弁と同じ東山陽方言に分けられています。
        岡山県内の違いは、
        <Link href="/blog/okayama-bizen-bitchu-mimasaka" className={LINK}>備前・備中・美作で言葉は違うのかを読んだ記事</Link>
        にあります。
      </P>
      <P>
        <strong>辞典の広島弁の語には、地域の注記がありません。</strong>
        「われ」や「ぶち」が安芸と備後のどちらで多く使われるかは、語ごとには分かりません。
      </P>

      <H2 id="s4">文末と理由を数えると</H2>
      <P>
        辞典の広島弁の例文87文を、文末と、文の途中の言い方で数えました。
        一番多かったのは、理由を言う「けえ」「けぇ」の19文です。
      </P>
      <BarFig
        items={[
          { label: "「けえ」「けぇ」（理由）", value: 19 },
          { label: "「のう」「のー」「のぉ」（〜ね）", value: 14 },
          { label: "「〜んよ」（説明）", value: 9 },
          { label: "「〜んさい」（〜なさい）", value: 8 },
          { label: "「〜とる」（〜ている・結果が残る）", value: 8 },
          { label: "「〜よる」（〜ている・進行中）", value: 7 },
        ]}
        max={20}
        unit="文"
        ariaLabel="辞典の広島弁87文の語尾別の文数。けえ19、のう14、んよ9、んさい8、とる8、よる7"
        caption="辞典の広島弁の例文87文（2026年11月28日・自社集計。1文に複数の形が出るので、合計は87になりません）"
      />
      <P>
        Wikipedia「広島弁」は、「とる」を結果が残っている状態、「よる」を進行中の動作と説明しています。
        例として「あめがふりよる」を挙げています。
        辞典の例文でも、「テレビ見よる」は進行中、「赤うなっとる」は結果が残った状態です。
      </P>
      <P>
        「じゃ」も、87文のうち18文に出ます。
        ただし、この18文には「じゃろ」「じゃけえ」「じゃのう」なども含まれます。
        Wikipedia の語彙の欄は、断定の「じゃ」が語尾に残るのは広島県周辺だけだと紹介しています。
        文法の欄は、広島弁や岡山弁では「じゃ」が今も強いと書いています。
      </P>
      <P>
        理由の「けん」は、辞典の広島弁の例文に出てきませんでした。
        「けえ」と「けん」はどちらも理由の語と説明されていますが、辞典の例文では「けえ」だけでした。
        ただし、これは辞典の例文の話で、実際の使われ方の比率ではありません。
      </P>

      <H2 id="s5">「ぶち」の仲間は、どれくらいあるか</H2>
      <P>
        広島弁といえば「ぶち」を思い浮かべる人が多いはずです。
        Wikipedia「広島弁」は、「ぶち」を「とても」の意とし、「ばり」を「ぶち」の最上級にあたる言い方と説明しています。
      </P>
      <P>
        辞典には「ばり」はありません。
        「たくさん」「本当に」にあたる語は、次の6語が載っています。
      </P>
      <ArticleTable
        caption="辞典の広島弁の「とても」「たくさん」「本当に」にあたる語（方言ラボ・2026年11月28日）"
        heads={["語", "辞典の語釈", "辞典の例文"]}
        rows={[
          ["ぶち", "とても・すごく", "このお好み焼き、ぶちうまいのぉ。"],
          ["ぼっこー", "たくさん", "魚がぼっこー釣れたんよ。"],
          ["えっと", "たくさん・多く", "そがいにえっと買うてどうするん？"],
          ["ようけ", "たくさん", "ええ野菜がようけ採れたで。"],
          ["げに", "本当に", "げに今日は暑いのう。"],
          ["よいよ", "本当に、まったく", "よいよあんたはしょうがない人じゃねえ。"],
        ]}
      />
      <P>
        Wikipedia は、「よおけぇ」と「えっと」に使い分けの傾向が見られる場合もあると紹介していますが、その箇所には要説明のタグが付いています。
        辞典は、「ようけ」と「えっと」を同じ「たくさん」と書いています。
        <strong>使い分けがあるかどうかは、辞典の語釈だけでは確かめられません。</strong>
      </P>

      <H2 id="s6">辞典の広島弁は、どこの言葉と重なるか</H2>
      <P>
        辞典の広島弁87語のうち、同じ見出しが他の方言にも載っているのは44語でした。
        重なりが一番多いのは、山口弁の16語です。
      </P>
      <BarFig
        items={[
          { label: "山口弁", value: 16 },
          { label: "伊予弁", value: 9 },
          { label: "讃岐弁", value: 5 },
          { label: "岡山弁", value: 4 },
          { label: "鳥取弁・長崎弁・阿波弁・京都弁など（各3）", value: 3 },
        ]}
        max={16}
        unit="語"
        ariaLabel="辞典の広島弁87語のうち、他の方言に同じ見出しがある語数。山口弁16、伊予弁9、讃岐弁5、岡山弁4"
        caption="辞典の広島弁と同じ見出し語を持つ方言（2026年11月28日・自社集計。1語が複数の方言に載ることがあります）"
      />
      <P>
        山口弁と重なる語には、「ぶち」「たいぎい」「ようけ」「えっと」があります。
        「ぶち」は岡山弁にも載っています。
        <strong>これは辞典の見出しの重なりで、その語がどの県でどれだけ使われるかを示す数字ではありません。</strong>
      </P>
      <P>
        重なりが少なく、広島弁側にしか載っていない語もあります。
        たとえば、「わに」（サメ）は出雲弁にだけ、「きょーとい」（こわい）も出雲弁にだけ載っています。
        広島弁のほかの語は、
        <Link href="/translate/yamaguchi" className={LINK}>山口弁の変換ページ</Link>
        と並べると、似た語と違う語を見分けやすくなります。
      </P>

      <H2 id="s7">変換ツールに入れると、どう変わるか</H2>
      <P>
        ここまでの語や文を、方言ラボの
        <Link href="/translate/hiroshima" className={LINK}>広島弁変換</Link>
        に入れました（2026年11月28日・ツールと同じ関数で実行）。
      </P>
      <ArticleTable
        caption="入れた語・文と、変換ツールの出力（2026年11月28日・方言ラボ自社実測）"
        heads={["向き", "入れた語・文", "出力"]}
        rows={[
          ["広島弁→標準語", "われ、どこ行きよるんな。", "おまえ、どこ行きよるんな。"],
          ["広島弁→標準語", "おどれ、いいかげんにせえよ。", "お前、いいかげんにせえよ。"],
          ["広島弁→標準語", "ぶちうまいのぉ。", "すごくおいしいのぉ。"],
          ["広島弁→標準語", "げに今日は暑いのう。", "本当に今日は暑いのう。"],
          ["広島弁→標準語", "明日は早いんじゃけえ、もう寝んさい。", "変わらない（「じゃけえ」「んさい」は残る）"],
          ["標準語→広島弁", "とても", "ぶち"],
          ["標準語→広島弁", "あなた", "われ"],
          ["標準語→広島弁", "だから", "変わらない（「じゃけえ」にならない）"],
        ]}
      />
      <P>
        「われ」は「おまえ」に、「ぶち」は「すごく」に直ります。
        一方、<strong>「のぉ」「のう」「じゃけえ」「んさい」は、直りません。</strong>
      </P>
      <P>
        もう1つ気づく点があります。
        「われ、どこ行きよるんな。」は、辞典の語釈どおり「おまえ、どこ行きよるんな。」と出ます。
        親しい呼びかけが、きつい「おまえ」に見えるかもしれません。
        語の置き換えだけでは、口調の温度までは移せないということです。
        この限界は、
        <Link href="/blog/hogen-henkan-kawaranai" className={LINK}>方言変換で文が変わらない理由を420通りで数えた記事</Link>
        にまとめています。
      </P>

      <H2 id="sx">日常でよく使う語を、辞典で引く</H2>
      <P>
        「ありがとう」「とても」「だめ」「疲れた」。
        広島弁で、この種の言葉をすぐ知りたい人向けに、辞典の見出し語から7語を並べました（2026年12月26日・方言ラボの辞典）。
      </P>
      <CompactTable
        caption="広島弁の日常語と、辞典の語釈・例文（2026年12月26日・方言ラボの辞典）"
        heads={["場面", "語", "辞典の語釈", "辞典の例文"]}
        rows={[
          ["とても", "ぶち", "とても・すごく", "このお好み焼き、ぶちうまいのぉ。"],
          ["本当に", "げに", "本当に", "げに今日は暑いのう。"],
          ["だめ", "つまらん", "いけない、だめだ", "そがぁなことをしちゃあつまらんよ。"],
          ["疲れた", "くたぶれる", "疲れる", "今日はよう歩いてくたぶれたわ。"],
          ["面倒・だるい", "たいぎい", "面倒くさい・だるい", "夜勤明けじゃけえ、たいぎいわ〜。"],
          ["怖い", "きょーとい", "恐ろしい、こわい", "夜のトンネルはきょーといのう。"],
          ["来なさい", "きんさい", "来なさい、おいで", "また家に遊びにきんさいよ。"],
        ]}
      />
      <P>
        <strong>つまずきやすい語：</strong>
        「つまらん」は、辞典の語釈が「いけない、だめだ」です。「面白くない」の意味ではありません。「いきる」は、広島弁では「蒸し暑い」です。大阪弁の「いきる」（調子に乗る・粋がる）とは意味が違います。
      </P>
      <P>
        ここにない語は、
        <Link href="/translate/hiroshima" className={LINK}>広島弁の変換ツール</Link>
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
        <li>二人称は、辞典に「われ」「おどれ」「おんどりゃ」の3語。乱暴・強い口調の注記があるのは「おどれ」「おんどりゃ」。</li>
        <li>例文87文のうち、理由の「けえ」「けぇ」が19文、「のう」系が14文。理由の「けん」は出なかった。</li>
        <li>広島県の方言は、安芸弁と備後弁に分かれる。辞典の語には地域の注記がない。</li>
        <li>変換ツールは、「われ」「ぶち」などの語は直すが、「のう」「じゃけえ」「んさい」は直さない。</li>
      </ul>
      <P>
        次にやることは、気になる語を言葉一覧で引いて、例文の言い方も一緒に読むことです。
      </P>
      <P>
        <Link href="/translate/hiroshima" className="inline-flex min-h-[48px] items-center text-sm font-bold text-primary-text underline underline-offset-2">
          → 広島弁変換と、言葉一覧（意味・例文つき）
        </Link>
      </P>
      <P>
        <Link href="/quiz/hiroshima" className="inline-flex min-h-[48px] items-center text-sm font-bold text-primary-text underline underline-offset-2">
          → 広島弁検定
        </Link>
      </P>
      <P>
        二人称の地域差を広く見たいときは、
        <Link href="/blog/ninshou-kotoba-chiiki" className={LINK}>「自分」「おら」など、人称の言葉を地域で並べた記事</Link>
        も読めます。
      </P>

      <P>この記事の数字は、出どころで3つに分かれます。</P>
      <ul className="list-disc pl-6 mb-4 text-base leading-[1.95] space-y-2">
        <li>方言区分、アクセント、「じゃ」「とる」「よる」「ぶち」「ばり」の説明：Wikipedia「広島弁」の記述です。引用元の原典は確認していません。</li>
        <li>「われ」「おどれ」の1933年の記載：辞典の出典照合の記録で、原本は今回開いていません。</li>
        <li>辞典の例文の数（19文・14文など）と、他の方言との重なり（44語・16語など）：方言ラボの辞典を2026年11月28日に数えた自社集計です。</li>
        <li>変換ツールの結果：同日に自社のツールを実行した出力です。</li>
      </ul>

      <P>
        隣の山口県の言葉は、<Link href="/blog/yamaguchi-ben-buchi-cha-chotoru" className="text-primary-text underline underline-offset-2">山口弁の「ぶち」「〜ちゃ」「〜ちょる」を広島弁と並べて数えた記事</Link>で読めます。
      </P>

      <P>
        広島弁の「ねぶたい」（眠い）は、<Link href="/blog/nemui-hogen-nebutai-nebuttee-arigataku-naru" className="text-primary-text underline underline-offset-2">「眠い・寝る」の方言の記事</Link>で、他の方言の語と並べています。
      </P>

      <P>
        広島弁の「にがる」（お腹がしくしく痛む）は、<Link href="/blog/itai-hogen-hashiru-yameru-nigaru" className="text-primary-text underline underline-offset-2">「痛い」の方言の記事</Link>で、岡山弁の同じ形と並べています。
      </P>

      <P>
        広島弁の「いきる」は<Link href="/blog/atsui-hogen-nuge-ikireru-nukka" className="text-primary-text underline underline-offset-2">暑いの方言の記事</Link>、「ぬくめる」は<Link href="/blog/atatakai-hogen-nukui-nukutai-nukka" className="text-primary-text underline underline-offset-2">あたたかいの方言の記事</Link>、「こまい」は<Link href="/blog/ookii-chiisai-hogen-zunee-ikai-koma" className="text-primary-text underline underline-offset-2">大きい・小さいの方言の記事</Link>にあります。
      </P>

      <P>
        広島弁の「ひやい」（冷たい）は<Link href="/blog/tsumetai-hogen-shakkoi-hyakkoi-hiyakoi" className="text-primary-text underline underline-offset-2">冷たいの方言の記事</Link>、「ぐつがわるい」（具合が悪い）は<Link href="/blog/guai-warui-hogen-anbe-guts-nou" className="text-primary-text underline underline-offset-2">具合の方言の記事</Link>、「いにしな」（帰り際）は<Link href="/blog/kaeru-hogen-inu-inuru-eno-kaeru" className="text-primary-text underline underline-offset-2">帰るの方言の記事</Link>にあります。
      </P>

      <Note title="確かめたこと、確かめられていないこと">
        <ul className="list-disc pl-5 space-y-1.5">
          <li>
            確かめたこと：Wikipedia「広島弁」の方言区画・二人称・文末・副詞の節を2026年11月28日に読みました（記事の後半約3万字は読んでいません）。辞典の例文の集計、他方言との重なりの集計、変換ツールの出力は、同日の自社集計・自社実行です。
          </li>
          <li>
            確かめられていないこと：「われ」を威嚇の語とみなす資料、「ぶち」「ばり」「えっと」「ようけ」の現在の使い分け、辞典の広島弁87語の出典、辞典の語が安芸と備後のどちらの言葉か。
          </li>
        </ul>
        そのため、これらを「広島ではこう言う」と断定する形では書いていません。
      </Note>

      <P>
        広島弁の「たいぎい」「せんない」を含む、「面倒くさい」の方言は、
        <Link href="/blog/mendokusai-hogen-taigii-yodakii" className="text-primary-text underline underline-offset-2">「面倒くさい」の方言を辞典15語で数えた記事</Link>
        で読めます。
      </P>

      <P>
        広島弁の「〜よる」と「〜とる」の使い分けは、
        <Link href="/blog/nani-shiteru-hogen-shiyoru-shitoru" className="text-primary-text underline underline-offset-2">「何してるの？」を35方言で数えた記事</Link>
        で読めます。
        広島弁の「きんさい」は、
        <Link href="/blog/oide-hogen-kinsai-kinshai-nasai" className="text-primary-text underline underline-offset-2">「おいで」の言い方を35方言で数えた記事</Link>
        で読めます。
      </P>

      <Sources
        items={[
          {
            label: "Wikipedia「広島弁」方言区画・文法・語彙の節 2026年11月28日取得",
            url: "https://ja.wikipedia.org/wiki/広島弁",
          },
          {
            label: "村岡淺夫編『廣島縣方言の研究』郷土研究叢書第一輯（1933・国立国会図書館デジタルコレクション。出典照合の記録）",
          },
          {
            label: "方言ラボ 広島弁変換ツールの実行結果・辞典の例文の集計（2026年11月28日・自社実測）",
            url: "https://hogen.mainichi-lab.com/translate/hiroshima",
          },
        ]}
      />
    </ArticleShell>
  );
}
