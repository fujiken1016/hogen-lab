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
}: {
  items: { n: string; unit: string; label: string }[];
  caption: string;
}) {
  return (
    <figure className="my-5">
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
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
