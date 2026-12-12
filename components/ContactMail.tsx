"use client";

import { COPY_FAIL_MS, COPY_OK_MS, useCopy } from "@/lib/clipboard";

const ADDR = "contact@mainichi-lab.com";
const SUBJECT = "%E3%80%90%E6%96%B9%E8%A8%80%E3%83%A9%E3%83%9C%E3%80%91%E3%81%8A%E5%95%8F%E3%81%84%E5%90%88%E3%82%8F%E3%81%9B";

/**
 * お問い合わせの主操作（J1508・K86）。
 * 小さな下線リンクだけだった窓口を、親指で押せる主ボタンにする（Notion・@cosme の問い合わせは「ボタン1つ」）。
 * メールアプリが無い端末のために、アドレスのコピーを必ず添える。コピーの結果はトースト（K83）でも出す。
 */
export default function ContactMail() {
  const { status, copy } = useCopy();
  return (
    <div className="space-y-2">
      <a
        href={`mailto:${ADDR}?subject=${SUBJECT}`}
        className="btn-primary w-full min-h-[48px] inline-flex items-center justify-center"
      >
        ✉️ メールで問い合わせる
      </a>
      <div className="flex items-center gap-2">
        <span className="min-w-0 flex-1 whitespace-nowrap select-all font-bold text-primary-text">{ADDR}</span>
        <button
          type="button"
          onClick={() => copy(ADDR)}
          className="btn-secondary shrink-0 min-h-[48px] min-w-[72px] px-3 text-sm font-bold"
        >
          {status === "ok" ? "✓ 完了" : status === "fail" ? "失敗" : "コピー"}
        </button>
      </div>
      {status !== "idle" && (
        <div
          key={status}
          aria-hidden="true"
          className="toast"
          style={{ ["--toast-ms" as string]: `${status === "ok" ? COPY_OK_MS : COPY_FAIL_MS}ms` }}
        >
          {status === "ok" ? "✓ メールアドレスをコピーしました" : "コピーできませんでした。アドレスを長押しして選んでください"}
        </div>
      )}
      <p aria-live="polite" className="sr-only">
        {status === "ok" ? "メールアドレスをコピーしました" : status === "fail" ? "コピーできませんでした" : ""}
      </p>
    </div>
  );
}
