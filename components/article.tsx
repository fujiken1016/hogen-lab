import Link from "next/link";
import { AdSlot } from "@/components/AdSlot";
import type { ReactNode } from "react";
import { ARTICLES, otherArticles, type Article } from "@/lib/articles";
import { dialectLinksForArticle } from "@/lib/article_dialects";
import { SITE, jpDate, pageDates } from "@/lib/page_dates";
import { eyeFor } from "@/lib/eye";
import { isJudgedBlog } from "@/lib/judged_pages";
import AFF_SLUGS_JSON from "@/lib/aff_slugs.json";

const AFF_SLUGS: string[] = AFF_SLUGS_JSON;

/** 楽天アフィリエイトID（2026-08-12 取得・全記事共通） */
const RAKUTEN_ID = "5684fd12.0952a564.5684fd13.520271a6";

export function rakutenLink(targetUrl: string): string {
  return `https://hb.afl.rakuten.co.jp/hgc/${RAKUTEN_ID}/_RTLink143603?pc=${encodeURIComponent(
    targetUrl
  )}&link_type=hybrid_url`;
}

/**
 * 紹介する書籍1点。url は楽天ブックスの商品ページ直リンク（item.rakuten.co.jp/book/…）。
 * 検索結果ページへのリンクは CVR が低いので新規に作らない（affiliate_links.md の方針）。
 */
export type PrBook = { name: string; meta?: string; url: string };

export function H2({ children, id }: { children: ReactNode; id?: string }) {
  return (
    <h2 id={id} className="section-head mt-10 mb-4 scroll-mt-20">
      <span className="hanko-sq">方</span>
      <span className="ttl">{children}</span>
    </h2>
  );
}

export function H3({ children }: { children: ReactNode }) {
  return (
    <h3 className="mt-7 mb-2.5 text-xl font-bold flex items-center gap-2">
      <span className="w-1.5 h-5 rounded-full bg-primary/70 shrink-0" />
      {children}
    </h3>
  );
}

export function P({ children }: { children: ReactNode }) {
  return <p className="text-base leading-[1.95] mb-4">{children}</p>;
}

/** 引用・補足のかこみ */
export function Note({ children, title }: { children: ReactNode; title?: string }) {
  return (
    <div className="my-5 rounded-xl border border-indigo/25 bg-indigo/[0.05] px-4 py-3.5">
      {title && <div className="text-sm font-bold text-indigo mb-1.5 tracking-wide">{title}</div>}
      <div className="text-base leading-[1.9] text-ink/85">{children}</div>
    </div>
  );
}

/** 方言の語をひとつ紹介するカード */
export function WordCard({
  word,
  reading,
  dialect,
  meaning,
  example,
  children,
}: {
  word: string;
  reading?: string;
  dialect: string;
  meaning: string;
  example: string;
  children?: ReactNode;
}) {
  return (
    <div className="card p-4 sm:p-5 my-4">
      <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
        <span className="font-display text-2xl font-bold text-primary-deep">{word}</span>
        {reading && <span className="text-sm text-sub">{reading}</span>}
        <span className="chip bg-indigo/10 text-indigo ml-auto">{dialect}</span>
      </div>
      <p className="text-sm font-bold mt-2">{meaning}</p>
      <p className="text-base text-sub mt-2 bg-paper/70 rounded-lg px-3 py-2 border border-line">
        「{example}」
      </p>
      {children && <div className="text-base leading-[1.9] mt-3">{children}</div>}
    </div>
  );
}

