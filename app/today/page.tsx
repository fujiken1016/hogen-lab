"use client";

import { useEffect, useState } from "react";
import { ToolHero } from "@/components/ToolHero";
import ShareBar from "@/components/ShareBar";
import { TodayWord, allWords, epochDay, speak, todayWord } from "@/lib/data";
import Link from "next/link";
import { charLen, maskWord, shareBlock } from "@/lib/share_text";
import { track } from "@/lib/ga";
import { DailyQ, dailyPool, dailyQuizHref, dailyShareBlock, markReturnSent, readDaily, todayQuestion, writeDaily } from "@/lib/daily_question";
import { REGION_OF } from "@/lib/tools";
import { ToolIntro } from "@/components/ToolIntro";
import { PageDates } from "@/components/PageDates";

/**
 * ページ下部の静的解説。数値は props で実データから受け取る（手で書くと必ず古くなる）。
 * 文面はこの面だけのもの。ほかのツール面と同じ説明を貼り回さないこと。
 */
function TodayIntro({ total, dialects, poolSize }: { total: number; dialects: number; poolSize: number }) {
  return (
    <ToolIntro
      heading="今日の方言について"
      paragraphs={[
        `全国${dialects}方言・${total.toLocaleString()}語の方言辞典から、その日の1問と1語だけを出すページです。先頭の「今日の1問」は、方言の意味を4つの選択肢から選ぶ問題で、答えたあとに「今日の1語」として意味と、その語を実際に使った例文が出ます。検索しに来た人ではなく「今日はどの言葉だろう」と開きに来る人のための面なので、入口は1問と1語しかありません。`,
        "選ばれる語は乱数ではなく日付から決まります。だから同じ日に開いた人は、どの端末からでも全員が同じ語を見ます。スクリーンショットを送って「これ分かる？」と聞いたとき、相手の画面にも同じ語が出ているのはそのためです。日付が変われば語も変わります。",
      ]}
      steps={[
        {
          t: "今日の1問に答える",
          d: "「「◯◯」の意味は？」に4つの選択肢が並びます。押した時点で判定が出て、辞典での収録と解説が下に出ます。答えは1日1回で、決めた答えは同じ日のうちは変えられません。続けて遊びたいときは、判定の下にある方言検定（全8問）へ進めます。",
        },
        {
          t: "その日の語を読む",
          d: "カードの大きな文字がその日の方言、下が意味です。さらに下の枠に、その語を使った例文が1つ入っています。単語だけだと使いどころが分からないので、必ず文の形で置いています。",
        },
        {
          t: "例文を音で聞く",
          d: "「🔊 例文を読み上げる」を押すと、ブラウザの音声合成が日本語（ja-JP）として例文を読みます。速度は標準の0.95倍に落としてあります。方言のイントネーションそのものではなく、字面だけでは読み方が分からないときの手がかりとして使ってください。",
        },
        {
          t: "友だちに出題する",
          d: "共有ボタンには、語も意味も伏せた形が用意してあります。出るのは丸の数（＝文字数）とどの地方の言葉かだけなので、受け取った人はここへ答え合わせに来ることになります。今日の1問の結果（🟩か⬜）も、同じように答えを伏せて共有できます。",
        },
        {
          t: "続けた日数を見る",
          d: "カードのすぐ下に「🔥 連続 N日目」が出ます。日付が変わってからこの面を開くと1日ずつ増え、1日でも空くと1日目に戻ります。数えているのはこの端末のブラウザの中だけで、こちらには送られません。別の端末で開くとそちらは別に数えはじめます。",
        },
        {
          t: "全部の語を見る",
          d: `「▼ 方言ことば一覧（${total.toLocaleString()}語）」を開くと収録語が全部並びます。右の選択欄で方言を1つに絞れるので、自分の地元の言葉だけを続けて読むこともできます。一覧の語も、それぞれ🔊で例文を聞けます。`,
        },
      ]}
      facts={[
        {
          h: "どの語が出てくるのか",
          body: [
            `出題元は方言ラボの辞典そのものです。${dialects}方言ぶん、合計${total.toLocaleString()}語が入っています。内訳は、1語ずつ手で書いた400語と、地域ごとの資料から起こした${(total - 400).toLocaleString()}語です。`,
            "手で書いた400語のほうは、意味と例文をこちらで整えています。資料から起こしたほうは語数が多いぶん、表記のゆれや世代差がそのまま残っていることがあります。おかしいと思った語を見つけたら、みんなの方言辞書から指摘を書き残せます。",
            "収録は35方言に散らしてあるので、特定の地方だけが続けて出ることはありません。ただし語数は方言ごとに同じではないので、「毎日きっかり公平」という作りではありません。",
          ],
        },
        {
          h: "日付で決まるということ",
          body: [
            "その日の語は、日付から計算した番号で辞典の並びを引いています。サーバーが選んでいるわけでも、あなたに合わせて変えているわけでもありません。同じ日なら誰が開いても同じです。",
            `番号は1日ごとに辞典の中を大きく飛びながら進むので、同じ方言の語が2日続けて出ることはありません。${total.toLocaleString()}語が1回ずつ出てから最初に戻るので、一巡するまでに${total.toLocaleString()}日、およそ${(total / 365.2425).toFixed(1)}年かかります。辞典に語が足されると、その日から先の並びは組み直されます。`,
            `今日の1問も同じ仕組みで日付から決まります。出題元は方言検定のうち、出典を1語ずつ照合した${poolSize}問です。辞典の一般語は使いません。${poolSize}日で全問が1回ずつ出て、隣り合う日の方言は重なりません。`,
            "逆に言うと、更新は1日1回だけです。何度読み込んでも日付が変わるまでは同じ語のままなので、「引き直す」ことはできません。もっとたくさんの語を続けて読みたいときは、下の一覧を開いてください。",
            "端末の日付を見て計算しているので、日付をまたいだ瞬間ではなく、あなたの端末が次の日になった時点で切り替わります。",
          ],
        },
      ]}
      faq={[
        {
          q: "毎日何時に変わりますか？",
          a: "あなたの端末の日付が変わった時点です。サーバー側の決まった時刻に一斉更新しているのではないので、時差のある場所では切り替わるタイミングもずれます。",
        },
        {
          q: "この語、自分の地元でも使います。間違いですか？",
          a: "間違いではありません。方言は県境で切れないので、同じ語が隣接した地域にまたがることはよくあります。ここに書いてある地方は「辞典が収録している地域」で、その語を使うのがそこだけだという意味ではありません。",
        },
        {
          q: "読み上げの声が方言っぽくありません。",
          a: "ブラウザに入っている標準の日本語音声で読んでいるためです。方言の音声を録音して載せているわけではないので、抑揚は標準語のものになります。文字だけでは読み方が分からないときの補助として使ってください。",
        },
        {
          q: "過去の日の語をあとから見られますか？",
          a: "日付をさかのぼって表示する機能はありません。ただし出題元は全部が一覧に並んでいるので、見逃した語は一覧から方言で絞り込んで探せます。",
        },
        {
          q: "読み上げボタンを押しても音が出ません。",
          a: "端末が消音になっているか、ブラウザが音声合成に対応していない可能性があります。音声合成に対応していない環境ではボタンを押しても何も起きない作りなので、エラーは出ません。",
        },
      ]}
      related={[
        { href: "/dict", label: "📚 方言辞典で語を調べる" },
        { href: "/kurabe", label: "🔤 同じ意味を全国でくらべる" },
        { href: "/doko", label: "🗾 どこの言葉か当てる" },
        { href: "/shindan", label: "🔮 方言タイプ診断" },
      ]}
    />
  );
}

