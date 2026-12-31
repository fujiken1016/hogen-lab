import FaqLd from "@/components/FaqLd";
import type { Metadata } from "next";
import { ogMeta } from "@/lib/og";
import Link from "next/link";
import { ArticleShell, H2, P, Note, Sources } from "@/components/article";
import { getArticle } from "@/lib/articles";
import { ArticleToc } from "@/components/ArticleToc";
import { BarFig } from "@/components/BarFig";
import { CompactTable, BigNums, SentenceList } from "@/components/ArticleBlocks";

const article = getArticle("guai-warui-hogen-anbe-guts-nou")!;

export const metadata: Metadata = {
  title: `${article.title} | 方言ラボ`,
  description: article.description,
  alternates: { canonical: "https://hogen.mainichi-lab.com/blog/guai-warui-hogen-anbe-guts-nou" },
  ...ogMeta({ title: `${article.title} | 方言ラボ`, description: article.description, path: "/blog/guai-warui-hogen-anbe-guts-nou", type: "article", image: { path: "/og/blog-guai-warui-hogen-anbe-guts-nou.jpg", alt: "具合の方言を辞典の22語で数えた" } }),
};

const LINK = "text-primary-text underline underline-offset-2";

const FAQ: { q: string; a: string }[] = [{"q": "「あんべ」は、具合が悪いという意味ですか？", "a": "いいえ。津軽・山形・南部・新潟・鹿児島の「あんべ」は、辞典で「具合・調子・様子・体調」と載っていて、良い悪いは決まっていません。「あんべわり」の形になって、具合が悪いの意味になります。"},
  {"q": "「あんじょう」「あんばよう」は、同じ言葉ですか？", "a": "辞典では、別の語として載っています。「あんじょう」は大阪・神戸、「あんばよう」は名古屋、「あんばよー」は富山で、どれも語釈は、具合よく・うまい具合に、の意味です。阿波弁にも「あんじょう」が載っていますが、語釈は「うまく、上手に」で、具合の語には入れていません。語源が同じかどうかは、調べていません。"},
  {"q": "広島の「ぐつ」は、どういう意味ですか？", "a": "辞典では、広島弁の「ぐつがわるい」は語釈が「具合が悪い、都合が悪い」、「ぐつが悪い」は「具合が悪い」です。「ぐつがわるい」は、具合と、物事の都合の、両方の意味で載っています。"},
  {"q": "22語は、各地でよく使われている順ですか？", "a": "いいえ。辞典に載っている語の数で、各地での使われ方の多さではありません。語の分け方は、辞典の語釈と語の形によるものです。"}];

