import { isFrozenTranslate } from "@/lib/ab_frozen";
import type { Metadata } from "next";
import { OG_IMAGES } from "@/lib/og";
import Link from "next/link";
import { notFound } from "next/navigation";
import CrossSite from "@/components/CrossSite";
import ToolReads from "@/components/ToolReads";
import ToolReadCard from "@/components/ToolReadCard";
import TranslateTool from "@/components/TranslateTool";
import TranslateCrossNav from "@/components/TranslateCrossNav";
import { DIALECT_NOTES, wordsOf } from "@/lib/data";
import { aliasParen, aliasSentence, aliasSentenceShort } from "@/lib/dialect_alias";
import { hasReverseDemand, reverseName } from "@/lib/translate_reverse";
import { convertHead } from "@/lib/translate_synonym";
import { DIR_LINE_OVERRIDE, H1_OVERRIDE, TITLE_OVERRIDE } from "@/lib/translate_title_override";
import { ANSWER_SECTIONS, type AnswerSection } from "@/lib/translate_answer_sections";
import { quizSlug } from "@/lib/quiz_meta";
import { REGION_OF } from "@/lib/tools";
import {
  TRANSLATE_AREA_OF,
  TRANSLATE_DIALECTS,
  crossRegionPicks,
  phrasePairs,
  translateDialectOf,
  translateSiblings,
  translateSlug,
} from "@/lib/translate_meta";
import { typeByDialect } from "@/lib/types";
import { PageDates } from "@/components/PageDates";
import { isJudgedTranslate } from "@/lib/judged_pages";
import TranslateMascotGuide from "@/components/TranslateMascotGuide";

const BASE = "https://hogen.mainichi-lab.com";

/** 「北海道の北海道弁」「沖縄県の沖縄方言」のように、方言名が地域名をすでに含むか（見出しの重複回避・J1564） */
function dialectHasArea(dialect: string, area: string): boolean {
  const a = area.replace(/[県府都道]$/, "");
  return a.length >= 2 && dialect.startsWith(a) || dialect.startsWith(area);
}

// 毎日ラボ（ポータル）への導線を出す方言スラッグ。
// 🔴 35面すべてには広げない。AdSense審査中は「共通テンプレート＝全面波及」の変更をしない運用のため、
//    GSCで実測クリック上位の3面だけに限定する（2026/08/05〜09/01：tosa 18・shizuoka 14・niigata 14 クリック）。
//    全35面への展開は審査の決着後に判断する（memory/deferred_until_adsense.md に起票済み）。
const CROSS_SITE_SLUGS = new Set(["tosa", "shizuoka", "niigata"]);

// 「一言」ボックス（変換後の感想）を出す方言スラッグ。2026-09-07 新設。
// 🔴 いちばん人が来ている1面だけ。GSC実測（2026/08/05〜09/01）で最多クリックが tosa（18クリック）。
//    共通テンプレート経由で35面に広げない（AdSense審査中の運用。CROSS_SITE_SLUGS と同じ理由）。
//    判定日 2026-10-19：声が1件でも届いたか。0件なら shizuoka / niigata へ広げる
//    （`memory/customer_voice.md` の「2026-09-07 声を取りに行く導線」）。
const VOICE_SLUGS = new Set(["tosa", "shizuoka", "niigata"]);

// 個別面 → 地方まとめ面（/translate/tohoku・/translate/kyushu）へ戻るリンク（J668 の積み・2026-12-04 解禁）。
// 🔴 判定中・対照の面（hakata・oita・iwate・kumamoto・kagoshima＝J667/J687・外部流入再判定の12/08〜09）には出さない。
//    判定後（12/09 以降）に残り5面へ足す。ここにある6面は判定の対象外。
const REGION_HUB: Record<string, { href: string; label: string }> = {
  tsugaru: { href: "/translate/tohoku", label: "東北弁の変換まとめ" },
  akita: { href: "/translate/tohoku", label: "東北弁の変換まとめ" },
  sendai: { href: "/translate/tohoku", label: "東北弁の変換まとめ" },
  yamagata: { href: "/translate/tohoku", label: "東北弁の変換まとめ" },
  fukushima: { href: "/translate/tohoku", label: "東北弁の変換まとめ" },
  nagasaki: { href: "/translate/kyushu", label: "九州弁の変換まとめ" },
};

