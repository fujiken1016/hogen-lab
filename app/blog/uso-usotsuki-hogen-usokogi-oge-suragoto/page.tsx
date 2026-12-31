import FaqLd from "@/components/FaqLd";
import type { Metadata } from "next";
import { ogMeta } from "@/lib/og";
import Link from "next/link";
import { ArticleShell, H2, P, Note, Sources } from "@/components/article";
import { getArticle } from "@/lib/articles";
import { ArticleToc } from "@/components/ArticleToc";
import { BarFig } from "@/components/BarFig";
import { CompactTable, BigNums, SentenceList } from "@/components/ArticleBlocks";

const article = getArticle("uso-usotsuki-hogen-usokogi-oge-suragoto")!;

export const metadata: Metadata = {
  title: `${article.title} | 方言ラボ`,
  description: article.description,
  alternates: { canonical: "https://hogen.mainichi-lab.com/blog/uso-usotsuki-hogen-usokogi-oge-suragoto" },
  ...ogMeta({ title: `${article.title} | 方言ラボ`, description: article.description, path: "/blog/uso-usotsuki-hogen-usokogi-oge-suragoto", type: "article", image: { path: "/og/blog-uso-usotsuki-hogen-usokogi-oge-suragoto.jpg", alt: "嘘と嘘つきの方言を辞典の29語で数えた" } }),
};

const LINK = "text-primary-text underline underline-offset-2";

const FAQ: { q: string; a: string }[] = [{"q": "「おげ」は、嘘という意味だけですか？", "a": "辞典では、讃岐弁・伊予弁・阿波弁の「おげ」は、どれも「うそ、間違い」と載っています。嘘と間違いの、両方の意味が1つの語に入っている形です。"},
  {"q": "「ごじゃ」「ごじゃっぺ」は、嘘という意味ですか？", "a": "辞典の語釈は「でたらめ」「めちゃくちゃ」で、嘘そのものではありません。この記事では、嘘に近い意味の語として、でたらめの5語に入れて数えました。"},
  {"q": "東北の「うそこぎ」の「こぎ」は、どういう意味ですか？", "a": "辞典に語の成り立ちは載っていないので、この記事では語源は書いていません。辞典で分かるのは、津軽・秋田・福島の「うそこぎ」が「嘘つき」の意味、ということです。"},
  {"q": "29語は、各地でよく使われている順ですか？", "a": "いいえ。辞典に載っている語の数で、各地での使われ方の多さではありません。語の分け方は、辞典の語釈の文字によるものです。"}];

