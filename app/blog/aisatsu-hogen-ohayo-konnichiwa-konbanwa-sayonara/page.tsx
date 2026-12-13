import FaqLd from "@/components/FaqLd";
import type { Metadata } from "next";
import { ogMeta } from "@/lib/og";
import Link from "next/link";
import { ArticleShell, H2, P, Note, Sources } from "@/components/article";
import { getArticle } from "@/lib/articles";
import { ArticleToc } from "@/components/ArticleToc";
import { BarFig } from "@/components/BarFig";
import { CompactTable, BigNums, SentenceList } from "@/components/ArticleBlocks";

const article = getArticle("aisatsu-hogen-ohayo-konnichiwa-konbanwa-sayonara")!;

export const metadata: Metadata = {
  title: `${article.title} | 方言ラボ`,
  description: article.description,
  alternates: { canonical: "https://hogen.mainichi-lab.com/blog/aisatsu-hogen-ohayo-konnichiwa-konbanwa-sayonara" },
  ...ogMeta({ title: `${article.title} | 方言ラボ`, description: article.description, path: "/blog/aisatsu-hogen-ohayo-konnichiwa-konbanwa-sayonara", type: "article", image: { path: "/og/blog-aisatsu-hogen-ohayo-konnichiwa-konbanwa-sayonara.jpg", alt: "挨拶の方言を場面ごとに分けた" } }),
};

const LINK = "text-primary-text underline underline-offset-2";

const FAQ: { q: string; a: string }[] = [{"q": "「おばんです」は、どこの方言ですか？", "a": "辞典では、南部弁の「おばんでがんす」、仙台弁・福島弁の「おばんです」の3語で、こんばんはの意味で載っています。仙台弁と福島弁の2語は、出典の記録で確認済み（出典は Wikipedia）です。ほかの地方の「こんばんは」は、鳥取弁・出雲弁の「ばんじまして」「ばんなりまして」が載っています。"},
  {"q": "「あば」「あばね」は、何の意味ですか？", "a": "さようなら・じゃあねの意味で、辞典では新潟弁の「あば」、信州弁の「あばね」、飛騨弁の「あば」の3語です。飛騨弁の1語は出典の記録で確認済み、新潟弁の1語は未確認、信州弁の1語は記録がありません。"},
  {"q": "「はいさい」と「はいたい」の違いは何ですか？", "a": "辞典では、「はいさい」が男性のこんにちは、「はいたい」が女性のこんにちはとして載っています。「ちゃーびらさい」（男性）と「ちゃーびらたい」（女性）も、ごめんくださいの男女の使い分けです。沖縄方言の4語は、すべて出典の記録で確認済みです。"},
  {"q": "「まいど」は、大阪だけの挨拶ですか？", "a": "辞典では、大阪弁の「まいど」（商売人の挨拶）のほかに、金沢弁の「まいどさま」（毎度どうも）、富山弁の「まいどはや」（こんにちは・どうも）が載っています。3語とも、出典の記録はまだありません。使われる範囲は、確かめられていません。"},
  {"q": "山口弁の「おはようございました」は、本当に使われていますか？", "a": "辞典には、「おはようございました」が山口独特の挨拶として載っています。出典の記録がまだなく、使われ方は確かめられていません。"}];

