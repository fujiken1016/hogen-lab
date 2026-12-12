// ツール面の16:9ヒーロー画像（ローカルSDXLで生成した文字なしの切り絵風イラスト。2026-12-07 weekly-design-refresh）
// 画像はイメージ（AI生成のイラスト）。
export function ToolHero({ k, alt, slim = false, hideOnMobile = false }: { k: "aishou" | "kurabe" | "today" | "translate"; alt: string; slim?: boolean; hideOnMobile?: boolean }) {
  return (
    <img
      src={`/eye/tool-${k}-1280.webp`}
      srcSet={`/eye/tool-${k}-640.webp 640w, /eye/tool-${k}-1280.webp 1280w`}
      sizes="(min-width: 672px) 672px, 100vw"
      width={1024}
      height={576}
      alt={alt}
      decoding="async"
      loading={hideOnMobile ? "lazy" : undefined}
      className={`${hideOnMobile ? "max-sm:hidden " : ""}block w-full h-auto rounded-2xl mb-3 sm:mb-4 aspect-[16/9] object-cover ${slim ? "max-sm:aspect-[3/1]" : "max-sm:aspect-[21/8]"}`}
    />
  );
}
