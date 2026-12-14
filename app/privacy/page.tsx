import type { Metadata } from "next";
import { ogMeta } from "@/lib/og";
import Link from "next/link";
import { PageDates } from "@/components/PageDates";

export const metadata: Metadata = {
  title: "プライバシーポリシー | 方言ラボ",
  description:
    "方言ラボのプライバシーポリシーです。アクセス解析（Google アナリティクス）、第三者配信の広告Cookieの利用と無効化の方法、お問い合わせ情報の取り扱いについて記載しています。",
  alternates: { canonical: "https://hogen.mainichi-lab.com/privacy" },
  ...ogMeta({ title: "プライバシーポリシー | 方言ラボ", description: "方言ラボのプライバシーポリシーです。アクセス解析（Google アナリティクス）、第三者配信の広告Cookieの利用と無効化の方法、お問い合わせ情報の取り扱いについて記載しています。", path: "/privacy" }),
};

// AdSense審査要件: Cookie・広告・解析の利用を明記
export default function PrivacyPage() {
  return (
    <article className="max-w-2xl mx-auto space-y-6 text-base leading-relaxed">
      <h1 className="text-3xl font-bold font-display">プライバシーポリシー</h1>
      <p>
        方言ラボ（以下「当サイト」）は、ユーザーの個人情報の保護を重要と考え、以下の方針に基づき運営します。
      </p>

      <section className="space-y-2">
        <h2 className="text-2xl font-bold">1. 収集する情報</h2>
        <p>
          当サイトの診断・相性・図鑑などの機能は、回答内容や結果をお使いの端末内（ブラウザのローカルストレージ）にのみ保存します。
          これらのデータが当サイトのサーバーに送信・保存されることはありません。
          お問い合わせの際にいただくメールアドレス等は、返信の目的にのみ利用します。
        </p>
        <p>
          一部のページに設置している「この変換、どうでしたか？」欄で送信された内容（評価と、任意でご記入いただく200文字までの本文）は、
          サービス改善の目的でのみ、当サイトのサーバー（Cloudflare Workers KV）に保存します。
          お名前・メールアドレス・IPアドレスは保存しません。返信もできません。
          個人情報はご記入にならないでください（送信時に、メールアドレス・電話番号・URLと判定した部分は自動的に削除しています）。
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-2xl font-bold">2. アクセス解析ツールについて</h2>
        <p>
          当サイトは、サービス向上のため Google LLC のアクセス解析ツール「Google アナリティクス（GA4）」を利用しています。
          ページを開くと、利用者のブラウザから Google に次の情報が送られます。
        </p>
        <ul className="list-disc space-y-1 pl-6">
          <li>送られる情報：閲覧したページのURLと日時、参照元、クリックしたリンク、診断・クイズ・変換などの機能を使った回数と区分（診断の開始・完了、クイズの完了など。回答の中身や入力した文章は送りません）、ブラウザ・端末の種類・画面の大きさ・言語、おおよその地域、Cookieなどに保存される識別子</li>
          <li>送り先：Google LLC（米国）</li>
          <li>利用目的：どのページや機能がどれだけ使われているかを数え、内容の改善に使うこと</li>
          <li>氏名・メールアドレス・住所・電話番号は送りません。個人を特定する目的でも使いません。</li>
        </ul>
        <p>
          計測を止めたい場合は、
          <a href="https://tools.google.com/dlpage/gaoptout?hl=ja" target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[48px] items-center text-primary-text underline">Google アナリティクス オプトアウト アドオン</a>
          を入れるか、ブラウザのCookie設定でブロックしてください。止めても、当サイトの機能はそのまま使えます。
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-2xl font-bold">3. 広告・フォント・アフィリエイトについて</h2>
        <p>
          当サイトは、第三者配信の広告サービス「Google AdSense」を利用しています。
          広告の表示・クリックの状況、閲覧したページ、Cookieなどの識別子、ブラウザ・端末の情報、IPアドレスが Google LLC に送られます。目的は、広告の配信と成果の測定です。
          広告配信事業者は、ユーザーの興味に応じた広告を表示するためにCookieを使用します。
          パーソナライズ広告は、Googleの「広告設定」で無効にできます。詳しくはGoogleのポリシーと規約をご覧ください。
        </p>
        <p className="flex flex-wrap gap-x-4">
          <a href="https://adssettings.google.com/" target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[48px] items-center text-primary-text underline">
            → 広告設定
          </a>
          <a href="https://policies.google.com/technologies/ads?hl=ja" target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[48px] items-center text-primary-text underline">
            → Googleのポリシーと規約
          </a>
        </p>
        <p>
          画面の文字には Google Fonts を使っています。ページを開くと、フォントのファイルを Google のサーバー（fonts.googleapis.com・fonts.gstatic.com）から読み込むため、利用者の端末のIPアドレス・ブラウザの情報が Google LLC に伝わります。目的は、文字の表示です。
        </p>
        <p>
          Amazonのアソシエイトとして、方言ラボは適格販売により収入を得ています。
        </p>
        <p>
          また、「読みもの」記事の一部には楽天アフィリエイト・バリューコマース等による広告リンクを掲載しており、該当箇所には「PR」と明示しています。
          リンク経由で商品が購入された場合、当サイトが売上の一部を報酬として受け取ることがありますが、購入者の支払額が変わることはありません。
          商品の販売・発送・サポートは各販売事業者が行います。
        </p>
        <ul className="list-disc space-y-1 pl-6">
          <li>楽天（ページを開いたとき）：商品の画像を楽天グループ株式会社の画像サーバーから読み込むため、利用者の端末のIPアドレス・ブラウザの情報が楽天に伝わります。目的は画像の表示です。</li>
          <li>各社（リンクを押したとき）：Amazon・楽天・バリューコマースなど各社のサイトに移り、購入の成果を測るために、各社がCookieなどの識別子を使います。扱いは各社のポリシーに従います。</li>
        </ul>
      </section>

      <section className="space-y-2">
        <h2 className="text-2xl font-bold">4. 免責事項</h2>
        <p>
          当サイトの診断・相性・占いコンテンツはエンターテインメントを目的としたものであり、結果の正確性・有用性を保証するものではありません。
          方言のデータは方言辞典サイト・自治体公開資料・Wikipedia/Wiktionary（CC BY-SA）等を参照して独自に編集したものですが、
          地域・世代による差異があり、内容の完全性を保証するものではありません。
          当サイトの利用によって生じたいかなる損害についても、運営者は責任を負いかねます。
          リンク先の外部サイトで提供される情報・サービスについても同様です。
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-2xl font-bold">5. 著作権</h2>
        <p>
          当サイトに掲載されているキャラクター・文章・画像等の著作権は運営者に帰属します。
          引用の範囲を超える無断転載はご遠慮ください。
          辞書データの一部はCC BY-SAライセンスのコンテンツ（Wikipedia/Wiktionary）を参照しています。
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-2xl font-bold">6. ポリシーの変更</h2>
        <p>本ポリシーの内容は、法令の変更やサービス内容の変更に応じて、予告なく改定されることがあります。</p>
      </section>

      <p className="text-sm text-sub">制定日: 2026年8月2日　最終改定: 2026年12月14日<br />運営：フジケン（個人事業主）</p>
      <p>
        <Link href="/" className="inline-flex min-h-[48px] items-center text-primary-text font-bold hover:underline">← トップにもどる</Link>
      </p>
      <PageDates route="/privacy" type="WebPage" name="プライバシーポリシー | 方言ラボ" />

      <section className="space-y-2" id="sl-consent-note">
        <h2 className="text-2xl font-bold">Cookie等の同意と撤回</h2>
        <p>
          アクセス解析（Google アナリティクス）と広告（Google AdSense）は、画面下の案内で「同意する」を押したあとにだけ読み込みます。「同意しない」を選ぶか、何も選ばないあいだは、どちらも読み込みません。選んだ結果は、お使いのブラウザの localStorage（キー名 sl_consent）に保存します。変えたいときは、下のリンクから選び直せます。
        </p>
        <p>
          <a href="#" data-sl-consent-open className="underline">同意の設定を開く（撤回もここから）</a>
        </p>
      </section>
    </article>
  );
}
