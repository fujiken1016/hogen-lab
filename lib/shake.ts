/**
 * 入力のまちがいを「シェイク」で知らせる（左右に6px・0.4秒・3往復）。
 * Web Animations API なので、連続して押しても毎回やり直せる。
 * 動きを減らす設定（prefers-reduced-motion）の人には揺らさない（枠の赤と文だけで伝える）。
 */
export function shake(el: HTMLElement | null | undefined) {
  if (!el || typeof el.animate !== "function") return;
  if (typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
  el.animate(
    [
      { transform: "translateX(0)" },
      { transform: "translateX(-6px)" },
      { transform: "translateX(6px)" },
      { transform: "translateX(-4px)" },
      { transform: "translateX(4px)" },
      { transform: "translateX(0)" },
    ],
    { duration: 400, easing: "cubic-bezier(0.36, 0.07, 0.19, 0.97)" },
  );
}
