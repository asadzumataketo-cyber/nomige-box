# のみゲーBOX iPhoneアプリ版

中身は1つ上のWeb版を写して使う。ゲームを直す時はWeb版の `app.js` などを直し、ここでは写し直すだけ。

ストア版には、お酒の言葉と絵を入れない(Web版はお酒ありのまま変えない)。
- `store/names.json`:アプリ名とゲーム名。**変えたら** `capacitor.config.json` と `ios/App/App/Info.plist` の名前もそろえ、`python3 tools/make-art.py` で絵を作り直す(ずれていたら試験が止める)
- `store/text.mjs`:言い換えの表と、残ってはいけない言葉。Web版の文を直して表と合わなくなると、作るのを止めて知らせる
- `store/img`:ストア版の絵(仮)。`store/privacy.html`:アプリの中のプライバシーの説明
- Web版とは別の部屋になる(お酒ありの画面が届かないように)。アプリどうしでだけ遊べる

- `npm ci` → `npm test`(組み立ての試験)→ `npm run sync`(中身を作ってiPhone用のプロジェクトへ入れる)。Node 24以上
- Macがなくても、`claude/app-` で始まる枝に入れると GitHub の Mac が組み立て、シミュレータで動かして画面を撮る(`.github/workflows/iphone-check.yml`)。App Storeへは何も送らない
- アプリだけの違いは `tools/build-www.mjs` と `src/native.js` に置く:文字の同梱、外とつながる先を中継サーバーだけに限る設定、振動と共有

## 仮のまま(App Storeに出す前に決める)
- アプリの番号 `com.example.nomigebox`(`capacitor.config.json` と Xcode のプロジェクト)。一度出すと変えられない
- ゲーム名(`store/names.json`。アプリ名は「ヨルゲーBOX」に決定。商標は1月2日にJ-PlatPatで読みの似た登録を見た。専門家の確認はまだ)
- アイコンとロゴ、ゲームの絵の名前の帯(`tools/make-art.py` で作った仮の絵)
- 暗号の届け出の答え(`ITSAppUsesNonExemptEncryption`)は、持ち主が答える物なので入れていない