/** ランキング記事の1位分 */
export function RankItem({
  rank,
  dialect,
  phrase,
  meaning,
  example,
  children,
}: {
  rank: number;
  dialect: string;
  phrase: string;
  meaning: string;
  example: string;
  children: ReactNode;
}) {
  const medal = rank === 1 ? "🥇" : rank === 2 ? "🥈" : rank === 3 ? "🥉" : null;
  return (
    <div className="card p-4 sm:p-5 my-4 relative overflow-hidden">
      <div
        className="absolute -right-3 -top-4 font-display font-bold text-[76px] leading-none text-primary/[0.07] select-none"
        aria-hidden
      >
        {rank}
      </div>
      <div className="relative">
        <div className="flex flex-wrap items-center gap-2">
          <span className="chip bg-primary-text text-white">
            {medal ? `${medal} ` : ""}第{rank}位
          </span>
          <span className="font-bold">{dialect}</span>
        </div>
        <p className="font-display text-2xl font-bold text-primary-deep mt-2.5">{phrase}</p>
        <p className="text-sm font-bold text-sub mt-1">{meaning}</p>
        <p className="text-base mt-2.5 bg-paper/70 rounded-lg px-3 py-2 border border-line">
          「{example}」
        </p>
        <div className="text-base leading-[1.9] mt-3">{children}</div>
      </div>
    </div>
  );
}

/**
 * 楽天アフィリエイト枠（PR表記つき）。
 * 掲載できるのは「記事の内容に直接つながる書籍」だけ。1記事あたり最大2点まで（AFF_SLOTS.md）。
 */
export function PrBox({
  title,
  body,
  books,
  slot,
}: {
  title: string;
  body: string;
  /** 紹介する書籍（楽天ブックスの商品ページ直リンク）。最大2点 */
  books: PrBook[];
  /** アフィリ差し替え用スロット名（AFF_SLOTS.md 参照） */
  slot?: string;
}) {
  return (
    <aside
      data-aff={slot}
      className="my-7 rounded-2xl border-2 border-dashed border-gold/60 bg-gold/[0.07] p-4 sm:p-5"
    >
      <div className="flex items-center gap-2 mb-2">
        <span className="chip bg-gold/80 text-white text-sm tracking-widest">PR</span>
        <span className="text-sm text-sub">広告（アフィリエイトリンク）を含みます</span>
      </div>
      <p className="font-bold text-base mb-1.5">{title}</p>
      <p className="text-base leading-[1.9] text-ink/85 mb-3.5">{body}</p>
      <ul className="space-y-2.5">
        {books.map((b) => (
          <li key={b.url}>
            <a
              href={rakutenLink(b.url)}
              target="_blank"
              rel="nofollow sponsored noopener noreferrer"
              className="flex min-h-[48px] items-center gap-2.5 rounded-xl border border-gold/70 bg-white/70 px-3.5 py-2.5 hover:bg-white"
            >
              <span className="min-w-0 break-words">
                <span className="block text-base font-bold leading-[1.6]">{b.name}</span>
                {b.meta && (
                  <span className="mt-0.5 block text-sm leading-[1.5] text-sub">
                    {b.meta}
                  </span>
                )}
              </span>
              <span aria-hidden className="ml-auto shrink-0 text-indigo">
                ↗
              </span>
            </a>
          </li>
        ))}
      </ul>
      <p className="mt-2.5 text-sm leading-[1.7] text-sub">
        リンク先は楽天ブックスの商品ページです。価格・在庫は変わることがあります。
      </p>
    </aside>
  );
}

/**
 * Amazonアソシエイト（本人の直アカウント）の書籍リンク枠。文中の書籍リンクを1〜2点だけ置く。
 * 価格・在庫・星評価は載せない（Amazon規約）。ASINはISBN-10（openBDで書名・版元・刊行年月を照合した実在の書籍のみ）。
 */