/**
 * 日替わりの1語を出すカード。`today` が確定してから描画されるので、
 * 「読み込み中」の分岐をこの中に閉じ込められる。
 *
 * 🔴 2026-09-14：以前はこの分岐が TodayPage の先頭にあり、
 * `if (!today) return <p>読み込み中…</p>` で **h1 も解説文もまとめて消えていた**。
 * サーバーが返すHTMLの可読テキストが **268字**（うち本文0字）だったのはこれが原因で、
 * 検索エンジンにも、JSが動く前の読者にも、このページは「読み込み中…」しか無かった。
 * ＝**書いてある文章と、読者に見えている文章は別物**。分岐の中に本文を置かないこと。
 */
function TodayHero({ today }: { today: TodayWord }) {
  const shareText = `【今日の方言】${today.dialect}「${today.word}」＝${today.meaning}。例:「${today.example}」 #方言ラボ`;
  const url = typeof window !== "undefined" ? `${window.location.origin}/today` : "";
  // Wordle型: 語も意味も伏せ字。文字数と地方だけ出して「何それ」と思わせる
  const shareBlockText = shareBlock([
    `今日の方言（${new Date().getMonth() + 1}/${new Date().getDate()}）`,
    `📖「${maskWord(today.word)}」（${charLen(today.word)}文字・${REGION_OF[today.dialect] ?? "日本"}のことば）意味わかる？`,
    `毎日ひとつ変わります #方言ラボ`,
  ]);

  return (
    <div className="card p-8 text-center space-y-4">
      <div className="text-sm text-sub">
        {new Date().toLocaleDateString("ja-JP", { month: "long", day: "numeric" })}の方言（{today.dialect}）
      </div>
      <div className="text-4xl font-bold font-display">{today.word}</div>
      <div className="text-lg text-sub">{today.meaning}</div>
      <div className="bg-paper border border-line rounded-xl p-4 text-left">
        <span className="text-sm text-sub block mb-1">例文</span>
        {today.example}
      </div>
      <div className="flex justify-center">
        <button onClick={() => speak(today.example)} className="btn-secondary text-sm">
          🔊 例文を読み上げる
        </button>
      </div>
      <ShareBar text={shareText} url={url} block={shareBlockText} compact />
    </div>
  );
}

