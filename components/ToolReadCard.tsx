"use client";

import Link from "next/link";
import { track } from "@/lib/ga";
import { readsFor } from "@/lib/tool_reads";

/**
 * J1809：/translate/<地域> の変換結果の直後に出す「この地域のことばを読む」1枚。
 * 流入の多くは変換だけで帰る（ツール→記事の遷移は実行回数の0.4%）ので、結果の目の前に記事への入口を1つ置く。
 * 🔴 自サイト内の記事リンクだけ（アフィリエイトなし・裁定10）。凍結面（kyoto・kansai）には出さない（呼び出し側で制御）。
 * 固定高（h-[9.25rem]・SSRで同じ高さ）なので CLS は出ない。計測＝GA4 `tool_to_article`（from=translate_card）。
 */
export default function ToolReadCard({ dialect, slug }: { dialect: string; slug: string }) {
  const r = readsFor(dialect)[0];
  if (!r) return null;
  return (
    <Link
      href={`/blog/${r.article.slug}`}
      onClick={() =>
        track("tool_to_article", {
          from: "translate_card",
          article_slug: r.article.slug,
          dialect,
          dialect_slug: slug,
        })
      }
      aria-label={`${dialect}のことばを読む：${r.article.title}`}
      className="card h-[9.25rem] p-3.5 flex items-center gap-3 overflow-hidden hover:-translate-y-0.5 transition-transform"
    >
      <span className="text-3xl shrink-0" aria-hidden>
        {r.article.emoji}
      </span>
      <span className="min-w-0 block">
        <span className="block text-sm font-bold text-primary-text">📖 {dialect}のことばを読む →</span>
        <span className="block text-base font-bold leading-snug mt-0.5 line-clamp-2 break-words">
          {r.article.title}
        </span>
        <span className="block text-sm text-sub mt-1 leading-[1.7] line-clamp-2 break-words">{r.reason}</span>
      </span>
    </Link>
  );
}