export function AmazonBooks({
  lead,
  books,
  slot,
}: {
  lead: string;
  books: { name: string; meta: string; asin: string }[];
  /** 指定すると CTA 共有部品（cta-card／cta-btn・仕様 cta_design_spec_2026-12-04）で描く。未指定は従来表示（J1118 判定中の面を変えないため） */
  slot?: string;
}) {
  const note = "Amazonのアソシエイトとして、フジケン（個人事業主）は適格販売により収入を得ています。";
  const href = (asin: string) => `https://www.amazon.co.jp/dp/${asin}?tag=mainichilab01-22`;
  if (slot) {
    // 画像・価格は出さない（Amazon規約）。主ボタンは先頭の1冊だけ、2冊目以降は副ボタン（1画面に主ボタン1本）
    return (
      <aside data-aff={slot} className="cta-card" aria-label="関連する本（PR）">
        <p className="cta-card__hd">
          <span className="cta-pr">PR</span>この記事に関連する本
        </p>
        <p className="cta-card__why" style={{ marginTop: 0 }}>{lead}</p>
        {books.map((b, i) => (
          <div key={b.asin} className={i === 0 ? "mt-4" : "mt-4 border-t border-line pt-4"}>
            <p className="cta-card__tt">『{b.name}』</p>
            <p className="cta-card__by">{b.meta}</p>
            <a
              className={i === 0 ? "cta-btn" : "cta-btn cta-btn--sub"}
              href={href(b.asin)}
              target="_blank"
              rel="nofollow sponsored noopener"
              data-aff={`${slot}_${i + 1}`}
            >
              <span className="l1">Amazonで詳細を見る</span>
            </a>
          </div>
        ))}
        <p className="cta-card__nt">{note}価格・在庫はAmazonの商品ページで確認できます。</p>
      </aside>
    );
  }
  return (
    <section className="my-7 rounded-xl border border-line bg-paper/60 px-4 py-4">
      <p className="text-base leading-[1.9] mb-1.5">{lead}</p>
      <ul>
        {books.map((b) => (
          <li key={b.asin}>
            <a
              href={href(b.asin)}
              target="_blank"
              rel="sponsored noopener"
              className="flex min-h-[48px] items-center gap-2 py-1.5 text-base text-primary-text"
            >
              <span className="min-w-0 break-words">
                <span className="block font-bold underline [word-break:auto-phrase]">『{b.name}』</span>
                <span className="block text-sm leading-[1.6] text-sub">{b.meta}</span>
              </span>
              <span aria-hidden className="ml-auto shrink-0">↗</span>
            </a>
          </li>
        ))}
      </ul>
      <p className="mt-1.5 text-sm leading-[1.7] text-sub">{note}</p>
    </section>
  );
}

/** 参考文献・出典の一覧（記事末に置く） */
export function Sources({ items }: { items: { label: string; url?: string }[] }) {
  return (
    <section className="mt-10 rounded-xl border border-line bg-paper/60 px-4 py-4">
      <h2 className="text-2xl font-bold tracking-wide text-sub mb-2.5">参考・出典</h2>
      <ul className="space-y-1.5 text-sm leading-[1.85] text-sub">
        {items.map((s) => (
          <li key={s.label} className="flex gap-2">
            <span aria-hidden className="text-sub">
              ・
            </span>
            <span className="min-w-0 break-words">
              {s.url ? (
                <a
                  href={s.url}
                  target="_blank"
                  rel="nofollow noopener noreferrer"
                  className="inline-flex min-h-[48px] items-center text-primary-text hover:underline"
                >
                  {s.label}
                </a>
              ) : (
                s.label
              )}
            </span>
          </li>
        ))}
      </ul>
      <p className="text-sm text-sub mt-3 leading-[1.8]">
        方言は同じ県内でも地域・世代によって差があります。掲載内容と異なる言い方をご存じの場合はお知らせください。
      </p>
      <p>
        <Link href="/contact" className="inline-flex min-h-[48px] items-center text-sm text-primary-text hover:underline">→ お問い合わせ</Link>
      </p>
    </section>
  );
}

/** 診断への誘導 */
export function ShindanCta({
  title = "あなたの言葉は、何弁？",
  body = "10問・約2分で、全国35体のご当地キャラからあなたの相棒が決まります。結果は4桁コードで友達と相性チェックもできます。",
}: {
  title?: string;
  body?: string;
}) {
  return (
    <div className="my-8 rounded-2xl seigaiha border border-indigo/25 p-5 sm:p-6 text-center">
      <p className="font-display text-xl font-bold mb-2">{title}</p>
      <p className="text-base text-sub leading-[1.9] mb-4 max-w-md mx-auto">{body}</p>
      <div className="flex flex-wrap gap-2 justify-center">
        <Link href="/shindan" className="btn-primary">
          無料で方言診断をはじめる
        </Link>
        <Link href="/aishou" className="btn-secondary text-sm">
          相性チェッカーを試す
        </Link>
      </div>
    </div>
  );
}

