import type { Metadata } from "next";
import type { ReactNode } from "react";
import { ogMeta } from "@/lib/og";
import { MASCOT_NAMES, typeBySlug } from "@/lib/types";

// キャラ個別ページは診断結果からの遷移で見るページ。
// テンプレートが共通で文章量も少ないため、検索エンジンには載せない（noindex）。
// リンクはたどってほしいので follow は残す。sitemap.ts からも除外している。
// J1467：noindex のままでも、LINE・X に貼られたときの札（og:image）は出す（共有された /c/<slug> が文字だけにならないように）。
const TITLE = "キャラクター図鑑 | 方言ラボ";
const DESC = "方言タイプ診断に登場するご当地キャラのプロフィール。担当の方言・あいさつ・相性を紹介します。";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  // J1585：LINE・Xに貼られたとき／ブラウザのタブで、どのキャラか分かるようにキャラ名と方言を出す。
  // シークレットキャラ（SECRETS）は typeBySlug に無いので、正体を明かさない共通の題のまま。
  const type = typeBySlug(slug);
  const known = type && type.slug !== "std" && MASCOT_NAMES[type.slug];
  const title = known ? `${MASCOT_NAMES[type.slug]}｜${type.dialect}担当のキャラ | 方言ラボ` : TITLE;
  const desc = known
    ? `${MASCOT_NAMES[type.slug]}は${type.dialect}担当のご当地キャラ。「${type.tagline.replace(/[「」]/g, "")}」。あいさつ・代表的な言葉・相性を紹介します。`
    : DESC;
  return {
    title,
    description: desc,
    robots: { index: false, follow: true },
    ...ogMeta({ title, description: desc, path: `/c/${slug}` }),
  };
}

export default function CharLayout({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