const STREAK_KEY = "hogen_today_streak";

type StreakState = { day: number; streak: number; best: number };

/**
 * 連続来訪日数。端末の localStorage にだけ残る（サーバーへは送らない）。
 *
 * 🔴 ここで localStorage が読めない／書けないことは普通に起きる（プライベートウィンドウ・
 * サイトデータのブロック・サムネイル撮影時）。読み書きは全部 try/catch で包み、
 * 失敗したら「この面を出さない」だけにする＝日替わりの語そのものは必ず読める。
 *
 * 日付の切れ目は `epochDay()`（ローカル年月日をUTC0時として数えた通日）を使う。
 * 「今日の語」と同じ関数を使うので、語が変わった日に連続日数も進む。
 */
function readStreak(today: number): StreakState | null {
  let prev: StreakState | null = null;
  try {
    const raw = window.localStorage.getItem(STREAK_KEY);
    if (raw) {
      const o = JSON.parse(raw) as Partial<StreakState>;
      if (typeof o?.day === "number" && typeof o?.streak === "number") {
        prev = { day: o.day, streak: o.streak, best: typeof o.best === "number" ? o.best : o.streak };
      }
    }
  } catch {
    return null; // 読めない端末では記録しない（＝この面は出さない）
  }

  let next: StreakState;
  if (!prev) next = { day: today, streak: 1, best: 1 };
  else if (prev.day === today) next = prev;                                  // 同じ日に何度開いても増えない
  else if (prev.day === today - 1) next = { day: today, streak: prev.streak + 1, best: Math.max(prev.best, prev.streak + 1) };
  else if (prev.day > today) next = prev;                                    // 端末の日付が巻き戻った＝触らない
  else next = { day: today, streak: 1, best: prev.best };                    // 1日でも空いたら1に戻る

  try {
    window.localStorage.setItem(STREAK_KEY, JSON.stringify(next));
  } catch {
    /* 書けなくても表示はできる */
  }
  return next;
}

