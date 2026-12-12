import type { Metadata } from "next";
import type { ReactNode } from "react";
import { ogMeta } from "@/lib/og";

// キャラ個別ページは診断結果からの遷移で見るページ。
// テンプレートが共通で文章量も少ないため、検索エンジンには載せない（noindex）。
// リンクはたどってほしいので follow は残す。sitemap.ts からも除外している。
// J1467：noindex のままでも、LINE・X に貼られたときの札（og:image）は出す（共有された /c/<slug> が文字だけにならないように）。
const TITLE = "キャラクター図鑑 | 方言ラボ";
const DESC = "方言タイプ診断に登場するご当地キャラのプロフィール。担当の方言・あいさつ・相性を紹介します。";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  return {
    title: TITLE,
    description: DESC,
    robots: { index: false, follow: true },
    ...ogMeta({ title: TITLE, description: DESC, path: `/c/${slug}` }),
  };
}

export default function CharLayout({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