// 方言ごとに1URL。「○○弁 変換」「○○弁 翻訳」は方言ごとに検索され、
// 変換の中身も方言ごとに全く違う（＝分割の2条件を満たす）。/translate は全方言の索引として残す。
//
// 🔴 2026-09-26: generateStaticParams を「使わない」から「使う」に反転した。
//   旧方針＝「SSGした動的ルートのHTMLがインクリメンタルキャッシュ側に入り、
//   キャッシュ未設定のこの環境では404になる」。
//   → open-next.config.ts に staticAssetsIncrementalCache を設定したので **前提が変わった**。
//   反転の理由＝Workers Free の CPU上限 10ms に対し、このページのリクエスト時SSRは
//   cpuTime p50 34ms（2026-09-03 実測）。2026-09-26 にはキャッシュミスが 100% 503
//   （outcome:"exceededCpu"）になっていた。プリレンダすれば Worker はレンダリングしない。
//   ⚠️ この1点以外の既存判断（CROSS_SITE_SLUGS / VOICE_SLUGS を広げない等）は変えていない。

/** J1488：Q&A を出さない面＝A/B 効果判定中の対照面（EXPERIMENTS.md）。判定が終わるまで従来の出力のまま */
const READ_CARD_SLUGS: ReadonlySet<string> = new Set([
  "kobe", "nagasaki", "shizuoka", "okayama", "tsugaru", "kumamoto", "hokkaido", "yamagata", "hiroshima",
]);
// J2330（新規事業発掘 第3弾 P）：「同じ◯◯の変換ツール」「他の地方の変換ツール」を変換ツール群の直後へ出す面。
// 試作（描画後DOMの並べ替え）で位置が測れた2面だけ。凍結面（kyoto・kansai）は絶対に入れない（下の && !frozen でも二重に止める）。
const CROSS_NAV_EARLY_SLUGS: ReadonlySet<string> = new Set(["kagoshima", "kumamoto"]);
const AI_FAQ_EXCLUDE: ReadonlySet<string> = new Set(["kyoto", "kansai"]);

type Props = { params: Promise<{ slug: string }> };

/** 変換の収録がある方言ぶんだけビルド時にHTMLを作る（＝本番でレンダリングしない） */
export function generateStaticParams(): { slug: string }[] {
  return TRANSLATE_DIALECTS.map((d) => translateSlug(d))
    .filter((s): s is string => Boolean(s))
    .map((slug) => ({ slug }));
}

/** プリレンダしていないslugは404にする（リクエスト時SSRに落とすと10ms CPU上限で503になる） */
export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const dialect = translateDialectOf(slug);
  if (!dialect) return {};
  const area = TRANSLATE_AREA_OF[dialect] ?? "";
  const pairs = phrasePairs(dialect, 3);
  const wordCount = wordsOf(dialect).length;
  // 別名（「伊勢弁」→「三重弁」など）をタイトルに入れる。実際に表示されているクエリに合わせるため。
  //
  // このページは最初から⇄で「方言→標準語」も動くのに、title/descriptionが順方向しか名乗っていなかった。
  // 2026-09-02のサジェスト実測で逆方向のクエリが実在した方言（lib/translate_reverse.ts）だけ、
  // 両方向をtitleに入れる。実在しなかった方言には付けない（推測で35方言に広げない）。
  const rev = hasReverseDemand(dialect);
  const revName = reverseName(dialect);
  // 「変換」だけでなく「翻訳」も実測で存在する方言は、SERPで切れない先頭側で両方名乗る
  // （lib/translate_synonym.ts＝2026-10-01 GSC実測の5方言のみ。勝っている面は触らない）
  const head = convertHead(dialect);
  const title =
    TITLE_OVERRIDE[slug]?.(area) ??
    (rev
      ? `${dialect}${aliasParen(dialect)} ${head}｜${revName}を標準語に変換・標準語を${dialect}に変換（${area}）| 方言ラボ`
      : `${dialect}${aliasParen(dialect)} ${head}｜標準語を${dialect}に変換する（${area}）| 方言ラボ`);
  // description は検索結果で切れない長さに収める（2026-09-16 週次監査の実測で156〜208字あり、
  // 日本語のスニペットは概ね120字前後で打ち切られていた）。双方向の名乗り（rev）と別名文は
  // どちらもSC実測で拾えていたクエリの受け皿なので残し、言い回しのほうを詰めている。
  const dirLine = DIR_LINE_OVERRIDE[slug]?.(area) ?? (rev
    ? `${revName}を標準語に、標準語を${dialect}（${area}）に、⇄ で双方向に変換できます。`
    : `標準語の文を${dialect}（${area}）に変換します。⇄ で${dialect}を標準語に戻すこともできます。`);
  // 可変部（方言名・別名文・言い換え例）の長さで125字を超える方言が出る（2026-09-23の監査実測で
  // 沖縄128字・鳥取126字）。文面を作ってから長い順に末尾を落とす＝どの方言でも125字以内に収まる。
  // 落とす順は「別名文 → 言い換え例を1組に」。dirLine と辞典語数はSC実測の受け皿なので落とさない。
  const descBody = (nPairs: number, alias: boolean) =>
    `${dirLine}${pairs
      .slice(0, nPairs)
      .map((p) => `「${p.standard}」→「${p.dialect}」`)
      .join("")}など、よく使う言い換えと、辞典の${dialect}${wordCount}語も一覧で。${
      alias ? aliasSentenceShort(dialect) : ""
    }`;
  const description =
    [descBody(2, true), descBody(2, false), descBody(1, false)].find((d) => d.length <= 125) ??
    descBody(1, false);
  const url = `${BASE}/translate/${slug}`;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { images: OG_IMAGES, title, description, url, siteName: "方言ラボ", locale: "ja_JP", type: "website" },
    twitter: { card: "summary_large_image", title, description },
  };
}