/** 記事の外枠（ヘッダー・本文・関連記事） */
const FROZEN_SLUGS = ["kawaii-hogen-ranking", "tohoku-kansai-hakata", "naze-hogen-umareru", "media-to-hogen"];

/**
 * 信頼表示（J1388・2026-12-12）：確かめ方・運営者・制作検証ポリシーへの導線。手本＝my-best.com の「検証方法を前面に」の型だけ。
 * A/B 凍結の4記事（FROZEN_SLUGS）には出さない。凍結が解けたら FROZEN_SLUGS 側の分岐ごと消してよい。
 */
export function TrustBox() {
  return (
    <aside
      aria-label="この記事の確かめ方と運営者"
      className="mt-10 rounded-xl border border-line px-4 py-3.5 text-[15px] leading-[1.8] text-ink/90"
    >
      <p className="font-bold mb-1.5">この記事の確かめ方と運営者</p>
      <p className="mb-1.5">
        <b>確かめ方：</b>方言の意味・語源・分布は、辞典類・研究機関の公開資料・自治体や企業の調査データなどにあたり、出典を記事末尾の「参考・出典」に載せています。運営者が数えた数字は、そう分かるように書いています。諸説あることや確認できなかった点は断定しません。
      </p>
      <p className="mb-1">
        <b>運営者：</b>フジケン（個人事業主）
      </p>
      <p>
        <Link href="/about#policy" className="inline-flex min-h-[48px] items-center underline underline-offset-2 hover:text-primary-text">
          制作・検証ポリシーを見る
        </Link>
      </p>
    </aside>
  );
}

