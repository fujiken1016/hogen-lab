import type { Metadata } from "next";
import type { ReactNode } from "react";
import { decodeCode } from "@/lib/compat";
import { ogMeta } from "@/lib/og";
import { MASCOT_NAMES } from "@/lib/types";

// 診断結果のシェアリンク着地先。コードごとに無数のURLが生まれ、
// 中身は共通テンプレート＝薄い重複ページになるので検索エンジンには載せない（noindex）。
// 送り主のリンクからたどってほしいので follow は残す。sitemap.ts にも載せていない。
// J1585：LINE・Xに貼られたとき、題名が「診断結果をみる」だけで誰の何の結果か分からず、og 画像もなかった。
// コードから診断タイプ（キャラ名・方言）を読んで題に出し、共通の og 画像を付ける。
const TITLE = "診断結果をみる | 方言ラボ";
const DESC =
  "方言タイプ診断の結果をシェアリンクから表示します。自分も診断していれば、ふたりの相性もそのまま鑑定できます。";

export async function generateMetadata({ params }: { params: Promise<{ code: string }> }): Promise<Metadata> {
  const { code } = await params;
  const d = decodeCode(String(code ?? ""));
  const title = d ? `友だちの方言タイプは「${MASCOT_NAMES[d.type.slug]}」（${d.type.dialect}）| 方言ラボ` : TITLE;
  const description = d
    ? `${d.type.dialect}タイプの「${MASCOT_NAMES[d.type.slug]}」。あなたも2分の診断で自分のタイプが分かり、ふたりの相性もそのまま鑑定できます。`
    : DESC;
  return {
    title,
    description,
    robots: { index: false, follow: true },
    ...ogMeta({ title, description, path: `/r/${code}` }),
  };
}

export default function ResultViewLayout({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