/** J376：検索語に直接答える節（lib/translate_answer_sections.ts に載っている面だけ） */
function AnswerCard({ sec, frozen = false }: { sec: AnswerSection; frozen?: boolean }) {
  return (
    <section className="card p-5 space-y-3">
      <h2 className="font-bold text-2xl">{sec.heading}</h2>
      {sec.paragraphs.map((t) => (
        <p key={t} className="text-sm leading-relaxed">{t}</p>
      ))}
      {sec.compare && (
        <div className="space-y-1.5">
          <p className="text-sm font-bold">{sec.compare.label}</p>
          <ul className="grid sm:grid-cols-3 gap-2">
            {sec.compare.rows.map((r) => (
              <li key={r.area} className="bg-paper border border-line rounded-xl px-3 py-2 text-sm">
                <span className="text-sub">{r.area}</span>
                <span className="text-sub mx-1.5">→</span>
                <b className="text-primary-text break-words">{r.text}</b>
                {r.href && (
                  <Link href={r.href} className="mt-1 flex min-h-[48px] items-center text-sm font-bold text-primary-text hover:underline">
                    {r.area}の変換ツールへ
                  </Link>
                )}
              </li>
            ))}
          </ul>
        </div>
      )}
      {sec.bullets && (
        <ul className="list-disc pl-5 space-y-1.5 text-sm leading-relaxed">
          {sec.bullets.map((b) => {
            // J1567：「Q．…？　A．…」が1つの箇条書きに続けて詰まっていて、問いと答えの切れ目が分からない。問いを太字にして答えを次の行へ（凍結面は従来どおり）
            const qa = !frozen ? b.match(/^(Q．[^]*?)　(A．[^]*)$/) : null;
            return qa ? (
              <li key={b}>
                <b className="block">{qa[1]}</b>
                <span className="block">{qa[2]}</span>
              </li>
            ) : (
              <li key={b}>{b}</li>
            );
          })}
        </ul>
      )}
      {sec.note && <p className="text-sm text-sub leading-relaxed">{sec.note}</p>}
    </section>
  );
}

