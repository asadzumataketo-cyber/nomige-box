# のみゲーBOX

飲み会用ゲームアプリ(1〜10人、各自のスマホでリアルタイム)。合言葉で部屋を作って遊ぶ。

遊ぶ: https://asadzumataketo-cyber.github.io/nomige-box/

## チンチロ3D(`chin3d/`)

チンチロ画面でだけ読み込む3D物理版。three.js 0.187.0(MIT)+ Rapier 0.21.0(Apache-2.0)をローカル同梱し、外部CDNは使わない。ライセンスは `chin3d/LICENSES.txt`。

- 出目はこれまでどおりホストが決める。端末側は、対称な立方体の当たり判定で事前に物理計算し、止まった姿勢に合う立方体の対称回転を選んで、最初からその面配置のサイコロとして再生する(途中で目を差し替えない)
- WebGLが使えない・読み込み失敗・演出オフ/視差効果を減らす設定の時は、従来のCSS版で最後まで遊べる
- ソースは `chin3d/src/`。変更したら `npm install && npm run build` で `chin3d/chin3d.js` を作り直し、`sw.js` の VERSION を上げる
- テスト:`npm test`(役判定216通り・物理表示と確定の目の一致)、`tests/e2e_*.py`(Playwright)
