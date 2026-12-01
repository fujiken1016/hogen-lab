"use client";

import { useEffect } from "react";

/**
 * 日本語の改行を文節の境目に揃える（J1130）。
 * ・ハイドレーション完了後（この effect の発火後に 2 フレーム待つ）に、BudouX の文節境界へ U+200B を入れる。
 * ・html に ja-phrase を付けると globals.css が word-break:keep-all にする（Safari は auto-phrase 未対応なので JS で補う）。
 * ・あとから出てくる文字（ページ遷移・変換結果）は MutationObserver で追いかける。JS が使えない環境は従来どおり（auto-phrase か通常の折り返し）。
 * ・文字は React が持つテキストノードの nodeValue だけを書き換える（分割・追加しない）ので、再描画でも壊れない。
 */
export default function JaPhrase() {
  useEffect(() => {
    let alive = true;
    let obs: MutationObserver | null = null;
    let raf = 0;
    const pending = new Set<Node>();
    (async () => {
      const mod = await import("@/lib/budoux/ja_apply");
      if (!alive) return;
      const run = (roots: Iterable<Node>) => {
        obs?.disconnect();
        try {
          for (const r of roots) if (r.isConnected) mod.applyJaPhrase(r);
        } finally {
          obs?.observe(document.body, { childList: true, subtree: true, characterData: true });
        }
      };
      const start = () => {
        if (!alive) return;
        document.documentElement.classList.add("ja-phrase");
        obs = new MutationObserver((muts) => {
          for (const m of muts) {
            if (m.type === "characterData") {
              if (m.target.parentElement) pending.add(m.target.parentElement);
            } else m.addedNodes.forEach((n) => pending.add(n.nodeType === 3 ? (n.parentElement as Node) : n));
          }
          if (!raf)
            raf = requestAnimationFrame(() => {
              raf = 0;
              const roots = [...pending].filter(Boolean);
              pending.clear();
              run(roots);
            });
        });
        run([document.body]);
      };
      // effect の発火＝ルートの commit 後。さらに 2 フレーム待ち、遅れて水和する境界との競合を避ける
      requestAnimationFrame(() => requestAnimationFrame(start));
    })();
    return () => {
      alive = false;
      obs?.disconnect();
      if (raf) cancelAnimationFrame(raf);
      document.documentElement.classList.remove("ja-phrase");
    };
  }, []);
  return null;
}
