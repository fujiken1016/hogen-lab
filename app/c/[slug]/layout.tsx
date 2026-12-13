import type { Metadata } from "next";
import type { ReactNode } from "react";
import { ogMeta } from "@/lib/og";
import { MASCOT_NAMES, typeBySlug } from "@/lib/types";
import { SECRETS } from "@/lib/secret";

// キャラ個別ページは診断結果からの遷移で見るページ。
// テンプレートが共通で文章量も少ないため、検索エンジンには載せない（noindex）。
// リンクはたどってほしいので follow は残す。sitemap.ts からも除外している。
// J1467：noindex のままでも、LINE・X に貼られたときの札（og:image）は出す（共有された /c/<slug> が文字だけにならないように）。
const TITLE = "キャラクター図鑑 | 方言ラボ";
const DESC = "方言タイプ診断に登場するご当地キャラのプロフィール。担当の方言・あいさつ・相性を紹介します。";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  // J1583：共有されたとき（LINE・Xの札・ブラウザのタブ）に、どのキャラか分かるようにする。
  // シークレットキャラは正体を明かさない（ティザーのまま）。
  const t = SECRETS.some((x) => x.slug === slug) ? undefined : typeBySlug(slug);
  const name = t && t.slug !== "std" ? MASCOT_NAMES[t.slug] : undefined;
  const title = name && t ? `${name}（${t.dialect}担当）｜キャラクター図鑑 | 方言ラボ` : TITLE;
  const desc = name && t ? `${name}は${t.dialect}担当のご当地キャラ。性格・恋愛スタイル・あいさつ・相性のいいキャラを紹介します。` : DESC;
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
