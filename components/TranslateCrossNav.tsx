"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { track } from "@/lib/ga";

/**
 * J2330（新規事業発掘 第3弾 P）：/translate/<方言> の「同じ◯◯の変換ツール」「他の地方の変換ツール」を、
 * 長い言葉一覧の後ろ（ページ全高の約88%）から、変換ツール群の直後へ移して出す。
 * 中身（見出し・リンク先・文言・マークアップ）は従来のセクションと同じ＝順序だけを変える。
 * 🔴 凍結面（kyoto・kansai）・パイロット対象外の面は従来の位置のまま（呼び出し側で制御）。
 * 追加の計測のみ：translate_cross_view（50%表示・1回）／translate_cross_click（group・to）。
 * cta-btn・data-aff・data-cross は使わない（cta.js・oc.js に拾われない）。アフィリンクなし（裁定10）。
 */
export type CrossNavItem = { dialect: string; slug: string };

export default function TranslateCrossNav({
  slug,
  region,
  siblings,
  hub,
  crossPicks,
}: {
  slug: string;
  region: string;
  siblings: CrossNavItem[];
  hub?: { href: string; label: string };
  crossPicks: CrossNavItem[];
}) {
  const ref = useRef<HTMLDivElement>(null);
  const seen = useRef(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(
      (entries) => {
        if (seen.current) return;
        if (entries.some((e) => e.isIntersecting && e.intersectionRatio >= 0.5)) {
          seen.current = true;
          track("translate_cross_view", { dialect_slug: slug });
          io.disconnect();
        }
      },
      { threshold: 0.5 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [slug]);

  const click = (group: string, to: string) => () =>
    track("translate_cross_click", { dialect_slug: slug, group, to });

  return (
    <div ref={ref} className="space-y-6" data-translate-cross="1">
      {siblings.length > 0 && (
        <section className="space-y-2">
          <h2 className="font-bold text-2xl text-center">同じ{region}の変換ツール</h2>
          <div className="flex flex-wrap justify-center gap-2">
            {siblings.map((d) => (
              <Link
                key={d.slug}
                href={`/translate/${d.slug}`}
                onClick={click("same_region", d.slug)}
                className="btn-secondary text-base min-h-[48px] inline-flex items-center"
              >
                {d.dialect} 変換
              </Link>
            ))}
            {hub && (
              <Link
                href={hub.href}
                onClick={click("same_region", hub.href.replace("/translate/", ""))}
                className="btn-secondary text-base min-h-[48px] inline-flex items-center"
              >
                {hub.label} →
              </Link>
            )}
          </div>
        </section>
      )}

      {crossPicks.length > 0 && (
        <section className="space-y-2">
          <h2 className="font-bold text-2xl text-center">他の地方の変換ツール</h2>
          <div className="flex flex-wrap justify-center gap-2">
            {crossPicks.map((d) => (
              <Link
                key={d.slug}
                href={`/translate/${d.slug}`}
                onClick={click("other_region", d.slug)}
                className="btn-secondary text-base min-h-[48px] inline-flex items-center"
              >
                {d.dialect} 変換
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
