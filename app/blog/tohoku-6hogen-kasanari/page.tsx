import FaqLd from "@/components/FaqLd";
import type { Metadata } from "next";
import { ogMeta } from "@/lib/og";
import Link from "next/link";
import { ArticleShell, H2, P, Note, Sources } from "@/components/article";
import { getArticle } from "@/lib/articles";
import { ArticleToc } from "@/components/ArticleToc";
import { BarFig } from "@/components/BarFig";
import { ArticleTable, BigNums } from "@/components/ArticleBlocks";

const article = getArticle("tohoku-6hogen-kasanari")!;

export const metadata: Metadata = {
  title: `${article.title} | 方言ラボ`,
  description: article.description,
  alternates: { canonical: "https://hogen.mainichi-lab.com/blog/tohoku-6hogen-kasanari" },
  ...ogMeta({ title: `${article.title} | 方言ラボ`, description: article.description, path: "/blog/tohoku-6hogen-kasanari", type: "article", image: { path: "/og/blog-tohoku-6hogen-kasanari.jpg", alt: "東北6方言の語の重なり" } }),
};

const LINK = "text-primary-text underline underline-offset-2";

const FAQ: { q: string; a: string }[] = [
  {
    q: "東北弁は、ひとつの方言ですか？",
    a: "Wikipedia「東北方言」は、東北方言を大きく北奥羽方言と南奥羽方言に分け、方言の分布は津軽藩・南部藩・仙台藩など江戸時代の藩の区域に沿う傾向が強いと書いています。ひとつの方言というより、音・アクセント・語の使い方が違う複数の方言のまとまりとして説明されています。",
  },
  {
    q: "「んだ」は、東北のどの方言の言葉ですか？",
    a: "辞典で「んだ」という見出しを持つのは、秋田弁・仙台弁・山形弁・福島弁の4方言です。語釈はどれも「そうだ」の相づちです。南部弁には「んだ・んだべ」という見出しがあり、表記が違うため、この記事の数には入れていません。津軽弁には、同じ見出しがありません。",
  },
  {
    q: "北海道弁は、東北弁に入りますか？",
    a: "Wikipedia は、東北方言を、多くの場合は東北6県と新潟県北部の方言を指し、北海道方言（海岸部方言）を含むこともあると書いています。北海道の海岸部の方言は、北奥羽方言に近いとされます。この記事の15組には、北海道弁は入れていません。北海道弁と東北・北陸の方言の重なりは、別の記事で数えています。",
  },
];

