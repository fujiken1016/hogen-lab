// /today の「今日の1問」。出題元は検定（QUIZZES）のうち、出典照合済みの語だけ（annotatedQuiz の verified）。
// 3,368語の一般語は使わない（誤答選択肢の機械生成は意味が重なる事故が起きる・出典照合も無い）。
//
// 決定論：端末のローカル日付（epochDay）だけで決まる。サーバー状態なし・個人情報なし。
// 保存は localStorage `hogen_daily_q`（{day, picked, correct}）だけ。全部 try/catch（読めない端末では記録しない）。

import { epochDay } from "./data";
import { QUIZ_DIALECTS, annotatedQuiz, quizSlug } from "./quiz_meta";
import { REGION_OF } from "./tools";
import { charLen, marks, maskWord, shareBlock } from "./share_text";

export type DailyQ = {
  dialect: string;
  word: string;
  q: string;
  choices: string[];
  answer: number;
  explain: string;
  /** 辞典が同じ語を収録している他の方言（「◯◯だけの言葉」と誤解させない注記用） */
  also: string[];
};

/** 出題プール：出典照合済みの設問だけ。方言の並び（QUIZ_DIALECTS）× 設問の並び（annotatedQuiz）で固定 */
export function dailyPool(): DailyQ[] {
  const pool: DailyQ[] = [];
  for (const dialect of QUIZ_DIALECTS) {
    for (const q of annotatedQuiz(dialect)) {
      if (!q.verified || !q.word) continue;
      pool.push({
        dialect,
        word: q.word,
        q: q.q,
        choices: q.choices,
        answer: q.answer,
        explain: q.explain,
        also: q.also,
      });
    }
  }
  return pool;
}

const gcd = (a: number, b: number): number => (b ? gcd(b, a % b) : a);

/** 日付 → プール内の番号。歩幅は n×黄金比付近で n と互いに素（todayWord と同じ型）。n 日で全問が1回ずつ */
export function dailyIndex(day: number, n: number): number {
  let stride = Math.round(n * 0.6180339887);
  while (gcd(stride, n) !== 1) stride++;
  return ((day % n) * stride) % n;
}

export function todayQuestion(now: Date = new Date()): DailyQ {
  const pool = dailyPool();
  return pool[dailyIndex(epochDay(now), pool.length)];
}

export const DAILY_KEY = "hogen_daily_q";
export const DAILY_RETURN_KEY = "hogen_daily_q_return";

export type DailyRecord = { day: number; picked: number; correct: boolean };

export function readDaily(day: number): DailyRecord | null {
  try {
    const raw = window.localStorage.getItem(DAILY_KEY);
    if (!raw) return null;
    const o = JSON.parse(raw) as Partial<DailyRecord>;
    if (o?.day === day && typeof o.picked === "number" && typeof o.correct === "boolean") {
      return { day: o.day, picked: o.picked, correct: o.correct };
    }
  } catch {
    /* 読めない端末では記録しない */
  }
  return null;
}

/** 書けたら true（false なら重複抑止もできないので、計測は送るが保存はしない） */
export function writeDaily(rec: DailyRecord): boolean {
  try {
    window.localStorage.setItem(DAILY_KEY, JSON.stringify(rec));
    return true;
  } catch {
    return false;
  }
}

/** 「1日1回」の印。今日すでに送ったなら false。書けない端末では毎回 false（送らない＝水増ししない） */
export function markReturnSent(day: number): boolean {
  try {
    if (window.localStorage.getItem(DAILY_RETURN_KEY) === String(day)) return false;
    window.localStorage.setItem(DAILY_RETURN_KEY, String(day));
    return true;
  } catch {
    return false;
  }
}

/** 共有文。答え（語の意味・選択肢）は入れない。語は伏せ字（文字数だけ）。URL は ShareBar が付ける */
export function dailyShareBlock(q: DailyQ, correct: boolean, streak: number, now: Date = new Date()): string {
  return shareBlock([
    `方言ラボ 今日の1問（${now.getMonth() + 1}/${now.getDate()}）`,
    `${marks([correct])} ${REGION_OF[q.dialect] ?? "日本"}のことば「${maskWord(q.word)}」（${charLen(q.word)}文字）意味わかる？`,
    streak >= 2 && `🔥 ${streak}日目`,
    `#方言ラボ`,
  ]);
}

export function dailyQuizHref(dialect: string): string | null {
  const slug = quizSlug(dialect);
  return slug ? `/quiz/${slug}` : null;
}
