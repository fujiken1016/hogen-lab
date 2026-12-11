# hogen-app 実験台帳（/translate title 実験）

> 新しい実験は末尾に足す。判定は「定義 → 実績 → 結論 → 次の測定日」の順で書く。

## E1. 「変換・翻訳」を title 先頭側に足す実験（2026-10-02）— 判定済み 2026-10-23（J07）

### 定義
- 何を変えたか＝`lib/translate_synonym.ts`＋`app/translate/[slug]/page.tsx`（commit `851ba2e`・2026-10-02 08:25 PDT＝10/03 00:25 JST）。title 先頭を「変換」→「変換・翻訳」に。
- 実験面（5）＝tosa / hakata / hiroshima / okinawa（沖縄方言）/ nagoya。根拠＝9/1〜9/28 に「◯◯弁 翻訳」が実在しクリック0（博多97・広島71・土佐26・沖縄24・名古屋21 表示）。
- 対照＝同期間に何も変えていない `/translate/<slug>` 29面（kagoshima は 10/23 に別実験で title 変更のため除外。ただし測定窓 10/03〜10/20 では未変更）。
- 判定基準（commit に未記載だったため判定時に置いた・事前登録ではない）：①実験5面の合算 CTR が対照より相対で改善 ②「翻訳」クエリの表示・クリックが増える。**両方満たせば採用**。
- 計画上の判定日＝11/02（commit）／10/19（推奨台帳）。実施は 10/23。

### 実績（Search Console・hogen.mainichi-lab.com・ウェブ・観測 2026-10-23）
窓＝**同じ18日**。前＝2026-09-15〜10-02 ／ 後＝2026-10-03〜10-20（GSC最新データ日）。

| 面 | 前 クリック/表示/CTR/順位 | 後 クリック/表示/CTR/順位 |
|---|---|---|
| tosa | 45/2,052/2.19%/7.0 | 26/1,797/1.45%/7.2 |
| hakata | 19/1,862/1.02%/8.3 | 26/1,671/1.56%/7.3 |
| hiroshima | 7/316/2.22%/11.1 | 4/347/1.15%/10.7 |
| okinawa | 8/675/1.19%/10.0 | 12/914/1.31%/9.3 |
| nagoya | 1/263/0.38%/8.7 | 12/923/1.30%/7.9 |
| **実験5面 合算** | **80/5,168/1.55%/8.20** | **80/5,652/1.42%/7.90** |
| 対照29面 合算 | 399/9,268/4.31%/7.29 | 467/13,828/3.38%/7.19 |

- 実験：クリック±0%・表示+9%・CTR −0.13pt・順位 −0.3（改善）。対照：クリック+17%・表示+49%・CTR −0.93pt（表示が増えて薄まった）。
- 「翻訳」クエリ（実験5面の方言名＋翻訳／翻訳機。クエリ表は匿名化で欠けるため**表示されたクエリのみ**）：前 **表示314・クリック2**（博多196・土佐47・広島42・名古屋28・沖縄1）→ 後 **表示102・クリック1**（土佐56・名古屋38・沖縄5・博多3・広島0）。**博多の翻訳表示が196→3に消え、広島は0**。順位は土佐 6.5〜6.8→7.0〜7.4、名古屋 8.4〜9.1→7.7〜7.9 で大差なし。
- 取得失敗：クエリ別の匿名化分（表に出ない低頻度クエリ）。ページ別・クエリ別とも「表の行」だけで、全クエリ総和は取れていない。

### 結論＝**撤回（不採用・他の面へ広げない）**
- 判定基準①：CTR は実験が絶対値で −0.13pt、対照が −0.93pt。相対では実験が良く見えるが、**クリックは実験+0%・対照+17%**、差の原因は表示数の増減（対照は表示+49%）で、title の効果とは読めない。
- 判定基準②：「翻訳」クエリのクリックは 2→1、表示は 314→102 で**増えていない（むしろ減少）**。
- 注意：サンプルが小さい（翻訳クエリのクリックは前後とも1〜2）。「害が出た」ではなく **「効果が検出できなかった」**。title の反映ラグ（再クロール数日）を含む。
- 運用：**この title だけを戻す単独の本番反映はしない**（権限システムが止める＋価値が小さい）。次に hakata/tosa の title を触る回（下の E2 手順）で「変換・翻訳」を外し、「博多弁変換」「土佐弁変換」の連続語＋ツールを先頭にして一緒に直す。

