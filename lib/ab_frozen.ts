/**
 * A/B 判定中の対照面（見た目・文面・順序を変えない面）。
 * 共有部品（フッター・変換ツール・変換ページの見出し）を直すときは、この面だけ旧版のまま出す。
 * 凍結が解けたら FROZEN_PATHS を空にして、各部品の分岐ごと消してよい。
 * FooterOperator.tsx の旧リストと同じ内容（J1303）。J1508 で共通化した。
 */
export const FROZEN_PATHS: readonly string[] = [
  "/blog/kawaii-hogen-ranking",
  "/blog/tohoku-kansai-hakata",
  "/blog/naze-hogen-umareru",
  "/blog/media-to-hogen",
  "/translate/kyoto",
  "/translate/kansai",
];

/** /translate/[slug] のうち凍結中のもの */
export const FROZEN_TRANSLATE_SLUGS: ReadonlySet<string> = new Set(["kyoto", "kansai"]);

export const isFrozenTranslate = (slug?: string) => !!slug && FROZEN_TRANSLATE_SLUGS.has(slug);

export function isFrozenPath(raw: string): boolean {
  const path = raw.length > 1 ? raw.replace(/\/+$/, "") : raw;
  return FROZEN_PATHS.includes(path);
}
