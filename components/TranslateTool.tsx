"use client";

// 方言変換の実行部。
// - dialect を渡すと「標準語 ⇄ その方言」に固定（/translate/[slug] 用）
// - 渡さないと全方言から選べる従来のUI（/translate 用）
//
// 変換は端末内で完結する辞典ベース（lib/translate_dict.ts）。外部APIは呼ばない。
// 置き換えたのは辞典に載っている語だけ。語尾・活用はそのまま残し、何を置き換えたかを必ず見せる。

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import ShareBar from "@/components/ShareBar";
import VoiceBox from "@/components/VoiceBox";
import { DIALECTS, STANDARD, speak, unlockBadge } from "@/lib/data";
import { isJudgedTranslate } from "@/lib/judged_pages";
import { shake } from "@/lib/shake";
import { COPY_FAIL_MS, COPY_OK_MS, useCopy } from "@/lib/clipboard";
import { track } from "@/lib/ga";
import { shareBlock } from "@/lib/share_text";
import { shareUrls } from "@/lib/types";
import { convert, exampleFor, type ConvertResult } from "@/lib/translate_dict";

const BASE = "https://hogen.mainichi-lab.com";

export default function TranslateTool({
  dialect,
  slug,
  quizSlug,
  voice = false,
  frozen = false,
}: {
  dialect?: string;
  slug?: string;
  quizSlug?: string;
  /** 変換後に「一言」ボックスを出すか。既定 false ＝呼び出し側で明示した面だけに出る
   *  （AdSense審査中は共通テンプレート経由の全面波及をしない運用。CROSS_SITE_SLUGS と同じ考え方） */
  voice?: boolean;
  /** A/B 凍結面（lib/ab_frozen.ts）。true の面は結果カードの並びを従来のまま出す（J1508） */
  frozen?: boolean;
}) {
  const { status: outCopy, copy: runOutCopy } = useCopy();
  const [text, setText] = useState("");
  const [from, setFrom] = useState(STANDARD);
  const [to, setTo] = useState(dialect ?? "大阪弁");
  const [result, setResult] = useState<ConvertResult | null>(null);
  // 変換のたびにカードを描き直して「1拍」見せる（同じ結果でも押したことが分かるように）
  const [runId, setRunId] = useState(0);
  const [shownPair, setShownPair] = useState({ from: STANDARD, to: dialect ?? "大阪弁" });
  // 入力のまちがい（空・同じ言語どうし）を「押しても反応なし」にしない（J918・K83）。
  // 効果判定中の面（lib/judged_pages.ts）は従来どおり disabled のまま＝見た目も挙動も変えない。
  const enhanced = !isJudgedTranslate(slug);
  const [warn, setWarn] = useState("");
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const pairRef = useRef<HTMLDivElement>(null);
  // J1561：スマホでは結果カードが画面の下（ボタンの下）に出るので、押しても何も起きないように見える。
  // 変換のたびに結果の先頭まで滑らかに寄せる（OSの「視差効果を減らす」を守る）。凍結面は従来どおり動かさない。
  const resultRef = useRef<HTMLDivElement>(null);
  const [shownText, setShownText] = useState("");
  useEffect(() => {
    if (!runId || frozen) return;
    const el = resultRef.current;
    if (!el) return;
    if (el.getBoundingClientRect().top < window.innerHeight * 0.55) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
  }, [runId, frozen]);

  function run() {
    if (enhanced) {
      if (!text.trim()) {
        setWarn("変換したい文を入力してください");
        shake(inputRef.current);
        inputRef.current?.focus();
        return;
      }
      if (from === to) {
        shake(pairRef.current);
        return;
      }
      setWarn("");
    }
    if (!text.trim() || from === to) return;
    runWith(from, to);
  }

  function runWith(f: string, t: string) {
    const r = convert(text, f, t, { extras: !frozen });
    setFrom(f);
    setTo(t);
    setResult(r);
    setShownPair({ from: f, to: t });
    setShownText(text);
    setRunId((n) => n + 1);
    if (r.hits.length > 0) unlockBadge("translate_first");
    track("translate_run", {
      from: f,
      to: t,
      dialect: dialect ?? (t === STANDARD ? f : t),
      hits: r.hits.length,
      fixed_dialect: dialect ?? "",
    });
  }

  function swap() {
    setFrom(to);
    setTo(from);
    if (result) setText(result.output);
    setResult(null);
  }

  // J1561：置き換えが0語だったとき、向きを逆にすれば置き換わるか（方言の文を標準語→方言のまま入れた人を助ける）
  const reverseTry = useMemo(() => {
    if (frozen || !result || result.hits.length > 0 || !shownText.trim()) return null;
    const r = convert(shownText, shownPair.to, shownPair.from, { extras: true });
    return r.hits.length > 0 ? r : null;
  }, [frozen, result, shownText, shownPair]);

  // J1567：初めて来た人が「何を入れればいいか」で止まらないよう、方言ごとの入力例を placeholder に出す（凍結面・効果判定中の面は従来どおり）
  const placeholderText = useMemo(() => {
    const base = `${from}の文を入力（500文字まで）`;
    if (!dialect || !enhanced || frozen) return base;
    const ex = exampleFor(dialect);
    if (!ex) return base;
    return `例：${from === STANDARD ? ex.std : ex.dia}（500文字まで）`;
  }, [dialect, enhanced, frozen, from]);

  const url = dialect && slug ? `${BASE}/translate/${slug}` : `${BASE}/translate`;
  // 変換結果はユーザー自身の文＝伏せる意味がないので、そのまま短く貼れる形にする
  const shareBlockText =
    result && result.hits.length > 0
      ? shareBlock([
          `${shownPair.from} → ${shownPair.to} に変換してみた`,
          `🗣️「${result.output.slice(0, 60)}${result.output.length > 60 ? "…" : ""}」`,
          `辞典に載っている語を置き換えるツールです #方言ラボ #${shownPair.to}変換`,
        ])
      : undefined;

  // J2060：訳文の直下から送る。端末の共有シートが使えなければ LINE の共有画面を開く
  function sendResult() {
    const native = !!navigator.share;
    const body = shareBlockText ?? "";
    track("share", {
      method: native ? "native" : "line",
      content_type: window.location.pathname,
      share_style: "wordle",
      placement: "result_top",
    });
    // 共有シートを閉じた場合も reject されるので握りつぶす
    if (native) navigator.share({ text: body, url }).catch(() => {});
    else window.open(shareUrls(body, url).line, "_blank", "noopener,noreferrer");
  }

  return (
    <div className="space-y-4">
      <div className="card p-5 space-y-4">
        {dialect ? (
          // 方言固定モード: 方向だけ切り替える（ページのテーマを外さない）
          // ⇄ の記号だけだと「逆向きにもできる」ことに気づかれない（実測でサジェストは逆方向の方が濃い）。
          // ボタンに文字ラベルを付け、いまどちらの向きかを下に一行で書く。
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <div className="flex-1 border border-line rounded-xl px-3 py-2.5 text-center font-bold text-sm bg-paper min-h-[48px] flex items-center justify-center">
                {from}
              </div>
              <button
                onClick={swap}
                aria-label={enhanced && !frozen ? `逆向き（${to}を${from}に変換する向きに入れ替える）` : `向きを入れ替えて ${to} を ${from} に変換する`}
                className="btn-secondary px-2 min-h-[48px] min-w-[60px] flex flex-col items-center justify-center leading-none gap-0.5"
              >
                <span className="text-base">⇄</span>
                <span className="text-sm font-bold">逆向き</span>
              </button>
              <div className="flex-1 border border-primary/40 rounded-xl px-3 py-2.5 text-center font-bold text-sm bg-primary/5 text-primary-text min-h-[48px] flex items-center justify-center">
                {to}
              </div>
            </div>
            <p className="text-sm text-sub text-center leading-relaxed">
              いまは <b>{from} → {to}</b>。「⇄ 逆向き」を押すと <b>{to} → {from}</b> に変換します。
            </p>
          </div>
        ) : (
          <div className="space-y-2">
            <div ref={pairRef} className="flex items-center gap-2">
              <select value={from} onChange={(e) => setFrom(e.target.value)} className="select-base flex-1 min-h-[48px]">
                {DIALECTS.map((d) => (
                  <option key={d}>{d}</option>
                ))}
              </select>
              <button
                onClick={swap}
                aria-label={enhanced && !frozen ? `逆向き（${to}を${from}に変換する向きに入れ替える）` : `向きを入れ替えて ${to} を ${from} に変換する`}
                className="btn-secondary px-2 min-h-[48px] min-w-[60px] flex flex-col items-center justify-center leading-none gap-0.5"
              >
                <span className="text-base">⇄</span>
                <span className="text-sm font-bold">逆向き</span>
              </button>
              <select value={to} onChange={(e) => setTo(e.target.value)} className="select-base flex-1 min-h-[48px]">
                {DIALECTS.map((d) => (
                  <option key={d}>{d}</option>
                ))}
              </select>
            </div>
            <p className="text-sm text-sub text-center leading-relaxed">
              いまは <b>{from} → {to}</b>。「⇄ 逆向き」を押すと <b>{to} → {from}</b> に変換します。
            </p>
          </div>
        )}

        <textarea
          ref={inputRef}
          value={text}
          onChange={(e) => {
            setText(e.target.value);
            if (warn) setWarn("");
          }}
          placeholder={placeholderText}
          aria-label={enhanced && !frozen ? `${from}の文を入力（500文字まで）` : undefined}
          rows={4}
          maxLength={500}
          aria-invalid={enhanced && !!warn && !text.trim() ? true : undefined}
          className={
            (enhanced && warn && !text.trim() ? "input-base resize-none field-bad" : "input-base resize-none") +
            (enhanced && !frozen ? " input-lg" : "")
          }
        />

        {enhanced ? (
          <button
            onClick={() => run()}
            aria-disabled={!text.trim() || from === to}
            className="btn-primary w-full min-h-[48px] aria-disabled:opacity-40 aria-disabled:cursor-not-allowed"
          >
            {to}に変換する
          </button>
        ) : (
          <button onClick={() => run()} disabled={!text.trim() || from === to} className="btn-primary w-full min-h-[48px]">
            {to}に変換する
          </button>
        )}
        {from === to && <p className={enhanced ? "field-msg" : "text-sm text-sub"}>変換元と変換先が同じです</p>}
        {enhanced && warn && (
          <p role="alert" className="field-msg">
            {warn}
          </p>
        )}
      </div>

      {result && (
      <div ref={resultRef} className="scroll-mt-20 space-y-4">
      {result && result.hits.length > 0 && !frozen && (
        <div key={runId} className="card p-5 space-y-3 anim-pop">
          <div className="flex items-center gap-2 flex-wrap">
            <div className="chip bg-indigo/10 text-indigo">{shownPair.to}</div>
            <span className="text-sm text-sub">{result.hits.length}語を置き換えました</span>
          </div>

          <div className="text-xl font-bold break-words leading-relaxed">
            {result.segments.map((s, i) =>
              s.hit ? (
                <mark key={i} className="bg-gold/40 text-ink rounded px-0.5">
                  {s.text}
                </mark>
              ) : (
                <span key={i}>{s.text}</span>
              ),
            )}
          </div>

          {/* J1508：DeepL・Google 翻訳は、訳文のすぐ下にコピーと読み上げを置く。ここは結果の下に長い説明が続いて、
              コピーが最下部（シェアの中）にしか無く、しかも「結果だけ」をコピーする手段が無かった。 */}
          <div className="grid grid-cols-3 gap-2">
            <button
              onClick={async () => {
                track("translate_copy_output", { dialect: dialect ?? shownPair.to });
                await runOutCopy(result.output);
              }}
              className="btn-secondary text-sm min-h-[48px] !px-1 !gap-1 !whitespace-nowrap inline-flex items-center justify-center gap-1"
            >
              {outCopy === "ok" ? "✓ 完了" : outCopy === "fail" ? "⚠️ 失敗" : "コピー"}
            </button>
            <button onClick={() => speak(result.output)} className="btn-secondary text-sm min-h-[48px] !px-1 !gap-1 !whitespace-nowrap">
              読み上げ
            </button>
            <button onClick={sendResult} className="btn-secondary text-sm min-h-[48px] !px-1 !gap-1 !whitespace-nowrap">
              送る
            </button>
          </div>
          {outCopy !== "idle" && (
            <div
              key={outCopy}
              aria-hidden="true"
              className="toast"
              style={{ ["--toast-ms" as string]: `${outCopy === "ok" ? COPY_OK_MS : COPY_FAIL_MS}ms` }}
            >
              {outCopy === "ok" ? "✓ 変換結果をコピーしました" : "コピーできませんでした。結果の文字を長押しして選んでください"}
            </div>
          )}
          <p aria-live="polite" className="sr-only">
            {outCopy === "ok" ? "変換結果をコピーしました" : outCopy === "fail" ? "コピーできませんでした" : ""}
          </p>

          <div className="space-y-2">
            <h3 className="text-xl font-bold">置き換えた語（{result.hits.length}）</h3>
            <ul className="space-y-2">
              {result.hits.map((h, i) => (
                <li key={`${h.source}-${i}`} className="bg-paper border border-line rounded-xl px-3 py-2 text-sm">
                  <div className="break-words">
                    <span className="text-sub">{h.source}</span>
                    <span className="text-sub mx-1.5">→</span>
                    <b className="text-primary-text">{h.target}</b>
                  </div>
                  <div className="text-sm text-sub break-words mt-0.5">
                    意味：{h.meaning}
                    {h.alts.length > 0 && <>／別の言い方：{h.alts.join("・")}</>}
                  </div>
                  {h.example && <div className="text-sm text-sub break-words mt-0.5">用例：{h.example}</div>}
                  <div className="text-sm text-sub mt-0.5">
                    {h.dict === "宮崎弁" ? (
                      <>出典：<a href="#words" className="underline">このページ下の「宮崎弁の言葉一覧」（出典 A〜F）</a></>
                    ) : (
                      <>出典：方言ラボの{h.origin}データ（{h.dict}）</>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {result.extras && result.extras.length > 0 && (
            <div className="space-y-2">
              <h3 className="text-xl font-bold">辞典にあった、ほかの語</h3>
              <p className="text-sm text-sub">文は書き換えず、意味だけ載せています。</p>
              <ul className="space-y-2">
                {result.extras.map((x) => (
                  <li key={x.word} className="bg-paper border border-line rounded-xl px-3 py-2 text-sm">
                    <div className="break-words">
                      <b className="text-primary-text">{x.word}</b>
                      <span className="text-sub mx-1.5">＝</span>
                      <span>{x.meaning}</span>
                    </div>
                    {x.example && <div className="text-sm text-sub break-words mt-0.5">用例：{x.example}</div>}
                  </li>
                ))}
              </ul>
            </div>
          )}

          <p className="text-sm text-sub leading-relaxed bg-paper border border-line rounded-xl p-3">
            ※ 辞典に収録されている語だけを置き換えています。語尾や活用は変換していないため、
            実際の話し方とは異なる場合があります。「これが正しい{shownPair.to}」というものではなく、
            方言ラボの辞典に載っている言い方の提示です。
          </p>

          <ShareBar text={shareBlockText ?? ""} url={url} block={shareBlockText} toast={enhanced} compact />

          {dialect && quizSlug && (
            <div className="border-t border-line pt-3 text-center space-y-2">
              <p className="text-sm text-sub">変換できたら、次は腕試し。</p>
              <Link
                href={`/quiz/${quizSlug}`}
                onClick={() => track("translate_to_quiz", { dialect })}
                className="btn-primary w-full min-h-[48px] inline-flex items-center justify-center"
              >
                🏅 {dialect}検定に挑戦する（無料）
              </Link>
            </div>
          )}
        </div>
      )}

      {result && result.hits.length > 0 && frozen && (
        <div key={runId} className="card p-5 space-y-3 anim-pop">
          <div className="flex items-center gap-2 flex-wrap">
            <div className="chip bg-indigo/10 text-indigo">{shownPair.to}</div>
            <span className="text-sm text-sub">{result.hits.length}語を置き換えました</span>
          </div>

          <div className="text-xl font-bold break-words leading-relaxed">
            {result.segments.map((s, i) =>
              s.hit ? (
                <mark key={i} className="bg-gold/40 text-ink rounded px-0.5">
                  {s.text}
                </mark>
              ) : (
                <span key={i}>{s.text}</span>
              ),
            )}
          </div>

          <p className="text-sm text-sub leading-relaxed bg-paper border border-line rounded-xl p-3">
            ※ 辞典に収録されている語だけを置き換えています。語尾や活用は変換していないため、
            実際の話し方とは異なる場合があります。「これが正しい{shownPair.to}」というものではなく、
            方言ラボの辞典に載っている言い方の提示です。
          </p>

          <div className="space-y-2">
            <h3 className="text-xl font-bold">置き換えた語（{result.hits.length}）</h3>
            <ul className="space-y-2">
              {result.hits.map((h, i) => (
                <li key={`${h.source}-${i}`} className="bg-paper border border-line rounded-xl px-3 py-2 text-sm">
                  <div className="break-words">
                    <span className="text-sub">{h.source}</span>
                    <span className="text-sub mx-1.5">→</span>
                    <b className="text-primary-text">{h.target}</b>
                  </div>
                  <div className="text-sm text-sub break-words mt-0.5">
                    意味：{h.meaning}
                    {h.alts.length > 0 && <>／別の言い方：{h.alts.join("・")}</>}
                  </div>
                  {h.example && <div className="text-sm text-sub break-words mt-0.5">用例：{h.example}</div>}
                  <div className="text-sm text-sub mt-0.5">
                    {h.dict === "宮崎弁" ? (
                      <>出典：<a href="#words" className="underline">このページ下の「宮崎弁の言葉一覧」（出典 A〜F）</a></>
                    ) : (
                      <>出典：方言ラボの{h.origin}データ（{h.dict}）</>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <button onClick={() => speak(result.output)} className="btn-secondary text-sm min-h-[48px]">
            🔊 読み上げる
          </button>
          <ShareBar text={shareBlockText ?? ""} url={url} block={shareBlockText} toast={enhanced} />

          {dialect && quizSlug && (
            <div className="border-t border-line pt-3 text-center space-y-2">
              <p className="text-sm text-sub">変換できたら、次は腕試し。</p>
              <Link
                href={`/quiz/${quizSlug}`}
                onClick={() => track("translate_to_quiz", { dialect })}
                className="btn-primary w-full min-h-[48px] inline-flex items-center justify-center"
              >
                🏅 {dialect}検定に挑戦する（無料）
              </Link>
            </div>
          )}
        </div>
      )}

      {result && result.hits.length === 0 && (
        <div key={runId} className="card p-5 space-y-3 anim-pop">
          <div className="chip bg-gold/20 text-ink">置き換えなし</div>
          <p className="text-sm font-bold leading-relaxed">
            {result.extras && result.extras.length > 0
              ? `この文には、置き換えられる語はありませんでしたが、${shownPair.from}の辞典にある語が見つかりました。`
              : `この文には、${shownPair.to}の辞典に収録されている語が含まれていませんでした。`}
          </p>
          {result.extras && result.extras.length > 0 && (
            <ul className="space-y-2">
              {result.extras.map((x) => (
                <li key={x.word} className="bg-paper border border-line rounded-xl px-3 py-2 text-sm">
                  <div className="break-words">
                    <b className="text-primary-text">{x.word}</b>
                    <span className="text-sub mx-1.5">＝</span>
                    <span>{x.meaning}</span>
                  </div>
                  {x.example && <div className="text-sm text-sub break-words mt-0.5">用例：{x.example}</div>}
                </li>
              ))}
            </ul>
          )}
          {reverseTry && (
            <div className="rounded-xl border border-primary/40 bg-primary/5 p-3 space-y-2">
              <p className="text-sm font-bold leading-relaxed">
                {shownPair.to}の文なら、向きを逆にすると{reverseTry.hits.length}語を{shownPair.from}に置き換えられます。
              </p>
              <button
                onClick={() => {
                  track("translate_reverse_hint", { dialect: dialect ?? shownPair.to });
                  runWith(shownPair.to, shownPair.from);
                }}
                className="btn-primary w-full min-h-[48px]"
              >
                ⇄ {shownPair.to} → {shownPair.from} に変換する
              </button>
            </div>
          )}
          <p className="text-sm text-sub leading-relaxed">
            方言ラボの変換は、辞典に載っている語だけを置き換えるしくみです（AIが文を作り直すことはしません）。
            収録語が入っていない文は、そのままの形で返します。
          </p>
          {result.suggestions.length > 0 && (
            <div className="space-y-2">
              <h3 className="text-xl font-bold">{shownPair.to}で置き換えられる語の例</h3>
              <p className="text-sm text-sub">タップすると入力欄に足せます。</p>
              <div className="flex flex-wrap gap-2">
                {result.suggestions.map((s) => (
                  <button
                    key={s.input}
                    onClick={() => setText((t) => (t ? `${t}${s.input}` : s.input))}
                    className="btn-secondary text-sm min-h-[48px]"
                  >
                    {s.input} → {s.output}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      </div>
      )}

      {/* 変換が終わってからだけ出す。冒頭・途中には割り込ませない */}
      {voice && result && <VoiceBox page={slug ? `translate/${slug}` : "translate"} />}
    </div>
  );
}