export function ArticleShell({ article, children }: { article: Article; children: ReactNode }) {
  const related = otherArticles(article.slug, 3);
  // この記事が実際に扱っている方言のツール面（lib/article_dialects.ts＝tool_reads の逆引き）。
  // 2026-09-03: 記事13本→/translate/<地域>・/quiz/<地域> への内部リンクが実測0本だったので追加。
  const dialectLinks = dialectLinksForArticle(article.slug);
  const route = `/blog/${article.slug}`;
  // 公開日は lib/articles.ts、最終更新日は git 履歴（lib/page_dates.json）。
  // 表示している値と JSON-LD の値は同じものを使う（食い違わせない）。
  const d = pageDates(route);
  const published = d?.published ?? article.date;
  const modified = d?.modified ?? article.date;

  const ld = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: article.title,
    description: article.description,
    url: SITE + route,
    inLanguage: "ja",
    datePublished: published,
    dateModified: modified,
    author: {
      "@type": "Person",
      name: "フジケン",
      url: SITE + "/about",
      // 公開プロフィール（本名なし）。AI検索のエンティティ照合用（J437・2026-11-11）
      sameAs: ["https://note.com/fujiken818", "https://qiita.com/fujiken818", "https://github.com/fujiken1016"],
    },
    // J1303: publisher は親ブランド「毎日ラボ」に統一（表記ゆれ監査の正本案）。A/B 凍結の4記事は旧表記のまま（判定 12/08・解けたら FROZEN_SLUGS ごと消す）。
    publisher: FROZEN_SLUGS.includes(article.slug)
      ? { "@type": "Organization", name: "方言ラボ", url: SITE + "/" }
      : { "@type": "Organization", name: "毎日ラボ", url: "https://mainichi-lab.com/" },
    mainEntityOfPage: { "@type": "WebPage", "@id": SITE + route },
    isAccessibleForFree: true,
  };

  // 画面上のパンくず（方言ラボ › 読みもの › 記事）と同じ階層。最後の要素は現在の記事（J365 で追加）
  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "方言ラボ", item: SITE + "/" },
      { "@type": "ListItem", position: 2, name: "読みもの", item: SITE + "/blog" },
      { "@type": "ListItem", position: 3, name: article.title, item: SITE + route },
    ],
  };

  return (
    <article className={isJudgedBlog(article.slug) ? "max-w-2xl mx-auto" : "max-w-2xl mx-auto typo-ja"}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(ld).replace(/</g, "\\u003c") }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb).replace(/</g, "\\u003c") }}
      />
      <nav className="text-sm text-sub mb-4 flex items-center gap-1.5 flex-wrap">
        <Link href="/" className="inline-flex min-h-[48px] items-center hover:text-primary-text">
          方言ラボ
        </Link>
        <span aria-hidden>›</span>
        <Link href="/blog" className="inline-flex min-h-[48px] items-center hover:text-primary-text">
          読みもの
        </Link>
        <span aria-hidden>›</span>
        <span className={isJudgedBlog(article.slug) ? "text-ink/70" : "text-ink/85"}>{article.category}</span>
      </nav>

      {!isJudgedBlog(article.slug) ? (
        /* J1396：Yahoo!ニュース・東洋経済の型（題名→メタ→画像→リード）。題名は 18px 級を参考に、
           うちは明朝の見出しなので 26px/1.45（旧 34px/1.5 は 375px で4行・題名の途中で折れていた）。判定中の記事は旧表示 */
        <header className="mb-7">
          <h1 className="font-display text-[1.625rem] sm:text-3xl font-bold leading-[1.45] sm:leading-[1.5] sm:tracking-wide">
            {article.title}
          </h1>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-sub mt-3">
            <span className="chip bg-indigo/10 text-indigo max-sm:!py-0 max-sm:leading-7">{article.category}</span>
            <span>
              公開 <time dateTime={published} className="whitespace-nowrap">{jpDate(published)}</time>
            </span>
            {modified !== published && (
              <span>
                更新 <time dateTime={modified} className="whitespace-nowrap">{jpDate(modified)}</time>
              </span>
            )}
            <span>読了 約{article.readMin}分</span>
          </div>
          {(() => {
            const e = eyeFor(article.slug);
            return (
              <img
                src={e.src}
                srcSet={e.srcSet}
                sizes="(min-width: 672px) 672px, 100vw"
                width={1280}
                height={720}
                alt={e.alt}
                fetchPriority="high"
                decoding="async"
                className="block w-full h-auto aspect-video object-cover rounded-2xl mt-4 mb-2"
              />
            );
          })()}
        <p className="text-sm text-sub mb-4">※{AFF_SLUGS.includes(article.slug) ? "本ページはプロモーションが含まれています。" : ""}画像はイメージ（AI生成のイラスト）です</p>
          <p className="text-base text-sub leading-[1.9]">{article.lead}</p>
        </header>
      ) : (
        <header className="mb-7">
        <p className="text-sm text-sub mb-3">※{AFF_SLUGS.includes(article.slug) ? "本ページはプロモーションが含まれています。" : ""}画像はイメージ（AI生成のイラスト）です</p>
        {(() => {
          const e = eyeFor(article.slug);
          return (
            <img
              src={e.src}
              srcSet={e.srcSet}
              sizes="(min-width: 672px) 672px, 100vw"
              width={1280}
              height={720}
              alt={e.alt}
              fetchPriority="high"
              decoding="async"
              className="block w-full h-auto aspect-video object-cover rounded-2xl mb-5"
            />
          );
        })()}
        <h1 className="font-display text-3xl sm:text-3xl font-bold leading-[1.5] tracking-wide">
          {article.title}
        </h1>
        <p className="text-base text-sub leading-[1.9] mt-3.5">{article.lead}</p>
        <div className="flex items-center gap-3 text-sm text-sub mt-4 pt-4 border-t border-line">
          <span className="chip bg-indigo/10 text-indigo">{article.category}</span>
          <span>
            公開 <time dateTime={published}>{jpDate(published)}</time>
          </span>
          {modified !== published && (
            <span>
              更新 <time dateTime={modified}>{jpDate(modified)}</time>
            </span>
          )}
          <span>読了 約{article.readMin}分</span>
        </div>
      </header>
      )}

      <div>{children}</div>

      {/* AdSense ART_END（本文末・関連リンク群の手前40px）。CLIENT未設定時はnull＝審査中は何も出ない */}
      <AdSlot name="ART_END" />

      {!FROZEN_SLUGS.includes(article.slug) && <TrustBox />}

      <footer className="mt-12 pt-7 border-t border-line">
        {/* この記事に出てくる方言の「変換」「検定」へ直接送る。
            対応が無い記事では何も出さない（存在しない関係を作らない） */}
        {dialectLinks.length > 0 && (
          <>
            <div className="section-head mb-4">
              <span className="hanko-sq">方</span>
              <span className="ttl">
                この記事に出てくる方言を試す
                <span className="sub">TRY THESE DIALECTS</span>
              </span>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 mb-9">
              {dialectLinks.map((d) => (
                <div
                  key={d.dialect}
                  className="!rounded-xl border border-line bg-paper p-2 shadow-[0_2px_10px_rgba(34,48,63,0.06)]"
                >
                  <div className="text-sm font-bold text-center leading-tight mb-1.5 truncate">
                    {d.dialect}
                  </div>
                  <div className="flex gap-1.5">
                    {d.translate && (
                      <Link
                        href={`/translate/${d.translate}`}
                        className="flex-1 min-h-[48px] inline-flex items-center justify-center !rounded-lg border border-primary/30 bg-primary/5 text-primary-text text-sm font-bold"
                      >
                        変換
                      </Link>
                    )}
                    {d.quiz && (
                      <Link
                        href={`/quiz/${d.quiz}`}
                        className="flex-1 min-h-[48px] inline-flex items-center justify-center !rounded-lg border border-indigo/30 bg-indigo/5 text-indigo text-sm font-bold"
                      >
                        検定
                      </Link>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </>
        )}

        {/* 記事を読み終えた人が、そのまま1分で遊べるツールへ行けるようにする */}
        <div className="section-head mb-4">
          <span className="hanko-sq">遊</span>
          <span className="ttl">
            1分で遊べる方言ツール
            <span className="sub">PLAY IN A MINUTE</span>
          </span>
        </div>
        <div className="grid grid-cols-2 gap-2.5 mb-9">
          {[
            { href: "/doko", emoji: "🗾", title: "この方言どこ？", desc: "全8問の方言あて" },
            { href: "/kawaii", emoji: "💗", title: "かわいい方言対決", desc: "8語のトーナメント" },
            { href: "/kurabe", emoji: "🔤", title: "全国方言くらべ", desc: "同じ一言の35通り" },
            { href: "/shindan", emoji: "🔮", title: "方言タイプ診断", desc: "10問であなたの相棒" },
          ].map((t) => (
            <Link
              key={t.href}
              href={t.href}
              className="card p-3.5 min-h-[64px] flex items-center gap-2.5 hover:-translate-y-0.5 transition-transform"
            >
              {FROZEN_SLUGS.includes(article.slug) && (
                <span className="text-2xl shrink-0" aria-hidden>
                  {t.emoji}
                </span>
              )}
              <span className="min-w-0">
                <span className="block text-sm font-bold leading-snug">{t.title}</span>
                <span className="block text-sm text-sub mt-0.5">{t.desc}</span>
              </span>
            </Link>
          ))}
        </div>
        <div className="section-head mb-4">
          <span className="hanko-sq">続</span>
          <span className="ttl">
            ほかの読みもの
            <span className="sub">MORE ARTICLES</span>
          </span>
        </div>
        <div className="grid gap-2.5">
          {related.map((a) => (
            <Link
              key={a.slug}
              href={`/blog/${a.slug}`}
              className="card p-3 flex items-center gap-3.5 hover:-translate-y-0.5 transition-transform"
            >
              <img
                src={eyeFor(a.slug).small}
                width={640}
                height={360}
                alt=""
                loading="lazy"
                decoding="async"
                className="w-24 sm:w-32 h-auto aspect-video object-cover rounded-xl shrink-0"
              />
              <span className="min-w-0">
                <span className="block text-base font-bold leading-snug">{a.title}</span>
                <span className="block text-sm text-sub mt-1">
                  {a.category}・約{a.readMin}分
                </span>
              </span>
            </Link>
          ))}
        </div>
        <p className="text-center mt-6">
          <Link href="/blog" className="btn-ghost text-sm">
            読みもの一覧へ →
          </Link>
        </p>
      </footer>
    </article>
  );
}

export { ARTICLES };
