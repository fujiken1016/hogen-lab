import FaqLd from "@/components/FaqLd";
import type { Metadata } from "next";
import { ogMeta } from "@/lib/og";
import Link from "next/link";
import { ArticleShell, H2, P, Note, Sources } from "@/components/article";
import { getArticle } from "@/lib/articles";
import { ArticleToc } from "@/components/ArticleToc";
import { BarFig } from "@/components/BarFig";
import { CompactTable, BigNums, SentenceList } from "@/components/ArticleBlocks";

const article = getArticle("itai-hogen-hashiru-yameru-nigaru")!;

export const metadata: Metadata = {
  title: `${article.title} | 方言ラボ`,
  description: article.description,
  alternates: { canonical: "https://hogen.mainichi-lab.com/blog/itai-hogen-hashiru-yameru-nigaru" },
  ...ogMeta({ title: `${article.title} | 方言ラボ`, description: article.description, path: "/blog/itai-hogen-hashiru-yameru-nigaru", type: "article", image: { path: "/og/blog-itai-hogen-hashiru-yameru-nigaru.jpg", alt: "痛いの方言を痛み方で分けた" } }),
};

const LINK = "text-primary-text underline underline-offset-2";

const FAQ: { q: string; a: string }[] = [{"q": "「傷がはしる」は、どういう意味ですか？", "a": "辞典では、出雲弁・山口弁・長崎弁の「はしる」が、傷などがずきずき痛む（長崎弁はしみる）、岡山弁の「はしる」が、ぴりぴり痛む、の意味で載っています。例文は、すり傷に消毒液がしみる場面や、とげが刺さった指の場面です。"},
  {"q": "「腹がにがる」は、どういう意味ですか？", "a": "岡山弁では腹が鈍く痛む、広島弁ではお腹がしくしく痛む、の意味で載っています。例文は、食べすぎで腹が痛む場面と、腹が痛くて休む場面です。2語とも、出典の記録で確認済みです。"},
  {"q": "「歯がやむ」は、北海道の言葉ですか？", "a": "辞典では、北海道弁の「やむ」が「痛む、病気になる」の意味で載っています。例文は「歯がやんでしょうがない。」です。新潟弁と富山弁には、「やめる」が載っています。"},
  {"q": "広島弁の「あつい」は、痛いの意味ですか？", "a": "辞典には「あつい＝痛い」と載っていますが、資料と照らしたところ、裏づけが取れていません。広島県の古い方言集には、痛いの意味の語釈が1件もありませんでした。1冊の資料で見つからなかったことは、誤りの証明にはならないので、未確認として扱っています。"},
  {"q": "13語は、各地でよく使われている順ですか？", "a": "いいえ。辞典に載っている語の数で、各地での使われ方の多さではありません。語を分けたのは、語釈の痛み方で、同じ語源かどうかではありません。"}];

