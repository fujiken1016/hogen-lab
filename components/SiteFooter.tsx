"use client";

import { usePathname } from "next/navigation";
import FooterOperator from "@/components/FooterOperator";
import { isFrozenPath } from "@/lib/ab_frozen";

/**
 * 全ページ共通のフッター。
 * J1508（2026-12-13）：青海波の模様の上に灰色の文字が載っていて読みにくかった（背景が文字の下で騒がしい）。
 *   模様は上端の細い帯に移し、文字は無地の紙色の面に置く（コントラスト 4.84:1 を模様の影響なしで確保）。
 *   リンクは 2×2 に揃え、孤立した1行（お問い合わせ）をなくす。
 * 🔴 A/B 凍結面（lib/ab_frozen.ts）は旧版のまま出す＝パスで分岐する（FooterOperator と同じ考え方）。
 *    凍結が解けたら、旧版の分岐を消してよい。
 */
export default function SiteFooter() {
  const raw = usePathname() ?? "";
  if (isFrozenPath(raw)) {
    return (
      <footer className="border-t border-line seigaiha">
        <div className="max-w-5xl mx-auto px-4 py-5 space-y-2 text-center">
          <div className="flex items-center justify-center gap-2 text-sm text-sub">
            <span className="hanko !w-6 !h-6 !text-sm">方</span>
            方言ラボ — あなたの言葉は、何弁？　ふるさとの言葉を遊んで学ぶ
          </div>
          <p className="text-sm text-sub leading-relaxed">
            辞書データは方言辞典サイト・自治体公開資料・Wikipedia/Wiktionary（CC BY-SA）等を参照して独自に編集したものです。
            方言は地域・世代で差があります。誤りのご指摘は「みんなの辞書」からどうぞ。
          </p>
          <nav className="flex flex-wrap items-center justify-center gap-x-4 text-sm text-sub pt-1">
            <a href="/about" className="inline-flex min-h-[48px] items-center px-1 hover:text-primary">運営者情報</a>
            <a href="/privacy" className="inline-flex min-h-[48px] items-center px-1 hover:text-primary">プライバシーポリシー</a>
            <a href="/disclaimer" className="inline-flex min-h-[48px] items-center px-1 hover:text-primary">免責事項</a>
            <a href="/contact" className="inline-flex min-h-[48px] items-center px-1 hover:text-primary">お問い合わせ</a>
          </nav>
          <p className="text-sm text-sub">
            © 2026 方言ラボ ・ 運営：
            <FooterOperator />
          </p>
        </div>
      </footer>
    );
  }
  return (
    <footer className="site-footer-v2 border-t border-line bg-paper">
      <div aria-hidden="true" className="seigaiha h-5 border-b border-line" />
      <div className="max-w-5xl mx-auto px-4 pt-5 pb-4 space-y-3 text-center">
        <div className="flex flex-col items-center gap-2 text-sm text-sub">
          <span className="hanko !w-8 !h-8 !text-base">方</span>
          <span className="max-w-[22rem] text-balance leading-relaxed">
            {/* J1557：「何/弁？」で割れていた。句ごとに塊にして、折り返すのは句の切れ目だけにする */}
            <span className="inline-block">方言ラボ — あなたの言葉は、何弁？</span>{" "}
            <span className="inline-block">ふるさとの言葉を遊んで学ぶ</span>
          </span>
        </div>
        <p className="text-sm text-sub leading-relaxed max-w-xl mx-auto">
          辞書データは方言辞典サイト・自治体公開資料・Wikipedia/Wiktionary（CC BY-SA）等を参照して独自に編集したものです。
          方言は地域・世代で差があります。誤りのご指摘は「みんなの辞書」からどうぞ。
        </p>
        <nav className="grid grid-cols-2 gap-x-2 max-w-sm mx-auto text-sm text-sub sm:flex sm:max-w-none sm:flex-wrap sm:items-center sm:justify-center sm:gap-x-4">
          <a href="/about" className="inline-flex min-h-[48px] items-center justify-center px-1 hover:text-primary">運営者情報</a>
          <a href="/privacy" className="inline-flex min-h-[48px] items-center justify-center px-1 hover:text-primary">プライバシーポリシー</a>
          <a href="/disclaimer" className="inline-flex min-h-[48px] items-center justify-center px-1 hover:text-primary">免責事項</a>
          <a href="/contact" className="inline-flex min-h-[48px] items-center justify-center px-1 hover:text-primary">お問い合わせ</a>
        </nav>
        <p className="text-sm text-sub">
          © 2026 方言ラボ ・ 運営：
          <FooterOperator />
        </p>
      </div>
    </footer>
  );
}