### 他の面へ広げる手順（採用ではなく、効く可能性が高い方への切替）
1. 「翻訳」追加は広げない。広げる価値があるのは 10/23 の鹿児島弁と同型（検索語の連続語を title 先頭）。
2. 11/10 の鹿児島弁判定（`流入診断_2026-10-23.md` §5）で CTR が上がり順位が±1以内なら、hakata（「博多弁変換」連続語・381表示が最大クエリ）→ tosa（「土佐弁 変換」194表示）の順に `lib/translate_title_override.ts` に slug を足す。
3. その際 hakata/tosa/hiroshima/okinawa/nagoya は `translate_synonym.ts` の `SYNONYM_DEMAND` から外す（title の「変換・翻訳」を戻す）。1回の deploy にまとめる。
4. 🔴 本番反映（`npx wrangler deploy`）は権限システムが止める＝本人の承認が要る。

### 次の測定日
- **2026-11-10**：同じ5面を 10/27〜11/09（後）で再測。前＝上の 9/15〜10/2 を使い回す。鹿児島弁の判定と同日に回す。「翻訳」クエリ表示が 102→増加に転じていなければ、撤回を確定して step 3 を実行。
- 対照に kagoshima は混ぜない（10/23 変更）。

## E2. tosa / hakata の title を「◯◯弁変換ツール」連続語に（J08・2026-10-23 commit・**本番反映 2026-10-28（J140）**）

- 何を変えたか＝`lib/translate_title_override.ts` に tosa / hakata を追加（鹿児島弁と同じ型）。E1 の「変換・翻訳」名乗りは外れる（TITLE_OVERRIDE が優先）。
  - tosa：「土佐弁変換ツール｜標準語⇄土佐弁（高知弁）を双方向に変換（高知県）| 方言ラボ」（別名「高知弁」は未実測なので先頭の連続語にせずカッコで残す）
  - hakata：「博多弁変換・福岡弁変換ツール｜標準語⇄博多弁を双方向に変換（福岡県）| 方言ラボ」
- 場所＝worktree `/Users/fujiken/Desktop/claude/副業/hogen-wt-j08`（branch `hogen-j08-tosa-hakata`・1 commit・push/deploy なし）。
- 検証：`next build` 成功。ビルド前後で translate 35面の title/description を比較し、変わったのは tosa・hakata の2面のみ（okinawa/hiroshima/nagoya/kumamoto/kagoshima ほか33面は不変）。
- 🔴 E1 の手順3との差分：手順3は hiroshima/okinawa/nagoya も `SYNONYM_DEMAND` から外すとしていたが、**対照面のため今回は触っていない**（鹿児島弁の判定 2026-11-10 まで）。`SYNONYM_DEMAND` の tosa/hakata も未編集（TITLE_OVERRIDE が先に効くので title には無影響）。
- 🔴 **E2 本番反映日＝2026-10-28**（J140・Version `b67d061c-8140-4774-a524-72037e90bc53`・直前 `1b4c6ab5`。`hogen-wt-j140` branch `hogen-j140-e2-deploy`＝J110 の 5016067 の上に f956cc4 を cherry-pick）。curl 突合（2026-10-28・12 URL）：tosa/hakata の title・og:title・description だけが変わり（本文文字数 tosa 4612→4605・hakata 4508→4502）、okinawa/hiroshima/nagoya/kumamoto/kagoshima・/translate・akita ほか10 URL は title・og・description・canonical・本文文字数・HTTP とも差分0。それ以前（〜10/27）の本番は旧「変換・翻訳」のままで、台帳の『10/26 反映済み』は誤り。
- **測定の起点を引き直し**：反映 D+4＝11/01 から14日 vs 直前14日。判定ジョブ J109 の not_before＝**2026-11-11**（反映の14日後）。窓が14日に満たない場合は日数を明記する。
- （旧）測定日＝2026-11-10 以降（反映日 D+4日から14日 vs 直前14日。tosa=表示1,316/CTR1.5%、hakata=表示1,069/CTR1.7%＝10/07〜10/20）。順位が±1動いたら CTR を単独で効果と言わない。対照＝okinawa・hiroshima・nagoya・kumamoto。

