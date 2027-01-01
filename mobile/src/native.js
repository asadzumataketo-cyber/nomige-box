// アプリ版だけの調整。ゲーム本体(app.js)の前に読む。ブラウザで開いた時は何もしない
(function () {
  'use strict';
  var C = window.Capacitor;
  if (!C || !C.isNativePlatform || !C.isNativePlatform()) return;
  document.documentElement.classList.add('native');
  // iPhoneのWeb画面には navigator.vibrate がないので、同じ呼び方で端末の振動を動かす(KING'S CUP の3D画面などが使う)
  if (!navigator.vibrate) {
    var H = null;
    navigator.vibrate = function (p) {
      try {
        H = H || C.registerPlugin('Haptics');
        var long = Math.max.apply(null, [].concat(p || 0));
        if (long > 0) H.impact({ style: long >= 60 ? 'HEAVY' : 'LIGHT' }).catch(function () {});
      } catch (e) {}
      return true;
    };
  }
  // 「招待を送る」。端末の画面に共有がない時だけ、アプリの部品で出す
  if (!navigator.share) {
    var S = null;
    navigator.share = function (o) { S = S || C.registerPlugin('Share'); return S.share({ title: o.title, text: o.text, url: o.url }); };
  }
})();
