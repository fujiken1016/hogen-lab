import FaqLd from "@/components/FaqLd";
import type { Metadata } from "next";
import { ogMeta } from "@/lib/og";
import Link from "next/link";
import { ArticleShell, H2, P, Note, Sources } from "@/components/article";
import { getArticle } from "@/lib/articles";
import { ArticleToc } from "@/components/ArticleToc";
import { BarFig } from "@/components/BarFig";
import { CompactTable, BigNums, SentenceList } from "@/components/ArticleBlocks";

const article = getArticle("kowareru-hogen-megeru-kowakeru-bokkosu")!;

export const metadata: Metadata = {
  title: `${article.title} | 方言ラボ`,
  description: article.description,
  alternates: { canonical: "https://hogen.mainichi-lab.com/blog/kowareru-hogen-megeru-kowakeru-bokkosu" },
  ...ogMeta({ title: `${article.title} | 方言ラボ`, description: article.description, path: "/blog/kowareru-hogen-megeru-kowakeru-bokkosu", type: "article", image: { path: "/og/blog-kowareru-hogen-megeru-kowakeru-bokkosu.jpg", alt: "壊れる・壊すの方言を形で分けた" } }),
};

const LINK = "text-primary-text underline underline-offset-2";

const FAQ: { q: string; a: string }[] = [{"q": "「こわける」は、どこの方言ですか？", "a": "辞典では、名古屋弁の「こわける」が「壊れる」の意味で載っています。例文は「テレビがこわけてまったがや。」で、出典の記録でも確認済みです（Wikipedia「名古屋弁」の語彙表と合っています）。他の方言に同じ形があるかは、辞典では確かめられませんでした。"},
  {"q": "「めげる」は、どこの方言ですか？", "a": "辞典では、神戸弁・岡山弁・山口弁・讃岐弁・阿波弁の5方言に、「壊れる」の意味で載っています。近畿が1、中国が2、四国が2です。出典の記録で確認済みなのは、山口・讃岐・阿波の3語です。"},
  {"q": "「壊れる」と「壊す」で、形は対になっていますか？", "a": "讃岐弁には、「壊れる」の「めげる」と、「壊す」の「めぐ」の両方が載っています。「自転車がめげた」「おもちゃをめいでしもて」のように、どちらも例文があります。広島弁には「めぐ」だけ、神戸・岡山・山口・阿波には「めげる」だけが載っています。"},
  {"q": "「ぼっこす」は、どこの方言ですか？", "a": "辞典では、山形弁と福島弁に「壊す」の意味で載っています。茨城弁には、同じ「壊す」の意味で「ぶっちゃす」があります。この3語は、出典の記録がまだありません。"},
  {"q": "22語は、各地でよく使われている順ですか？", "a": "いいえ。辞典に載っている語の数で、各地での使われ方の多さではありません。語を形で分けたのは、見出しの形が似ているかどうかで、同じ語源かどうかではありません。"}];