## E3. 人気ランキングブロック（J110・2026-10-27 本番デプロイ・J139）

- 何を変えたか＝`/translate` に15件のランキング（ツール直下）、`/translate/<slug>` に上位6件の抜粋（番号なし）。データ＝`lib/translate_popular.json`（2026年9月 9/1〜9/28・取得日 2026-10-02）。commit `5016067`（branch `hogen-j110-popular`・main 6e59644 起点）。デプロイ＝worktree `副業/hogen-wt-j110` から build→`wrangler deploy`、Version ID `1b4c6ab5-9da7-4c76-8745-6bfa8d7e9770`（直前は `f7d0c014-8d49-4a4f-ad0d-a2c9ac2577f2`・ロールバック先）。
- 🔴 実験の保護：E1/E2 の対照4面（okinawa/hiroshima/nagoya/kumamoto）・実験3面（tosa/hakata/kagoshima）の本文にはブロックを出さず、ブロック側のリンクもこの7面へ出さない。デプロイ前後の curl 突合（title・og:title・canonical・script 除く本文文字数・HTTP）は7面とも完全一致。
- 🔴 発見：本番の tosa/hakata の title は **旧「変換・翻訳」のまま**（f956cc4＝E2 は未デプロイ）。kagoshima だけ新 title。E2 を反映する日付を決めるまで、J110 のデプロイは E2 の面に触れていない。
- 効果判定日＝**2026-11-30**（/translate と個別ページ（実験・対照を除く28面）の表示・クリック・内部回遊を、GA4/GSC で前後比較）。

## J613 の変更記録（2026-11-23・E3 への影響メモ）

- 何を変えたか＝記事4本（nagasaki-reibun-bunmatsu／okayama-bizen-bitchu-mimasaka／mie-ise-ben-chigai／fukushima-kowai-tsukareta）を追加し、`lib/tool_reads.ts` の DIALECT_SPECIFIC に長崎弁・岡山弁・伊勢弁・福島弁の読みもの枠を足した。既存6本（tottemo／hogen-henkan-kawaranai／onaji-kotoba／chousi-ni-noru／tohoku-kansai-hakata／kyushu）に新記事への文脈リンクを追加。commit は main へ push 済み、デプロイ Version ID `d9c5cd9a-6930-4dfd-b32f-5471478cfc55`（直前の Version は `wrangler deployments list` で確認）。
- ⚠️ E3（効果判定日 2026-11-30・実験/対照の7面を除く28面）の比較対象のうち、/translate/nagasaki・okayama・ise・fukushima の4面に読みもの枠のリンクが1本増えた。判定でこの4面の増減を見るときは、記事リンクの追加（11/23〜）を別要因として分けて読むこと。E1/E2 の7面には触れていない。

## J629 の変更記録（2026-11-23・E3 への影響メモ）

- 何を変えたか＝記事4本（kobe-ben-osaka-chigai／kyoto-kotoba-dosu-haru／hokkaido-ben-touhoku-hokuriku／iyo-ben-zonamoshi）を追加し、`lib/tool_reads.ts` の DIALECT_SPECIFIC に神戸弁・京都弁・伊予弁・北海道弁（差し替え）の読みもの枠を足した（北海道弁は SPECIFIC_SECOND で ainugo-chimei を2本目に維持）。既存7記事（hogen-keigo-chiiki・tohoku-kansai-hakata・jan-shin-hogen・tottemo-hogen-henkan・arigatou-zenkoku・ainugo-chimei・kawaii-hogen-ranking）に新記事への文脈リンクを足した。個別OGP4枚。デプロイ＝Version ID f0ba98dc-3ac3-4148-9602-f2575cd5acda。
- ⚠️ E3（判定日 2026-11-30）の比較対象のうち /translate/kobe・kyoto・hokkaido・iyo の4面は読みもの枠のリンクが増減した。判定で見るときは記事リンクの追加（11/23〜）の影響として分けて読む。E1/E2 の7面（okinawa/hiroshima/nagoya/kumamoto/tosa/hakata/kagoshima）は触れていない。