export default function Page() {
  return (
    <ArticleShell article={article}>
      <FaqLd faq={FAQ} />
      <P>
        <strong>先に結論です。</strong>
        <strong>
          辞典で「具合」に関わる語は22語（18方言）で、「あんべ」で始まる語が10語と最多でした（2026年12月30日時点）。
        </strong>
        「あんべ」は東北6方言に7語、「具合よく」の7語は、近畿・東海・北陸・中国の方言だけにありました。
      </P>
      <BigNums
        caption="方言ラボの辞典を、2026年12月30日に数えました（自社集計）。"
        items={[
          { n: "22", unit: "語", label: "具合に関わる語（18方言）" },
          { n: "10", unit: "語", label: "「あんべ」で始まる語（9方言）" },
          { n: "7", unit: "語", label: "「具合よく」の意味の語（近畿・東海・北陸・中国）" }
        ]}
      />
      <P>
        「具合が悪い」を、方言でどう言うか。辞典から、具合に関わる語を22語集めました。
        「あんべ」のように、良い悪いを決めず、「あんべわり」の形で初めて悪い意味になる語もあります。
        この記事では、22語を、悪い・良い・どちらでもないの3つに分けて、どの地方に多いかを数えます。出典の記録で確認できた語と、そうでない語は、分けて書きます。
      </P>

      <ArticleToc items={[
        { id: "s1", label: "具合の方言は、辞典に22語ある" },
        { id: "s2", label: "「あんべ」：東北6方言と、茨城・新潟・鹿児島" },
        { id: "s3", label: "具合が悪いの別の形：ぐつ・のう・やむ" },
        { id: "s4", label: "具合よくの7語：近畿・東海・北陸・中国" },
        { id: "s5", label: "出典の記録を、語ごとに確かめる" },
        { id: "needs", label: "元気・怪我・体がつらいの語（辞典）" },
      ]} />

      <H2 id="s1">具合の方言は、辞典に22語ある</H2>
      <CompactTable
        caption="具合の語を、意味で分けた数（辞典・2026年12月30日）"
        heads={["意味", "語数", "語"]}
        short={["意味", "語数", "語"]}
        rows={[["具合が悪い", "8", "あんべわり（3）・あんべわれ・あんべえわりい・ぐつがわるい・ぐつが悪い・のうが悪い"], ["具合・調子・様子", "5", "あんべ（津軽・山形・南部・鹿児島）・あんべー（新潟）"], ["具合よく・良い具合", "7", "あんじょう（2）・あんばよう・あんばよー・えすこ・ええがに・いいがに"], ["その他", "2", "やむ（北海道・病気になる）・なっちょ（信州・どんな具合？）"]]}
      />
      <P>
        辞典で、具合に関わる語は22語・18方言で、意味で分けると、具合が悪いが8語、具合よくが7語、具合・調子・様子が5語、その他が2語でした（2026年12月30日時点・自社集計）。
        語釈に「具合」「病気」「体調」を含む語を数えています。この数は、辞典に載っている語の数で、各地で、どの形がよく使われているかを表す数ではありません。
      </P>
      <P>
        意味の分け方は、辞典の語釈の文字によるもので、使う人の感覚ではありません。
      </P>

      <H2 id="s2">「あんべ」：東北6方言と、茨城・新潟・鹿児島</H2>
      <BarFig
        items={[
          { label: "具合が悪い", value: 8 },
          { label: "具合よく", value: 7 },
          { label: "具合・調子・様子", value: 5, dim: true },
          { label: "その他", value: 2, dim: true }
        ]}
        max={8}
        unit="語"
        ariaLabel="具合の語を、意味で数えた"
        caption="意味ごとの語数（辞典・2026年12月30日）"
      />
      <P>
        <strong>「あんべ」で始まる10語は、津軽・仙台（2語）・秋田・山形・南部・福島の東北6方言に7語、茨城と新潟と鹿児島に1語ずつで、鹿児島弁だけが東日本の外でした。</strong>
        「あんべわり」の形で具合が悪いの意味になる語が5語（仙台2・秋田・福島・茨城）、「あんべ」だけで具合・調子の意味になる語が5語（津軽・山形・南部・新潟・鹿児島）です。
      </P>
      <P>
        「あんべ」だけの5語のうち、山形・南部・鹿児島の3語は、例文に「わり」が入った、悪い場面で出てきます。
      </P>
      <SentenceList
        caption="「あんべ」の、辞典の例文"
        items={[
          { s: "腰のあんべ、どんだ？", note: "津軽弁「あんべ」" },
          { s: "今日はなんだがあんべわりくてや", note: "仙台弁「あんべわり」" },
          { s: "あんべわりぃはんで、今日は休むじゃ。", note: "南部弁「あんべ」" },
          { s: "きょうはどうもあんべのわりか。", note: "鹿児島弁「あんべ」" }
        ]}
      />
      <P>
        津軽は<Link href="/blog/tsugaru-ben-hande-ja" className={LINK}>津軽弁の記事</Link>、仙台は<Link href="/blog/sendai-ben-ccha-dakara" className={LINK}>仙台弁の記事</Link>、南部は<Link href="/blog/nanbu-ben-gansu-tsugaru-chigai" className={LINK}>南部弁の記事</Link>、鹿児島は<Link href="/blog/kagoshima-ben-do-ja-yanse" className={LINK}>鹿児島弁の記事</Link>で読めます。東北6方言の重なりは<Link href="/blog/tohoku-6hogen-kasanari" className={LINK}>東北6方言の記事</Link>にまとめました。
      </P>

      <H2 id="s3">具合が悪いの別の形：ぐつ・のう・やむ</H2>
      <CompactTable
        caption="「あんべ」以外の、具合が悪い語と、その他の語（辞典）"
        heads={["語", "方言", "語釈", "例文の場面"]}
        short={["語", "方言", "語釈", "場面"]}
        rows={[["ぐつがわるい", "広島弁", "具合が悪い、都合が悪い", "今日はちょっと〜"], ["ぐつが悪い", "広島弁", "具合が悪い", "休む"], ["のうが悪い", "土佐弁", "具合が悪い・使い勝手が悪い", "机が使いづらい"], ["やむ", "北海道弁", "痛む、病気になる", "歯が痛む"]]}
      />
      <P>
        <strong>「あんべ」以外の、具合が悪い語は、広島弁の「ぐつがわるい」「ぐつが悪い」、土佐弁の「のうが悪い」の3語で、広島の「ぐつがわるい」は、語釈に具合と都合の両方が載っています。</strong>
        土佐弁の「のうが悪い」は、例文が「机が使いづらい」で、体ではなく、物の使い勝手の話です。語釈も「具合が悪い・使い勝手が悪い」と、2つの意味が並んでいます。
      </P>
      <P>
        北海道弁の「やむ」は、「痛む、病気になる」の語釈で、例文は、歯が痛む場面でした。痛いの言い方は<Link href="/blog/itai-hogen-hashiru-yameru-nigaru" className={LINK}>痛いの方言の記事</Link>で並べています。
      </P>
      <P>
        「休む」が出てくる例文は、秋田の「あんべわり」、広島の「ぐつが悪い」、南部の「あんべ」の3語で、具合が悪くて休む、という場面がそろっていました。
        疲れたの言い方は、<Link href="/blog/tsukareta-hogen-erai-kowai" className={LINK}>疲れたの方言の記事</Link>で並べています。広島は<Link href="/blog/hiroshima-ben-ware-odore-ninshou" className={LINK}>広島弁の記事</Link>、土佐は<Link href="/blog/tosa-ben-zeyo-chiya-ki" className={LINK}>土佐弁の記事</Link>で読めます。
      </P>

      <H2 id="s4">具合よくの7語：近畿・東海・北陸・中国</H2>
      <CompactTable
        caption="「具合よく」の7語の、辞典の記述"
        heads={["語", "方言", "地方"]}
        short={["語", "方言", "地方"]}
        rows={[["あんじょう", "大阪弁・神戸弁", "近畿"], ["あんばよう", "名古屋弁", "東海"], ["あんばよー・いいがに", "富山弁", "甲信越・北陸"], ["えすこ・ええがに", "出雲弁・広島弁", "中国"]]}
      />
      <P>
        <strong>語釈に「具合」を含む「具合よく」「良い具合」の意味の7語は、近畿・東海・北陸・中国の方言にだけあって、東北・九州・四国・関東の方言には、1語もありません。</strong>
        「あんじょう」（大阪・神戸）、「あんばよう」（名古屋）、「あんばよー」（富山）は、形が少し似ています。ただし、同じ語源かどうかは、この記事では調べていません。
      </P>
      <P>
        具合が悪いの8語は半数の4語が東北（仙台2・秋田・福島）で、具合がいいの語は近畿・東海・北陸・中国にある、という並びですが、辞典に載っている語だけの話で、各地の使われ方とは言えません。
      </P>
      <P>
        大阪は<Link href="/blog/osaka-ben-moukarimakka-wate" className={LINK}>大阪弁の記事</Link>、神戸は<Link href="/blog/kobe-ben-osaka-chigai" className={LINK}>神戸弁の記事</Link>、名古屋は<Link href="/blog/nagoya-ben-gaya-gane-namo" className={LINK}>名古屋弁の記事</Link>、富山は<Link href="/blog/toyama-ben-cha-nene-bayaku" className={LINK}>富山弁の記事</Link>、出雲は<Link href="/blog/izumo-ben-zuzu-tohoku" className={LINK}>出雲弁の記事</Link>で読めます。
      </P>

      <H2 id="s5">出典の記録を、語ごとに確かめる</H2>
      <CompactTable
        caption="22語の、出典の記録（2026年12月30日）"
        heads={["記録", "語数", "例"]}
        short={["記録", "語数", "例"]}
        rows={[["確認済み", "11", "あんべ（津軽・山形・鹿児島）・あんべー・あんべわり（仙台）・あんばよう・えすこ・ぐつがわるい・やむ・なっちょ ほか"], ["記録なし", "11", "あんじょう（2）・あんべわり（秋田・福島）・あんべえわりい・のうが悪い・いいがに ほか"]]}
      />
      <P>
        22語のうち、出典の記録で確認済みなのは11語、記録がまだない語が11語で、資料と合わなかった語は、ありませんでした。
        確認済みの11語は、古い方言集（国立国会図書館）、Wikipedia、自治体や研究機関の資料などに載っている語です。
        記録がまだない語は、資料と照らし合わせて、順に確かめていきます。
      </P>

      <H2 id="needs">具合のとなりの語：元気・怪我・体がつらい</H2>
      <P>
        具合が悪い話のそばには、元気かどうかや、怪我、体のつらさを言う語もあります。辞典に別の項目として載っている6語を並べました。
      </P>
      <CompactTable
        caption="元気・怪我・体がつらいの語（2026年12月31日・方言ラボの辞典）"
        heads={["場面", "語（方言）", "辞典の語釈", "辞典の例文"]}
        rows={[
          ["元気", "うまそな（金沢弁）", "元気そうな・健康そうな", "うまそな赤ちゃんやねぇ。"],
          ["元気", "まめなかな（飛騨弁）", "お元気ですか", "久しぶりやなあ、まめなかな？"],
          ["怪我", "あやまち（富山弁）", "怪我", "転んであやまちせんように気をつけられ。"],
          ["怪我", "あいまち（静岡弁）", "怪我", "ちょっと目ぇ離した隙にあいまちしちゃっただに。"],
          ["体がつらい", "ちきない（金沢弁）", "体がつらい", "熱があってちきないし、今日は休むわ。"],
          ["苦しい", "ずつない（伊勢弁）", "（満腹などで）苦しい", "食べすぎてずつないわ。"],
        ]}
      />
      <P>
        <strong>つまずきやすい語：</strong>
        金沢の「うまそな」は、語釈が「元気そうな・健康そうな」で、例文は「うまそな赤ちゃんやねぇ。」です。おいしそうという意味ではなく、赤ちゃんの元気な様子を言う語です。富山の「あやまち」と静岡の「あいまち」は、どちらも語釈が「怪我」で、間違いの意味ではありません。伊勢の「ずつない」は「（満腹などで）苦しい」で、食べすぎの場面の語です。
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
        <li>具合に関わる語は、辞典に22語・18方言。「あんべ」で始まる語が10語で最多。</li>
        <li>「あんべ」は東北6方言に7語、茨城・新潟・鹿児島に1語ずつ。「あんべわり」で具合が悪いの意味になる。</li>
        <li>「具合よく」の7語は、近畿・東海・北陸・中国の方言にだけある。</li>
        <li>確認済みは11語。資料と合わなかった語は、なかった。</li>
      </ul>
      <P>
        次にやることは、自分の地元の言い方が、悪い・良いのどちらに近いかを探すことです。方言変換で、「今日は具合が悪いから休む」を地元の言い方に直すと、語の違いが見えてきます。
      </P>
      <P>
        <Link href="/translate/sendai" className="inline-flex min-h-[48px] items-center text-sm font-bold text-primary-text underline underline-offset-2">
          → 仙台弁変換と、言葉一覧（意味・例文つき）
        </Link>
      </P>
      <P>
        <Link href="/translate/tohoku" className="inline-flex min-h-[48px] items-center text-sm font-bold text-primary-text underline underline-offset-2">
          → 東北の方言変換と、言葉一覧
        </Link>
      </P>
      <P>
        <Link href="/translate/hiroshima" className="inline-flex min-h-[48px] items-center text-sm font-bold text-primary-text underline underline-offset-2">
          → 広島弁変換と、言葉一覧
        </Link>
      </P>
      <P>
        <Link href="/shindan" className="inline-flex min-h-[48px] items-center text-sm font-bold text-primary-text underline underline-offset-2">
          → 方言診断（全10問）
        </Link>
      </P>

      <P>この記事の数字は、出どころで2つに分かれます。</P>
      <ul className="list-disc pl-6 mb-4 text-base leading-[1.95] space-y-2">
        <li>語の数と意味の分類：方言ラボの辞典を、2026年12月30日に自分で数えた自社集計です。</li>
        <li>出典の記録：国立国会図書館の古い方言集、Wikipedia、自治体の資料などと、辞典の語を照らし合わせた記録です。</li>
      </ul>

      <Note title="確かめたこと、確かめられていないこと">
        <ul className="list-disc pl-5 space-y-1.5">
          <li>
            確かめたこと：辞典の全語（3,402語）から、語釈に「具合」「病気」「体調」「気分が悪」を含む語を機械で集め、22語を数えました（2026年12月30日）。
          </li>
          <li>
            確かめられていないこと：「あんべ」「あんじょう」の語源、各県での使われ方の広がり、いまの若い世代の使い方。記録のない11語の、別資料での裏づけ。
          </li>
          <li>
            見方の限界：意味で分けたのは、辞典の語釈の文字で、使う人の感覚ではありません。地方ごとの数の差は、辞典に載っている語だけの話です。
          </li>
        </ul>
        そのため、「この形はここの方言」とは言い切らず、辞典に載っている、という形で書いています。
      </Note>

      <Sources
        items={[
          {
            label: "方言ラボ 辞典（見出し・例文・出典の記録） 2026年12月30日集計",
            url: "https://hogen.mainichi-lab.com/dict",
          },
          {
            label: "Wikipedia「津軽弁」 辞典の出典記録より",
            url: "https://ja.wikipedia.org/wiki/津軽弁",
          },
          {
            label: "Wikipedia「名古屋弁」 辞典の出典記録より",
            url: "https://ja.wikipedia.org/wiki/名古屋弁",
          },
        ]}
      />
    </ArticleShell>
  );
}
