// ストア版だけの機能:お題パックと、自分たちのお題。data.js と packs.js のあと、app.js の前に読む。
// ・お題を選ぶのはホストの端末だけ。参加した人は、自分の持っているパックの名前だけをホストに知らせる
//   → 部屋の誰か1人が持っていれば、その部屋の全員で遊べる
// ・支払いは iPhone の部品 PackStore(ios/App/App/PackStore.swift)にまかせ、ここでは金額もカードも扱わない
// ・自分たちのお題は、この端末の中だけに保存する
(function () {
  'use strict';
  var PACKS = window.YG_PACKS, SHOP = window.YG_SHOP, api = null, prices = {}, loaded = false, busy = '';
  // ゲームごとの「1問」の形。fields は入力らん [見出し, 例, 文字数]
  var KINDS = {
    san: { fields: [['お題', '休みの日の朝にすることは？', 40]].concat([1, 2, 3, 4, 5, 6, 7].map(function (n) { return ['選択肢' + n, n === 1 ? '二度寝' : '', 18]; })), make: function (v) { return { q: v[0], o: v.slice(1) }; }, distinct: 1 },
    ito: { fields: [['お題', 'もらってうれしい物', 30], ['1の側', 'うれしくない', 14], ['100の側', '泣くほどうれしい', 14]], make: function (v) { return { t: v[0], lo: v[1], hi: v[2] }; } },
    ins: { fields: [['お題の言葉', '自転車', 14]], make: function (v) { return v[0]; } },
    wave: { fields: [['左の言葉', '朝っぽい', 14], ['右の言葉', '夜っぽい', 14]], make: function (v) { return [v[0], v[1]]; }, distinct: 0 },
  };
  var GIDS = Object.keys(KINDS), PKEY = { san: 'san', ito: 'ito', ins: 'words', wave: 'wave' };
  var packOf = function (id) { return PACKS.find(function (p) { return p.id === id; }); };
  var clean = function (ids) { return PACKS.map(function (p) { return p.id; }).filter(function (id) { return Array.isArray(ids) && ids.indexOf(id) >= 0; }); };
  // 買った商品の番号 → 使えるパック
  var fromProducts = function (pr) { return PACKS.filter(function (p) { return pr.indexOf(p.product) >= 0 || pr.indexOf(SHOP.bundle.product) >= 0; }).map(function (p) { return p.id; }); };
  var own = function () { return clean(api.ls.get('yg-own')); };
  var room = function () { // 部屋で使えるパック {id: 持っている人の名前}(自分の物は '')
    var r = {}, H = api.H;
    if (H && api.mode === 'host') H.players.forEach(function (p) { if (p.on) clean(p.packs).forEach(function (id) { if (r[id] == null) r[id] = p.name; }); });
    own().forEach(function (id) { r[id] = ''; });
    return r;
  };
  var norm = function (s, n) { return String(s == null ? '' : s).replace(/[\u0000-\u001f\u007f\u200b-\u200f\u2028-\u202e\u2066-\u2069]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, n); };
  var mine = function () { // 保存してある自分のお題。形のおかしい物は捨てる
    var m = api.ls.get('yg-mine') || {}, out = {};
    GIDS.forEach(function (g) { out[g] = (Array.isArray(m[g]) ? m[g] : []).filter(function (v) { return Array.isArray(v) && v.length === KINDS[g].fields.length && v.every(function (x) { return typeof x === 'string' && x; }); }); });
    return out;
  };
  var total = function (m) { return GIDS.reduce(function (n, g) { return n + m[g].length; }, 0); };
  var cap = function () { return own().length ? SHOP.paidMine : SHOP.freeMine; };
  var off = function () { var o = api.ls.get('yg-off'); return Array.isArray(o) ? o : []; }; // 使わないお題(std・mine・パックの名前)
  var isOn = function (k) { return off().indexOf(k) < 0; };

  // ---- お題をえらぶ:使う束ごとに山札を作り、全部の束が一巡するまで同じお題は出さない
  var decks = {}, lastKey = {};
  var shuffle = function (a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; };
  var sources = function (g, std) {
    var s = [], r = room(), m = mine()[g];
    if (isOn('std')) s.push(['std', std]);
    if (isOn('mine') && m.length) s.push(['mine', m.map(KINDS[g].make)]);
    PACKS.forEach(function (p) { if (r[p.id] != null && isOn(p.id)) s.push([p.id, p[PKEY[g]].map(function (x) { return Array.isArray(x) ? KINDS[g].make(x) : x; })]); });
    return s.length ? s : [['std', std]];
  };
  var pick = function (g, std) {
    var src = sources(g, std), seen = decks[g] || (decks[g] = {}), key = function (x) { return JSON.stringify(x); };
    var left = function () { return src.map(function (s) { return shuffle(s[1].filter(function (x) { return !seen[key(x)]; })); }).filter(function (a) { return a.length; }); };
    var a = left();
    if (!a.length) { src.forEach(function (s) { s[1].forEach(function (x) { delete seen[key(x)]; }); }); a = left(); if (a.reduce(function (n, x) { return n + x.length; }, 0) > 1) a = a.map(function (l) { return l.filter(function (x) { return key(x) !== lastKey[g]; }); }).filter(function (l) { return l.length; }); }
    // 数の少ない束(自分のお題やパック)が、ふつうのお題にうもれないようにする
    var w = a.map(function (l) { return Math.min(l.length, 15); }), n = Math.random() * w.reduce(function (x, y) { return x + y; }, 0), i = 0;
    while (i < w.length - 1 && (n -= w[i]) >= 0) i++;
    var x = a[i][0]; seen[key(x)] = 1; lastKey[g] = key(x); return x;
  };

  // ---- 支払い。iPhoneの外(試験のブラウザなど)では、買うボタンは押せない
  var store = function () { return window.YG_TEST_STORE || api.plug('PackStore'); };
  var gname = function (g) { return api.games.find(function (x) { return x.id === g; }).name; };
  var setOwned = function (products) {
    var was = own().join(), now = fromProducts(Array.isArray(products) ? products : []);
    api.ls.set('yg-own', now);
    if (now.join() === was) return;
    if (api.mode === 'host') api.bc(); else if (api.mode) api.send({ t: 'packs', packs: now });
    if (view) redraw();
  };
  var boot = function () {
    var s = store(); if (!s) return;
    try { s.addListener('owned', function (e) { setOwned(e.products); }); } catch (e) {}
    s.owned().then(function (r) { setOwned(r.products); }).catch(function () {});
  };
  var loadPrices = function () {
    var s = store(); if (!s || loaded) return;
    s.products({ ids: PACKS.map(function (p) { return p.product; }).concat(SHOP.bundle.product) }).then(function (r) { (r.products || []).forEach(function (p) { prices[p.id] = p.price; }); loaded = (r.products || []).length > 0; }).catch(function () {}).then(function () { if (view) redraw(); });
  };
  var buyBtn = function (product, label) {
    var e = api.esc, pr = prices[product];
    return '<button data-l="tpBuy" data-v="' + e(product) + '"' + (pr && !busy ? '' : ' disabled') + '>' + (busy === product ? '確認中…' : pr ? e(label) + ' ' + e(pr) : e(label) + '(いまは買えません)') + '</button>';
  };

  // ---- 画面(下から出る小窓)
  var view = null, tab = 'san', edit = -1, draft = {};
  var sheet = function () { return document.querySelector('#modal .sheet'); };
  var draw = function (html, keep) { var s = sheet(), y = keep && s ? s.scrollTop : 0; api.openSheet('<div class="tp">' + html + '</div>'); s = sheet(); if (s) { if (keep) s.style.animation = 'none'; s.scrollTop = y; s.tabIndex = -1; if (!keep) s.focus({ preventScroll: true }); } };
  var redraw = function () { var m = document.querySelector('#modal'); if (!m || m.hidden || !m.querySelector('.tp')) { view = null; return; } if (view === 'mine') keepDraft(); VIEWS[view.split(':')[0]](view.split(':')[1], true); };
  var counts = function (p) { return GIDS.map(function (g) { return api.esc(gname(g)) + ' ' + p[PKEY[g]].length; }).join('・'); };
  var row = function (o) { return '<button class="g tp-row ' + (o.on ? 'on' : '') + '" data-l="' + o.l + '" data-v="' + api.esc(o.v || '') + '"' + (o.l === 'tpUse' ? ' aria-pressed="' + !!o.on + '"' : '') + '><span><b>' + o.t + '</b><small>' + o.s + '</small></span><em>' + o.r + '</em></button>'; };
  var VIEWS = {
    top: function (_, keep) {
      view = 'top'; if (!keep) loadPrices(); var r = room(), m = mine(), n = total(m), o = own(), e = api.esc;
      var use = function (k, t, s) { return row({ l: 'tpUse', v: k, on: isOn(k), t: t, s: s, r: isOn(k) ? '使う' : '使わない' }); };
      var have = PACKS.filter(function (p) { return r[p.id] != null; }), rest = PACKS.filter(function (p) { return r[p.id] == null; }), notMine = PACKS.filter(function (p) { return o.indexOf(p.id) < 0; });
      draw('<h2 id="sheetTitle">お題</h2><p class="muted">あなたがホストの時に出るお題</p>'
        + use('std', 'ふつうのお題', '最初から入っている') + (n ? use('mine', '自分たちのお題', n + '個') : '')
        + have.map(function (p) { return use(p.id, e(p.name), r[p.id] ? e(r[p.id]) + 'のパック' : e(p.lead)); }).join('')
        + '<button class="g" data-l="tpMine">' + (n ? '自分たちのお題を足す・直す' : '自分たちのお題を作る') + '(' + n + '/' + cap() + ')</button>'
        + (rest.length || notMine.length === PACKS.length ? '<h3>お題パック</h3><p class="muted">部屋の1人が持っていれば、みんなで遊べる</p>' : '')
        + rest.map(function (p) { return row({ l: 'tpPack', v: p.id, t: e(p.name), s: e(p.lead), r: prices[p.product] ? e(prices[p.product]) : '見る' }); }).join('')
        + (notMine.length === PACKS.length ? buyBtn(SHOP.bundle.product, SHOP.bundle.name) : '')
        + '<div class="row"><button class="g mini" data-l="tpRestore">購入を復元</button><button class="g mini" data-l="tpCode">コードを使う</button></div><button class="g" data-l="mclose">閉じる</button>', keep);
    },
    pack: function (id, keep) {
      var p = packOf(id), e = api.esc; if (!p) return VIEWS.top(); view = 'pack:' + id; if (!keep) loadPrices(); var has = own().indexOf(id) >= 0;
      draw('<h2 id="sheetTitle">' + e(p.name) + '</h2><p>' + e(p.lead) + '</p><p class="muted">' + counts(p) + '</p>'
        + '<div class="tp-see"><b>中身の見本</b><p><small>' + e(gname('san')) + '</small>' + e(p.san[0][0]) + '</p><p><small>' + e(gname('ito')) + '</small>' + e(p['ito'][0][0]) + '</p><p><small>' + e(gname('wave')) + '</small>' + e(p.wave[0].join(' ↔ ')) + '</p></div>'
        + (has ? '<p><b>持っています</b></p>' : buyBtn(p.product, '買う') + '<p class="muted">1回だけの支払い。部屋の1人が持っていれば、みんなで遊べる</p>')
        + '<button class="g" data-l="tp">戻る</button>', keep);
    },
    mine: function (_, keep) {
      view = 'mine'; var m = mine(), n = total(m), e = api.esc, k = KINDS[tab], list = m[tab], full = n >= cap() && edit < 0, d = draft[tab] || [];
      draw('<h2 id="sheetTitle">自分たちのお題</h2><p class="muted">' + n + '/' + cap() + '個。この端末に保存され、自分がホストの時に出る</p>'
        + '<div class="tp-tabs">' + GIDS.map(function (g) { return '<button class="g mini ' + (g === tab ? 'on' : '') + '" data-l="tpTab" data-v="' + g + '">' + e(gname(g)) + ' ' + m[g].length + '</button>'; }).join('') + '</div>'
        + (full ? '<p><b>いっぱいです。</b>' + (own().length ? '使わないお題を消すと足せます' : 'お題パックを1つ買うと、' + SHOP.paidMine + '個まで作れます') + '</p>'
          : '<div class="tp-form">' + k.fields.map(function (f, i) { return '<label>' + e(f[0]) + '<input type="text" data-tp="' + i + '" maxlength="' + f[2] + '" placeholder="' + (f[1] ? '例:' + e(f[1]) : '') + '" value="' + e(d[i] || '') + '" autocomplete="off" enterkeyhint="' + (i < k.fields.length - 1 ? 'next' : 'done') + '"></label>'; }).join('')
          + '<button data-l="tpAdd">' + (edit >= 0 ? '直して保存' : '保存する') + '</button>' + (edit >= 0 ? '<button class="g" data-l="tpTab" data-v="' + tab + '">やめる</button>' : '') + '</div>')
        + (list.length ? '<ul class="tp-list">' + list.map(function (v, i) { return '<li><span>' + e(tab === 'wave' ? v.join(' ↔ ') : v[0]) + '</span><button class="g mini" data-l="tpEdit" data-v="' + i + '">直す</button><button class="g mini" data-l="tpDel" data-v="' + i + '" data-confirm="「' + e(v[0]) + '」を消しますか？">消す</button></li>'; }).join('') + '</ul>' : '<p class="muted">' + e(gname(tab)) + 'のお題は、まだありません</p>')
        + '<button class="g" data-l="tp">戻る</button>', keep);
    },
  };
  var inputs = function () { return [].slice.call(document.querySelectorAll('#modal [data-tp]')); };
  var keepDraft = function () { var i = inputs(); if (i.length) draft[tab] = i.map(function (x) { return x.value; }); };
  var actions = {
    tp: function () { edit = -1; VIEWS.top(); },
    tpPack: function (b) { VIEWS.pack(b.v); },
    tpMine: function () { edit = -1; VIEWS.mine(); },
    tpTab: function (b) { if (GIDS.indexOf(b.v) < 0) return; if (edit >= 0) draft[tab] = []; else keepDraft(); edit = -1; tab = b.v; VIEWS.mine(null, true); },
    tpUse: function (b) {
      var o = off(), i = o.indexOf(b.v), r = room(), all = ['std'].concat(total(mine()) ? ['mine'] : [], Object.keys(r));
      if (i >= 0) o.splice(i, 1); else { if (all.filter(isOn).length < 2) { api.toast('1つは使ってね'); return; } o.push(b.v); }
      api.ls.set('yg-off', o); if (api.mode === 'host') api.bc(); VIEWS.top(null, true);
    },
    tpAdd: function () {
      keepDraft(); var k = KINDS[tab], v = (draft[tab] || []).map(function (x, i) { return norm(x, k.fields[i][2]); }), m = mine(), miss = k.fields.findIndex(function (_, i) { return !v[i]; });
      if (miss >= 0) { api.toast('「' + k.fields[miss][0] + '」を入れてね'); var el = inputs()[miss]; if (el) el.focus(); return; }
      if (k.distinct != null && new Set(v.slice(k.distinct)).size !== v.length - k.distinct) { api.toast('同じ言葉が入っています'); return; }
      if (m[tab].some(function (x, i) { return i !== edit && x.join('\n') === v.join('\n'); })) { api.toast('同じお題がもうあります'); return; }
      if (edit >= 0 && m[tab][edit]) m[tab][edit] = v; else { if (total(m) >= cap()) { VIEWS.mine(null, true); return; } m[tab].unshift(v); }
      api.ls.set('yg-mine', m); var ok = total(mine()) === total(m); if (!ok) { api.toast('保存できませんでした'); return; }
      draft[tab] = []; edit = -1; api.toast('保存した'); if (api.mode === 'host') api.bc(); VIEWS.mine(null, true); var f = inputs()[0]; if (f) f.focus({ preventScroll: true });
    },
    tpEdit: function (b) { var v = mine()[tab][+b.v]; if (!v) return; edit = +b.v; draft[tab] = v.slice(); VIEWS.mine(); },
    tpDel: function (b) { var m = mine(); if (!m[tab][+b.v]) return; m[tab].splice(+b.v, 1); api.ls.set('yg-mine', m); edit = -1; if (api.mode === 'host') api.bc(); VIEWS.mine(); },
    tpBuy: function (b) {
      var s = store(); if (!s || busy || !prices[b.v]) return; busy = b.v; redraw();
      s.buy({ id: b.v }).then(function (r) { busy = ''; if (r.products) setOwned(r.products); if (r.state === 'bought') { api.toast('お題が増えた！'); VIEWS.top(); } else if (r.state === 'pending') api.toast('承認を待っています。承認されると使えます'); }, function () { api.toast('買えませんでした。時間をおいて試してね'); }).then(function () { busy = ''; redraw(); });
    },
    tpRestore: function () { var s = store(); if (!s || busy) { if (!s) api.toast('iPhoneのアプリで使えます'); return; } busy = 'restore'; s.restore().then(function (r) { setOwned(r.products); api.toast(own().length ? '復元した' : '復元できる購入はありません'); }, function () { api.toast('復元できませんでした'); }).then(function () { busy = ''; redraw(); }); },
    tpCode: function () { var s = store(); if (!s) { api.toast('iPhoneのアプリで使えます'); return; } s.redeem().catch(function () { api.toast('コードの画面を開けませんでした'); }); },
  };
  // 入力中の「次へ」は次のらんへ、最後のらんでは保存
  document.addEventListener('keydown', function (ev) { if (ev.key !== 'Enter' || ev.isComposing || !ev.target.matches || !ev.target.matches('#modal [data-tp]')) return; ev.preventDefault(); ev.stopImmediatePropagation(); var a = inputs(), i = a.indexOf(ev.target); if (i < a.length - 1) a[i + 1].focus(); else actions.tpAdd(); });

  window.YG = {
    init: function (a) { api = a; boot(); return actions; },
    pick: pick, own: function () { return own(); }, clean: clean,
    // ゲームを選ぶ画面に出す1枚。ホストには今のお題、参加した人には見るためのボタンだけ
    card: function (host) {
      if (!host) return '<button class="g" data-l="tp">お題パック・自分たちのお題</button>';
      var r = room(), on = [isOn('std') ? 'ふつう' : ''].concat(isOn('mine') && total(mine()) ? '自分たち' : '', PACKS.filter(function (p) { return r[p.id] != null && isOn(p.id); }).map(function (p) { return p.name.replace('パック', ''); })).filter(Boolean);
      return '<div class="card"><b>お題</b><p>' + api.esc(on.join('・') || 'ふつう') + '</p><button class="g" data-l="tp">お題を選ぶ・作る</button></div>';
    },
  };
})();
