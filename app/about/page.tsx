import type { Metadata } from "next";
import { ogMeta } from "@/lib/og";
import Link from "next/link";
import { PageDates } from "@/components/PageDates";

export const metadata: Metadata = {
  title: "運営者情報 | 方言ラボ",
  description:
    "方言ラボの運営者情報です。全国の方言クイズ・方言変換・方言辞典を運営するフジケン（個人事業主）の連絡先と、サイトの目的、方言データの出典の扱いを記載しています。",
  alternates: { canonical: "https://hogen.mainichi-lab.com/about" },
  ...ogMeta({ title: "運営者情報 | 方言ラボ", description: "方言ラボの運営者情報です。全国の方言クイズ・方言変換・方言辞典を運営するフジケン（個人事業主）の連絡先と、サイトの目的、方言データの出典の扱いを記載しています。", path: "/about" }),
};

export default function AboutPage() {
  return (
    <article className="max-w-2xl mx-auto space-y-6 text-sm leading-relaxed">
      <h1 className="text-3xl font-bold font-display">運営者情報</h1>
      <table className="w-full text-left border-collapse">
        <tbody>
          <tr className="border-b border-line">
            <th className="py-3 pr-4 w-32 align-top font-bold">サイト名</th>
            <td className="py-3">方言ラボ</td>
          </tr>
          <tr className="border-b border-line">
            <th className="py-3 pr-4 align-top font-bold">運営者</th>
            <td className="py-3">フジケン（個人事業主）</td>
          </tr>
          <tr className="border-b border-line">
            <th className="pt-[25px] pb-3 pr-4 align-top font-bold">運営サイト</th>
            <td className="py-3">
              <a
                href="https://mainichi-lab.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center text-primary-text font-bold hover:underline"
              >
                毎日ラボ（mainichi-lab.com）
              </a>
              <span className="block text-sm text-sub mt-1">
                方言ラボは「毎日ラボ」が運営するサービスのひとつです。
              </span>
            </td>
          </tr>
          <tr className="border-b border-line">
            <th className="py-3 pr-4 align-top font-bold">設立</th>
            <td className="py-3">2026年7月</td>
          </tr>
          <tr className="border-b border-line">
            <th className="py-3 pr-4 align-top font-bold">事業内容</th>
            <td className="py-3">方言をテーマにした診断・学習コンテンツの企画・開発・運営</td>
          </tr>
          <tr className="border-b border-line">
            <th className="pt-[25px] pb-3 pr-4 align-top font-bold">連絡先</th>
            <td className="py-3">
              <a href="mailto:contact@mainichi-lab.com" className="inline-flex min-h-[48px] items-center text-primary-text font-bold hover:underline break-all">
                contact@mainichi-lab.com
              </a>
              <span className="block text-sm text-sub mt-1">詳しくはお問い合わせページをご覧ください。</span>
              <Link href="/contact" className="inline-flex min-h-[48px] items-center text-sm text-primary-text hover:underline">
                → お問い合わせページ
              </Link>
            </td>
          </tr>
        </tbody>
      </table>
      <section className="space-y-2">
        <h2 className="text-2xl font-bold">当サイトについて</h2>
        <p>
          方言ラボは「ふるさとの言葉を、遊んで学ぶ」をコンセプトに、全国35方言の診断・辞典・クイズ・相性コンテンツを提供する個人運営のWebサービスです。
          方言は地域の宝物。楽しみながら方言に触れるきっかけをつくることを目指しています。
        </p>
      </section>
      <section className="space-y-2">
        <h2 id="policy" className="text-2xl font-bold">記事の編集方針（制作・検証ポリシー）</h2>
        <p>
          「読みもの」の記事は、運営者が自分で調べ、自分で書いています。方言の意味・語源・分布については、
          辞典類・研究機関の公開資料・自治体や企業が公表した調査データなどにあたり、
          <strong>確認できた範囲のことだけを書く</strong>ようにしています。
          出典は各記事の末尾に一覧で掲載しています。
        </p>
        <p>
          諸説ある事柄は「〜という説がある」と明示し、断定を避けます。
          方言は同じ県内でも地域・世代によって差があるため、
          「その土地の人は必ずこう言う」という書き方はしません。
          誤りのご指摘はお問い合わせからいつでも受け付けており、確認のうえ記事を修正します。
        </p>
        <p>
          <Link href="/contact" className="inline-flex min-h-[48px] items-center text-primary-text font-bold hover:underline">→ お問い合わせ</Link>
        </p>
      </section>
      <section className="space-y-2">
        <h2 className="text-2xl font-bold">方言データの作り方と直し方</h2>
        <p>
          辞典は35方言ぶんの語を、手書きの語と、方言ごとの語彙リスト（データファイル）から機械的に生成した語で構成しています。
          生成のたびに、ひらがな・カタカナの違いなどで同じ語が二重に載っていないかを検査しています（以前は二重に載ることがありました）。
        </p>
        <p>
          出題や診断に使う語は、辞典サイト・自治体や観光協会の公開資料・地方紙・大学の資料などの出典と1語ずつ照合しています。
          照合の結果、複数の地方で使われると分かった語は、一つの地方の語として出題するのをやめます。
          例えば「なまら」は、北海道の新方言として知られる一方、新潟でも使われることが方言学者の著述で確認できたため、
          「北海道弁だけの語」としての出題から外し、検定では複数地方の語として扱っています。
        </p>
        <p>
          出典が取れない語は、辞典に残しても断定には使いません。確認の方法と件数は
          <Link href="/disclaimer" className="text-primary-text hover:underline">免責事項</Link>に書いています。
          誤りを見つけたら<Link href="/contact" className="text-primary-text hover:underline">お問い合わせ</Link>からお知らせください。
        </p>
      </section>
      <section className="space-y-2">
        <h2 className="text-2xl font-bold">広告について</h2>
        <p>
          当サイトは、第三者配信の広告およびアフィリエイトプログラムを利用しています。
          広告リンクを含む箇所には「PR」と明示しています。詳細はプライバシーポリシーをご確認ください。
        </p>
        <p>
          <Link href="/privacy" className="inline-flex min-h-[48px] items-center text-primary-text font-bold hover:underline">→ プライバシーポリシー</Link>
        </p>
      </section>
      <p>
        <Link href="/" className="inline-flex min-h-[48px] items-center text-primary-text font-bold hover:underline">← トップにもどる</Link>
      </p>
      <PageDates route="/about" type="AboutPage" name="運営者情報 | 方言ラボ" />
    </article>
  );
}