export default function Page() {
  return (
    <ArticleShell article={article}>
      <FaqLd faq={FAQ} />
      <P>
        <strong>先に結論です。</strong>
        <strong>辞典の東北6方言を、見出し語で15組突き合わせると、いちばん重なるのは仙台弁と福島弁の9語でした。津軽弁と仙台弁は0語で、1語も重なりません。</strong>
      </P>
      <BigNums
        caption="方言ラボの辞典の東北6方言（津軽・南部・秋田・仙台・山形・福島）を、2026年11月29日に数えた自社集計です。"
        items={[
          { n: "15", unit: "組", label: "突き合わせた方言の組" },
          { n: "9", unit: "語", label: "いちばん多い重なり（仙台×福島）" },
          { n: "0", unit: "語", label: "いちばん少ない重なり（津軽×仙台）" },
        ]}
      />
      <P>
        東北弁と一言で言っても、津軽弁と福島弁は、同じ言葉には聞こえません。
        この記事では、6つの方言の語がどれだけ重なるかを、辞典の見出しで数えました。
        Wikipedia の「北奥羽方言」「南奥羽方言」の分類と、数字が合うかも見ます。
      </P>

      <ArticleToc items={[
        { id: "s1", label: "東北方言の区分と、辞典の6方言" },
        { id: "s2", label: "6方言を15組、突き合わせる" },
        { id: "s3", label: "北奥羽と南奥羽で、重なりは違うか" },
        { id: "s4", label: "3〜4方言に共通する語" },
        { id: "s5", label: "「疲れた」を6方言に変換する" },
        { id: "s6", label: "よくある質問" },
        { id: "needs", label: "場面で引く：6方言の言い方" },
        { id: "s7", label: "まとめ" },
      ]} />

      <H2 id="s1">東北方言の区分と、辞典の6方言</H2>
      <P>
        Wikipedia「東北方言」は、東北方言を、北奥羽方言と南奥羽方言に分けています。
        北奥羽は、青森県・岩手県北中部・秋田県・山形県庄内地方・新潟県北部です。
        南奥羽は、岩手県南部・宮城県・山形県内陸・福島県です。
      </P>
      <ArticleTable
        caption="Wikipedia「東北方言」の区分と、辞典の6方言（2026年11月29日取得）"
        heads={["辞典の方言", "Wikipedia の区分", "辞典の語数"]}
        rows={[
          ["津軽弁", "北奥羽（青森県津軽地方）", "84語"],
          ["南部弁", "北奥羽（旧南部藩の、青森県東部・岩手県北部から中部・秋田県鹿角地方）", "95語"],
          ["秋田弁", "北奥羽（秋田県）", "93語"],
          ["仙台弁", "南奥羽（宮城県・岩手県南部など）", "86語"],
          ["山形弁", "庄内は北奥羽、内陸は南奥羽", "92語"],
          ["福島弁", "南奥羽（福島県。会津を含む）", "107語"],
        ]}
      />
      <P>
        <strong>山形県は、Wikipedia の説明でも、庄内が北奥羽、内陸が南奥羽にまたがります。</strong>
        辞典の語には地域の注記がほとんどなく、山形弁が庄内と内陸のどちらの言葉か、南部弁が青森・岩手・秋田のどこの言葉かは分かりません。
      </P>

      <H2 id="s2">6方言を15組、突き合わせる</H2>
      <P>
        6方言から2つを選ぶ組み合わせは15組あります。
        それぞれ、辞典の見出し語が同じ語の数を数えました。
      </P>
      <BarFig
        items={[
          { label: "仙台弁 × 福島弁", value: 9 },
          { label: "南部弁 × 仙台弁", value: 8 },
          { label: "山形弁 × 福島弁", value: 8 },
          { label: "津軽弁 × 南部弁", value: 7 },
          { label: "南部弁 × 秋田弁", value: 7 },
          { label: "南部弁 × 山形弁", value: 6 },
          { label: "南部弁 × 福島弁", value: 6 },
          { label: "秋田弁 × 山形弁", value: 6 },
          { label: "津軽弁 × 秋田弁", value: 5 },
          { label: "津軽弁 × 福島弁", value: 5 },
          { label: "秋田弁 × 仙台弁", value: 4 },
          { label: "秋田弁 × 福島弁", value: 4 },
          { label: "津軽弁 × 山形弁", value: 3 },
          { label: "仙台弁 × 山形弁", value: 3 },
          { label: "津軽弁 × 仙台弁", value: 0 },
        ]}
        max={10}
        unit="語"
        ariaLabel="辞典の東北6方言の15組で、同じ見出しを持つ語数。仙台弁と福島弁9、南部弁と仙台弁8、山形弁と福島弁8、津軽弁と南部弁7、南部弁と秋田弁7、ほか。津軽弁と仙台弁は0"
        caption="辞典の東北6方言の15組で、同じ見出しを持つ語の数（2026年11月29日・自社集計。合計81語）"
      />
      <P>
        <strong>上位3組は、仙台×福島の9語、南部×仙台と山形×福島の8語です。</strong>
        南部弁は、仙台弁と8語、津軽弁と7語、秋田弁と7語重なり、6方言の中でほかの方言と重なる語がいちばん多い方言です。
        一方、津軽弁と仙台弁は、0語でした。
      </P>
      <P>
        6方言それぞれが、ほかの5方言のどれかと重なる語の数は、南部弁が28語、福島弁が23語、秋田弁が21語、仙台弁が19語、山形弁が18語、津軽弁が14語です。
        津軽弁は、辞典の84語のうち、東北のほかの5方言と重なる語が14語と、いちばん少ない方言です。
      </P>

      <H2 id="s3">北奥羽と南奥羽で、重なりは違うか</H2>
      <P>
        Wikipedia の分類どおりなら、北奥羽の3方言（津軽・南部・秋田）どうしと、南奥羽の3方言（仙台・山形・福島）どうしのほうが、重なりが大きいはずです。
        15組を、3つのグループに分けて平均しました。
        山形弁は、内陸の言葉が多いと仮定して、南奥羽に入れています（辞典に注記はありません）。
      </P>
      <ArticleTable
        caption="辞典の見出し語の重なりを、Wikipedia の区分で分けた平均（2026年11月29日・自社集計）"
        heads={["グループ", "組の数", "重なりの合計", "1組あたり"]}
        rows={[
          ["北奥羽どうし（津軽・南部・秋田）", "3組", "19語", "6.3語"],
          ["南奥羽どうし（仙台・山形・福島）", "3組", "20語", "6.7語"],
          ["北奥羽と南奥羽をまたぐ組", "9組", "42語", "4.7語"],
        ]}
      />
      <P>
        <strong>同じグループの中の組は6.3〜6.7語、グループをまたぐ組は4.7語で、分類と同じ向きの結果でした。</strong>
        ただし、差は2語弱で、6方言・15組だけの数え方です。
        また、またぐ組の中には、南部×仙台の8語のように、グループ内の組より多い重なりもあります。
        山形弁をどちらに入れるかでも、平均は動きます。
        <strong>この数字だけで、分類が正しいと確かめられたとまでは言えません。</strong>
      </P>
      <P>
        南部弁と仙台弁の8語のうち、語釈が同じか近い語は7語です。
        その8語は、
        <Link href="/blog/nanbu-ben-gansu-tsugaru-chigai" className={LINK}>南部弁と津軽弁の違いを数えた記事</Link>
        で一覧にしています。
      </P>

      <H2 id="s4">3〜4方言に共通する語</H2>
      <P>
        6方言のうち、3つ以上に同じ見出しがある語は8語ありました。
        4方言に共通するのは、「うるがす」「こわい」「んだ」の3語です。
      </P>
      <ArticleTable
        caption="辞典の東北6方言で、3つ以上の方言に同じ見出しがある8語（2026年11月29日・自社集計）"
        heads={["見出し語", "載っている方言", "語釈"]}
        rows={[
          ["うるがす", "津軽・南部・山形・福島", "水に浸す（ふやかす）"],
          ["こわい", "南部・仙台・山形・福島", "疲れた、体がだるい"],
          ["んだ", "秋田・仙台・山形・福島", "そうだ（同意の相づち）"],
          ["あんべ", "津軽・南部・山形", "具合、調子"],
          ["たんぱら", "津軽・山形・福島", "短気、すぐ腹を立てる"],
          ["うそこぎ", "津軽・秋田・福島", "嘘つき"],
          ["なげる", "津軽・南部・秋田", "捨てる"],
          ["あんべわり", "秋田・仙台・福島", "具合が悪い"],
        ]}
      />
      <P>
        8語とも、語釈は方言のあいだで同じか、ほぼ同じです。
        <strong>「こわい」は疲れた、「なげる」は捨てる、「あんべ」は具合の意味で、東北の複数の方言に出てきます。</strong>
        「こわい」の意味は、
        <Link href="/blog/fukushima-kowai-tsukareta" className={LINK}>福島弁の「こわい」を読んだ記事</Link>
        にあります。
        「なげる」が秋田弁で使われる形は、
        <Link href="/blog/akita-kadaru-tagu" className={LINK}>秋田弁の古い方言集を読んだ記事</Link>
        で読めます。
      </P>

      <H2 id="s5">「疲れた」を6方言に変換する</H2>
      <P>
        標準語の「疲れた」「捨てる」「具合が悪い」を、方言ラボの
        <Link href="/translate/tohoku" className={LINK}>東北弁変換</Link>
        の6方言に入れました（2026年11月29日・ツールと同じ関数で実行）。
      </P>
      <ArticleTable
        caption="標準語を6方言に変換した出力（2026年11月29日・方言ラボ自社実測）"
        heads={["方言", "疲れた", "捨てる", "具合が悪い"]}
        rows={[
          ["津軽弁", "こえ〜", "なげる", "あんべが悪い"],
          ["南部弁", "こわい", "投げる", "あんべが悪い"],
          ["秋田弁", "こえ", "なげる", "あんべわり"],
          ["仙台弁", "こわい", "変わらない", "あんべわれ"],
          ["山形弁", "こわい", "うだる", "あんべが悪い"],
          ["福島弁", "こわい", "変わらない", "あんべわり"],
        ]}
      />
      <P>
        「疲れた」は、6方言すべてで「こわい」か「こえ」の形になりました。
        <strong>「捨てる」は、津軽・南部・秋田が「なげる」系、山形が「うだる」、仙台と福島は変わらず、方言ごとに結果が分かれます。</strong>
        「具合が悪い」は、「あんべ」を含む形が6方言すべてで出ました。
        ただし、変換ツールは、辞典に見出しがある語だけを置き換えます。
        「あんべが悪い」のように、「具合」だけが「あんべ」に変わる例もあります。
        同じ限界は、
        <Link href="/blog/hogen-henkan-kawaranai" className={LINK}>方言変換で文が変わらない理由を420通りで数えた記事</Link>
        にまとめています。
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

      <H2 id="needs">場面で引く：6方言で、同じ場面の言い方を並べる</H2>
      <P>
        辞典の東北6方言で、「かわいい」「疲れた」「冷たい・凍る」「ください」の4つの場面に、語が載っているかを引きました。「—」は、この表では、出典の照合で確認の取れた語を選んだ結果、入れていない欄です（その方言にその言い方がない、という意味ではありません）。
      </P>
      <ArticleTable
        caption="東北6方言の場面別の語（2026年12月27日・方言ラボの辞典）"
        heads={["方言", "かわいい", "疲れた", "冷たい・凍る", "ください"]}
        rows={[
          ["津軽弁", "めごい", "—", "しゃっこい", "—"],
          ["南部弁", "めんこい", "こわい", "—", "—"],
          ["秋田弁", "めんけ", "ひずね", "しゃっけ", "—"],
          ["仙台弁", "めんこい", "こわい", "すみる（凍る）", "けさいん"],
          ["山形弁", "めんごい", "こわい", "しみる（凍みる・凍る）", "けろ"],
          ["福島弁", "めんげ", "こわい", "ひゃっこい", "くなんしょ"],
        ]}
      />
      <P>
        <strong>つまずきやすい語：</strong>
        「かわいい」は、6方言とも「め」で始まる語で、形は5つです（めごい・めんこい・めんけ・めんごい・めんげ。南部と仙台は同じ「めんこい」）。<strong>「ける」と「けろ」は、似ていても向きが違います。</strong>津軽弁の「ける」は辞典の語釈が「あげる・くれる」（例文は「余ったりんご、おめさける。」）、山形弁の「けろ」は「ください、〜してくれ」（例文は「そごの醤油取ってけろ」）です。「しみる」（山形）は「凍みる・凍る」、「すみる」（仙台）は「凍る」で、どちらも凍る意味の語です。「疲れた」の「こわい」は、「怖い」ではなく、疲れた・体がだるいの意味で、上の記事の表のとおり4方言に載っています。
      </P>

      <H2 id="s7">まとめ：次にやること</H2>
      <ul className="list-disc pl-6 mb-4 text-base leading-[1.95] space-y-2">
        <li>辞典の東北6方言の15組のうち、いちばん重なるのは仙台×福島の9語、いちばん少ないのは津軽×仙台の0語。</li>
        <li>北奥羽どうし・南奥羽どうしは1組あたり6.3〜6.7語、グループをまたぐ組は4.7語。ただし6方言だけの数え方で、分類を確かめたとまでは言えない。</li>
        <li>3つ以上の方言に共通する見出し語は8語。「こわい」「うるがす」「んだ」は4方言に出る。</li>
        <li>変換ツールは、「疲れた」を6方言とも「こわい」か「こえ」に直すが、「捨てる」は方言ごとに結果が分かれる。</li>
      </ul>
      <P>
        次にやることは、自分の方言を言葉一覧で引いて、ほかの東北の方言と同じ語がないか探すことです。
      </P>
      <P>
        <Link href="/translate/tohoku" className="inline-flex min-h-[48px] items-center text-sm font-bold text-primary-text underline underline-offset-2">
          → 東北弁変換（6方言まとめ）
        </Link>
      </P>
      <P>
        <Link href="/translate/tsugaru" className="inline-flex min-h-[48px] items-center text-sm font-bold text-primary-text underline underline-offset-2">
          → 津軽弁変換
        </Link>
      </P>
      <P>
        6方言の記事は、
        <Link href="/blog/tsugaru-ben-hande-ja" className={LINK}>津軽弁</Link>
        ・
        <Link href="/blog/nanbu-ben-gansu-tsugaru-chigai" className={LINK}>南部弁</Link>
        ・
        <Link href="/blog/akita-kadaru-tagu" className={LINK}>秋田弁</Link>
        ・
        <Link href="/blog/sendai-ben-ccha-dakara" className={LINK}>仙台弁</Link>
        ・
        <Link href="/blog/yamagata-udaru-kamasu" className={LINK}>山形弁</Link>
        ・
        <Link href="/blog/fukushima-kowai-tsukareta" className={LINK}>福島弁</Link>
        で読めます。
        北海道弁と東北・北陸の方言の重なりは、
        <Link href="/blog/hokkaido-ben-touhoku-hokuriku" className={LINK}>北海道弁を数えた記事</Link>
        にあります。
      </P>

      <P>この記事の数字は、出どころで3つに分かれます。</P>
      <ul className="list-disc pl-6 mb-4 text-base leading-[1.95] space-y-2">
        <li>北奥羽・南奥羽の区分、藩の区域に沿った分布、北海道海岸部方言の位置づけ：Wikipedia「東北方言」の記述です。引用元の原典は確認していません。</li>
        <li>語の重なり（15組・81語・28語など）、3つ以上に共通する8語、グループごとの平均：方言ラボの辞典を2026年11月29日に数えた自社集計です。見出しの文字が完全に同じ語だけを数えています。</li>
        <li>変換ツールの結果：同日に自社のツールを実行した出力です。</li>
      </ul>

      <P>
        東北の「けろ」「〜なんしょ」（ください）は、<Link href="/blog/kudasai-hogen-kero-nanshou-tsukaasai-yanse" className="text-primary-text underline underline-offset-2">「〜してください」の方言の記事</Link>で、他の地方の言い方と並べています。
      </P>

      <Note title="確かめたこと、確かめられていないこと">
        <ul className="list-disc pl-5 space-y-1.5">
          <li>
            確かめたこと：Wikipedia「東北方言」の概要・下位方言の節を2026年11月29日に読みました。辞典の集計と変換ツールの出力は、同日の自社集計・自社実行です。
          </li>
          <li>
            確かめられていないこと：重なった語が借用か同じ起源か、辞典の山形弁が庄内・内陸のどちらの言葉か、辞典の南部弁が青森・岩手のどこの言葉か、辞典の6方言の語の出典、見出しの表記が違う語（南部弁の「んだ・んだべ」など）がほかの方言とどれだけ重なるか。
          </li>
          <li>
            見方の限界：辞典の語数は方言ごとに違います（84〜107語）。同じ見出しの語がないことは、その方言にその語がないことを意味しません。
          </li>
        </ul>
        そのため、これらを「津軽弁は仙台弁と無関係」と断定する形では書いていません。
      </Note>

      <P>
        山形弁の人・家族の呼び方は、
        <Link href="/blog/yamagata-ben-basama-zuntsa-yaroko" className="text-primary-text underline underline-offset-2">山形弁の呼び方を辞典92語で数えた記事</Link>
        で、山形県の公式サイトと照らしています。
      </P>

      <Sources
        items={[
          {
            label: "Wikipedia「東北方言」概要・文法・下位方言の節 2026年11月29日取得",
            url: "https://ja.wikipedia.org/wiki/東北方言",
          },
          {
            label: "方言ラボ 東北弁変換ツールの実行結果・辞典の見出し語の集計（2026年11月29日・自社実測）",
            url: "https://hogen.mainichi-lab.com/translate/tohoku",
          },
        ]}
      />
    </ArticleShell>
  );
}