export default function Page() {
  return (
    <ArticleShell article={article}>
      <FaqLd faq={FAQ} />
      <P>
        <strong>先に結論です。</strong>
        <strong>
          辞典で「痛い」「痛む」の意味を持つ語は13語（10方言）で、傷がずきずき・ぴりぴり痛む「はしる」が、出雲・岡山・山口・長崎の4語で最も多い形でした（2026年12月14日時点）。
        </strong>
        痛み方で言葉が分かれ、岡山弁には、ぴりぴりの「はしる」と、腹が鈍く痛む「にがる」の両方があります。
      </P>
      <BigNums
        caption="方言ラボの辞典を、2026年12月14日に数えました（自社集計）。"
        items={[
          { n: "13", unit: "語", label: "痛い・痛むの意味を持つ語（10方言）" },
          { n: "4", unit: "語", label: "「はしる」（出雲・岡山・山口・長崎）" },
          { n: "7", unit: "語", label: "出典の記録で確認済みの語（13語のうち）" }
        ]}
      />
      <P>
        「痛い」を、方言でどう言うか。辞典から、痛い・痛むの意味を持つ語を13語集めました。
        語釈を見ると、ずきずき・ぴりぴり、鈍く、しくしくと、痛み方まで書いてある語が目立ちます。
        この記事では、痛み方ごとに、どの方言にあるかを並べます。出典の記録で確認できた語と、そうでない語は、分けて書きます。
      </P>

      <ArticleToc items={[
        { id: "s1", label: "痛いの方言は、辞典に13語ある" },
        { id: "s2", label: "「はしる」：傷がずきずき・ぴりぴり痛む4語" },
        { id: "s3", label: "「にがる」と「やむ・やめる」：鈍い痛みと、痛むの言葉" },
        { id: "s4", label: "「あいたのう」「あがー」：思わず出る声の語" },
        { id: "s5", label: "出典の記録を、語ごとに確かめる" },
        { id: "needs", label: "「かゆい」「ものもらい」「傷跡」の語（辞典）" },
      ]} />

      <H2 id="s1">痛いの方言は、辞典に13語ある</H2>
      <CompactTable
        caption="痛いの語を、痛み方で分けた数（辞典・2026年12月14日）"
        heads={["痛み方・形", "語数", "方言"]}
        short={["痛み方・形", "語数", "方言"]}
        rows={[["ずきずき・ぴりぴり（はしる）", "4", "出雲・岡山・山口・長崎"], ["鈍く・しくしく（にがる・腹の痛み）", "2", "岡山・広島"], ["痛む（やむ・やめる）", "3", "北海道・新潟・富山"], ["声・その他", "4", "山口・沖縄・広島・大阪"]]}
      />
      <P>
        辞典で、痛い・痛むの意味を持つ語は13語・10方言で、痛み方で分けると、はしるが4語、にがるが2語、やむ・やめるが3語、残る4語でした（2026年12月14日時点・自社集計）。
        語釈に「痛」の字を含む語を数えています。沖縄方言の「ちむぐりさん」（かわいそうで心が痛む）は、体の痛みではないので、数に入れていません。
      </P>
      <P>
        この数は、辞典に載っている語の数です。各地で、どの形がよく使われているかを表す数ではありません。
      </P>

      <H2 id="s2">「はしる」：傷がずきずき・ぴりぴり痛む4語</H2>
      <BarFig
        items={[
          { label: "はしる（ずきずき・ぴりぴり）", value: 4 },
          { label: "やむ・やめる（痛む）", value: 3 },
          { label: "にがる（鈍い腹の痛み）", value: 2, dim: true },
          { label: "声・その他", value: 4, dim: true }
        ]}
        max={5}
        unit="語"
        ariaLabel="痛みの語を、痛み方で数えた"
        caption="痛み方ごとの語数（辞典・2026年12月14日）"
      />
      <P>
        <strong>「はしる」は、出雲弁・岡山弁・山口弁・長崎弁の4方言にあり、中国地方に3つ、長崎に1つでした（2026年12月14日時点）。</strong>
        語釈は、出雲弁と山口弁が「傷などがずきずき痛む」、岡山弁が「ぴりぴり痛む」、長崎弁が「傷などがずきずき痛む・しみる」です。
        「はしる」の4語のうち、出典の記録で確認済みなのは、出雲・岡山・山口の3語です。
      </P>
      <SentenceList
        caption="「はしる」の、辞典の例文"
        items={[
          { s: "傷口がはしって痛いだわ。", note: "出雲弁。傷がずきずき痛む" },
          { s: "すり傷に消毒液がはしるー。", note: "岡山弁。ぴりぴり痛む" },
          { s: "すいばりが立って指がはしるんよ。", note: "山口弁。傷がずきずき痛む" },
          { s: "すり傷に消毒液のはしるー！", note: "長崎弁。ずきずき痛む・しみる" }
        ]}
      />
      <P>
        出雲の言葉は<Link href="/blog/izumo-ben-zuzu-tohoku" className={LINK}>出雲弁の記事</Link>、山口は<Link href="/blog/yamaguchi-ben-buchi-cha-chotoru" className={LINK}>山口弁の記事</Link>、長崎は<Link href="/blog/nagasaki-reibun-bunmatsu" className={LINK}>長崎弁の記事</Link>で、例文を読めます。
      </P>

      <H2 id="s3">「にがる」と「やむ・やめる」：鈍い痛みと、痛むの言葉</H2>
      <CompactTable
        caption="鈍い痛みと、痛むを言う5語（辞典・2026年12月14日）"
        heads={["語", "方言", "語釈", "出典の記録"]}
        short={["語", "方言", "語釈", "記録"]}
        rows={[["にがる", "岡山弁", "腹が鈍く痛む", "確認"], ["にがる", "広島弁", "（お腹などが）しくしく痛む", "確認"], ["やむ", "北海道弁", "痛む、病気になる", "確認"], ["やめる", "新潟弁", "痛む", "確認"], ["やめる", "富山弁", "痛む", "記録なし"]]}
      />
      <P>
        <strong>岡山弁には、ぴりぴり痛む「はしる」と、腹が鈍く痛む「にがる」の両方があり、1つの方言の中で、痛み方によって言葉が分かれています（2026年12月14日時点）。</strong>
        広島弁の「にがる」は、お腹がしくしく痛む意味で、広島市の「ひろしま方言ハンドブック」の記述で確認済みです。
        岡山と広島の言葉は、<Link href="/blog/okayama-bizen-bitchu-mimasaka" className={LINK}>岡山弁の記事</Link>と<Link href="/blog/hiroshima-ben-ware-odore-ninshou" className={LINK}>広島弁の記事</Link>で読めます。
      </P>
      <P>
        「やむ」「やめる」は、北海道弁・新潟弁・富山弁に、「痛む」の意味で載っています。例文は、歯や膝の痛みです。
        北海道の言葉は<Link href="/blog/hokkaido-ben-touhoku-hokuriku" className={LINK}>北海道弁の記事</Link>、新潟は<Link href="/blog/niigata-ben-te-rate-suke" className={LINK}>新潟弁の記事</Link>、富山は<Link href="/blog/toyama-ben-cha-nene-bayaku" className={LINK}>富山弁の記事</Link>で読めます。
      </P>

      <H2 id="s4">「あいたのう」「あがー」：思わず出る声の語</H2>
      <CompactTable
        caption="思わず出る声と、その他の4語（辞典・2026年12月14日）"
        heads={["語", "方言", "語釈", "出典の記録"]}
        short={["語", "方言", "語釈", "記録"]}
        rows={[["いてまう", "大阪弁", "痛い目に合わせる", "記録なし"], ["あつい", "広島弁", "痛い", "未確認"], ["あいたのう", "山口弁", "痛い！（感嘆）", "記録なし"], ["あがー", "沖縄方言", "痛い！", "未確認"]]}
      />
      <P>
        <strong>山口弁「あいたのう」、沖縄方言「あがー」、広島弁「あつい」の3語は、例文がどれも、机の角に足をぶつける場面でした（2026年12月14日時点）。</strong>
        大阪弁の「いてまう」は、「痛い目に合わせる」の意味で、例文は「またやったらいてまうぞ。」です。体の痛みではなく、こらしめる、という脅しの言葉です。
      </P>
      <P>
        沖縄の言葉は、<Link href="/blog/okinawa-ryukyu-kotoba" className={LINK}>沖縄の言葉の記事</Link>で、大阪の言葉は<Link href="/blog/osaka-ben-moukarimakka-wate" className={LINK}>大阪弁の記事</Link>で読めます。
      </P>

      <H2 id="s5">出典の記録を、語ごとに確かめる</H2>
      <CompactTable
        caption="13語の、出典の記録（2026年12月14日）"
        heads={["記録", "語数", "例"]}
        short={["記録", "語数", "例"]}
        rows={[["確認済み", "7", "はしる（出雲・岡山・山口）・にがる（岡山・広島）・やむ（北海道）・やめる（新潟）"], ["未確認", "2", "広島弁「あつい」・沖縄方言「あがー」"], ["記録なし", "4", "富山弁「やめる」・長崎弁「はしる」・山口弁「あいたのう」・大阪弁「いてまう」"]]}
      />
      <P>
        13語のうち、出典の記録で確認済みなのは7語、記録がまだない語が4語、資料と合わなかった語が2語です（2026年12月14日時点）。
        広島弁の「あつい」は、広島県の古い方言集に痛いの語釈が1件もなく、辞典の語釈を支える記述が見つかりませんでした。
      </P>
      <P>
        沖縄方言の「あがー」は、「沖縄語辞典」データ集に、痛い時の語として「あいた」にあたる形はありましたが、「あがー」の形は見つかりませんでした。
      </P>

      <H2>病院や薬局で、痛みを伝えるときは</H2>
      <P>
        方言の語は、相手が土地の人でなければ通じないことがあります。診察では「どこが」「いつから」「ずきずきか、鈍く重いか」を標準語で添えてください。
      </P>
      <P>
        家族が「はしる」「にがる」と言ったときも、走る・苦いの意味と取らず、痛む場所を指で示してもらうと早く伝わります。急な強い痛みは、言葉の確認より受診を先にしてください。
      </P>

      <H2 id="needs">痛いの隣の「かゆい」「ものもらい」「傷跡」の語も、辞典で引く</H2>
      <P>
        痛いの隣には、かゆい・ものもらい・傷跡があります。辞典には、この近い場面の語も載っています。6語を並べました。
      </P>
      <CompactTable
        caption="かゆい・ものもらい・傷跡の語（2026年12月28日・方言ラボの辞典）"
        heads={["場面", "語（方言）", "辞典の語釈", "辞典の例文"]}
        rows={[
          ["かゆい", "はしかい（出雲弁）", "チクチクしてかゆい", "もみがらが袖に入ってはしかいわ。"],
          ["かゆい", "かいい（阿波弁）", "かゆい", "蚊に噛まれて背中がかいいんじょ。"],
          ["かゆい", "かいか（鹿児島弁）", "かゆい", "蚊に刺されてかいかー。"],
          ["ものもらい", "よのめ（津軽弁）", "ものもらい（目にできる腫れもの）", "まなぐさよのめでぎでまった。"],
          ["ものもらい", "めいぼ（阿波弁）", "ものもらい（麦粒腫）", "めいぼができて目が痛いんじょ。"],
          ["傷跡", "きっぽ（広島弁）", "傷跡", "膝に転んだときのきっぽが残っとる。"],
        ]}
      />
      <P>
        <strong>つまずきやすい語：</strong>
        出雲の「はしかい」は、語釈が「チクチクしてかゆい」で、痛い語ではありません。同じ出雲の「はしる」（傷などがずきずき痛む）と形が近く、聞き違えやすい組み合わせです。阿波の「かいい」と鹿児島の「かいか」も、語釈は「かゆい」で、例文はどちらも蚊に刺された場面です。広島の「きっぽ」は、痛みではなく「傷跡」という名詞です。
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
        <li>痛い・痛むの意味を持つ語は、辞典に13語・10方言。傷がずきずき・ぴりぴり痛む「はしる」が4語で最多。</li>
        <li>岡山弁には、ぴりぴりの「はしる」と、腹が鈍く痛む「にがる」の両方がある。</li>
        <li>「やむ」「やめる」は、北海道・新潟・富山の「痛む」。</li>
        <li>確認済みは7語。広島弁「あつい」と沖縄方言「あがー」は、資料と合わなかった。</li>
      </ul>
      <P>
        次にやることは、自分の地元の言い方が13語のどれに近いかを探すことです。方言変換で、標準語の文を地元の言い方に直すと、語の違いが見えてきます。
      </P>
      <P>
        <Link href="/translate/okayama" className="inline-flex min-h-[48px] items-center text-sm font-bold text-primary-text underline underline-offset-2">
          → 岡山弁変換と、言葉一覧（意味・例文つき）
        </Link>
      </P>
      <P>
        <Link href="/translate/izumo" className="inline-flex min-h-[48px] items-center text-sm font-bold text-primary-text underline underline-offset-2">
          → 出雲弁変換と、言葉一覧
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
        <li>語の数と痛み方の分類：方言ラボの辞典を、2026年12月14日に自分で数えた自社集計です。</li>
        <li>出典の記録：国立国会図書館の古い方言集、広島市の資料、Wikipediaなどと、辞典の語を照らし合わせた記録です。</li>
      </ul>

      <P>
        痛いの「やむ」（病気になる）は、<Link href="/blog/guai-warui-hogen-anbe-guts-nou" className="text-primary-text underline underline-offset-2">具合の方言の記事</Link>で、「あんべわり」などと並べています。
      </P>

      <Note title="確かめたこと、確かめられていないこと">
        <ul className="list-disc pl-5 space-y-1.5">
          <li>
            確かめたこと：辞典の全語（3,402語・36方言）から、語釈に「痛」の字を含む語を機械で集め、心の痛みの1語を除いた13語を数えました（2026年12月14日）。
          </li>
          <li>
            確かめられていないこと：「はしる」「にがる」の語源、各県での使われ方の広がり、いまの若い世代の使い方。記録のない4語の、別資料での裏づけ。
          </li>
          <li>
            見方の限界：痛み方で分けたのは、辞典の語釈の文字で、使う人の感覚ではありません。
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
            label: "Wikipedia「北海道方言」 辞典の出典記録より",
            url: "https://ja.wikipedia.org/wiki/北海道方言",
          },
          {
            label: "ひろしま方言ハンドブック（広島市） 辞典の出典記録より",
            url: "https://www.city.hiroshima.lg.jp/",
          },
          {
            label: "沖縄語辞典 データ集（国立国語研究所） 辞典の出典記録より",
            url: "https://mmsrv.ninjal.ac.jp/okinawago/",
          },
        ]}
      />
    </ArticleShell>
  );
}