export default async function TranslateDialectPage({ params }: Props) {
  const { slug } = await params;
  const dialect = translateDialectOf(slug);
  if (!dialect) notFound();

  const area = TRANSLATE_AREA_OF[dialect] ?? "";
  const region = REGION_OF[dialect] ?? "";
  const pairs = phrasePairs(dialect);
  const siblings = translateSiblings(dialect);
  const crossPicks = crossRegionPicks(dialect);
  const words = wordsOf(dialect);
  const wordCount = words.length;
  const alias = aliasSentence(dialect, area);
  const type = typeByDialect(dialect);
  const qSlug = quizSlug(dialect);
  const rev = hasReverseDemand(dialect);
  const revName = reverseName(dialect);

  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "方言ラボ", item: BASE },
      { "@type": "ListItem", position: 2, name: "方言変換", item: `${BASE}/translate` },
      { "@type": "ListItem", position: 3, name: `${dialect} 変換`, item: `${BASE}/translate/${slug}` },
    ],
  };

  // J1488（LLMO）：AI検索が引用しやすいよう、このページの機能そのものを Q&A で明示する（画面とJSON-LDは同じ文字列）。
  // 🔴 効果判定中の対照面（kyoto・kansai）には出さない＝出力は従来どおりのまま。
  const showFaq = !AI_FAQ_EXCLUDE.has(slug);
  const faqItems = [
    {
      q: `標準語を${dialect}に変換できますか？`,
      a: `できます。上の変換ツールに標準語の文を入れると、方言ラボの辞典に収録された${dialect}（${area}）の語に置き換えて表示します。`,
    },
    {
      q: `${dialect}を標準語に戻せますか？`,
      a: `戻せます。ツール中央の「⇄ 逆向き」を押すと向きが「${dialect}→標準語」に変わり、辞典に収録している語を標準語に置き換えます。`,
    },
    {
      q: `語尾や活用も${dialect}になりますか？`,
      a: `語尾や活用は変えません。置き換えられなかった部分はそのまま残ります。収録している${dialect}は${wordCount}語で、このページの言葉一覧で全部確認できます。`,
    },
  ];
  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqItems.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  const frozen = isFrozenTranslate(slug);
  const crossNavEarly = !frozen && CROSS_NAV_EARLY_SLUGS.has(slug);
  const ico = (e: string) => (frozen ? e + " " : ""); // 絵文字は A/B 凍結面（kyoto・kansai）だけ従来のまま
  const introRest = (
    <>
      {alias && <p className="text-sm text-sub leading-relaxed">{alias}</p>}
      <p className="text-sm text-sub leading-relaxed">
        方言ラボの辞典に収録された{dialect}の語（{wordCount}語）を置き換えるしくみです。
        語尾や活用は変えないので、置き換えられなかった部分はそのまま残ります。
      </p>
      <a
        href="#words"
        className="btn-ghost min-h-[48px] inline-flex items-center justify-center text-sm font-bold"
      >
        ↓ {dialect}の言葉一覧（{wordCount}語・意味と例文つき）
      </a>
    </>
  );

  return (
    <div className={isJudgedTranslate(slug) ? "max-w-2xl mx-auto space-y-6" : "max-w-2xl mx-auto space-y-6 typo-ja"}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
      {showFaq && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />}

      {/* J1508（K86）：スマホで入力欄が最初の画面の下（y≈820）にあった。DeepL・Google 翻訳は入力欄が y≈155〜173。
          見出し＋1段落の次にすぐツールを置き、別名・辞典の説明・言葉一覧へのリンクはツールの下へ移す（文面は同じ・順序だけ）。
          🔴 A/B 凍結面（kyoto・kansai）は従来の並びのまま。 */}
      <div className="text-center space-y-2">
        <Link href="/translate" className="inline-flex min-h-[48px] items-center justify-center text-sm font-bold text-primary-text hover:underline">
          ← 方言変換（全{TRANSLATE_DIALECTS.length}方言）の一覧
        </Link>
        <h1 className="section-title">{ico("🗣️")}{H1_OVERRIDE[slug] ?? `${dialect} 変換`}</h1>
        {frozen ? (
          <p className="text-sub text-sm leading-relaxed">
            <b>標準語 ⇄ {dialect}</b> の<b>両方向</b>に変換できます。
            標準語の文を入れれば{area}のことば「{dialect}」に、
            「⇄ 逆向き」を押せば<b>{dialect}を標準語に</b>変換します。
          </p>
        ) : (
          <p className="text-sub text-sm leading-relaxed">
            <b>標準語 ⇄ {dialect}</b> の<b>両方向</b>に変換できます。
          </p>
        )}
        {frozen && introRest}
      </div>

      {ANSWER_SECTIONS[slug]?.position === "top" && <AnswerCard sec={ANSWER_SECTIONS[slug]} frozen={frozen} />}

      <TranslateTool dialect={dialect} slug={slug} quizSlug={qSlug ?? undefined} voice={VOICE_SLUGS.has(slug)} frozen={frozen} />

      {/* J1809：変換結果の直後に「この地域のことばを読む」1枚（固定高・記事へ）。対象地域だけ・凍結面（kyoto・kansai）には出さない */}
      {!frozen && READ_CARD_SLUGS.has(slug) && <ToolReadCard dialect={dialect} slug={slug} />}

      {/* J1558（K104）：変換した直後に、その方言の相棒キャラが一言あいさつ→診断へ。凍結面（kyoto・kansai）には出さない */}
      {!frozen && type && <TranslateMascotGuide dialect={dialect} slug={slug} />}

      {/* J2330：他の方言への導線を、長い言葉一覧の前（変換ツール群の直後）へ。対象面だけ・中身は従来の2セクションと同じ */}
      {crossNavEarly && (
        <TranslateCrossNav
          slug={slug}
          region={region}
          siblings={siblings.flatMap((d) => { const sl = translateSlug(d); return sl ? [{ dialect: d, slug: sl }] : []; })}
          hub={REGION_HUB[slug]}
          crossPicks={crossPicks.flatMap((d) => { const sl = translateSlug(d); return sl ? [{ dialect: d, slug: sl }] : []; })}
        />
      )}

      {/* J1564（K86・K96）：Google 翻訳・DeepL は入力欄が y≈190。ここは見出しの下の説明4行で入力欄が y≈520 まで下がっていた。
          ツールの中に「いまは 標準語→○○。「⇄ 逆向き」を押すと…」が既にあるので、同じ内容の2文目はツールの下へ移す（文面は同じ・順序だけ）。凍結面は従来どおり上に置く */}
      {!frozen && (
        <div className="text-center space-y-2">
          <p className="text-sm text-sub leading-relaxed">
            標準語の文を入れれば{area}のことば「{dialect}」に、
            「⇄ 逆向き」を押せば<b>{dialect}を標準語に</b>変換します。
          </p>
          {introRest}
        </div>
      )}

      {ANSWER_SECTIONS[slug]?.position === "after" && <AnswerCard sec={ANSWER_SECTIONS[slug]} frozen={frozen} />}

      {/* 逆方向（方言→標準語）のクエリが実測で実在した方言だけ、その言葉でページ内に説明を置く。
          機能は最初からあるのに「順方向のツール」としか書いていなかったので気づかれていなかった。
          新しいURLは作らない＝このページの中に書く。 */}
      {rev && (
        <section className="card p-5 space-y-2">
          <h2 className="font-bold text-2xl">{ico("🔁")}{revName}を標準語に変換するには</h2>
          <p className="text-sm leading-relaxed">
            上のツールの中央にある「⇄ 逆向き」を押すと、向きが <b>{dialect} → 標準語</b> に変わります。
            聞き取れなかった{revName}の言い回しをそのまま貼り付ければ、
            辞典に収録している語を標準語に置き換えて返します。
          </p>
          <p className="text-sm text-sub leading-relaxed">
            置き換えた語は「どの語をどう変えたか」を意味・用例つきで一つずつ表示します。
            語尾や活用は変換しないので、置き換えられなかった部分は{dialect}のまま残ります。
            収録している{wordCount}語は、このページの言葉一覧で全部確認できます。
          </p>
          <a
            href="#words"
            className="btn-ghost min-h-[48px] inline-flex items-center justify-center text-sm font-bold"
          >
            ↓ 標準語に戻せる{dialect}の語（{wordCount}語）を見る
          </a>
        </section>
      )}

      <section className="card p-5 space-y-3">
        <h2 className="font-bold text-2xl">{ico("📝")}{dialect}でよく使う言い換え（{pairs.length}）</h2>
        {/* J1573：押せない一覧が、押せるボタンと同じ「角丸の枠」で出ていて、タップしても何も起きなかった。
            このページの語一覧と同じ罫線の行にする（凍結面の京都弁・大阪弁は従来の枠のまま）。 */}
        {!frozen && (
          <div className="overflow-x-auto">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="text-left text-sub border-b border-line">
                  <th scope="col" className="py-2 pr-3">標準語</th>
                  <th scope="col" className="py-2 pr-3">{dialect}</th>
                </tr>
              </thead>
              <tbody>
                {pairs.map((p) => (
                  <tr key={p.key} className="border-b border-line align-top">
                    <th scope="row" className="py-2.5 pr-3 font-normal text-left text-sub break-words">{p.standard}</th>
                    <td className="py-2.5 pr-3 break-words"><b className="text-primary-text">{p.dialect}</b></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        {frozen && <ul className="grid sm:grid-cols-2 gap-2">
          {pairs.map((p) => (
            <li
              key={p.key}
              className={frozen ? "bg-paper border border-line rounded-xl px-3 py-2 text-sm" : "border-b border-line py-3 text-sm leading-relaxed"}
            >
              <span className="text-sub">{p.standard}</span>
              <span className="text-sub mx-1.5">→</span>
              <b className="text-primary-text break-words">{p.dialect}</b>
            </li>
          ))}
        </ul>}
        <p className="text-sm text-sub leading-relaxed">
          ※ 方言ラボの辞書データに収録している言い方です。方言は地域・世代で差があり、
          ここに載っている形が唯一の言い方というわけではありません。
        </p>
      </section>

      {/* 回遊導線。長い語一覧の「前」に置く（後ろだと最下部まで届かない）。
          SC実測で勝っているのは /translate/<地域> なので、同じ地域の別ツールへ送るのが最短。 */}
      <section className="card p-5 space-y-3">
        <h2 className="font-bold text-2xl">
          {!frozen && dialectHasArea(dialect, area) ? (
            <>{ico("🧭")}{dialect}を、もう少し</>
          ) : (
            <>
              {ico("🧭")}{area}の{dialect}を、もう少し
            </>
          )}
        </h2>
        <div className="grid gap-2">
          {qSlug && (
            <Link
              href={`/quiz/${qSlug}`}
              className="btn-secondary min-h-[48px] inline-flex items-center justify-center text-sm"
            >
              🏅 {dialect}検定に挑戦（全8問・約1分）
            </Link>
          )}
          {type && (
            <Link
              href={`/c/${type.slug}`}
              className="btn-secondary min-h-[48px] inline-flex items-center justify-center text-sm"
            >
              {type.emoji} {dialect}のキャラを見る
            </Link>
          )}
          <Link
            href="/shindan"
            className="btn-secondary min-h-[48px] inline-flex items-center justify-center text-sm"
          >
            🔮 方言タイプ診断（あなたは何弁？）
          </Link>
          <Link
            href="/doko"
            className="btn-secondary min-h-[48px] inline-flex items-center justify-center text-sm"
          >
            🗾 この方言、何弁？あてクイズ
          </Link>
        </div>
      </section>

      {/* 勝ち面（このページ）から読みもの記事への回遊。記事側には文脈の合う書籍PR枠があるので、
          ツール面に収益導線を置かずに（裁定10）収益へつながる唯一の道になる。 */}
      <ToolReads dialect={dialect} from="translate" slug={slug} />

      <section className="card p-5 space-y-2">
        <h2 className="font-bold text-2xl">
          {ico("📚")}{dialect}とは（{area}）
        </h2>
        <p className="text-sm leading-relaxed">{DIALECT_NOTES[dialect]}</p>
        {/* J2088（K78）：このページに既にある数だけを数字ボックスにした（新しい事実なし）。凍結面（kyoto・kansai）には出さない */}
        {!frozen && (
          <div className="stats">
            <div className="stat"><b>{wordCount}語</b><span>辞典に収録した{dialect}</span></div>
            <div className="stat"><b>{pairs.length}件</b><span>上の「よく使う言い換え」</span></div>
            <div className="stat"><b>{words.filter((w) => w.example).length}語</b><span>例文つきで読める語</span></div>
          </div>
        )}
        {/* J1564：変換ツールの下の導入文に同じ一文が既にある面（凍結面を除く）では繰り返さない */}
        {alias && frozen && <p className="text-sm text-sub leading-relaxed">{alias}</p>}
      </section>

      {/* 「○○弁 一覧」「<言葉> 方言」「○○弁 例文」で検索している人の受け皿。
          新しいURLは増やさず、既に勝っているこのページを厚くする（薄いページを量産しない）。 */}
      <section id="words" className="card p-5 space-y-3 scroll-mt-4">
        <h2 className="font-bold text-2xl">
          {ico("📖")}{dialect}の言葉一覧（{wordCount}語）
        </h2>
        <p className="text-sm text-sub leading-relaxed">
          方言ラボの辞典に収録している{dialect}の語を、意味と例文つきで全部載せています。
          変換ツールはここに載っている語を置き換えています。
        </p>
        <ul className="divide-y divide-line">
          {words.map((w) => (
            <li key={w.word} className="py-2.5">
              <p className="text-sm break-words">
                <b className="text-primary-text">{w.word}</b>
                <span className="text-sub"> … {w.meaning}</span>
              </p>
              {w.example && (
                <p className="text-sm text-sub mt-1 break-words leading-relaxed">例：{w.example}</p>
              )}
            </li>
          ))}
        </ul>
        <p className="text-sm text-sub leading-relaxed">
          ※ 方言は地域・世代で差があります。同じ語を近隣の方言でも使うことがあり、
          ここに載っている形が{dialect}だけの言い方とは限りません。
        </p>
      </section>

      {!crossNavEarly && siblings.length > 0 && (
        <section className="space-y-2">
          <h2 className="font-bold text-2xl text-center">同じ{region}の変換ツール</h2>
          <div className="flex flex-wrap justify-center gap-2">
            {siblings.map((d) => (
              <Link
                key={d}
                href={`/translate/${translateSlug(d)}`}
                className="btn-secondary text-sm min-h-[48px] inline-flex items-center"
              >
                {d} 変換
              </Link>
            ))}
            {REGION_HUB[slug] && (
              <Link
                href={REGION_HUB[slug].href}
                className="btn-secondary text-sm min-h-[48px] inline-flex items-center"
              >
                {REGION_HUB[slug].label} →
              </Link>
            )}
          </div>
        </section>
      )}

      {!crossNavEarly && crossPicks.length > 0 && (
        <section className="space-y-2">
          <h2 className="font-bold text-2xl text-center">他の地方の変換ツール</h2>
          <div className="flex flex-wrap justify-center gap-2">
            {crossPicks.map((d) => (
              <Link
                key={d}
                href={`/translate/${translateSlug(d)}`}
                className="btn-secondary text-sm min-h-[48px] inline-flex items-center"
              >
                {d} 変換
              </Link>
            ))}
          </div>
        </section>
      )}

      <section className="space-y-2">
        <h2 className="font-bold text-2xl text-center">方言の読みもの</h2>
        <ul className="mx-auto max-w-md divide-y divide-line text-sm">
          {[
            ["/blog/sugoi-totemo-hogen-gaina-gaini-dera-namara", "「とても・すごく」は地方でどう変わる？"],
            ["/blog/hayaku-sugu-hogen-chatto-shanshan-zanji", "「急いで」「すぐに」の方言いろいろ"],
            ["/blog/iiyo-kamawan-hogen-kamamin-daijinai-sasukene", "「いいよ」「大丈夫」の方言いろいろ"],
            ["/blog/tabisaki-kisei-hogen-irasshai-inu-gochisou", "旅行・帰省で出会う方言（迎える・帰る・ごちそう）"],
          ].map(([href, label]) => (
            <li key={href}>
              <Link href={href} className="flex min-h-[48px] items-center font-bold text-primary-text hover:underline">
                {label} →
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {showFaq && (
        <section className="card p-5 space-y-3">
          <h2 className="font-bold text-2xl">{ico("❓")}{dialect}変換のよくある質問</h2>
          {faqItems.map((f) => (
            <div key={f.q} className="space-y-1">
              <h3 className="font-bold text-base leading-snug">{f.q}</h3>
              <p className="text-sm leading-relaxed">{f.a}</p>
            </div>
          ))}
        </section>
      )}

      {CROSS_SITE_SLUGS.has(slug) && <CrossSite content={`translate_${slug}`} />}

      <div className="flex flex-wrap justify-center gap-2 text-sm">
        {qSlug && (
          <Link href={`/quiz/${qSlug}`} className="btn-ghost">
            🏅 {dialect}検定に挑戦
          </Link>
        )}
        {type && (
          <Link href={`/c/${type.slug}`} className="btn-ghost">
            {type.emoji} {dialect}のキャラを見る
          </Link>
        )}
        <Link href="/translate" className="btn-ghost">
          {ico("🗣️")}全{TRANSLATE_DIALECTS.length}方言の変換
        </Link>
        <Link href="/kurabe" className="btn-ghost">
          {ico("🔤")}全国方言くらべ
        </Link>
        <Link href="/dict" className="btn-ghost">
          {ico("📖")}方言辞典
        </Link>
      </div>

      <PageDates route={`/translate/${slug}`} type="WebApplication" name={`${dialect} 変換｜方言ラボ`} />
    </div>
  );
}