export default function Page() {
  return (
    <ArticleShell article={article}>
      <FaqLd faq={FAQ} />
      <P>
        <strong>先に結論です。</strong>
        <strong>
          辞典で嘘・嘘つき・でたらめに関わる語は29語（17方言）で、嘘つきが12語と最多でした（2026年12月30日時点）。
        </strong>
        「〜こぎ・〜こき」の6語は東北と新潟、「おげ」の4語は四国、「すらごと」系の4語は九州にだけあり、地方ごとに形が分かれていました。
      </P>
      <BigNums
        caption="方言ラボの辞典を、2026年12月30日に数えました（自社集計）。"
        items={[
          { n: "29", unit: "語", label: "嘘・嘘つき・でたらめの語（17方言）" },
          { n: "12", unit: "語", label: "「嘘つき」の意味の語（最多）" },
          { n: "11", unit: "語", label: "例文が「信用できない」「話半分」などの場面" }
        ]}
      />
      <P>
        「嘘」「嘘つき」を、方言でどう言うか。辞典から、29語を集めました。
        「うそこぎ」「おげ」「すらごと」のように、地方ごとに、ちがう形が並んでいます。
        この記事では、29語を意味で4つに分け、形が似ている語が、どの地方に集まっているかを数えます。出典の記録で確認できた語と、そうでない語は、分けて書きます。
      </P>

      <ArticleToc items={[
        { id: "s1", label: "嘘の方言は、辞典に29語ある" },
        { id: "s2", label: "「〜こぎ・〜こき」：東北と新潟の6語" },
        { id: "s3", label: "「おげ」は四国、「すらごと」は九州" },
        { id: "s4", label: "例文の場面：嘘つきの語は、信用しない場面で出てくる" },
        { id: "s5", label: "出典の記録を、語ごとに確かめる" },
        { id: "needs", label: "冗談・いい加減・おしゃべりの語（辞典）" },
      ]} />

      <H2 id="s1">嘘の方言は、辞典に29語ある</H2>
      <CompactTable
        caption="嘘の語を、意味で分けた数（辞典・2026年12月30日）"
        heads={["意味", "語数", "語"]}
        short={["意味", "語数", "語"]}
        rows={[["嘘つき", "12", "うそこぎ（3）・うそこき・てんつこき・てんぽこき・ほらふぎ・とっぱーけ・せんみつ・おげった ほか"], ["嘘", "9", "すらごと（2）・しらごと・すらごつ・おげ（3）・ちく・とっぱくろ"], ["でたらめ", "5", "ごじゃっぺ・ごじゃ・ごじゃはん・ちくらっぽ・ほげ"], ["嘘をつく", "3", "ばしこぐ・ぶっこく・うそまげる"]]}
      />
      <P>
        辞典で、嘘・嘘つき・でたらめに関わる語は29語・17方言で、意味で分けると、嘘つきが12語、嘘が9語、でたらめが5語、嘘をつくが3語でした（2026年12月30日時点・自社集計）。
      </P>
      <P>
        語釈に「嘘」「うそ」「でたらめ」を含む語を数えていて、富山弁の「ほんとやち」（本当だよ）と、鳥取弁の「そげそげ」（相づち）は、嘘の意味ではないので、数に入れていません。
        この数は、辞典に載っている語の数です。各地で、どの形がよく使われているかを表す数ではありません。
      </P>

      <H2 id="s2">「〜こぎ・〜こき」：東北と新潟の6語</H2>
      <BarFig
        items={[
          { label: "嘘つき", value: 12 },
          { label: "嘘", value: 9 },
          { label: "でたらめ", value: 5, dim: true },
          { label: "嘘をつく", value: 3, dim: true }
        ]}
        max={12}
        unit="語"
        ariaLabel="嘘の語を、意味で数えた"
        caption="意味ごとの語数（辞典・2026年12月30日）"
      />
      <P>
        <strong>「〜こぎ」「〜こき」で終わる6語は、津軽・秋田・福島の「うそこぎ」、新潟の「うそこき」「てんぽこき」、山形の「てんつこき」で、すべて東北か新潟の方言でした。</strong>
        関東から西の方言には、この形の語が、辞典に1語もありません。新潟弁には「うそこき」と「てんぽこき」の2語が載っています。
      </P>
      <P>
        6語のうち、出典の記録で確認済みなのは、秋田・福島の「うそこぎ」と、新潟の「てんぽこき」の3語です。
      </P>
      <SentenceList
        caption="「〜こぎ・〜こき」の、辞典の例文"
        items={[
          { s: "おめ、このうそこぎ！", note: "津軽弁「うそこぎ」" },
          { s: "あいつはてんつこきだがら信用でぎね。", note: "山形弁「てんつこき」" },
          { s: "うそこきは泥棒のはじまりらぞ。", note: "新潟弁「うそこき」" },
          { s: "あいづはうそこぎだがら信用なんねぇ。", note: "福島弁「うそこぎ」" }
        ]}
      />
      <P>
        津軽は<Link href="/blog/tsugaru-ben-hande-ja" className={LINK}>津軽弁の記事</Link>、山形は<Link href="/blog/yamagata-ben-basama-zuntsa-yaroko" className={LINK}>山形弁の記事</Link>、新潟は<Link href="/blog/niigata-ben-te-rate-suke" className={LINK}>新潟弁の記事</Link>、福島は<Link href="/blog/fukushima-kowai-tsukareta" className={LINK}>福島弁の記事</Link>で読めます。
      </P>

      <H2 id="s3">「おげ」は四国、「すらごと」は九州</H2>
      <CompactTable
        caption="「おげ」と「すらごと」系の、辞典の記述"
        heads={["系統", "語", "方言", "地方"]}
        short={["系統", "語", "方言", "地方"]}
        rows={[["おげ", "おげ・おげ・おげ・おげった", "讃岐・伊予・阿波（阿波は2語）", "四国"], ["すらごと系", "すらごと・しらごと・すらごつ・すらごと", "博多・熊本・長崎・大分", "九州"]]}
      />
      <P>
        <strong>「おげ」の4語は、讃岐・伊予・阿波の四国3方言だけにあり、「すらごと」「しらごと」「すらごつ」の4語は、博多・熊本・長崎・大分の九州4方言だけにありました。</strong>
        「おげ」は、3方言とも語釈が「うそ、間違い」で、例文も「そんなんおげやろ？」のように、相手の話を疑う場面です。
      </P>
      <P>
        九州の4語は、「すら」「しら」の違いはありますが、どれも語釈が「嘘」の語で、大分弁だけ「うそ、作り話」と載っています。
      </P>
      <P>
        四国は、<Link href="/blog/sanuki-okiru-makeru" className={LINK}>讃岐弁の記事</Link>、<Link href="/blog/iyo-ben-zonamoshi" className={LINK}>伊予弁の記事</Link>、<Link href="/blog/awa-ben-jo-deyo-ken" className={LINK}>阿波弁の記事</Link>で、九州は、<Link href="/blog/hakata-ben-bai-tai-to-tchan" className={LINK}>博多弁の記事</Link>、<Link href="/blog/kumamoto-ben-bai-tai-ken" className={LINK}>熊本弁の記事</Link>、<Link href="/blog/nagasaki-reibun-bunmatsu" className={LINK}>長崎弁の記事</Link>、<Link href="/blog/oita-ben-bai-tai-nai-shikoku" className={LINK}>大分弁の記事</Link>で読めます。
      </P>

      <H2 id="s4">例文の場面：嘘つきの語は、信用しない場面で出てくる</H2>
      <P>
        <strong>29語のうち11語は、例文が「信用できない」「話半分に聞いとけ」「信じられない」「真に受けるな」といった、相手を信じない場面で、嘘つきの12語のうち9語が、これに入っていました。</strong>
        嘘つきの語は、人をさす語で、「あいつは〜だから、信用できない」の形で出てくる例文が多い、ということです。
      </P>
      <P>
        新潟弁の「うそこき」「てんぽこき」は、2語とも、例文が「泥棒のはじまり」の言い回しでした。
      </P>
      <SentenceList
        caption="嘘つきの語と、辞典の例文"
        items={[
          { s: "あいづはうそこぎだがら信用でぎね", note: "秋田弁「うそこぎ」" },
          { s: "あいつはとっぱーけだけえ、話半分に聞いとけ。", note: "鳥取弁「とっぱーけ」" },
          { s: "あいつはせんみつじゃけぇ、話半分に聞いとけ。", note: "山口弁「せんみつ」" },
          { s: "おげったやけん話半分に聞いとき。", note: "阿波弁「おげった」" }
        ]}
      />
      <P>
        「話半分に聞いとけ」は、鳥取・山口・阿波の3語の例文で、地方がちがっても、場面がそろっていました。
        でたらめの語は、「ごじゃっぺ」（茨城）、「ごじゃ」（讃岐）、「ごじゃはん」（阿波）のように、「ごじゃ」で始まる3語があります。馬鹿の言い方は<Link href="/blog/baka-hogen-dara-tawake-ango" className={LINK}>ばかの方言の記事</Link>で並べました。
      </P>

      <H2 id="s5">出典の記録を、語ごとに確かめる</H2>
      <CompactTable
        caption="29語の、出典の記録（2026年12月30日）"
        heads={["記録", "語数", "例"]}
        short={["記録", "語数", "例"]}
        rows={[["確認済み", "7", "うそこぎ（秋田・福島）・ちく・てんぽこき・ごじゃ・すらごつ・ゆくしむにーさー"], ["未確認", "3", "うそこぎ（津軽）・おげった・すらごと（大分）"], ["記録なし", "19", "おげ（3）・すらごと（博多）・しらごと ほか"]]}
      />
      <P>
        29語のうち、出典の記録で確認済みなのは7語、記録がまだない語が19語、資料で確認できなかった語が3語です。
        確認済みの7語は、古い方言集（国立国会図書館）、Wikipedia、国立国語研究所の資料などに載っている語です。
        記録がまだない語は、資料と照らし合わせて、順に確かめていきます。
      </P>

      <H2 id="needs">嘘のとなりの語：冗談・いい加減・おしゃべり</H2>
      <P>
        嘘の話のそばには、冗談やいい加減な話、おしゃべりを言う語も出てきます。辞典に別の項目として載っている6語を並べました。
      </P>
      <CompactTable
        caption="冗談・いい加減・おしゃべりの語（2026年12月31日・方言ラボの辞典）"
        heads={["場面", "語（方言）", "辞典の語釈", "辞典の例文"]}
        rows={[
          ["冗談", "よもだ（伊予弁）", "いい加減なこと、ふざけた冗談", "よもだばっかり言いよらんと、はよやりや。"],
          ["いい加減", "ざまくな（出雲弁）", "粗雑な、いい加減な", "そげなざまくな仕事したらいけんが。"],
          ["ごまかす", "ちょーらかす（名古屋弁）", "からかう・ごまかす", "子どもをちょーらかして泣かしたらかんて。"],
          ["おしゃべり", "ちゃべ（富山弁）", "おしゃべりな人", "あの人はちゃべやから、すぐ広まるちゃ。"],
          ["おしゃべり", "ゆんたく（沖縄方言）", "おしゃべり、雑談", "近所のおばーとゆんたくそーたん。"],
          ["大げさ", "かさだかな（金沢弁）", "大げさな", "ちょっとの傷で騒いで、かさだかなことや。"],
        ]}
      />
      <P>
        <strong>つまずきやすい語：</strong>
        伊予の「よもだ」は、語釈が「いい加減なこと、ふざけた冗談」で、例文は「よもだばっかり言いよらんと、はよやりや。」です。嘘というより、ふざけた話を言う言い方です。富山の「ちゃべ」は語釈が「おしゃべりな人」で、例文は「あの人はちゃべやから、すぐ広まるちゃ。」と、人を指す語です。名古屋の「ちょーらかす」は「からかう・ごまかす」の2つの語釈が並んでいます。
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
        <li>嘘・嘘つき・でたらめに関わる語は、辞典に29語・17方言。嘘つきが12語で最多。</li>
        <li>「〜こぎ・〜こき」の6語は東北と新潟、「おげ」の4語は四国、「すらごと」系の4語は九州にだけある。</li>
        <li>例文の11語は、相手を信じない場面。嘘つきの12語のうち9語が入っている。</li>
        <li>確認済みは7語。19語は記録がまだなく、3語は資料で確認できなかった。</li>
      </ul>
      <P>
        次にやることは、自分の地元の言い方が、どの系統に近いかを探すことです。方言変換で、「あの人は嘘つきだから信用できない」を地元の言い方に直すと、語の違いが見えてきます。
      </P>
      <P>
        <Link href="/translate/akita" className="inline-flex min-h-[48px] items-center text-sm font-bold text-primary-text underline underline-offset-2">
          → 秋田弁変換と、言葉一覧（意味・例文つき）
        </Link>
      </P>
      <P>
        <Link href="/translate/sanuki" className="inline-flex min-h-[48px] items-center text-sm font-bold text-primary-text underline underline-offset-2">
          → 讃岐弁変換と、言葉一覧
        </Link>
      </P>
      <P>
        <Link href="/translate/kyushu" className="inline-flex min-h-[48px] items-center text-sm font-bold text-primary-text underline underline-offset-2">
          → 九州の方言変換と、言葉一覧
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
        <li>出典の記録：国立国会図書館の古い方言集、Wikipedia、国立国語研究所の資料などと、辞典の語を照らし合わせた記録です。</li>
      </ul>

      <Note title="確かめたこと、確かめられていないこと">
        <ul className="list-disc pl-5 space-y-1.5">
          <li>
            確かめたこと：辞典の全語（3,402語）から、語釈に「嘘」「うそ」「でたらめ」「いつわ」を含む語を機械で集め、嘘の意味ではない2語（ほんとやち・そげそげ）を除いた29語を数えました（2026年12月30日）。
          </li>
          <li>
            確かめられていないこと：「こぎ」「おげ」「すらごと」の語源、各県での使われ方の広がり、いまの若い世代の使い方。記録のない19語の、別資料での裏づけ。
          </li>
          <li>
            見方の限界：意味で分けたのは、辞典の語釈の文字で、使う人の感覚ではありません。例文の場面は、辞典の例文1つずつの数え方です。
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
            label: "沖縄語辞典 データ集（国立国語研究所） 辞典の出典記録より",
            url: "https://mmsrv.ninjal.ac.jp/okinawago/",
          },
          {
            label: "Wikipedia「讃岐弁」 辞典の出典記録より",
            url: "https://ja.wikipedia.org/wiki/讃岐弁",
          },
        ]}
      />
    </ArticleShell>
  );
}
