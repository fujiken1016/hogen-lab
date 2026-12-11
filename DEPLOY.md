# hogen-app 本番デプロイ手順（2026-12-11 固定・J1356 で成功した手順）

対象＝hogen.mainichi-lab.com（Cloudflare Workers・名前 `hogen-lab`・OpenNext）。

## 鉄則
- **iCloud 配下の本体（`~/Desktop/claude/副業/hogen-app`）でビルド・デプロイしない／`git worktree add` を使わない**（mmap deadlock・下記）。
- 作業は **`~/work/` の新規 clone** で行う。本体の未コミット物には触らない。
- `npx` 禁止（`node_modules/.bin/` を直接呼ぶ）。`git add -A` 禁止（パス指定）。

## 手順
```
cd ~/work && git clone https://github.com/fujiken1016/hogen-lab.git hogen-<job>
cd hogen-<job> && git log --oneline | head -3          # origin/main 最新か確認
# 変更を入れてコミット・push（git add はパス指定）
cp -Rc ~/work/hogen-j1356/node_modules ./node_modules   # APFS clone copy（高速）。無ければ npm ci
cp ~/work/hogen-j1356/.env.local ./.env.local           # 値は会話に出さない
rm -rf .open-next .next
node_modules/.bin/opennextjs-cloudflare build           # prebuild で lib/page_dates.json 等が再生成される
node_modules/.bin/wrangler deploy                       # 成功すると Version ID が出る
```
- 判定中の凍結面（/translate/kyoto・kansai ほか EXPERIMENTS.md 記載の対照面）は編集しない。`[slug]` 共通ファイルを触ると凍結面にも反映される点に注意。
- デプロイ前に `git fetch && git log HEAD..origin/main` で main が進んでいないか確認。

## 反映確認（curl）
```
curl -sL -o /dev/null -w '%{http_code}\n' https://hogen.mainichi-lab.com/                 # 200
curl -sL -o /dev/null -w '%{http_code}\n' https://hogen.mainichi-lab.com/sitemap.xml      # 200
curl -sL https://hogen.mainichi-lab.com/sitemap.xml | grep -c '<loc>'                      # 新記事を含む件数
curl -sL https://hogen.mainichi-lab.com/blog/<新slug>/ -o /dev/null -w '%{http_code}\n'   # 200
# 公開物チェック：本名・前職アフィID・衝突マーカー(<<<<<<< / >>>>>>>)が0件か（検査語は台帳 fujiken_pointed_out.md／privacy_public_scan.py を参照）
python3 ~/Desktop/claude/tools/privacy_public_scan.py --ng
```

## mmap 失敗の再現条件と回避
- 症状：`git worktree add` が `mmap failed: Resource deadlock avoided`。
- 条件：iCloud Drive 配下（Desktop）のリポジトリで、`.git`/pack が iCloud 退避（dataless）状態、または未コミット88件＋巨大 node_modules/.next がある本体から worktree を作ろうとしたとき（2026-12-11 07:02・09:03 の回で再現）。
- 回避：`~/work/`（iCloud 外）に新規 clone → `cp -Rc` で node_modules → build → wrangler deploy。
