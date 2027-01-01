# のみゲーBOX iPhoneアプリ版

中身は1つ上のWeb版をそのまま写して使う。ゲームを直す時はWeb版の `app.js` などを直し、ここでは写し直すだけ。

- `npm ci` → `npm test`(組み立ての試験)→ `npm run sync`(中身を作ってiPhone用のプロジェクトへ入れる)。Node 24以上
- Macがなくても、`claude/app-` で始まる枝に入れると GitHub の Mac が組み立て、シミュレータで動かして画面を撮る(`.github/workflows/iphone-check.yml`)。App Storeへは何も送らない
- アプリだけの違いは `tools/build-www.mjs` と `src/native.js` に置く:文字の同梱、外とつながる先を中継サーバーだけに限る設定、振動と共有

## 仮のまま(App Storeに出す前に決める)
- アプリの番号 `com.example.nomigebox`(`capacitor.config.json` と Xcode のプロジェクト)。一度出すと変えられない
- アプリ名と、本家の名前のままのゲーム名
- アイコン(512pxの絵を引き伸ばした物。1024pxの元の絵に差し替える)
- 暗号の届け出の答え(`ITSAppUsesNonExemptEncryption`)は、持ち主が答える物なので入れていない
