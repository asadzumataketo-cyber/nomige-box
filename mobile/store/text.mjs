// ストア版だけの言い換え。Web版のファイルは変えず、アプリを作る時にここの表で置きかえる。
// ・[元の文, 新しい文, 何か所あるはずか]。数が合わなければ、作るのを止めて知らせる(Web版を直した時の見落としを防ぐ)
// ・お酒に関わる物は、隠すのではなく、アプリの中に1つも入れない。最後に check() で残りが無いかを調べる
import { readFileSync } from 'node:fs';
export const N = JSON.parse(readFileSync(new URL('./names.json', import.meta.url), 'utf8'));

const APP = [
  // ---- 部屋:お酒ありのWeb版とは別の部屋にする(Web版のホストの画面が、アプリに出てこないように)
  ["const PFX='nomige-v3-';", "const PFX='party-v1-';", 1],
  // 招待はリンクとQRをやめ、合言葉だけを送る(リンクの先がお酒ありのWeb版になるため)
  ["const WEB_URL='https://asadzumataketo-cyber.github.io/nomige-box/';", "const WEB_URL='';", 1],
  [`<p class="muted">QRを読むか、招待を送ってね</p></div><div class="qr">\${qrSvg(url)}</div></div><div class="row"><button class="g" data-l="share" data-url="\${esc(url)}">招待を送る</button><button class="g" data-copy="\${esc(url)}">URLをコピー</button></div>`,
   `<p class="muted">全員がこのアプリで同じ合言葉を入れると集まれます</p></div></div><div class="row"><button class="g" data-l="share">招待を送る</button><button class="g" data-copy="\${esc(code)}">合言葉をコピー</button></div>`, 1],
  ["share(b){const url=b.url;if(navigator.share)navigator.share({title:'のみゲーBOX',text:'合言葉「'+code+'」で入ってね',url}).catch(()=>{});else navigator.clipboard?.writeText(url).then(()=>toast('URLをコピーした'),()=>toast('コピーできませんでした'))}",
   `share(){const t='${N.app}で遊ぼう。合言葉「'+code+'」で入ってね';if(navigator.share)navigator.share({title:'${N.app}',text:t}).catch(()=>{});else navigator.clipboard?.writeText(t).then(()=>toast('コピーした'),()=>toast('コピーできませんでした'))}`, 1],
  ['最初に入った人がホスト(進行役)。QRコードや招待URLからでも入れます。', '最初に入った人がホスト(進行役)。', 1],
  // ---- 名前
  ['alt="のみゲーBOX"', `alt="${N.app}"`, 1],
  ["name:'サンレンタン'", `name:'${N.san}'`, 1], ["name:'ito'", `name:'${N.ito}'`, 1], ["name:'インサイダー'", `name:'${N.ins}'`, 1], ["name:'ウェーブレングス'", `name:'${N.wave}'`, 1], [`name:"KING'S CUP"`, `name:'${N.kc}'`, 1],
  ["'サンレンタン']", "'パーフェクト']", 1], ["'サンレンプク']", "'3つ当たり']", 1], ["'ニレンタン']", "'ワンツー']", 1], ["'プクプク']", "'2つ当たり']", 1], ["'タン'];", "'1位当たり'];", 1],
  ['サンレンタンが出たので', 'パーフェクトが出たので', 1],
  ['答えを知るインサイダーが紛れてる', `「${N.ins}」が1人紛れてる`, 1], ['インサイダー', N.ins, null], ['庶民', '探偵', null],
  ["'キングスカップ'", `'${N.kc}'`, 1], ['<option>キングスカップ</option>', `<option>${N.kc}</option>`, 1],
  // ---- 年齢の質問と、飲む量をなくす
  [/const gate=\(\)=>show\(`.*?`\);\n/, '', 1], ['if(me.adult==null)return gate();', '', 1],
  [/ adult\(b\)\{[^\n]*\n regate\(\)\{[^\n]*\n/, '', 1], ['<p class="note">年齢の設定は<button class="g mini" data-l="regate">変更</button></p>', '', 1],
  ["adult:ls.get('nm-adult')", 'adult:true', 1], ['const drinkFor=id=>!!(pl(id)&&pl(id).adult);', 'const drinkFor=()=>true;', 1],
  ["const penText=id=>drinkFor(id)?`${H.sips}口飲む`:'20歳未満・未確認なのでセーフ';", "const penText=()=>'アウト';", 1],
  ["${p.age==='adult'?'20歳以上':p.age==='minor'?'20歳未満':'年齢未確認'}", '', 1], ['(この端末・)', '(この端末)', 1],
  [/<p class="muted">その人の年齢を聞いて、.*?未確認<\/button><\/div>/, `<button class="g" data-a="addLocal" data-v="1" \${H.players.length>=10?'disabled':''}>追加</button>`, 1],
  // ---- 「飲む人」を「アウトの人」に
  [",['all','全員']];", '];', 1], ["H.scope=H.scope||'lose'", "H.scope=SCOPES.some(s=>s[0]===H.scope)?H.scope:'lose'", 1],
  ['<h2>勝ち負けと飲む人</h2>', '<h2>勝ち負けとアウト</h2>', 1], ['<li>飲む人の範囲はホストが選ぶ:負けた人/一番負けた人だけ/勝った人以外/勝った人が指名/全員</li><li>選ばれた人が飲む(1口か2口)。20歳未満・年齢未確認の人は飲まずにセーフ</li><li>勝ち・負け・飲んだ回数は', '<li>だれがアウトになるかはホストが選ぶ:負けた人/一番負けた人だけ/勝った人以外/勝った人が指名</li><li>勝ち・負け・アウトの回数は', 1],
  ['<th class="n">飲</th>', '<th class="n">OUT</th>', 2], ['が飲む(${H.sips}口)</p>', 'がアウト</p>', 1], ['<b>誰が飲む？</b>', '<b>だれがアウト？</b>', 1],
  [/\n <b>飲む量<\/b>.*?一気はなし<\/p><\/div>`;/, '</div>`;', 1],
  ["drink:'飲め！'", "drink:'アウト！'", 1], ['、飲む人を指名！', '、アウトの人を指名！', 1], ['が飲む人を指名中…', 'がアウトの人を指名中…', 1], ["'飲む人を指名しよう'", "'アウトの人を指名しよう'", 1],
  ['<b>飲む人</b>', '<b>アウトの人</b>', 2], ['${nm(x.id)}:${H.sips}口</p>', '${nm(x.id)}</p>', 1], ['は20歳未満・未確認なのでセーフ</p>`:\'\'}</div>`:(r.pick', 'はセーフ</p>`:\'\'}</div>`:(r.pick', 1],
  // ---- カードのゲーム:ミッションの決まりを最初に選び、「グイ」の決まりは「アウト」の決まりにする
  ['いつでもパスOK(飲酒は求めない)', 'いつでもパスOK', 1], ["ls.get('nm-kc-mode')||'house'", "ls.get('nm-kc-mode')||'classic'", 1],
  [/const KC_MODES=\{house:\[.*?\],(classic:.*?)\};/, "const KC_MODES={$1,house:['アウトルール','ミッションなし。当てはまる人がアウトになるだけ(ジョーカー入り54枚)']};", 1],
  ['引いた人以外がグイ', '引いた人以外がアウト', 1], ['指名された人がグイ', '指名された人がアウト', 1], ["'引いた人がグイ'", "'引いた人がアウト'", 1], ["'男子がグイ'", "'全員がアウト'", 2], ["allMen:'男子'", "allMen:'全員'", 1], [",al,'男子')", ",al,'全員')", 1],
  ['引いた人の左右がグイ', '引いた人の左右がアウト', 1], ['遅い人がグイ', '遅い人がアウト', 1], ['(負けた人がグイ)', '(負けた人がアウト)', 1], ['4枚目を引いた人がショットをグイ', '4枚目を引いた人の負け', 1],
  ["'ショットをグイ！'", "'最後にもう1回アウト！'", 1], ["const kcDrinkT=amt=>amt==='shot2'?'ショット2杯':amt==='shot'?'ショット':`${H.sips}口`;", "const kcDrinkT=amt=>amt==='shot2'?'2回ぶん':'';", 1],
  ["${kcDrinkT(amt)}グイ！`,c:'グイ'", "${kcDrinkT(amt)}アウト！`,c:'アウト'", 1], ['<p class="kc-mc">グイ${', '<p class="kc-mc">アウト${', 1],
  ['は20歳未満・未確認なのでセーフ(ソフトドリンクでも可)</p>', 'はセーフ</p>', 1], ['data-v="mdone">飲んだ！</button>', 'data-v="mdone">OK</button>', 1], ['グイ中…', '確認中…', 1], ["'ナイスグイ！'", "'アウト！'", 1],
  ['<p class="kc-note">飲むのは自分のペースで。一気・無理はなし</p>', '', 1], ['<p>グイする人を指名</p>', '<p>アウトにする人を指名</p>', 1], ['どちらかがグイの時は2人でグイ', 'どちらかがアウトの時は2人ともアウト', 1],
  ['引いた人がショット2杯', '引いた人はアウト2回ぶん', null], ['ジョーカーでショット2杯', 'ジョーカーはアウト2回ぶん', 1],
  [/<p class="muted">グイ=部屋の設定の量.*?<\/p>/, '<p class="muted">パスもOK</p>', 1], ['飲酒は自由。どのミッションもパスOK。危険なこと・一気飲みはなし', 'どのミッションもパスOK。危ないことはなし', 1],
  ['<p class="muted">20歳未満・未確認なのでソフトドリンクでOK</p>', '', 1], ["'飲んだ！':'やった！'", "'OK':'やった！'", 1],
  ["'ハイボール'];", "'クリームソーダ'];", 1],
  // ---- お題パックと、自分たちのお題(本体は src/topics.js)。ゲームのほうには入口だけを足す
  ['pickTopic(SAN)', "window.YG.pick('san',SAN)", 1], ['pickTopic(ITO)', "window.YG.pick('ito',ITO)", 1], ['pickTopic(WORDS)', "window.YG.pick('ins',WORDS)", 1], ['pickTopic(WAVE)', "window.YG.pick('wave',WAVE)", 1],
  ['const startHost=(c,resume,offline)=>{', `Object.assign(L,window.YG.init({esc,ls,toast,plug,games:GAMES,openSheet(h){openSheet(h)},get H(){return H},get mode(){return mode},bc(){bc()},send(m){if(conn&&conn.open)conn.send(m)}}));
const startHost=(c,resume,offline)=>{`, 1],
  // 参加する人は、持っているパックの名前をホストに知らせる。部屋の1人が持っていれば、みんなで遊べる
  ["name:me.name,adult:me.adult===true});setTimeout", "name:me.name,adult:me.adult===true,packs:window.YG.own()});setTimeout", 1],
  ["if(!known)pl(id).tok=tok;", "if(!known)pl(id).tok=tok;pl(id).packs=window.YG.clean(d.packs);", 1],
  [" else if(d.t==='act'&&cn.pid&&", " else if(d.t==='packs'&&cn.pid&&conns.get(cn.pid)===cn&&pl(cn.pid)){pl(cn.pid).packs=window.YG.clean(d.packs);bc()}\n else if(d.t==='act'&&cn.pid&&", 1],
  ['<p>${SCOPES.find(s=>s[0]===H.scope)[1]}がアウト</p></div>${scores(pid)}`;', '<p>${SCOPES.find(s=>s[0]===H.scope)[1]}がアウト</p></div>${scores(pid)}${window.YG.card(false)}`;', 1],
  ['\n ${rules}${scores(pid)}${local}', '\n ${window.YG.card(true)}${rules}${scores(pid)}${local}', 1],
  ['<button class="g" data-l="solo">1台で遊ぶ</button></div>', '<button class="g" data-l="solo">1台で遊ぶ</button></div>\n<button class="g" data-l="tp">お題パック・自分たちのお題</button>', 1],
];
const DATA = [
  ["{q:'飲み会で一番うれしい瞬間は？',o:['乾杯の一杯目','料理が全部うまい','気になる人が隣','先輩のおごり','二次会が決まる','終電を気にしなくていい','締めのラーメン']}", "{q:'みんなで集まって一番うれしい瞬間は？',o:['全員がそろう','料理が全部うまい','気になる人が隣','先輩のおごり','次の予定が決まる','時間を気にしなくていい','帰りのラーメン']}", 1],
  ['居酒屋で最初に頼むのは？', 'みんなでご飯、最初に頼むのは？', 1], ['飲み会の二次会で行きたいのは？', 'ご飯のあとに行きたいのは？', 1], ["'もう1軒居酒屋'", "'カフェ'", 1],
  ['飲み会で言われて嬉しい一言', '友達に言われて嬉しい一言', 1], ["'二日酔い','合コン'", "'夏休み','文化祭'", 1], ["['飲み会で嫌われる','飲み会で好かれる']", "['遊びの場で嫌われる','遊びの場で好かれる']", 1],
  ['宅飲みの準備で', 'お泊まり会の準備で', 1],
];
const KC = [
  ['今日の飲み会を紹介', '今日の集まりを紹介', 1], ['スローモーションで乾杯の動き', 'スローモーションでゴールテープを切る動き', 1], ["'居酒屋のメニュー'", "'ファミレスのメニュー'", 1], ["'カクテルの名前'", "'スープの種類'", 1],
  ['左手でしか乾杯できない', '左手でしかカードを触れない', 1], ['乾杯のとき全員と目を合わせる', '自分の番は全員と目を合わせる', 1], ['グラスを置くとき', 'コップを置くとき', 1], ['「乾杯の音頭」を全力でとって締める', '「一本締め」を全力でとって締める', 1],
];
// 3Dのカップの中:琥珀色の飲み物に見えないよう、青く光るエネルギーにする
const KC3D = [["/* のみゲーBOX KING'S CUP 3D。", '/* ', 1], ['{color:3810054,emissive:16755251,emissiveIntensity:.05,roughness:.3}', '{color:1061470,emissive:3847167,emissiveIntensity:.35,roughness:.3}', 1]];
const CHIN3D = [['/* のみゲーBOX チンチロ3D。', '/* チンチロ3D。', 1]];
const HTML = [['のみゲーBOX', N.app, null], [/。サンレンタン・ito.*?など。/, '。', 1]];

const apply = (src, table, file) => {
  for (const [from, to, want] of table) {
    const re = from instanceof RegExp ? new RegExp(from.source, 's' + (want === 1 && !from.flags.includes('g') ? 'g' : '')) : null;
    const n = re ? [...src.matchAll(re)].length : src.split(from).length - 1;
    if (want === null ? n < 1 : n !== want) throw new Error(`${file}: 「${String(from).slice(0, 60)}」が ${n} か所(${want ?? '1以上'} のはず)。Web版が変わったので store/text.mjs を直す`);
    src = re ? src.replace(re, (...m) => to.replace('$1', m[1] ?? '')) : src.split(from).join(to);
  }
  return src;
};
// 行まるごとの // コメントと、CSSのコメントは、アプリには入れない
const noLine = s => s.split('\n').filter(l => !/^\s*\/\//.test(l)).join('\n'), noBlock = s => s.replace(/\/\*[\s\S]*?\*\//g, '');
export const STORE = {
  'app.js': s => apply(noLine(s).replace(/^\/\* (?:=+|---)[\s\S]*?\*\/$/gm, ''), APP, 'app.js'),
  'data.js': s => apply(noLine(s), DATA, 'data.js'), 'kcdata.js': s => apply(noLine(s), KC, 'kcdata.js'),
  'kc3d/kc3d.js': s => apply(s, KC3D, 'kc3d.js'), 'chin3d/chin3d.js': s => apply(s, CHIN3D, 'chin3d.js'), 'index.html': s => apply(s, HTML, 'index.html'), 'style.css': noBlock,
};
// アプリのどこにもあってはいけない言葉。お酒の物と、他社の商品の名前
export const BAN = /nomige-box|飲(?!み物|食店)|呑|酒|グイ|ショット|乾杯|居酒屋|二日酔|酔|ビール|ワイン(?!レッド)|カクテル|ハイボール|サワー|焼酎|ウイスキ|合コン|20歳|未成年|のみゲー|サンレンタン|サンレンプク|ニレンタン|プクプク|インサイダー|ウェーブレングス|キングスカップ|KING'S CUP|(?<![A-Za-z])ito(?![A-Za-z:.='"`(\-])/;
export const check = (file, s) => { const m = s.match(new RegExp(BAN.source, 'g')); if (m) { const i = s.search(BAN); throw new Error(`${file} に使わない言葉が残っている: ${[...new Set(m)].join('、')} …${s.slice(Math.max(0, i - 40), i + 50)}…`); } };
