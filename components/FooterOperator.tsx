"use client";

import { usePathname } from "next/navigation";
import { isFrozenPath } from "@/lib/ab_frozen";

/**
 * フッタの運営者表記（J1303・2026-12-06）。
 * 正本＝「運営：フジケン（個人事業主）」（副業/seo_media/表記ゆれ監査_2026-11-29.md）。旧表記「フジケン（毎日ラボ）」は廃止。
 * ただし A/B 凍結面（判定 12/08）は旧表記のまま触らない＝パスで分岐する。
 * 凍結が解けたら FROZEN_PATHS を空にして、この分岐ごと消してよい。
 */

export default function FooterOperator() {
  const raw = usePathname() ?? "";
  const label = isFrozenPath(raw) ? "フジケン（毎日ラボ）" : "フジケン（個人事業主）";
  return (
    <a
      href="https://mainichi-lab.com/"
      className="inline-flex min-h-[48px] items-center hover:text-primary underline underline-offset-2"
    >
      {label}
    </a>
  );
}
