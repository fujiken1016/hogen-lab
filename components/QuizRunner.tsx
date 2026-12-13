"use client";

// 方言別「○○弁検定」の実行部（/quiz/[slug] から方言名を受け取る）。
//
// UX上の約束（既存ツールと同じ作法）:
// - 自動で進む要素を作らない。回答後は必ずユーザーのタップで次へ進む。
// - 連打・二重回答は lock で防ぐ。タップ標的は48px以上。
// - 判定は「不正解」と断定せず「辞典では〜として収録」と書く（/doko と同じ）。
//   辞典が他の方言にも同じ語を収録していれば、その場で併記する。

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import Confetti from "@/components/Confetti";
import ShareBar from "@/components/ShareBar";
import { shuffle, unlockBadge } from "@/lib/data";
import { track } from "@/lib/ga";
import { AnnotatedQ, annotatedQuiz, quizSlug } from "@/lib/quiz_meta";
import { translateDialectOf, translateSlug } from "@/lib/translate_meta";
import { isFrozenTranslate } from "@/lib/ab_frozen";
import { marks, shareBlock } from "@/lib/share_text";

type PlayQ = AnnotatedQ & { order: number[] };
type Log = { q: PlayQ; picked: number };

export default function QuizRunner({ dialect }: { dialect: string }) {
  const slug = quizSlug(dialect) ?? "";
  const tSlugRaw = translateSlug(dialect);
  const tSlug = tSlugRaw && translateDialectOf(tSlugRaw) && !isFrozenTranslate(tSlugRaw) ? tSlugRaw : undefined;
  const [phase, setPhase] = useState<"intro" | "play" | "done">("intro");
  const [questions, setQuestions] = useState<PlayQ[]>([]);
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [logs, setLogs] = useState<Log[]>([]);
  // J1575：✕ を1回押しただけで進捗が消えないよう、2問目以降（または回答後）は確認を挟む（診断の「↻」と同じ型）
  const [askQuit, setAskQuit] = useState(false);
  const lock = useRef(false);
  // J1561：回答後の解説が、画面の下に貼り付く「次の問題へ」に隠れて用例まで読めないので、解説の下端が見える位置まで寄せる
  const explainRef = useRef<HTMLDivElement>(null);
  const nextRef = useRef<HTMLButtonElement>(null);

  const correct = logs.filter((l) => l.picked === l.q.answer).length;
  const q = questions[index];

  // J1454: 出題中・結果表示中はページ上部の紹介（キャラ・見出し・説明）を畳み、
  // 問題と選択肢が最初の画面に収まるようにする（Lichess・Duolingo と同じく「やることが先頭」）。
  // 畳み方は globals.css の html[data-quiz-phase] 規則。離脱時は必ず外す。
  useEffect(() => {
    const el = document.documentElement;
    if (phase === "intro") delete el.dataset.quizPhase;
    else {
      el.dataset.quizPhase = phase;
      window.scrollTo({ top: 0, behavior: "auto" });
    }
    return () => {
      delete el.dataset.quizPhase;
    };
  }, [phase]);

  useEffect(() => {
    if (picked === null) return;
    // 解説の登場アニメ（0.55秒）が終わってから測り、念のためもう一度測る
    const fix = () => {
      const el = explainRef.current;
      if (!el) return;
      const limit = (nextRef.current?.getBoundingClientRect().top ?? window.innerHeight - 64) - 12;
      const gap = el.getBoundingClientRect().bottom - limit;
      if (gap <= 0) return;
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      window.scrollBy({ top: gap, behavior: reduce ? "auto" : "smooth" });
    };
    const t1 = window.setTimeout(fix, 700);
    const t2 = window.setTimeout(fix, 1400);
    const t3 = window.setTimeout(fix, 2200);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
    };
  }, [picked, index]);

  function start() {
    track("quiz_start", { dialect, dialect_slug: slug });
    // 選択肢の並びはタップ時に決めるのでSSRとの不一致は起きない
    setQuestions(annotatedQuiz(dialect).map((qq) => ({ ...qq, order: shuffle(qq.choices.map((_, i) => i)) })));
    setIndex(0);
    setPicked(null);
    setLogs([]);
    setAskQuit(false);
    lock.current = false;
    setPhase("play");
  }

  function choose(originalIdx: number) {
    if (picked !== null || lock.current) return; // 連打・二重回答の防止
    lock.current = true;
    setPicked(originalIdx);
    setLogs((ls) => [...ls, { q, picked: originalIdx }]);
    lock.current = false;
  }

  function next() {
    if (picked === null) return;
    if (index + 1 >= questions.length) {
      const hit = logs.filter((l) => l.picked === l.q.answer).length;
      const score = hit / questions.length;
      if (score >= 0.8) unlockBadge(`quiz_${dialect}`);
      track("quiz_complete", {
        dialect,
        dialect_slug: slug,
        score: Math.round(score * 100),
        correct: hit,
        total: questions.length,
        passed: score >= 0.8,
      });
      setPhase("done");
      return;
    }
    setIndex((i) => i + 1);
    setPicked(null);
    setAskQuit(false);
  }

  // ───────── はじめる前 ─────────
  if (phase === "intro") {
    return (
      <div className="card p-6 space-y-4 text-center">
        <div className="flex items-center justify-center gap-3 text-sm font-bold text-indigo">
          <span>✓ 全8問</span>
          <span>✓ 約1分</span>
          <span>✓ 登録不要</span>
        </div>
        <button onClick={start} className="btn-primary text-lg px-6 sm:px-10 py-4 w-full sm:w-auto min-h-[52px]">
          {dialect}検定をはじめる
        </button>
        {/* 2026-09-14: ここにあった出題方針・判定の但し書き（131字）は35方言の検定すべてに
            同じ文面で出ていたので /quiz/about に移した。残すのは要約1行とリンク1本だけ。 */}
        <p className="text-sm text-sub leading-relaxed text-left">
          判定は<strong>辞典の語釈</strong>にもとづきます。
        </p>
        <p className="text-left">
          <a
            href="/quiz/about"
            className="inline-flex min-h-[48px] items-center text-sm text-primary-text underline underline-offset-2"
          >
            → 出題・出典照合・判定の基準
          </a>
        </p>
      </div>
    );
  }

  // ───────── 結果 ─────────
  if (phase === "done") {
    const score = Math.round((correct / questions.length) * 100);
    const passed = score >= 80;
    const shareText = `【方言ラボ】${dialect}検定 ${passed ? "合格🎉" : "挑戦"}！ ${questions.length}問中${correct}問が辞典と一致（${score}点）あなたも挑戦してみて！ #方言ラボ #${dialect}検定`;
    // Wordle型: 正誤の「形」だけを見せ、設問も答えも出さない
    const shareBlockText = shareBlock([
      `${dialect}検定 ${questions.length}問中${correct}問が辞典と一致`,
      marks(logs.map((l) => l.picked === l.q.answer)),
      `${passed ? "🏅合格" : "📚再挑戦中"} #方言ラボ #${dialect}検定`,
    ]);
    const url =
      typeof window !== "undefined"
        ? `${window.location.origin}/quiz/${slug}`
        : `https://hogen.mainichi-lab.com/quiz/${slug}`;

    return (
      <div className="space-y-4">
        <div className="card p-8 text-center space-y-5 anim-fade-up">
          {passed && <Confetti />}
          <div className={`text-5xl ${passed ? "anim-pop" : ""}`}>{passed ? "🎉" : "📚"}</div>
          <h2 className="text-2xl font-bold">{passed ? `${dialect}検定 合格！` : "もう少し！"}</h2>
          <p className="text-lg font-bold">
            {questions.length}問中 {correct}問が辞典と一致
            <span className="text-sub text-sm font-normal">（{score}点）</span>
          </p>
          {!passed && (
            <p className="text-sm text-sub">
              合格は{questions.length}問中{Math.ceil(questions.length * 0.8)}問以上（80点以上）です。
            </p>
          )}
          {passed && (
            <p className="text-amber-800 bg-gold/15 border border-gold/40 rounded-xl p-3 text-sm">
              🏅 「{dialect} 検定合格」バッジを獲得しました
            </p>
          )}
          {/* J1454: 結果の直後に「もう一度」を置く（Duolingo の結果画面は次の行動が1つ目）。シェアはその下 */}
          <div className="flex flex-wrap justify-center gap-2">
            <button onClick={start} className="btn-primary min-h-[52px] px-8">
              もう一度
            </button>
            <Link href="/quiz" className="btn-secondary min-h-[52px] inline-flex items-center">
              ほかの方言の検定
            </Link>
          </div>
          <ShareBar text={shareText} url={url} block={shareBlockText} compact />
          {/* J1567：結果の次の行動が「もう一度」「ほかの検定」しか無かった。同じ方言の変換ツールへの入口を1本足す（A/B 凍結面の京都弁・大阪弁へは送らない） */}
          {tSlug && (
            <Link
              href={`/translate/${tSlug}`}
              onClick={() => track("quiz_to_translate", { dialect, dialect_slug: slug })}
              className="inline-flex min-h-[48px] items-center justify-center text-sm font-bold text-primary-text underline underline-offset-2"
            >
              {dialect}に変換してみる →
            </Link>
          )}
        </div>

        {/* 結果は自動で流さず、自分のペースで読み返せるように全問残す */}
        <div className="card p-5 space-y-3">
          <h3 className="font-bold text-xl">📋 出題のふりかえり（全{logs.length}問）</h3>
          <ul className="space-y-2">
            {logs.map((l, i) => {
              const ok = l.picked === l.q.answer;
              return (
                <li
                  key={i}
                  className={`rounded-xl border p-3 text-sm ${ok ? "border-green-500/50 bg-green-50" : "border-indigo/40 bg-indigo/5"}`}
                >
                  <div className="font-bold">
                    {ok ? "⭕" : "📖"}
                    {l.q.word ? `「${l.q.word}」= ` : ""}
                    {l.q.choices[l.q.answer]}
                  </div>
                  <div className="text-sm text-sub mt-1">{l.q.explain}</div>
                  {!ok && (
                    <div className="text-sm text-indigo mt-1">あなたの回答：{l.q.choices[l.picked]}</div>
                  )}
                  {l.q.also.length > 0 && (
                    <div className="text-sm text-sub mt-1">
                      ※ この語は辞典では{l.q.also.slice(0, 4).join("・")}
                      {l.q.also.length > 4 ? "ほか" : ""}にも収録があります
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
          <p className="text-sm text-sub leading-relaxed">
            ※ 判定は方言ラボ辞典の語釈にもとづくものです。方言は地域・世代で差があり、
            あなたの言葉が誤りという意味ではありません。違いに気づいたら「みんなの辞書」からお知らせください。
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-2">
          <button onClick={start} className="btn-primary min-h-[48px]">
            もう一度
          </button>
          <Link href="/quiz" className="btn-secondary min-h-[48px] inline-flex items-center">
            ほかの方言の検定
          </Link>
        </div>
      </div>
    );
  }

  // ───────── 出題中 ─────────
  const progress = Math.round((index / questions.length) * 100);
  const isLast = index + 1 >= questions.length;

  return (
    <div className="space-y-3">
      {/* Duolingo 型：左に「やめる」・中央に進捗バー・右に「いま何問目か」。1行で済ませて問題を上に上げる */}
      <div className="flex items-center gap-2" role="group" aria-label={`${dialect}検定 ${index + 1}問目（全${questions.length}問）`}>
        {index > 0 || picked !== null ? (
          <button
            type="button"
            onClick={() => setAskQuit((v) => !v)}
            aria-label="検定をやめて一覧にもどる"
            aria-expanded={askQuit}
            className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full text-xl text-sub hover:text-primary-text"
          >
            ✕
          </button>
        ) : (
          <Link
            href="/quiz"
            aria-label="検定をやめて一覧にもどる"
            className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full text-xl text-sub hover:text-primary-text"
          >
            ✕
          </Link>
        )}
        <div className="h-3 flex-1 overflow-hidden rounded-full bg-line" role="progressbar" aria-valuemin={0} aria-valuemax={questions.length} aria-valuenow={index}>
          <div
            className="h-full bg-primary bar-shimmer rounded-full transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>
        <span className="shrink-0 min-w-[3.5rem] text-right text-sm font-bold text-sub tabular-nums">
          {index + 1} / {questions.length}
        </span>
      </div>
      {askQuit && (index > 0 || picked !== null) && (
        <div role="alert" className="card p-4 space-y-3 text-center">
          <p className="text-sm font-bold">ここまでの回答は消えます。検定をやめて一覧にもどりますか？</p>
          <div className="grid grid-cols-2 gap-2">
            <button type="button" onClick={() => setAskQuit(false)} className="btn-secondary min-h-[48px] font-bold">
              続ける
            </button>
            <Link href="/quiz" className="btn-primary min-h-[48px] font-bold inline-flex items-center justify-center">
              やめる
            </Link>
          </div>
        </div>
      )}

      <div className="card p-5 sm:p-6 space-y-4">
        <h2 className="text-2xl font-bold break-words">{q.q}</h2>
        {q.verified && (
          <p className="text-sm text-sub">📚 辞典の出典を照合ずみの語です</p>
        )}
        <div className="grid gap-2">
          {q.order.map((originalIdx) => {
            let cls = "border-line hover:border-primary hover:bg-primary/5";
            if (picked !== null) {
              if (originalIdx === q.answer) cls = "border-green-500 bg-green-50";
              else if (originalIdx === picked) cls = "border-indigo/60 bg-indigo/5";
              else cls = "border-line text-sub";
            }
            return (
              <button
                key={originalIdx}
                onClick={() => choose(originalIdx)}
                disabled={picked !== null}
                className={`border rounded-xl px-4 py-3.5 min-h-[60px] text-base text-left bg-white transition-colors break-words ${cls}`}
              >
                {q.choices[originalIdx]}
                {picked !== null && originalIdx === q.answer && (
                  <span className="block text-sm font-bold text-green-800 mt-0.5">✓ 辞典の語釈</span>
                )}
                {picked !== null && originalIdx === picked && originalIdx !== q.answer && (
                  <span className="block text-sm text-indigo mt-0.5">あなたの回答</span>
                )}
              </button>
            );
          })}
        </div>

        {picked !== null && (
          <div className="space-y-3">
            <div
              ref={explainRef}
              className={`text-sm rounded-xl p-3 anim-pop border ${
                picked === q.answer ? "border-green-500/50 bg-green-50" : "border-indigo/40 bg-indigo/5"
              }`}
            >
              <p className="font-bold">
                {picked === q.answer
                  ? "⭕ 辞典と一致！"
                  : `📖 辞典では${q.word ? `「${q.word}」を` : ""}「${q.choices[q.answer]}」として収録しています`}
              </p>
              <p className="mt-1">{q.explain}</p>
              {q.also.length > 0 && (
                <p className="text-sm text-sub mt-1.5">
                  ※ この語は辞典では{q.also.slice(0, 4).join("・")}
                  {q.also.length > 4 ? "ほか" : ""}にも収録があります。{dialect}だけの言葉とは限りません。
                </p>
              )}
            </div>
            {/* J1454: 回答後は「次へ」を画面の下端に寄せて、スクロールしなくても押せるようにする（Duolingo の「続ける」型・固定は1本だけ） */}
            <button ref={nextRef} onClick={next} className="btn-primary sticky bottom-3 z-10 w-full min-h-[52px]">
              {isLast ? "結果を見る" : "次の問題へ"}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
