"use client";

import Link from "next/link";
import TypeAvatar from "@/components/TypeAvatar";
import { SHINDAN_PHRASES } from "@/lib/data";
import { track } from "@/lib/ga";
import { MASCOT_NAMES, typeByDialect } from "@/lib/types";

/**
 * J1558（K104）：/translate/<地域> に来た人（流入の約74%）は、キャラのいるトップ・診断を一度も見ない。
 * 変換した直後に「その方言の相棒キャラ」が一言あいさつし、診断へ送る1枚だけの案内カード。
 * 1行構成（左にキャラ・右に吹き出し＋ボタン）。凍結面（kyoto・kansai）には出さない（呼び出し側で制御）。
 * 計測＝GA4 `translate_char_card`（action = diagnose / profile）。
 */
const GREET_KEYS = ["ありがとう", "久しぶり", "とてもおいしい"] as const;

export default function TranslateMascotGuide({ dialect, slug }: { dialect: string; slug: string }) {
  const type = typeByDialect(dialect);
  if (!type) return null;
  const name = MASCOT_NAMES[type.slug] ?? type.name;
  const phrases = SHINDAN_PHRASES[dialect] ?? {};
  const key = GREET_KEYS.find((k) => phrases[k]);
  const greet = key ? phrases[key] : "";
  const send = (action: string) => track("translate_char_card", { action, dialect, dialect_slug: slug });

  return (
    <section className="card p-4 space-y-3" aria-label={`${dialect}の相棒キャラ ${name}`}>
      <div className="flex items-center gap-3">
        <div className="shrink-0">
          <TypeAvatar type={type} size={84} float />
        </div>
        <div className="min-w-0 flex-1 space-y-1.5">
          {greet && (
            <p className="text-base font-bold leading-snug break-words">
              「{greet}」
            </p>
          )}
          <p className="text-sm text-sub leading-relaxed">
            {dialect}の相棒は<Link href={`/c/${type.slug}`} onClick={() => send("profile")} className="relative after:absolute after:-inset-y-[17px] after:inset-x-0 after:content-[''] font-bold text-primary-text underline underline-offset-2">{name}</Link>。
            あなたの言葉は、何弁キャラ？
          </p>
        </div>
      </div>
      <Link
        href="/shindan"
        onClick={() => send("diagnose")}
        className="btn-primary w-full min-h-[48px] inline-flex items-center justify-center text-base font-bold"
      >
        診断をはじめる（無料）
      </Link>
    </section>
  );
}
