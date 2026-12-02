import { rakutenLink } from "@/components/article";

/**
 * J1118 CTA型A「書影つき商品カード」（この1ファイルだけで完結・共有テンプレ/CSSは変えない）。
 * 書影・価格・レビューは楽天ウェブサービス（BooksBook/Search）の値を取得日つきで書く。
 * 計測：slot は oc.js が closest("[data-aff]") で拾う（書影リンクは `<slot>_IMG`）。
 */
export type AffBook = {
  name: string;
  meta: string; // 著者／出版社・刊行年
  url: string; // item.rakuten.co.jp/book/…
  cover: string; // 楽天ウェブサービスの largeImageUrl
  price: number; // itemPrice（税込）
  priceDate: string; // 例「12/1時点」
  rating?: { avg: string; count: number; date: string };
  why: string; // 誰に向くか（事実の範囲で）
};

export function AffBookCard({
  title,
  book,
  slot,
  deal,
}: {
  title: string;
  book: AffBook;
  slot: string;
  /** 確認日つきの「いま得な情報」。checked から days 日を過ぎたら自動で隠す */
  deal?: { checked: string; days: number; head: string; body: string; note: string };
}) {
  const href = rakutenLink(book.url);
  return (
    <aside
      data-aff={slot}
      data-cta="A"
      className="my-7 rounded-2xl border-2 border-dashed border-gold/60 bg-gold/[0.07] p-4 sm:p-5"
    >
      <div className="flex items-center gap-2 mb-2">
        <span className="chip bg-gold/80 text-white text-sm tracking-widest">PR</span>
        <span className="text-sm text-sub">広告（アフィリエイトリンク）を含みます</span>
      </div>
      <p className="font-bold text-base mb-3">{title}</p>
      <div className="flex gap-3.5 items-start">
        <a
          href={href}
          data-aff={`${slot}_IMG`}
          target="_blank"
          rel="nofollow sponsored noopener noreferrer"
          aria-label={`${book.name}の書影（楽天ブックスで見る）`}
          className="flex shrink-0 items-center justify-center overflow-hidden rounded-md bg-white/70"
          style={{ width: 88, height: 124 }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={book.cover}
            width={88}
            height={124}
            alt={`${book.name}の表紙`}
            loading="lazy"
            decoding="async"
            style={{ display: "block", maxWidth: "100%", maxHeight: "100%", width: "auto", height: "auto", objectFit: "contain" }}
          />
        </a>
        <div className="min-w-0 flex-1">
          <p className="text-base font-bold leading-[1.6]">『{book.name}』</p>
          <p className="mt-0.5 text-sm leading-[1.6] text-sub">{book.meta}</p>
        </div>
      </div>
      {book.rating && (
        <p className="mt-2 text-sm leading-[1.6] text-sub">
          楽天ブックスのレビュー <b className="text-ink">5点満点中{book.rating.avg}</b>（{book.rating.count}件・{book.rating.date}時点）
        </p>
      )}
      <p className="mt-3 text-base leading-[1.8] text-ink/85">{book.why}</p>
      {deal && (
        <div
          data-j18-checked={deal.checked}
          data-j18-days={deal.days}
          className="mt-3.5 rounded-xl border border-gold/70 bg-white/60 px-3.5 py-2.5 text-sm leading-[1.8]"
        >
          <b className="block text-base">{deal.head}</b>
          {deal.body}
          <span className="mt-1 block text-sm leading-[1.7] text-sub">{deal.note}</span>
        </div>
      )}
      <a
        href={href}
        target="_blank"
        rel="nofollow sponsored noopener noreferrer"
        className="mt-3.5 flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-gold/70 bg-white px-3.5 py-2.5 text-base font-bold hover:bg-white/80"
      >
        <span className="text-center">
          <span className="whitespace-nowrap">楽天ブックスで詳細を見る</span>{" "}
          <span className="whitespace-nowrap">{book.price.toLocaleString("ja-JP")}円（{book.priceDate}）</span>
        </span>
        <span aria-hidden className="text-indigo">↗</span>
      </a>
      <p className="mt-2.5 text-sm leading-[1.7] text-sub">
        リンク先は楽天ブックスの商品ページです。価格・在庫・ポイントは変わることがあります。
      </p>
      <script
        dangerouslySetInnerHTML={{
          __html:
            '(function(){try{var n=Date.now();document.querySelectorAll("[data-j18-until],[data-j18-checked]").forEach(function(e){var u=e.getAttribute("data-j18-until"),c=e.getAttribute("data-j18-checked"),d=e.getAttribute("data-j18-days");var t=u?Date.parse(u):(c&&d?Date.parse(c+"T00:00:00+09:00")+d*864e5:NaN);if(t&&n>t)e.hidden=true;});}catch(x){}})();',
        }}
      />
    </aside>
  );
}
