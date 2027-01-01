# のみゲーBOX iPhoneアプリ版

中身は1つ上のWeb版を写して使う。ゲームを直す時はWeb版の `app.js` などを直し、ここでは写し直すだけ。

ストア版には、お酒の言葉と絵を入れない(Web版はお酒ありのまま変えない)。
- `store/names.json`:アプリ名とゲーム名。**変えたら** `capacitor.config.json` と `ios/App/App/Info.plist` の名前もそろえ、`python3 tools/make-art.py` で絵を作り直す(ずれていたら試験が止める)
- `store/text.mjs`:言い換えの表と、残ってはいけない言葉。Web版の文を直して表と合わなくなると、作るのを止めて知らせる
- `store/img`:ストア版の絵(仮)。`store/privacy.html`:アプリの中のプライバシーの説明
- `store/packs.js`:お題パックの中身と、売り方の設定(無料で作れるお題の数など)。本体は `src/topics.js`、支払いは `ios/App/App/PackStore.swift`(StoreKit 2、買い切りだけ。外の会社の部品は使わない)。**値段はApp Storeに登録した物を読んで出す**ので、ここには書かない
- Web版とは別の部屋になる(お酒ありの画面が届かないように)。アプリどうしでだけ遊べる

- `npm ci` → `npm test`(組み立ての試験)→ `npm run sync`(中身を作ってiPhone用のプロジェクトへ入れる)。Node 24以上
- Macがなくても、`claude/app-` で始まる枝に入れると GitHub の Mac が組み立て、シミュレータで動かして画面を撮る(`.github/workflows/iphone-check.yml`)。App Storeへは何も送らない
- アプリだけの違いは `tools/build-www.mjs` と `src/native.js` に置く:文字の同梱、外とつながる先を中継サーバーだけに限る設定、振動と共有

## お題パック
- ゲームに出るお題は、ホストの端末が選ぶ。参加した人は持っているパックの名前だけを送るので、部屋の誰か1人が持っていれば全員で遊べる
- 商品の番号は `pack.koi` `pack.ao` `pack.moshimo` `pack.all3`(非消耗型)。App Store Connect には、持ち主の確認のあとで同じ番号を登録する
- 売り方(1月2日に決定):3つに分けて各300円、3つセット700円。無料で作れる自分のお題は10個、パックを1つでも持っていれば200個
- 試験:画面の側は `npm test`、支払いの側は `ios/App/AppTests`(Appleの試験用のお店。GitHubのMacで、買う・承認待ち・返金を動かす。お金は動かない)

## 仮のまま(App Storeに出す前に決める)
- お題パックの中身の置き場所(今は公開のリポジトリにある)
- アプリの番号 `com.example.nomigebox`(`capacitor.config.json` と Xcode のプロジェクト)。一度出すと変えられない
- ゲーム名(`store/names.json`。アプリ名は「ヨルゲーBOX」に決定。商標は1月2日にJ-PlatPatで読みの似た登録を見た。専門家の確認はまだ)
- アイコンとロゴ、ゲームの絵の名前の帯(`tools/make-art.py` で作った仮の絵)
- 暗号の届け出の答え(`ITSAppUsesNonExemptEncryption`)は、持ち主が答える物なので入れていない