function StreakRow() {
  const [st, setSt] = useState<StreakState | null>(null);

  // localStorage は描画後にしか触れない（SSRとの不一致・サーバー実行を避ける）
  useEffect(() => setSt(readStreak(epochDay())), []);

  if (!st) return null;

  return (
    <div className="card p-4 text-center">
      <p className="font-bold">
        🔥 連続 {st.streak}日目
        {st.best > st.streak ? <span className="text-sm text-sub">（最長 {st.best}日）</span> : null}
      </p>
      <p className="text-sm text-sub mt-1">
        {st.streak === 1
          ? "今日から数えはじめました。明日もこの面を開くと2日目になります。"
          : "1日でも空くと1日目に戻ります。数えているのはこの端末のブラウザの中だけです。"}
      </p>
    </div>
  );
}


/**
 * 今日の1問（手書き4択）。H2 と説明文は問題の描画分岐の外に置く（2026-09-14 の「読み込み中」事故の教訓）。
 * 保存は端末の localStorage だけ。押した時点で判定＝start と complete は同時に送る（1日1回・保存で重複抑止）。
 */
function DailyQuestion() {
  const [q, setQ] = useState<DailyQ | null>(null);
  const [rec, setRec] = useState<{ picked: number; correct: boolean } | null>(null);
  const [streak, setStreak] = useState(1);

  useEffect(() => {
    const day = epochDay();
    const st = readStreak(day);
    const s = st?.streak ?? 1;
    setStreak(s);
    setQ(todayQuestion());
    const r = readDaily(day);
    if (r) setRec({ picked: r.picked, correct: r.correct });
    if (s >= 2 && markReturnSent(day)) track("daily_q_return", { streak: s });
  }, []);

  function pick(i: number) {
    if (!q || rec) return;
    const correct = i === q.answer;
    const saved = writeDaily({ day: epochDay(), picked: i, correct });
    setRec({ picked: i, correct });
    if (saved) {
      track("daily_q_start", { dialect: q.dialect });
      track("daily_q_complete", { correct: correct ? 1 : 0, streak });
    }
  }

  const url = typeof window !== "undefined" ? `${window.location.origin}/today` : "";
  const href = q ? dailyQuizHref(q.dialect) : null;

  return (
    <section className="card p-5 space-y-4" aria-labelledby="daily-q-h">
      <h2 id="daily-q-h" className="text-center text-xl font-bold">🎯 今日の1問</h2>
      <p className="text-center text-base text-sub">
        毎日ひとつ、方言の意味を4択で。答えると下に「今日の1語」が出ます。
      </p>
      {q ? (
        <>
          <p className="text-center text-base text-sub">{q.dialect}の言葉</p>
          <p className="text-center text-xl font-bold font-display">{q.q}</p>
          <div className="grid gap-3" role="group" aria-label="選択肢">
            {q.choices.map((c, i) => {
              const isAnswer = rec !== null && i === q.answer;
              const isPicked = rec !== null && i === rec.picked;
              return (
                <button
                  key={i}
                  type="button"
                  onClick={() => pick(i)}
                  aria-disabled={rec !== null}
                  className={`w-full min-h-[56px] rounded-xl border px-4 py-3 text-left text-base font-bold leading-snug ${
                    isAnswer ? "border-green-700 bg-green-50 text-ink" : isPicked ? "border-ink bg-paper text-ink" : "border-line bg-white text-ink"
                  } ${rec === null ? "hover:border-indigo active:scale-[0.99]" : "cursor-default"}`}
                >
                  {isAnswer ? "✅ " : isPicked ? "👉 " : ""}
                  {c}
                  {isPicked ? <span className="block text-base font-normal text-sub">あなたの答え</span> : null}
                </button>
              );
            })}
          </div>
          {rec ? (
            <div className="space-y-3" aria-live="polite">
              <p className="text-base font-bold text-center">
                {rec.correct
                  ? "🟩 辞典の収録と一致しました"
                  : `⬜ 辞典では「${q.word}」は「${q.choices[q.answer]}」として収録されています`}
              </p>
              <p className="text-base leading-relaxed">{q.explain}</p>
              {q.also.length > 0 ? (
                <p className="text-base text-sub">
                  ※ 辞典は同じ語を{q.also.join("・")}にも収録しています（{q.dialect}だけの言葉ではありません）。
                </p>
              ) : null}
              <ShareBar
                text={`【今日の1問】${q.dialect}の言葉、意味わかる？ #方言ラボ`}
                url={url}
                block={dailyShareBlock(q, rec.correct, streak)}
              />
              {href ? (
                <div className="flex justify-center">
                  <Link href={href} className="btn-secondary">
                    {q.dialect}検定で続ける →
                  </Link>
                </div>
              ) : null}
            </div>
          ) : null}
        </>
      ) : null}
    </section>
  );
}