export default function Page() {
  return (
    <ArticleShell article={article}>
      <FaqLd faq={FAQ} />
      <P>
        <strong>先に結論です。</strong>
        <strong>
          辞典で「壊れる」「壊す」の意味を持つ語は22語（17方言）で、「壊れる」が13語、「壊す」が7語でした（2026年12月14日時点）。
        </strong>
        形では「めげる」が神戸・岡山・山口・讃岐・阿波の5方言にあり、近畿から中国・四国にかけて並びます。
      </P>
      <BigNums
        caption="方言ラボの辞典を、2026年12月14日に数えました（自社集計）。"
        items={[
          { n: "22", unit: "語", label: "壊れる・壊すの意味を持つ語（17方言）" },
          { n: "5", unit: "方言", label: "「めげる」がある方言（神戸・岡山・山口・讃岐・阿波）" },
          { n: "11", unit: "語", label: "出典の記録で確認済みの語（22語のうち）" }
        ]}
      />
      <P>
        「テレビが壊れた」を、方言でどう言うか。辞典から、壊れる・壊すの意味を持つ語を22語集めました。
        検索では「こわける 壊れる」が、直近の1か月に13回表示されていました（Search Console・2026-11-10〜12-10）。名古屋弁の言葉が、気になって調べられているようです。
      </P>
      <P>
        この記事では、形ごとに、どの方言にあるかを並べます。出典の記録で確認できた語と、まだ記録のない語は、分けて書きます。
      </P>

      <ArticleToc items={[
        { id: "s1", label: "壊れる・壊すの方言は、辞典に22語ある" },
        { id: "s2", label: "「めげる」：近畿から中国・四国の5方言" },
        { id: "s3", label: "「壊す」を言う語：めぐ・ぼっこす・ぶっちゃす" },
        { id: "s4", label: "「壊れる」の、そのほかの形" },
        { id: "s5", label: "出典の記録を、語ごとに確かめる" },
        { id: "needs", label: "傷む・傷の語（辞典）" },
      ]} />

      <H2 id="s1">壊れる・壊すの方言は、辞典に22語ある</H2>
      <CompactTable
        caption="壊れる・壊すの語を分けた数（辞典・2026年12月14日）"
        heads={["意味", "語数", "例"]}
        short={["意味", "語数", "例"]}
        rows={[["壊れる（自然に壊れる）", "13", "めげる・こわける・じゃみる・くだける・いたむ ほか"], ["壊す（人が壊す）", "7", "めぐ・ぼっこす・ぶっちゃす・みじゃく ほか"], ["もろい・めちゃくちゃ", "2", "さくい（鳥取）・ちんがら（鹿児島）"]]}
      />
      <P>
        辞典で、壊れる・壊すの意味を持つ語は22語・17方言で、壊れるが13語、壊すが7語でした（2026年12月14日時点・自社集計）。
        語釈に「壊れる」「壊す」を含む語を数えています。鳥取弁の「さくい」（もろい、壊れやすい）と、鹿児島弁の「ちんがら」（めちゃくちゃ・壊れた状態）は、どちらにも入れず別に数えました。
      </P>
      <P>
        この数は、辞典に載っている語の数です。各地で、どの形がよく使われているかを表す数ではありません。
      </P>

      <H2 id="s2">「めげる」：近畿から中国・四国の5方言</H2>
      <BarFig
        items={[
          { label: "めげる（壊れる）", value: 5 },
          { label: "めぐ（壊す）", value: 2, dim: true },
          { label: "ぼっこす（壊す）", value: 2, dim: true },
          { label: "そのほか", value: 13, dim: true }
        ]}
        max={13}
        unit="語"
        ariaLabel="壊れる・壊すの語を、形ごとに数えた"
        caption="形ごとの語数（辞典・2026年12月14日）"
      />
      <P>
        <strong>「めげる」は神戸弁・岡山弁・山口弁・讃岐弁・阿波弁の5方言にあり、近畿が1、中国が2、四国が2でした（2026年12月14日時点）。</strong>
        兵庫から山口、四国の東側にかけて、西日本に並んでいます。ただし、辞典にない県で使われているかどうかは、確かめていません。
      </P>
      <P>
        出典の記録で確認済みなのは、山口・讃岐・阿波の3語で、広島県の古い方言集（国立国会図書館）に載っています。
      </P>
      <SentenceList
        caption="同じ意味の、辞典の例文"
        items={[
          { s: "自転車がめげたけん、歩いて来たんや。", note: "讃岐弁。壊れる" },
          { s: "テレビがめげてしもうたが。", note: "岡山弁。壊れる" },
          { s: "落としたら時計がめげてしもうた。", note: "山口弁。壊れる" },
          { s: "このおもちゃ、すぐメゲるわ。", note: "神戸弁。壊れる" }
        ]}
      />
      <P>
        神戸弁には、「じゃみる」（壊れる、調子が悪くなる）も載っています。「めげる」と「じゃみる」は、同じ神戸弁の中の別の語です。
        近畿の言葉の全体は、<Link href="/blog/kobe-ben-osaka-chigai" className={LINK}>神戸弁と大阪弁を比べた記事</Link>で、岡山と山口の言葉は、<Link href="/blog/okayama-bizen-bitchu-mimasaka" className={LINK}>岡山弁の記事</Link>と<Link href="/blog/yamaguchi-ben-buchi-cha-chotoru" className={LINK}>山口弁の記事</Link>で読めます。
      </P>

      <H2 id="s3">「壊す」を言う語：めぐ・ぼっこす・ぶっちゃす</H2>
      <CompactTable
        caption="「壊す」を言う7語（辞典・2026年12月14日）"
        heads={["語", "方言", "語釈", "出典の記録"]}
        short={["語", "方言", "語釈", "記録"]}
        rows={[["ぼっこす", "山形弁", "壊す", "記録なし"], ["ぼっこす", "福島弁", "壊す", "記録なし"], ["ぶっちゃす", "茨城弁", "壊す・潰す", "記録なし"], ["おえる", "静岡弁", "終わらせる、壊す", "確認"], ["みじゃく", "伊勢弁", "壊す", "確認"], ["めぐ", "広島弁", "壊す", "確認"], ["めぐ", "讃岐弁", "壊す", "確認"]]}
      />
      <P>
        <strong>「壊す」を言う語は7語で、「めぐ」が広島弁と讃岐弁、「ぼっこす」が山形弁と福島弁に、2語ずつありました（2026年12月14日時点）。</strong>
        讃岐弁には、壊れるの「めげる」と、壊すの「めぐ」が両方あり、例文は「おもちゃをめいでしもて弟が泣きよる。」です。
      </P>
      <P>
        静岡弁の「おえる」は、「終わらせる、壊す」の意味で載っていますが、例文は「仕事もうおえたっけ？」で、終える意味の使い方です。
      </P>
      <P>
        茨城弁の「ぶっちゃす」は、「壊す・潰す」の意味で、例文は「おもちゃぶっちゃしちゃって、泣いてんだよ。」です。
        讃岐の言葉は、<Link href="/blog/sanuki-okiru-makeru" className={LINK}>「おきる」と「まける」を調べた記事</Link>にまとめています。
      </P>

      <H2 id="s4">「壊れる」の、そのほかの形</H2>
      <CompactTable
        caption="「めげる」以外の、壊れるを言う8語（辞典・2026年12月14日）"
        heads={["語", "方言", "語釈", "出典の記録"]}
        short={["語", "方言", "語釈", "記録"]}
        rows={[["こわける", "名古屋弁", "壊れる", "確認"], ["くじゃける", "伊勢弁", "壊れる", "記録なし"], ["じゃみる", "神戸弁", "壊れる、調子が悪くなる", "記録なし"], ["やぶれる", "山口弁", "（機械などが）壊れる", "確認"], ["くだける", "阿波弁", "壊れる", "確認"], ["いたむ", "伊予弁", "壊れる", "記録なし"], ["ちゃがまる", "土佐弁", "壊れる・故障する", "記録なし"], ["うっくえる", "長崎弁", "壊れる", "記録なし"]]}
      />
      <P>
        <strong>「めげる」以外の8語は、1方言に1語ずつで、同じ形が2方言以上に載っている語はありませんでした（2026年12月14日時点）。</strong>
        伊予弁の「いたむ」は、「古い時計がとうとういたんでしもた」のように、古くなって壊れる意味です。
        土佐弁の「ちゃがまる」は、壊れる・故障するの意味で、車が壊れた例文があります。
      </P>
      <P>
        名古屋弁の「こわける」は、標準語の「壊れる」に近い形です。語源は、調べた資料に書かれていないので、書いていません。
        名古屋の言葉は、<Link href="/blog/nagoya-ben-gaya-gane-namo" className={LINK}>名古屋弁の記事</Link>に、語尾の数があります。
      </P>

      <H2 id="s5">出典の記録を、語ごとに確かめる</H2>
      <CompactTable
        caption="22語の、出典の記録（2026年12月14日）"
        heads={["記録", "語数", "出典の種類"]}
        short={["記録", "語数", "出典の種類"]}
        rows={[["確認済み", "11", "古い方言集（国立国会図書館）7語・Wikipedia 4語"], ["記録なし", "11", "神戸弁・岡山弁・伊勢弁「くじゃける」・山形弁・福島弁・茨城弁・伊予弁・土佐弁・長崎弁・鹿児島弁"]]}
      />
      <P>
        22語のうち、出典の記録で確認済みなのは11語で、記録がまだない語が11語です（2026年12月14日時点）。
        確認済みの11語には、名古屋弁「こわける」、讃岐弁「めげる」「めぐ」、阿波弁「めげる」「くだける」が入っています。
      </P>
      <P>
        「ぼっこす」「ぶっちゃす」と、神戸弁・岡山弁の「めげる」は、記録がまだありません。間違いと決めたわけではなく、別の資料で裏づけた記録が無い、という意味です。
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

      <H2 id="needs">「壊れる」と「傷む・傷」は、別の語で引く</H2>
      <P>
        物が壊れるのと、食べ物や野菜が傷むのと、傷がずきずき痛むのは、辞典では別の語です。傷む・傷にあたる語を5語並べました。
      </P>
      <CompactTable
        caption="傷む・傷にあたる語（2026年12月27日・方言ラボの辞典）"
        heads={["場面", "語（方言）", "辞典の語釈", "辞典の例文"]}
        rows={[
          ["食べ物が傷む", "あめる（北海道弁）", "食べ物が腐る、傷む", "このおにぎり、あめてるんでないかい"],
          ["野菜が傷む", "しもげる（茨城弁）", "野菜が寒さで傷む", "畑の白菜がしもげちゃったよ。"],
          ["傷が痛む", "はしる（出雲弁）", "（傷などが）ずきずき痛む", "傷口がはしって痛いだわ。"],
          ["傷が痛む", "はしる（山口弁）", "（傷などが）ずきずき痛む", "すいばりが立って指がはしるんよ。"],
          ["傷跡", "きっぽ（広島弁）", "傷跡", "膝に転んだときのきっぽが残っとる。"],
        ]}
      />
      <P>
        <strong>つまずきやすい語：</strong>
        <strong>「はしる」は、出雲も山口も「（傷などが）ずきずき痛む」です。</strong>例文は、出雲が「傷口がはしって痛いだわ。」、山口が「すいばりが立って指がはしるんよ。」で、走る動作の語ではありません。北海道の「あめる」は、辞典の語釈が「食べ物が腐る、傷む」で、物が壊れる意味の語ではありません。広島の「きっぽ」は、語釈が「傷跡」です。
      </P>

      <H2 id="s7">まとめ：次にやること</H2>
      <ul className="list-disc pl-6 mb-4 text-base leading-[1.95] space-y-2">
        <li>壊れる・壊すの意味を持つ語は、辞典に22語・17方言。壊れるが13語、壊すが7語。</li>
        <li>「めげる」は神戸・岡山・山口・讃岐・阿波の5方言にある。壊すの「めぐ」は広島と讃岐。</li>
        <li>東北の「ぼっこす」（山形・福島）と、茨城の「ぶっちゃす」は、壊すを言う語。</li>
        <li>出典の記録で確認済みは11語。「こわける」（名古屋）は確認済み。</li>
      </ul>
      <P>
        次にやることは、自分の地元の言い方が22語のどれに近いかを探すことです。方言変換で、標準語の文を地元の言い方に直すと、語の違いが見えてきます。
      </P>
      <P>
        <Link href="/translate/nagoya" className="inline-flex min-h-[48px] items-center text-sm font-bold text-primary-text underline underline-offset-2">
          → 名古屋弁変換と、言葉一覧（意味・例文つき）
        </Link>
      </P>
      <P>
        <Link href="/translate/sanuki" className="inline-flex min-h-[48px] items-center text-sm font-bold text-primary-text underline underline-offset-2">
          → 讃岐弁変換と、言葉一覧
        </Link>
      </P>
      <P>
        <Link href="/translate/okayama" className="inline-flex min-h-[48px] items-center text-sm font-bold text-primary-text underline underline-offset-2">
          → 岡山弁変換と、言葉一覧
        </Link>
      </P>
      <P>
        <Link href="/shindan" className="inline-flex min-h-[48px] items-center text-sm font-bold text-primary-text underline underline-offset-2">
          → 方言診断（全10問）
        </Link>
      </P>

      <P>この記事の数字は、出どころで3つに分かれます。</P>
      <ul className="list-disc pl-6 mb-4 text-base leading-[1.95] space-y-2">
        <li>語の数と形の分類：方言ラボの辞典を、2026年12月14日に自分で数えた自社集計です。</li>
        <li>出典の記録：国立国会図書館の古い方言集、Wikipediaなどと、辞典の語を照らし合わせた記録です。</li>
        <li>検索の表示回数：Search Console（2026-11-10〜12-10）の、自サイトの数字です。</li>
      </ul>

      <Note title="確かめたこと、確かめられていないこと">
        <ul className="list-disc pl-5 space-y-1.5">
          <li>
            確かめたこと：辞典の全語（3,402語・36方言）から、語釈に「壊れる」「壊す」を含む22語を機械で集めました（2026年12月14日）。
          </li>
          <li>
            確かめられていないこと：「めげる」「こわける」の語源、各県での使われ方の広がり、いまの若い世代の使い方。記録のない11語の、別資料での裏づけ。
          </li>
          <li>
            見方の限界：語を形で分けたのは、見出しの形が似ているかどうかで、同じ語源かどうかではありません。
          </li>
        </ul>
        そのため、「この形はここの方言」とは言い切らず、辞典に載っている、という形で書いています。
      </Note>

      <Sources
        items={[
          {
            label: "方言ラボ 辞典（見出し・例文・出典の記録） 2026年12月14日集計",
            url: "https://hogen.mainichi-lab.com/dict",
          },
          {
            label: "Wikipedia「名古屋弁」 辞典の出典記録より",
            url: "https://ja.wikipedia.org/wiki/名古屋弁",
          },
          {
            label: "Wikipedia「山口弁」 辞典の出典記録より",
            url: "https://ja.wikipedia.org/wiki/山口弁",
          },
          {
            label: "Wikipedia「讃岐弁」 辞典の出典記録より",
            url: "https://ja.wikipedia.org/wiki/讃岐弁",
          },
          {
            label: "Wikipedia「阿波弁」 辞典の出典記録より",
            url: "https://ja.wikipedia.org/wiki/阿波弁",
          },
        ]}
      />
    </ArticleShell>
  );
}
