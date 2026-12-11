"use client";

import { useState, type ReactNode } from "react";

/**
 * スマホ（sm 未満）でだけ長い一覧を途中まで見せて「もっと見る」で展開する箱（J1396）。
 * 子要素は常に DOM に残る（リンクのクロール・到達性は変えない）。PC は全部表示。
 * 16Personalities / Yahoo!ニュースの「先頭だけ見せて展開」の型。
 */
export default function CollapseBox({
  children,
  maxHeight = 640,
  openLabel,
  closeLabel = "たたむ ▲",
  id,
}: {
  children: ReactNode;
  maxHeight?: number;
  openLabel: string;
  closeLabel?: string;
  id: string;
}) {
  const [open, setOpen] = useState(false);
  return (
    <div>
      <div
        id={id}
        className="relative max-sm:overflow-hidden"
        style={open ? undefined : ({ ["--cb-h" as string]: `${maxHeight}px` } as React.CSSProperties)}
        data-open={open ? "1" : "0"}
      >
        <div className={open ? "" : "max-sm:max-h-[var(--cb-h)] max-sm:overflow-hidden"}>{children}</div>
        {!open && (
          <div aria-hidden className="sm:hidden pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-paper to-transparent" />
        )}
      </div>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls={id}
        className="sm:hidden btn-secondary w-full min-h-[56px] font-bold mt-3"
      >
        {open ? closeLabel : openLabel}
      </button>
    </div>
  );
}