function TodayPage() {
  const [today, setToday] = useState<TodayWord | null>(null);
  const [showAll, setShowAll] = useState(false);
  const [filter, setFilter] = useState("すべて");

  // 日付依存のためマウント後に確定（SSRとの不一致回避）
  useEffect(() => setToday(todayWord()), []);

  // 語の一覧は日付に依存しないので、`today` の確定を待たずに組み立てる
  const words = allWords();
  const dialects = ["すべて", ...Array.from(new Set(words.map((w) => w.dialect)))];
  const shown = filter === "すべて" ? words : words.filter((w) => w.dialect === filter);

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <ToolHero k="today" hideOnMobile alt="朝日と重なる山並みの切り絵風イラスト" />
      <h1 className="section-title text-center">📅 今日の方言</h1>

      <DailyQuestion />

      <h2 className="text-center text-xl font-bold">📖 今日の1語</h2>
      {today ? <TodayHero today={today} /> : <p className="text-center text-sub py-16">読み込み中…</p>}

      <StreakRow />

      <div className="flex items-center justify-between">
        <button onClick={() => setShowAll((s) => !s)} className="btn-ghost">
          {showAll ? "▲ 一覧を閉じる" : `▼ 方言ことば一覧（${words.length}語）`}
        </button>
        {showAll && (
          <select value={filter} onChange={(e) => setFilter(e.target.value)} className="select-base text-sm py-1.5">
            {dialects.map((d) => (
              <option key={d}>{d}</option>
            ))}
          </select>
        )}
      </div>

      {showAll && (
        <div className="grid gap-2">
          {shown.map((w, i) => (
            <div key={i} className="card p-4 flex items-baseline gap-3 flex-wrap">
              <span className="chip bg-indigo/10 text-indigo shrink-0">{w.dialect}</span>
              <span className="font-bold">{w.word}</span>
              <span className="text-sm text-sub">{w.meaning}</span>
              <button onClick={() => speak(w.example)} className="ml-auto text-sm shrink-0" title="例文を読み上げ">
                🔊
              </button>
            </div>
          ))}
        </div>
      )}
      <TodayIntro total={words.length} dialects={dialects.length - 1} poolSize={dailyPool().length} />
    </div>
  );
}

/**
 * 日付証跡（公開日・最終更新日）は、ツールの画面状態（読み込み中・出題中など）に関係なく
 * 必ず出す必要があるので、内部の分岐の外側で描画する。
 */
export default function Page() {
  return (
    <>
      <TodayPage />
      <PageDates route="/today" type="WebApplication" name="今日の方言 | 方言ラボ" />
    </>
  );
}
