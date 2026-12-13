# のみゲーBOX

飲み会用ゲームアプリ(1〜10人、各自のスマホでリアルタイム)。合言葉で部屋を作って遊ぶ。

遊ぶ: https://asadzumataketo-cyber.github.io/nomige-box/

## チンチロ3D(`chin3d/`)

チンチロ画面でだけ読み込む3D物理版。three.js 0.187.0(MIT)+ Rapier 0.21.0(Apache-2.0)をローカル同梱し、外部CDNは使わない。ライセンスは `chin3d/LICENSES.txt`。

- 出目はこれまでどおりホストが決める。端末側は、対称な立方体の当たり判定で事前に物理計算し、止まった姿勢に合う立方体の対称回転を選んで、最初からその面配置のサイコロとして再生する(途中で目を差し替えない)
- WebGLが使えない・読み込み失敗・演出オフ/視差効果を減らす設定の時は、従来のCSS版で最後まで遊べる
- ソースは `chin3d/src/`。変更したら `npm install && npm run build` で `chin3d/chin3d.js` を作り直し、`sw.js` の VERSION を上げる
- テスト:`npm test`(役判定216通り・物理表示と確定の目の一致)、`tests/e2e_*.py`(Playwright)

## NPC潜伏戦(`npc3d/`)
居酒屋のNPCにまぎれて、ほかのプレイヤーをつかまえるリアルタイム対戦(1〜10人、ボット練習あり、60秒)。NPC潜伏戦の画面でだけ読み込む。three.js のみ(物理エンジンなし)。
- ゲームの中身(`npc3d/src/sim.js`)はホスト端末だけで動かし、全員の位置を約12回/秒で配る。ゲストは操作を送り、自分の動きは先に計算して見せる(予測)。通信は今までの中継(Supabase Realtime)のまま、データベースには書かない。
- 得点などの数字は `sim.js` の `SCORE` / `RULE` にまとめてある(ここを変えるだけで調整できる)。
- テスト:`node tests/npc-sim.mjs`(ゲームの中身)、`tests/e2e_npc_play.py`(1台で通し)、`tests/e2e_npc_net.py`(本物の中継で複数台)、`tests/e2e_rt_probe.py`(位置同期の負荷)。
- ビルド:`npm run build`(`npc3d/npc3d.js` ができる)。
