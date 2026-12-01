import type { Metadata } from "next";
import { ogMeta } from "@/lib/og";
import Link from "next/link";
import { ArticleShell, H2, P, Note, RankItem, Sources, ShindanCta } from "@/components/article";
import { AffBookCard } from "@/components/AffBookCard";
import { getArticle } from "@/lib/articles";
import CrossSite from "@/components/CrossSite";
import { ArticleToc } from "@/components/ArticleToc";
import { ArticleTable, BigNums } from "@/components/ArticleBlocks";

const article = getArticle("kawaii-hogen-ranking")!;

export const metadata: Metadata = {
  title: `${article.title} | 方言ラボ`,
  description: article.description,
  alternates: { canonical: "https://hogen.mainichi-lab.com/blog/kawaii-hogen-ranking" },
  ...ogMeta({ title: `${article.title} | 方言ラボ`, description: article.description, path: "/blog/kawaii-hogen-ranking", type: "article" }),
};

export default function Page() {
  return (
    <ArticleShell article={article}>
      <P>
        「方言がかわいい」と言われるとき、実は褒められているのは言葉の意味ではありません。音のならび方と、文の終わりに残る余韻です。
        同じ「そうだね」でも、語尾が下がって消えるのか、ふわっと持ち上がって残るのかで、聞いた人の受け取り方はまるで変わります。
      </P>
      <P>
        そこでこの記事では、全国の方言を「かわいさ」という一点で並べ替えてみました。もちろん感じ方は人それぞれなので、
        順位づけの基準だけは先に開示しておきます。
      </P>

      <ArticleToc items={[
        { id: "s1", label: "かわいい方言ランキング 1〜5位" },
        { id: "s2", label: "かわいい方言ランキング 6〜10位" },
        { id: "s3", label: "「かわいい方言」に共通する3つの条件" },
        { id: "s4", label: "他の調査と、辞典で見比べる" },
        { id: "s5", label: "まとめ：次にやること" },
      ]} />

      <ArticleTable
        caption="ランキングの3基準（編集部の感覚で、音声学で測ったものではありません）"
        heads={["基準", "見るところ"]}
        rows={[
          ["①音のまるさ", "破裂音（カ行・タ行）より、鼻音・母音の多い音のほうが柔らかく聞こえる"],
          ["②語尾の余韻", "文末が言い切りで終わらず、少し伸びたり上がったりするか"],
          ["③マネしやすさ", "聞いてすぐ口に出せるか。使いたくなる言葉ほど「かわいい」と記憶される"],
        ]}
      />

      <Note title="2026年版・先に結論（TOP5）">
        <ul className="list-disc pl-5 space-y-1 text-base leading-[1.9]">
          <li>1位 博多弁</li>
          <li>2位 京都弁</li>
          <li>3位 沖縄方言</li>
          <li>4位 秋田弁</li>
          <li>5位 仙台弁・南部弁ほか（東北）</li>
        </ul>
        6位以降は金沢弁・土佐弁・出雲弁・神戸弁・鹿児島弁の順です（編集部の順位・2026年8月公開）。理由と例文は下のランキングで読めます。
      </Note>

      <div className="my-6 rounded-2xl seigaiha border border-indigo/25 p-5 text-center">
        <p className="font-display text-lg font-bold mb-1.5">あなたの1位は、どの方言？</p>
        <p className="text-sm text-sub leading-[1.8] mb-3 max-w-md mx-auto">
          この記事は編集部の順位です。「かわいい方言トーナメント」なら、2つから好きな方をタップするだけ・約1分で
          <b>あなた自身の優勝方言</b>が決まります。読み終わってからでも遊べます。
        </p>
        <Link href="/kawaii" className="btn-primary inline-flex items-center justify-center min-h-[48px]">
          🏆 かわいい方言トーナメントで決める
        </Link>
      </div>

      <H2 id="s1">かわいい方言ランキング 1〜5位</H2>
      <ArticleTable
        caption="1〜5位の早見表（編集部の順位・2026年8月公開。詳しい理由と例文は下のカードで読めます）"
        heads={["順位", "方言", "代表の言い回し", "意味"]}
        rows={[
          ["1位", "博多弁（福岡）", "〜と？", "〜なの？（やわらかい疑問）"],
          ["2位", "京都弁（京都）", "〜はる", "軽い敬意・親しみを表す敬語"],
          ["3位", "沖縄方言（沖縄）", "なんくるないさ", "なんとかなるさ"],
          ["4位", "秋田弁（秋田）", "〜っこ", "名詞に付く愛称の接尾語"],
          ["5位", "仙台弁・南部弁ほか（東北）", "めんこい", "かわいい"],
        ]}
      />

      <RankItem
        rank={1}
        dialect="博多弁（福岡）"
        phrase="〜と？"
        meaning="〜なの？（やわらかい疑問）"
        example="この席、とっとーと？"
      >
        堂々の1位は、語尾がまるごと丸くなる博多弁。「何しよると？」「もう帰ると？」のように、
        疑問文の最後が「と」ひと文字にまとまり、そこから音がふわりと上がります。詰問の響きが消えるので、
        同じ質問でもきつく聞こえません。告白の定番「すいとーよ（好きだよ）」も、
        「好き」の直球さを「すいとー」という伸びた音が包んでくれる好例です。
      </RankItem>

      <RankItem
        rank={2}
        dialect="京都弁（京都）"
        phrase="〜はる"
        meaning="軽い敬意・親しみを表す敬語"
        example="お母さん、もう帰ってきはったえ。"
      >
        京都弁の魅力は、敬語なのに堅くならないところ。「〜はる」は目上にも身内にも、ときには猫にまで使われる、
        距離のとり方が絶妙な言い回しです。「おおきに」「かんにん」「はんなり」と、
        母音が長めに響く語彙が多いのも、やわらかさの理由。ゆっくり話す人ほど京都弁は似合います。
        「どす」「はる」が今も使われているかは、<Link href="/blog/kyoto-kotoba-dosu-haru" className="text-primary-text underline underline-offset-2">京言葉の記事</Link>で調査の数字と辞典の例文を並べました。
      </RankItem>

      <RankItem
        rank={3}
        dialect="沖縄方言（沖縄）"
        phrase="なんくるないさ"
        meaning="なんとかなるさ"
        example="心配すんな、なんくるないさ。"
      >
        音のリズムが完全に独自進化した沖縄のことば。「なんくるないさ」「ちむどんどん（胸がわくわくする）」のように、
        同じ音を繰り返す語が多く、口に出すだけで楽しくなります。「にふぇーでーびる（ありがとうございます）」は
        丁寧なのに音が跳ねていて、感謝の気持ちが増量されて届くのが不思議なところ。
      </RankItem>

      <RankItem
        rank={4}
        dialect="秋田弁（秋田）"
        phrase="〜っこ"
        meaning="名詞に付く愛称の接尾語"
        example="飴っこけるがら、こっちゃ来い。"
      >
        秋田弁は、あらゆる名詞に「っこ」を付けられます。飴っこ、茶っこ、猫っこ、雪っこ。
        小さいものを愛でるときの接尾語がここまで自由に使える方言は多くありません。
        「へばな（じゃあね）」の投げ出すような別れ際とセットで覚えると、一気に東北の空気になります。
      </RankItem>

      <RankItem
        rank={5}
        dialect="仙台弁・南部弁ほか（東北）"
        phrase="めんこい"
        meaning="かわいい"
        example="隣の家の赤ちゃん、めんこいごだ〜。"
      >
        「かわいい」を表す方言そのものがランクインです。東北から北海道にかけて広く使われ、
        山形では「めんごい」に変化します。標準語の「かわいい」より母音がこもるぶん、
        しみじみとした愛情が乗るのが特徴。子どもや動物に向けたとき、この語ほど自然に出てくる言葉はありません。
      </RankItem>

      <AffBookCard
        title="この記事で紹介しきれなかった言い回しを引くなら"
        book={{
          name: "都道府県別 全国方言辞典",
          meta: "佐藤亮一 編／三省堂・2009年刊",
          url: "https://item.rakuten.co.jp/book/6143391/",
          cover: "https://thumbnail.image.rakuten.co.jp/@0_mall/book/cabinet/7308/9784385137308.jpg?_ex=200x200",
          price: 2860,
          priceDate: "12/1時点",
          rating: { avg: "4.6", count: 6, date: "2026年12月1日" },
          why: "ここで挙げた10語は、各地の方言のごく一部です。都道府県ごとに語を並べた辞典が1冊あると、旅先で聞こえた言い方をその場で引けます。",
        }}
        deal={{
          checked: "2026-12-01",
          days: 60,
          head: "楽天ブックスで買うなら（楽天会員の方へ）",
          body: "楽天ブックスで1回の注文が3,000円以上（クーポン割引後・税込）になると、SPUで＋0.5倍のポイントが付きます。この辞典は1冊で2,860円なので、あと140円ぶんの本を足すと条件に届きます。",
          note: "月の獲得上限は500ポイント・エントリー不要・常時（付与は購入月の翌月15日・期間限定ポイント）。楽天市場の公式「SPU」ページで2026年12月1日に確認。条件は予告なく変わることがあります。",
        }}
        slot="RAKUTEN_HOGEN_1"
      />

      <H2 id="s2">かわいい方言ランキング 6〜10位</H2>
      <ArticleTable
        caption="6〜10位の早見表（編集部の順位・2026年8月公開）"
        heads={["順位", "方言", "代表の言い回し", "意味"]}
        rows={[
          ["6位", "金沢弁（石川）", "〜まっし", "〜しなさい（やさしい命令）"],
          ["7位", "土佐弁（高知）", "〜ちや", "〜だよ（語尾）"],
          ["8位", "出雲弁（島根）", "だんだん", "ありがとう"],
          ["9位", "神戸弁（兵庫）", "〜しとう", "〜している"],
          ["10位", "鹿児島弁（鹿児島）", "むぞか", "かわいい"],
        ]}
      />

      <RankItem
        rank={6}
        dialect="金沢弁（石川）"
        phrase="〜まっし"
        meaning="〜しなさい（やさしい命令）"
        example="冷めんうちに食べまっし。"
      >
        命令形なのに、まったく威圧感がない稀有な語尾。「食べまっし」「見まっし」と、
        背中をそっと押されるような響きになります。感謝の言葉が「あんやと」、
        恐縮を込めた感謝が「きのどくな」と使い分けられているあたりにも、加賀の丁寧さがにじみます。
      </RankItem>

      <RankItem
        rank={7}
        dialect="土佐弁（高知）"
        phrase="〜ちや"
        meaning="〜だよ（語尾）"
        example="おまん、今日もかわいいちや。"
      >
        豪快な土地柄のイメージとは裏腹に、語尾は驚くほど甘くなります。「〜ちや」「〜ぜよ」「〜き」と
        バリエーションが多く、同じ内容でも語尾ひとつで印象が変わるのが土佐弁の面白さ。
        「まっこと（本当に）」「こじゃんと（とても）」など、強調語の勢いとのギャップも魅力です。
      </RankItem>

      <RankItem
        rank={8}
        dialect="出雲弁（島根）"
        phrase="だんだん"
        meaning="ありがとう"
        example="いつもお世話になーまして、だんだんね。"
      >
        「ありがとう」が「だんだん」。重ね言葉であることに加え、
        もともと「だんだん（重ね重ね）ありがとう」の後半が省略されて残ったとされる言い回しで、
        感謝を重ねる気持ちがそのまま音になっています。東北弁に似た響きを持つことでも知られ、
        山陰にいながらどこか北国の空気が漂います。
      </RankItem>

      <RankItem
        rank={9}
        dialect="神戸弁（兵庫）"
        phrase="〜しとう"
        meaning="〜している"
        example="あの店の場所、知っとう？"
      >
        大阪弁の「〜してる」、京都弁の「〜してはる」に対して、神戸は「〜しとう」。
        語尾が「う」で終わるぶん音が伸び、関西弁のなかでもテンポがゆるやかに聞こえます。
        進行中は「〜よう（降りようで）」と使い分ける文法があり、実はかなり緻密な方言でもあります。
      </RankItem>

      <RankItem
        rank={10}
        dialect="鹿児島弁（鹿児島）"
        phrase="むぞか"
        meaning="かわいい"
        example="こん子は、わっぜむぞかなあ。"
      >
        九州南部の「かわいい」は「むぞか」。強調の「わっぜ」と組み合わせると、
        「わっぜむぞか」という音の塊になります。「おやっとさあ（お疲れさま）」「てげてげ（ほどほどに）」など、
        角を立てない言葉が多いのも鹿児島弁の魅力。聞き慣れないぶん、意味がわかった瞬間の破壊力は随一です。
      </RankItem>

      <H2 id="s3">「かわいい方言」に共通する3つの条件</H2>
      <ArticleTable
        caption="10位までに共通する3つの条件（本文の説明をまとめたもの）"
        heads={["条件", "中身", "本文で挙げた例"]}
        rows={[
          ["文末に母音が残る", "言い切って終わらず、音が少し余る", "「〜と？」「〜まっし」「〜ちや」"],
          ["強い音を避ける語彙がある", "叱る・断る・急かす場面でクッションになる言葉を持つ", "京都弁の「かんにん」、鹿児島弁の「てげてげ」"],
          ["愛情表現の語彙が独立している", "標準語の「かわいい」とは別の単語を持つ", "「めんこい」「むぞか」"],
        ]}
      />
      <P>
        10位まで並べてみると、共通点が見えてきます。ひとつめは、
        <strong>文末に母音が残ること</strong>。「〜と？」「〜まっし」「〜ちや」はいずれも、
        言い切って終わらず音が少し余ります。この余韻が、聞き手に「まだ会話が続く」という安心感を与えます。
      </P>
      <P>
        ふたつめは、<strong>強い音を避ける語彙が発達していること</strong>。
        叱る・断る・急かすといった場面で、京都弁の「かんにん」、鹿児島弁の「てげてげ」のような
        クッションになる言葉を持っている方言は、全体の印象がやわらかくなります。
      </P>
      <P>
        みっつめは、<strong>愛情表現の語彙が独立していること</strong>。
        「めんこい」「むぞか」のように、標準語の「かわいい」とは別の単語を持っている地域では、
        その言葉自体に土地の感情がしみこんでいます。だから翻訳すると少しだけ意味がこぼれ落ちる。
        方言がかわいく聞こえるのは、そのこぼれた部分に惹かれているからかもしれません。
      </P>

      <H2 id="s4">他の調査と、辞典で見比べる</H2>
      <P>
        この記事の順位は編集部の基準で、投票調査ではありません。
        参考に、他の調査の結果を2026年11月16日に開いて確かめました。
      </P>
      <ArticleTable
        caption="他の調査の結果（2026年11月16日に各ページを開いて確認）"
        heads={["調査", "時期・規模", "上位の結果"]}
        rows={[
          ["macaroni 読者投票", "2025年8月7〜22日・204票", "博多弁79票が1位、北海道弁24票が2位、広島弁20票が3位"],
          ["All About ニュース編集部の調査", "2025年11月6〜7日・全国10〜70代の男女250人", "福岡県93票が1位、京都府47票が2位"],
          ["ねとらぼ調査隊「方言がすてきだと思う都道府県」", "2021年・1,243票", "1位が福岡県、2位が京都府（設問は「かわいい」ではなく「すてき」）"],
        ]}
      />
      <P>
        3件とも1位は福岡（博多弁）で、この記事の1位と同じです。2位は、京都が2件、北海道弁が1件でした。
      </P>
      <BigNums
        caption="方言ラボの辞典（35方言3,368語）で、意味に「かわいい」「かわいらしい」を含む語を数えた結果（「かわいそう」「かわいがる」は除く・2026年11月16日時点）"
        items={[
          { n: "23", unit: "語", label: "意味に「かわいい」系を含む語" },
          { n: "16", unit: "方言", label: "それらの語を持つ方言" },
          { n: "10", unit: "方言", label: "意味が「かわいい」そのものの語を持つ方言" },
        ]}
      />
      <P>
        方言ラボの辞典（35方言3,368語）で、意味に「かわいい」「かわいらしい」を含む語（「かわいそう」「かわいがる」は除く）を数えると、23語・16方言でした（2026年11月16日・自社集計）。
        意味が「かわいい」そのものの語を持つのは、北海道弁・津軽弁・南部弁・秋田弁・仙台弁・山形弁・福島弁の7方言（「めんこい」の仲間）に、
        静岡弁「けっこい」、長崎弁「みじょか」、鹿児島弁「むぞか」を加えた10方言で、東北・北海道に集中しています。
        京都弁には、辞典に「かわいい」にあたる語がありません。博多弁は「あいらしか」（かわいらしい）の1語だけです。
        上位の京都弁と博多弁を、語彙ではなく語尾の余韻で選んだ理由のひとつです。
      </P>
      <P>
        順位に入った方言を文で試したいときは、
        <Link href="/translate/hakata" className="text-primary-text underline underline-offset-2">博多弁 変換</Link>・
        <Link href="/translate/kyoto" className="text-primary-text underline underline-offset-2">京都弁 変換</Link>・
        <Link href="/translate/okinawa" className="text-primary-text underline underline-offset-2">沖縄方言 変換</Link>・
        <Link href="/translate/akita" className="text-primary-text underline underline-offset-2">秋田弁 変換</Link>・
        <Link href="/translate/kagoshima" className="text-primary-text underline underline-offset-2">鹿児島弁 変換</Link>に標準語の文を入れてみてください。
        変換されるのは辞典に載っている語で、語尾は変わりません。
      </P>

      <H2 id="s5">まとめ：次にやること</H2>
      <ul className="list-disc pl-6 mb-4 text-base leading-[1.95] space-y-2">
        <li>この記事の順位は、音のまるさ・語尾の余韻・マネしやすさの3基準による編集部の順位で、投票調査ではない。</li>
        <li>他の3件の調査でも、1位は福岡（博多弁）だった。2位は京都が2件、北海道弁が1件。</li>
        <li>上位に共通するのは、文末に母音が残ること、強い音を避ける語彙があること、愛情表現の語彙が独立していること。</li>
      </ul>
      <P>
        次にやることは、あなた自身の1位を決めることです。2つから好きな方をタップするだけで、約1分で優勝方言が決まります。
      </P>
      <P>
        <Link href="/kawaii" className="inline-flex min-h-[48px] items-center text-sm font-bold text-primary-text underline underline-offset-2">
          → かわいい方言トーナメントで決める
        </Link>
      </P>

      <CrossSite content="blog_kawaii-hogen-ranking" />

      <ShindanCta
        title="あなたの言葉に近いのは、どの方言？"
        body="10問・約2分の診断で、全国のご当地キャラからあなたの相棒が決まります。上位に入った方言が出るかどうか、試してみてください。"
      />

      <Sources
        items={[
          {
            label: "macaroni「かわいい方言ランキング」読者投票（2025年8月7〜22日・204票）",
            url: "https://macaro-ni.jp/157609",
          },
          {
            label: "All About ニュース「各都道府県の方言に関するアンケート」（2025年11月6〜7日・250人）",
            url: "https://news.allabout.co.jp/articles/o/104339/",
          },
          {
            label: "ねとらぼ調査隊「方言がすてきだと思う都道府県」（2021年3月9〜22日・1,243票）",
            url: "https://nlab.itmedia.co.jp/research/articles/192385/",
          },
          {
            label: "方言ラボ 辞典（35方言3,368語・意味に「かわいい」「かわいらしい」を含む語を自社集計・2026年11月16日時点）",
            url: "https://hogen.mainichi-lab.com/dict",
          },
          { label: "ランキングの順位と3基準は編集部の判断。語例は各種方言辞典の記述による" },
        ]}
      />
    </ArticleShell>
  );
}