export default function Page() {
  return (
    <ArticleShell article={article}>
      <FaqLd faq={FAQ} />
      <P>
        <strong>先に結論です。</strong>
        <strong>
          辞典で挨拶の語は38語・21方言あり、場面では「さようなら・じゃあね」が11語で最も多く、その中の「あば」は新潟・信州・飛騨の3方言に並びます（2026年12月14日時点）。
        </strong>
        こんばんはは、「おばん」系が東北3語、「ばんじまして」系が鳥取・出雲の3語に分かれ、出典の記録で確認済みなのは38語のうち14語です。
      </P>
      <BigNums
        caption="方言ラボの辞典を、2026年12月14日に数えました（自社集計）。"
        items={[
          { n: "38", unit: "語", label: "挨拶の語（21方言）" },
          { n: "11", unit: "語", label: "さようなら・じゃあね（9方言）。場面で最多" },
          { n: "14", unit: "語", label: "出典の記録で確認済みの語（38語のうち）" }
        ]}
      />
      <P>
        方言の挨拶には、「おばんです」「あば」「はいさい」のように、地元以外の人が聞くと驚く言葉があります。
        辞典から、挨拶の語を38語集めて、おはよう・こんにちは・こんばんは・さようなら・ごめんください・商いの挨拶の6つの場面に分けました。
        出典の記録のある語と、まだ記録のない語は、分けて書きます。
      </P>

      <ArticleToc items={[
        { id: "s1", label: "挨拶の方言は、辞典に38語ある" },
        { id: "s2", label: "こんばんは：「おばん」は東北、「ばんじまして」は山陰" },
        { id: "s3", label: "さようなら・じゃあね：「あば」は新潟・信州・飛騨" },
        { id: "s4", label: "こんにちは・おはよう：沖縄は男女で言い分ける" },
        { id: "s5", label: "ごめんください・商いの挨拶と、出典の記録" },
      ]} />

      <H2 id="s1">挨拶の方言は、辞典に38語ある</H2>
      <CompactTable
        caption="挨拶の語を、場面で分けた数（辞典・2026年12月14日）"
        heads={["場面", "語数", "方言数"]}
        short={["場面", "語数", "方言数"]}
        rows={[["おはよう", "4", "4"], ["こんにちは", "6", "4"], ["こんばんは", "6", "5"], ["さようなら・じゃあね", "11", "9"], ["ごめんください・失礼します", "5", "4"], ["商い・調子・万能の挨拶", "6", "5"]]}
      />
      <P>
        挨拶の語は38語・21方言で、場面別では「さようなら・じゃあね」が11語、こんにちはとこんばんはが6語ずつ、商い・調子・万能の挨拶が6語、ごめんくださいが5語、おはようが4語でした（2026年12月14日時点・自社集計）。
      </P>
      <P>
        辞典の語釈に、挨拶、こんにちは、こんばんは、おはよう、さようなら、じゃあね、ごめんくださいなどを含む語を集め、意味で6つに分けました。
        この数は、辞典に載っている語の数で、各地で使われる多さではありません。
      </P>

      <H2 id="s2">こんばんは：「おばん」は東北、「ばんじまして」は山陰</H2>
      <CompactTable
        caption="こんばんはの6語（辞典・2026年12月14日）"
        heads={["語", "方言", "語釈", "記録"]}
        short={["語", "方言", "語釈", "記録"]}
        rows={[["おばんでがんす", "南部弁", "こんばんは（丁寧な挨拶）", "記録なし"], ["おばんです", "仙台弁", "こんばんは", "確認"], ["おばんです", "福島弁", "こんばんは", "確認"], ["ばんなりまして", "鳥取弁", "こんばんは", "確認"], ["ばんじまして", "鳥取弁", "こんばんは", "記録なし"], ["ばんじまして", "出雲弁", "夕方の挨拶（こんばんは）", "記録なし"]]}
      />
      <P>
        <strong>こんばんはは、「おばん」で始まる語が南部・仙台・福島の3語、「ばん」で始まる語が鳥取（2語）・出雲の3語で、東北と山陰に分かれます（2026年12月14日時点）。</strong>
        「おばん」系の仙台弁・福島弁の2語は、出典の記録で確認済み（Wikipedia）です。
      </P>
      <P>
        鳥取弁の「ばんなりまして」は確認済みで、鳥取弁・出雲弁の「ばんじまして」は、記録がまだありません。
      </P>
      <P>
        山陰の言葉は、<Link href="/blog/tottori-ben-da-ja-sanin-sanyo" className={LINK}>鳥取弁の記事</Link>と<Link href="/blog/izumo-ben-zuzu-tohoku" className={LINK}>出雲弁の記事</Link>で、東北との重なりも並べています。
        仙台弁は、<Link href="/blog/sendai-ben-ccha-dakara" className={LINK}>仙台弁の記事</Link>に、辞典の語の数があります。
      </P>

      <H2 id="s3">さようなら・じゃあね：「あば」は新潟・信州・飛騨</H2>
      <CompactTable
        caption="さようなら・じゃあねの11語（辞典・2026年12月14日）"
        heads={["語", "方言", "語釈", "記録"]}
        short={["語", "方言", "語釈", "記録"]}
        rows={[["したっけ", "北海道弁", "それじゃあ・じゃあね", "記録なし"], ["へば", "津軽弁", "じゃあね", "記録なし"], ["へば", "秋田弁", "それじゃあ・じゃあね", "記録なし"], ["せばな", "秋田弁", "さようなら、ばいばい", "記録なし"], ["おしずかに", "南部弁", "さようなら・お気をつけて", "記録なし"], ["おあした", "仙台弁", "また明日（別れの挨拶）", "記録なし"], ["おみょうにち", "仙台弁", "また明日（丁寧な挨拶）", "確認"], ["あば", "新潟弁", "じゃあね・さようなら", "未確認"], ["あばね", "信州弁", "さようなら、バイバイ", "記録なし"], ["あば", "飛騨弁", "さようなら・じゃあね", "確認"], ["ほんだらな", "讃岐弁", "じゃあね（別れの挨拶）", "確認"]]}
      />
      <P>
        <strong>「あば」「あばね」は、新潟弁・信州弁・飛騨弁の3語で、さようなら・じゃあねの意味で載っています（2026年12月14日時点）。</strong>
        飛騨弁の1語は出典の記録で確認済み、新潟弁の1語は未確認、信州弁の1語は記録がありません。
        「へば」は津軽弁・秋田弁の2語、「せばな」は秋田弁にあり、東北の別れ際の言葉が並びます。
      </P>
      <SentenceList
        caption="さようならの、辞典の例文"
        items={[
          { s: "ほんなら、あばね、また明日。", note: "信州弁" },
          { s: "せばな、まだ明日な。", note: "秋田弁" },
          { s: "ほんだらな、また明日の。", note: "讃岐弁" },
          { s: "んで、おあした！", note: "仙台弁" }
        ]}
      />
      <P>
        飛騨弁は、<Link href="/blog/hida-ben-yasa-maika" className={LINK}>飛騨弁の記事</Link>で、信州弁は<Link href="/blog/shinshu-ben-kowai-zura-ni" className={LINK}>信州弁の記事</Link>で、他の言葉を数えています。
      </P>

      <H2 id="s4">こんにちは・おはよう：沖縄は男女で言い分ける</H2>
      <CompactTable
        caption="こんにちは・おはようの10語（辞典・2026年12月14日）"
        heads={["語", "方言", "語釈", "記録"]}
        short={["語", "方言", "語釈", "記録"]}
        rows={[["まいどはや", "富山弁", "こんにちは・どうも", "記録なし"], ["こんね", "金沢弁", "こんにちは", "確認"], ["こんちゃらごあす", "鹿児島弁", "こんにちは", "確認"], ["はいさい", "沖縄方言", "こんにちは（男性。女性は「はいたい」）", "確認"], ["はいたい", "沖縄方言", "こんにちは（女性の挨拶）", "確認"], ["ちゅーうがなびら", "沖縄方言", "こんにちは（丁寧な挨拶）", "確認"], ["おはようごす", "津軽弁", "おはようございます", "記録なし"], ["おはよがんす", "南部弁", "おはようございます", "記録なし"], ["いあんばいです", "静岡弁", "おはよう（挨拶）", "記録なし"], ["おはようございました", "山口弁", "おはようございます（山口独特の挨拶）", "記録なし"]]}
      />
      <P>
        <strong>沖縄方言の挨拶の4語（はいさい・はいたい・ちゅーうがなびら・ちゃーびらさい）は、すべて出典の記録で確認済みです（2026年12月14日時点）。</strong>
        「はいさい」は男性、「はいたい」は女性のこんにちは。「ちゃーびらさい」は男性、女性は「ちゃーびらたい」と、辞典の語釈にあります。
      </P>
      <P>
        おはようは、津軽弁「おはようごす」、南部弁「おはよがんす」、静岡弁「いあんばいです」、山口弁「おはようございました」の4語で、4語とも記録がまだありません。
      </P>
      <P>
        沖縄の言葉は、<Link href="/blog/okinawa-ryukyu-kotoba" className={LINK}>沖縄の言葉の記事</Link>で、ありがとうは<Link href="/blog/arigatou-zenkoku" className={LINK}>ありがとうの方言の記事</Link>で、全国を並べています。
      </P>

      <H2 id="s5">ごめんください・商いの挨拶と、出典の記録</H2>
      <CompactTable
        caption="ごめんください・商い・調子の挨拶の11語（辞典・2026年12月14日）"
        heads={["語", "方言", "語釈", "記録"]}
        short={["語", "方言", "語釈", "記録"]}
        rows={[["だんだんどーも", "新潟弁", "ごめんください・どうもどうも", "記録なし"], ["ごめんやす", "京都弁", "ごめんください", "確認"], ["おやかまっさんどした", "京都弁", "お邪魔しました（帰り際の挨拶）", "記録なし"], ["ごぶれいします", "名古屋弁", "失礼します（挨拶）", "確認"], ["ちゃーびらさい", "沖縄方言", "ごめんください（男性。女性は「ちゃーびらたい」）", "確認"], ["まいど", "大阪弁", "どうも（商売人の挨拶）", "記録なし"], ["もうかりまっか", "大阪弁", "儲かってますか（商人の挨拶）", "未確認"], ["まいどさま", "金沢弁", "毎度どうも（挨拶）", "記録なし"], ["まめなけ", "富山弁", "お元気ですか（挨拶）", "記録なし"], ["なんがでっきょんな", "讃岐弁", "調子はどう？（挨拶）", "記録なし"], ["おやっとさあ", "鹿児島弁", "お疲れ様（万能挨拶）", "記録なし"]]}
      />
      <P>
        38語のうち、出典の記録で確認済みは14語で、記録のない語が22語、未確認が2語です（2026年12月14日時点）。
        確認済みの出典は、Wikipedia、国立国会図書館の古い方言集、国立国語研究所の『沖縄語辞典』データ集、自治体の資料などです。
      </P>
      <P>
        未確認の2語は、新潟弁「あば」と、大阪弁「もうかりまっか」です。記録のない語は、間違いと決めたわけではありません。
      </P>
      <P>
        京都の挨拶は、<Link href="/blog/kyoto-kotoba-dosu-haru" className={LINK}>京都弁の記事</Link>で、旅先の挨拶は<Link href="/blog/tabisaki-kisei-hogen-irasshai-inu-gochisou" className={LINK}>旅先で耳にする方言の記事</Link>で並べています。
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
        <li>挨拶の語は、辞典に38語・21方言。「さようなら・じゃあね」が11語で最多。</li>
        <li>こんばんはは、「おばん」系が南部・仙台・福島、「ばんじまして」系が鳥取・出雲。「あば」は新潟・信州・飛騨。</li>
        <li>沖縄方言の4語は、男女で言い分ける形もあり、すべて確認済み。</li>
        <li>確認済みは14語。記録のない22語は、間違いではなく、裏づけがまだ無いという意味。</li>
      </ul>
      <P>
        次にやることは、地元の挨拶が6つの場面のどこに入るか、家の人に聞いてみることです。辞典に無い言い方が見つかれば、その地域の記録になります。
      </P>
      <P>
        <Link href="/translate/okinawa" className="inline-flex min-h-[48px] items-center text-sm font-bold text-primary-text underline underline-offset-2">
          → 沖縄方言変換と、言葉一覧（意味・例文つき）
        </Link>
      </P>
      <P>
        <Link href="/translate/kyoto" className="inline-flex min-h-[48px] items-center text-sm font-bold text-primary-text underline underline-offset-2">
          → 京都弁変換と、言葉一覧
        </Link>
      </P>
      <P>
        <Link href="/translate/sendai" className="inline-flex min-h-[48px] items-center text-sm font-bold text-primary-text underline underline-offset-2">
          → 仙台弁変換と、言葉一覧
        </Link>
      </P>
      <P>
        <Link href="/shindan" className="inline-flex min-h-[48px] items-center text-sm font-bold text-primary-text underline underline-offset-2">
          → 方言診断（全10問）
        </Link>
      </P>

      <P>この記事の数字は、出どころで2つに分かれます。</P>
      <ul className="list-disc pl-6 mb-4 text-base leading-[1.95] space-y-2">
        <li>語の数と場面の分類：方言ラボの辞典を、2026年12月14日に自分で数えた自社集計です。</li>
        <li>出典の記録：Wikipedia、国立国会図書館の古い方言集、国立国語研究所の『沖縄語辞典』データ集などと、辞典の語を照らし合わせた記録です。</li>
      </ul>

      <Note title="確かめたこと、確かめられていないこと">
        <ul className="list-disc pl-5 space-y-1.5">
          <li>
            確かめたこと：辞典の全語（3,402語・36方言）から、挨拶の意味の語38語を機械で集め、場面に分けました。同じ語が2つの場面に入らないことも確かめました（2026年12月14日）。
          </li>
          <li>
            確かめられていないこと：「おばん」「ばんじまして」「あば」の語源、各県での使われ方の広がり、記録のない22語と未確認2語の別資料での裏づけ。
          </li>
          <li>
            見方の限界：場面の分け方は、辞典の語釈の文字にもとづくもので、実際の使われ方とは違うことがあります。
          </li>
        </ul>
        そのため、「この挨拶はここの方言」とは言い切らず、辞典に載っている、という形で書いています。
      </Note>

      <Sources
        items={[
          {
            label: "方言ラボ 辞典（見出し・例文・出典の記録） 2026年12月14日集計",
            url: "https://hogen.mainichi-lab.com/dict",
          },
          {
            label: "Wikipedia「仙台弁」 辞典の出典記録より",
            url: "https://ja.wikipedia.org/wiki/仙台弁",
          },
          {
            label: "Wikipedia「福島県方言」 辞典の出典記録より",
            url: "https://ja.wikipedia.org/wiki/福島県方言",
          },
          {
            label: "Wikipedia「讃岐弁」 辞典の出典記録より",
            url: "https://ja.wikipedia.org/wiki/讃岐弁",
          },
          {
            label: "国立国語研究所『沖縄語辞典』データ集 辞典の出典記録より",
            url: "https://mmsrv.ninjal.ac.jp/okinawago/",
          },
        ]}
      />
    </ArticleShell>
  );
}
