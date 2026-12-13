// 記事用の小さな部品（K78・2026-11-28）：表（375px で縦に積む）と、大きい数字の並び。
// どちらも <figure> で包む＝article_audit の「図・画像」「視覚要素」に数えられる。共通テンプレ・共通CSSは変更しない（Tailwind のクラスだけ）。

export function ArticleTable({
  caption,
  heads,
  rows,
}: {
  caption: string;
  heads: string[];
  rows: string[][];
}) {
  return (
    <figure className="overflow-x-auto my-5">
      <figcaption className="text-sm text-sub leading-relaxed pb-2">{caption}</figcaption>
      <table aria-label={caption} className="w-full text-sm border-collapse max-md:block">
        <thead className="max-md:sr-only">
          <tr className="border-b border-line text-left align-bottom">
            {heads.map((h) => (
              <th key={h} scope="col" className="py-2 pr-3 font-bold">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="max-md:block">
          {rows.map((r) => (
            <tr key={r.join("|")} className="border-b border-line align-top max-md:block max-md:py-2">
              {r.map((c, i) => (
                <td
                  key={heads[i]}
                  data-l={heads[i]}
                  className={
                    i === 0
                      ? "py-2 pr-3 max-md:block max-md:pr-0 max-md:py-0.5 max-md:font-bold"
                      : "py-2 pr-3 max-md:block max-md:pr-0 max-md:py-0.5 max-md:before:block max-md:before:text-[13px] max-md:before:text-sub max-md:before:content-[attr(data-l)]"
                  }
                >
                  {c}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </figure>
  );
}

/**
 * ランキングの早見表（順位・名前・言い回し・意味）。375px で1行あたり約64pxに収める（K96：@cosme のランキング行・マイベストの順位バッジの型）。
 * ArticleTable の「縦に積む」表は1件が約210px になり、5件で約1,050px かかっていた。既存の ArticleTable は変更しない。
 */
export function RankQuickTable({
  caption,
  rows,
}: {
  caption: string;
  rows: [string, string, string, string][];
}) {
  return (
    <figure className="my-5">
      <figcaption className="text-sm text-sub leading-relaxed pb-2">{caption}</figcaption>
      <ol aria-label={caption} className="m-0 list-none p-0 border-t border-line">
        {rows.map(([rank, name, phrase, meaning]) => {
          const n = parseInt(rank, 10);
          return (
            <li key={rank} className="flex items-start gap-3 border-b border-line py-2.5">
              <span
                aria-label={rank}
                className={
                  "mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-[15px] font-bold leading-none " +
                  (n <= 3 ? "bg-primary-deep text-white" : "border border-line bg-white text-ink")
                }
              >
                {n}
              </span>
              <span className="min-w-0 flex-1">
                <span className="block font-bold leading-snug">{name}</span>
                <span className="mt-0.5 block text-sm leading-snug text-sub">
                  <b className="font-bold text-primary-deep">{phrase}</b>
                  <span aria-hidden="true"> ・ </span>
                  <span className="sr-only">、意味は</span>
                  {meaning}
                </span>
              </span>
            </li>
          );
        })}
      </ol>
    </figure>
  );
}

/** 大きい数字を2〜4個並べる。n は数字、unit は単位、label は何の数字か（1行で）。 */
export function BigNums({
  items,
  caption,
  legacy = false,
}: {
  items: { n: string; unit: string; label: string }[];
  caption: string;
  /** 凍結面（kawaii-hogen-ranking）用：旧レイアウト（375pxで2列）を保つ */
  legacy?: boolean;
}) {
  // 3枚のとき375pxで「2枚＋半幅1枚」になり右が空くため、スマホは1列（Stripe・Shopify・16Personalitiesの数字カードと同じ構造）
  const cols = !legacy && items.length === 3 ? "grid-cols-1 sm:grid-cols-3" : "grid-cols-2 sm:grid-cols-3";
  return (
    <figure className="my-5">
      <div className={`grid gap-3 ${cols}`}>
        {items.map((it) => (
          <div key={it.label} className="rounded-xl border border-line px-3 py-3 text-center">
            <div className="font-display font-bold leading-none text-primary-deep">
              <span className="text-[44px]">{it.n}</span>
              <span className="text-base ml-0.5">{it.unit}</span>
            </div>
            <div className="text-sm text-sub leading-snug mt-2">{it.label}</div>
          </div>
        ))}
      </div>
      <figcaption className="text-sm text-sub leading-relaxed mt-1.5">{caption}</figcaption>
    </figure>
  );
}

/** 方言の文を1つずつ囲って見せる（例文の一覧。箇条書きより読みやすい） */
export function SentenceList({
  caption,
  items,
}: {
  caption: string;
  items: { s: string; note: string }[];
}) {
  return (
    <figure className="my-5">
      <ul className="space-y-2">
        {items.map((it) => (
          <li key={it.s} className="rounded-xl border border-line bg-paper/60 px-3.5 py-2.5">
            <div className="text-base font-bold leading-snug">「{it.s}」</div>
            <div className="text-sm text-sub leading-relaxed mt-1">{it.note}</div>
          </li>
        ))}
      </ul>
      <figcaption className="text-sm text-sub leading-relaxed mt-1.5">{caption}</figcaption>
    </figure>
  );
}

/**
 * 表（スマホで1行を低く収める版）。J1209（K96：大手の方言解説は1項目を約70〜140pxに収める）。
 * ArticleTable は 375px で「見出し→値」を縦に積み、1行が約200px・5行で1,300〜1,800px になっていた。
 * こちらは 1行目＝最初の列（太字）＋短い列（8字以内）を小さな札で横並び、長い列は見出し語を行頭に小さく置いて文として流す。
 * 既存の ArticleTable は変更しない。PC幅（md 以上）は通常の表。short は札の見出し（長い列名の短縮）を上書きする。
 */
export function CompactTable({
  caption,
  heads,
  rows,
  short,
}: {
  caption: string;
  heads: string[];
  rows: string[][];
  short?: string[];
}) {
  const isChip = heads.map((_, i) => i > 0 && rows.every((r) => (r[i] ?? "").length <= 8));
  // 長い列の見出し語を同じ幅に揃える（ぶら下げインデント）。全角=1em・半角=0.55em、13px
  const lw = Math.ceil(
    Math.max(
      0,
      ...heads.map((h, i) =>
        i === 0 || isChip[i] ? 0 : [...(short?.[i] ?? h)].reduce((a, ch) => a + (ch.charCodeAt(0) < 256 ? 0.55 : 1), 0) * 13,
      ),
    ),
  );
  const chipN = isChip.filter(Boolean).length;
  const titleFull = chipN === 0 || chipN >= 2;
  // 札を2列に並べられるか（札1枚の推定幅 ≤ 165px）。入らなければ1列。全角=13px・半角=7px
  const cw = (t: string) => [...t].reduce((a, ch) => a + (ch.charCodeAt(0) < 256 ? 7 : 13), 0);
  const chipW = Math.max(
    0,
    ...heads.map((h, i) => (isChip[i] ? cw(short?.[i] ?? h) + Math.max(...rows.map((r) => cw(r[i] ?? ""))) + 34 : 0)),
  );
  const chipHalf = chipW <= 165;
  // 札が全部1行（343px＝375−左右16px）に収まるなら格子にせず横一列に並べる
  const chipGrid = chipN >= 2 && chipN * chipW + (chipN - 1) * 12 > 343;
  return (
    <figure className="overflow-x-auto my-5" style={{ ["--lw" as string]: `${lw}px` }}>
      <figcaption className="text-sm text-sub leading-relaxed pb-2">{caption}</figcaption>
      <table aria-label={caption} className="w-full text-sm border-collapse max-md:block">
        <thead className="max-md:sr-only">
          <tr className="border-b border-line text-left align-bottom">
            {heads.map((h) => (
              <th key={h} scope="col" className="py-2 pr-3 font-bold">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="max-md:block">
          {rows.map((r) => (
            <tr
              key={r.join("|")}
              className="border-b border-line align-top max-md:flex max-md:flex-wrap max-md:items-baseline max-md:gap-x-3 max-md:gap-y-0.5 max-md:py-2.5"
            >
              {r.map((c, i) => {
                const label = short?.[i] ?? heads[i];
                if (i === 0)
                  return (
                    <td key={heads[i]} className={
                        "py-2 pr-3 max-md:p-0 max-md:text-base max-md:font-bold max-md:leading-snug max-md:mr-auto" +
                        (titleFull ? " max-md:basis-full" : "")
                      }
                    >
                      {c}
                    </td>
                  );
                if (isChip[i])
                  return (
                    <td
                      key={heads[i]}
                      data-l={label}
                      className={
                        "py-2 pr-3 max-md:rounded-full max-md:border max-md:border-line max-md:bg-paper/60 max-md:px-3 max-md:py-1 max-md:text-[13px] max-md:leading-snug max-md:before:mr-1.5 max-md:before:text-sub max-md:before:content-[attr(data-l)]" +
                        (chipGrid ? (chipHalf ? " max-md:flex max-md:basis-[calc(50%-0.375rem)] max-md:justify-between" : " max-md:flex max-md:basis-full max-md:justify-between") : "")
                      }
                    >
                      {c}
                    </td>
                  );
                return (
                  <td
                    key={heads[i]}
                    data-l={label}
                    className="py-2 pr-3 max-md:flex max-md:basis-full max-md:gap-2 max-md:p-0 max-md:text-[15px] max-md:leading-snug max-md:before:shrink-0 max-md:before:min-w-[var(--lw)] max-md:before:text-[13px] max-md:before:leading-[1.7] max-md:before:text-sub max-md:before:content-[attr(data-l)]"
                  >
                    {c}
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </figure>
  );
}
