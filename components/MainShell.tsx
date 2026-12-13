"use client";

import { usePathname } from "next/navigation";
import { isFrozenPath } from "@/lib/ab_frozen";

/**
 * <main> の左右余白（J1557）。
 * 手本（goo辞書の本文24px・DeepL/Notion/Wikipedia 20〜24px、2026-12-13 採寸）に合わせて、
 * 360px 以上の画面では 16→20px にする。極端に狭い幅（200%拡大の実効187px など）は 16px のまま。
 * A/B 凍結面（lib/ab_frozen.ts）は見た目を変えないので px-4 のまま出す。
 * 凍結が解けたら FROZEN_PATHS を空にして、この分岐ごと消してよい。
 */
export default function MainShell({ children }: { children: React.ReactNode }) {
  const raw = usePathname() ?? "";
  const pad = isFrozenPath(raw) ? "px-4" : "px-4 min-[360px]:px-5";
  return <main className={`flex-1 w-full max-w-5xl mx-auto ${pad} py-6`}>{children}</main>;
}
