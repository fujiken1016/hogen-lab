"use client";
import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

/**
 * cta.js は読み込み時に1回だけ cta- 部品を走査する。Next のページ遷移（再読み込みなし）では
 * 新しいページの部品が走査されず cta_view（表示の計測）が欠けるので、遷移のたびに同じ cta.js を実行し直す。
 * 初回は next/script が実行するのでここでは何もしない。cta- 部品が無いページでは cta.js は何も観測しない。
 */
export default function CtaRescan() {
  const path = usePathname();
  const first = useRef(true);
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    if (!document.querySelector(".cta-btn")) return;
    const s = document.createElement("script");
    s.src = "/cta.js?v=20261204";
    s.async = true;
    s.onload = () => s.remove();
    document.body.appendChild(s);
  }, [path]);
  return null;
}
