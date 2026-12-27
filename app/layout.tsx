import type { Metadata } from "next";
import Script from "next/script";
import Header from "@/components/Header";
import JaPhrase from "@/components/JaPhrase";
import CtaRescan from "@/components/CtaRescan";
import PwaTrack from "@/components/PwaTrack";
import SiteFooter from "@/components/SiteFooter";
import MainShell from "@/components/MainShell";
import { FROZEN_PATHS } from "@/lib/ab_frozen";
import "./globals.css";

// next/font/google はTurbopackの内部モジュール解決不具合でビルドが壊れるため、
// <link> 読み込みに切り替え（React 19がheadへ自動ホイスト）。
// フォント変数は globals.css の :root で定義している。
const FONTS_URL =
  "https://fonts.googleapis.com/css2?family=Shippori+Mincho:wght@600;700;800&family=Zen+Maru+Gothic:wght@400;500;700;900&display=swap";

// スマホ最適化: ノッチ端末で全幅表示＋アドレスバーをブランド色に
export const viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#4B3BC4",
};

export const metadata: Metadata = {
  title: "方言ラボ | あなたの言葉は、何弁？",
  manifest: "/manifest.webmanifest",
  description:
    "方言タイプ診断・友達との相性診断・方言翻訳・方言クイズ検定。日本の方言を遊んで学ぶ「ことばの粋」体験。",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja" className="h-full antialiased">
      <body className="min-h-full flex flex-col">
        {/* GA4＋Consent Mode v2＋同意バナー（J1839）。同意するまで gtag/AdSense は読み込まない。
            data-legacy＝A/B 凍結面は従来どおり（同意なしで読み込み・バナーなし）。凍結が解けたら data-legacy ごと消す。 */}
        <Script
          id="consent"
          src="/consent.js?v=20261214"
          strategy="afterInteractive"
          data-ga="G-XRJ40EFR6C"
          data-host="(^|\.)(mainichi-lab|shoubu-lab)\.com$|^fujiken1016\.github\.io$"
          data-legacy={FROZEN_PATHS.join(",")}
        />
        {/* 収益先への離脱クリック計測。2026-09-02 に共通版 `/oc.js` へ一本化した。
            正本＝ ~/Desktop/claude/tools/oc_shared.js（配布先の各リポジトリ直下 or public/ に oc.js としてコピー）。
            以前はここに楽天だけを見る委譲リスナーをインライン展開していたが、
            Amazon/note/A8/VC のリンクを足した瞬間に未計測になる作りだったため差し替えた
            （`tools/tracking_audit.py` の残課題3）。送るイベントと slot（data-aff）は従来どおり。
            🔴 素の <script src="/oc.js" defer /> で入れてはいけない（2026-09-02 に本番で実測）。
            React 19 のリソース・ホイスト処理がSSRごとに走り、Workers Free の 10ms CPU 上限を超えて
            error 1102 / HTTP 503 が /translate 等で 14/20 回発生した（同条件の対照版は 20/20 で 200）。
            next/script(afterInteractive) なら従来のインライン版と同じ経路なのでCPUは増えない。
            全数検査は marker "/oc.js" をHTML本文＋Nextチャンクから探す inline モードで見る。 */}
        <Script src="/oc.js" strategy="afterInteractive" />
        <Script src="/cta.js?v=20261204" strategy="afterInteractive" />
        <CtaRescan />
        <PwaTrack />
        {/* Google AdSense（ca-pub-8289616283786904・mainichi-lab共通）
            next/script(afterInteractive)だとSSRのHTMLに出ないため、
            React 19のhead自動ホイストを使う素の<script>で入れる */}
        <script
          type="text/plain"
          async
          data-sl-ads="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-8289616283786904"
          crossOrigin="anonymous"
        />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="stylesheet" href={FONTS_URL} />
        {/* 外部送客(CTA)部品の共有CSS/JS（WP-3 2026-12-04・仕様 memory/cta_design_spec_2026-12-04.md）。
            cta-* の部品を使っていない面の見た目は変わらない（セレクタは全部 cta- 接頭辞）。
            ロールバック＝この3行（link×2・Script）と <CtaRescan /> を外すだけ。
            🔴 cta.js は /oc.js と同じく next/script(afterInteractive)。素の <script src> は React 19 のホイストで CPU 上限(503)を踏む。
            link は precedence を付けない（付けるとホイスト処理が走る）。 */}
        <link rel="stylesheet" href="/cta.css?v=20261204" />
        <link rel="stylesheet" href="/cta-tokens.css?v=20261204" />
        <Header />
        <JaPhrase />
        <MainShell>{children}</MainShell>
        <SiteFooter />
      </body>
    </html>
  );
}
