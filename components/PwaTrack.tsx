"use client";

import { useEffect } from "react";
import { track } from "@/lib/ga";

// PWA のインストール導線の計測（J2225）。UI は出さない（ブラウザ標準の導線のまま）。
// pwa_install_prompt＝インストール可能と判定された（beforeinstallprompt）／pwa_install_accept＝実際に入れた（appinstalled）。
// 送るのは固定名のイベントだけ（個人情報なし）。gtag 未ロード（同意前など）は黙って捨てる。
export default function PwaTrack() {
  useEffect(() => {
    const onPrompt = () => track("pwa_install_prompt");
    const onInstalled = () => track("pwa_install_accept");
    window.addEventListener("beforeinstallprompt", onPrompt);
    window.addEventListener("appinstalled", onInstalled);
    return () => {
      window.removeEventListener("beforeinstallprompt", onPrompt);
      window.removeEventListener("appinstalled", onInstalled);
    };
  }, []);
  return null;
}
