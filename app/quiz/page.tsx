import type { Metadata } from "next";
import { OG_IMAGES } from "@/lib/og";
import Link from "next/link";
import TypeAvatar from "@/components/TypeAvatar";
import { REGIONS } from "@/lib/data";
import { AREA_OF, QUIZ_DIALECTS, quizSampleWords, quizSlug } from "@/lib/quiz_meta";
import { typeByDialect } from "@/lib/types";
import { PageDates } from "@/components/PageDates";

const BASE = "https://hogen.mainichi-lab.com";
// SC実測（28日）: 「方言検定」8表示・順位8.6 /「方言 検定」8表示・順位7.4 でクリック0。
// 旧タイトルは「方言クイズ検定」で、検索されている「方言検定」という並びを含んでいなかった。
const TITLE = "方言検定｜全35方言の方言クイズ・各8問（土佐弁・博多弁・津軽弁…） | 方言ラボ";
const DESC =
  "土佐弁検定・博多弁検定・津軽弁検定・熊本弁検定など全35方言の方言検定に挑戦。各8問の4択クイズで、8割正解すると合格バッジ。方言を選んでスマホで約1分、登録不要。";

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  alternates: { canonical: `${BASE}/quiz` },
  openGraph: { images: OG_IMAGES, title: TITLE, description: DESC, url: `${BASE}/quiz`, siteName: "方言ラボ", locale: "ja_JP", type: "website" },
  twitter: { card: "summary_large_image", title: TITLE, description: DESC },
};

export default function QuizIndexPage() {
  return (
    <div className="space-y-6 max-w-3xl mx-auto">
      <div className="text-center space-y-2">
        <h1 className="section-title">🏅 方言検定<span className="whitespace-nowrap">（方言クイズ）</span></h1>
        <p className="text-sub text-sm leading-relaxed">
          全{QUIZ_DIALECTS.length}方言の検定を用意しています。方言を選ぶとその検定ページへ。
          各8問・約1分、8割正解で合格バッジがもらえます。
        </p>
      </div>

      {REGIONS.map((r) => {
        const list = r.dialects.filter((d) => QUIZ_DIALECTS.includes(d));
        if (list.length === 0) return null;
        return (
          <section key={r.name} className="space-y-2">
            <h2 className="font-bold text-2xl text-sub border-b border-line pb-1">{r.name}</h2>
            {/* J1454: スマホは Duolingo のコース選択と同じ2列タイル（35行の縦積み 6,800px → 約半分）。
                語例（なまら・したっけ など）は広い画面だけに出す。 */}
            <div className="grid grid-cols-2 gap-3 [&>a:last-child:nth-child(odd)]:col-span-2 [&>a:last-child:nth-child(odd)]:w-[calc(50%-0.375rem)] [&>a:last-child:nth-child(odd)]:justify-self-center">
              {list.map((d) => {
                const t = typeByDialect(d);
                return (
                  <Link
                    key={d}
                    href={`/quiz/${quizSlug(d)}`}
                    className="card flex min-h-[112px] min-w-0 flex-col items-center justify-start gap-1 p-3 text-center transition-all hover:-translate-y-0.5 hover:shadow-lg sm:min-h-[72px] sm:flex-row sm:justify-start sm:gap-3 sm:p-4 sm:text-left"
                  >
                    {t && <TypeAvatar type={t} size={48} />}
                    <div className="min-w-0">
                      <div className="font-bold">{d} 検定</div>
                      <div className="mt-0.5 text-sm leading-snug text-sub text-balance">
                        {AREA_OF[d]}
                        {/* J1467：地域と語例を2行に分け、「など）」だけが次の行へ落ちる孤立をなくす（全8問は上の説明にある） */}
                        <span className="hidden sm:block">例：{quizSampleWords(d, 2).join("・")}</span>
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
          </section>
        );
      })}

      <section className="card p-5 space-y-2">
        <h2 className="font-bold text-lg">検定のしくみ（先に読む人向け）</h2>
        <ul className="list-disc pl-5 space-y-1 text-sm text-sub leading-relaxed">
          <li>1方言あたり8問の4択で、選ぶのは語の意味です。選択肢の並びは、始めるたびに入れ替わります。</li>
          <li>合格は正答率0.8以上です。8問なので7問以上が合格で、6問（75%）は届きません。</li>
          <li>合格バッジは、お使いのブラウザの中（localStorage）にだけ記録されます。サーバーには送らないので、端末の変更やブラウザのデータ削除で消えます。</li>
          <li>「答え」は方言ラボ辞典の語釈です。地域や世代で使い方が違うときは、辞典側の記述を直します。誤りのご指摘は <Link href="/contact" className="text-primary-text underline underline-offset-2">お問い合わせ</Link> からどうぞ。</li>
        </ul>
      </section>

      {/* 2026-09-14: 出題方針・判定基準の本文は /quiz/about に集約した */}
      <p className="text-sm text-sub leading-relaxed">
        出題は方言ラボ辞典に立項している語だけ。判定は辞典の語釈にもとづきます。
      </p>
      <p>
        <Link
          href="/quiz/about"
          className="inline-flex min-h-[48px] items-center text-sm text-primary-text underline underline-offset-2"
        >
          → 方言検定の作り方と読み方（出題・出典照合・判定の基準）
        </Link>
      </p>

      <div className="flex flex-wrap justify-center gap-2 text-sm">
        <Link href="/doko" className="btn-ghost">🗾 この方言どこの言葉？</Link>
        <Link href="/kawaii" className="btn-ghost">💗 かわいい方言トーナメント</Link>
        <Link href="/kurabe" className="btn-ghost">🔤 全国方言くらべ</Link>
        <Link href="/shindan" className="btn-ghost">🎭 方言タイプ診断</Link>
      </div>
      <PageDates route="/quiz" type="CollectionPage" name="方言検定（全国）| 方言ラボ" />
    </div>
  );
}
