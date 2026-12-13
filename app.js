// のみゲーBOX 本体
// 仕組み:ホストの端末がゲームの状態を全部持ち、プレイヤーごとの画面(HTML)を作って各スマホへ送る。
// ゲストは届いた画面を表示し、ボタン操作だけをホストへ送り返す(PeerJS / WebRTC)。
// 1台モードでは、ホスト端末に「ローカル席」を作り、スマホを渡しながら遊ぶ。
// 勝ち負け:各ゲームは「勝った人・負けた人・一番負けた人」を出し、ホストが決めた範囲の人が飲む(罰を受ける)。
{
const {SAN,ITO,WORDS,WAVE,SOFT}=window.NOMIGE_DATA;
const PROTO=5;
const WEB_URL='https://asadzumataketo-cyber.github.io/nomige-box/';
const GAMES=[
 {id:'san',c:'ベスト3を読め',name:'サンレンタン',min:2,d:'出題者の1〜3位を、順番まで当てる',
  rules:['出題者(順番に交代)はお題の7択から自分の1〜3位を選ぶ','他の人は「この人ならこう選ぶ」と1〜3位を予想','順番まで全部当てたら6点、3つ当てて順番違いは4点、1・2位が順番どおりは3点、2つ当たりは2点、1位だけ当たりは1点','一番点が高い人が勝ち、一番低い人が負け。全員2点未満なら「伝わってない」で出題者も負け']},
 {id:'ito',c:'数字を例えて並べ',name:'ito',min:2,d:'数字を言わずに表現して、小さい順に並ぶ(協力)',
  rules:['全員に1〜100の数字がこっそり配られる','テーマに沿って、数字の大きさを例えで伝える(例:テーマ「強そうな動物」で「ライオン」なら大きめ)','数字そのものは言っちゃダメ','話しながら自分の位置を↑↓で動かし、全員そろったら答え合わせ','全員正しければ全員の勝ち。ズレた人が負け']},
 {id:'ins',c:'裏切り者をさがせ',name:'インサイダー',min:4,d:'質問で答えを当てつつ、答えを知る裏切り者を探す',
  rules:['ホストが質問時間(2〜5分)とマスター(おまかせか指名)を決める','マスター・インサイダー・庶民の役職が配られる。マスターは公開','お題を知っているのはマスターとインサイダーだけ','マスター以外がはい・いいえで答えられる質問をして、時間内にお題を当てる','当たったら話し合い(質問にかかった時間に応じて30〜90秒)、インサイダーだと思う人に1回だけ投票','インサイダーが1人で最多票ならインサイダーの負け。逃げ切ったらインサイダーの勝ち。時間切れは全員負け']},
 {id:'wave',c:'ヒントで針を合わせろ',name:'ウェーブレングス',min:2,d:'ヒント1つでメーター上の位置を当てる',
  rules:['ヒント役(順番に交代)だけが、メーター上の正解の位置を見られる','ヒント役は位置を表す言葉を1つ送る(例:「冷たい〜熱い」の右寄りなら「ラーメン」)','他の人はスライダーで位置を予想','一番近い人が勝ち、一番遠い人が負け。誰も近づけなかったらヒント役も負け']},
 {id:'hl',c:'上か下か、外したら脱落',name:'ハイ&ロー',min:1,d:'全員同じカードで上か下か。最後まで残った人の勝ち',
  rules:['全員が同じカードを見て、次のカードが上か下かを選ぶ','外したら脱落。同じ数字ならセーフ','残っている全員が外したら、その回はやり直し','最後の1人が勝ち。最初に脱落した人が一番負け','1人で遊ぶときは5連続で当てたら勝ち']},
 {id:'chin',c:'サイコロ三つで勝負',name:'チンチロ',min:2,d:'全員同時にサイコロ。強い役が勝ち',
  rules:['各自サイコロ3つをお椀に投げ入れる。目なしなら自分で振り直し、最大3回','強さ:ピンゾロ(1・1・1)>ゾロ目>シゴロ(4・5・6)>目(2つそろって残りの数)>目なし>ヒフミ(1・2・3)','一番強い人が勝ち、一番弱い人が負け']},
 {id:'mem',c:'8枚からペアを探せ',name:'4種類神経衰弱',min:2,d:'1〜4が2枚ずつ、8枚のカードから同じ数字を見つけよう',
  rules:['1〜4が2枚ずつ、合計8枚のカードを裏向きに並べる','順番にカードを2枚めくる。同じ数字なら1ペア獲得してもう一度自分の番','違う数字なら少し待って裏に戻し、次の人へ交代','4ペアを取り終えたら終了。獲得ペア数が最多の人が勝ち、最少の人が負け。同点は同順位']},
 {id:'kc',c:'4枚目のキングで決着',name:"KING'S CUP",min:2,d:'52枚から好きなカードを引いて効果を発動。4枚目のキングで最終チャレンジ',
  rules:['52枚のトランプが黄金のカップのまわりに並ぶ。順番に好きなカードを1枚引く','A:ウェーブ 2:指名 3:自分 4:グラウンド 5:親指マスター 6:チームバトル 7:ヘブン 8:運命共同体 9:しりとり 10:山手線 J:ルールメーカー Q:質問マスター','ミッションはモノマネ・早口言葉・ジェスチャー・質問など。いつでもパスOK(飲酒は求めない)','キングが出るたびにカップにエネルギーがたまり、4枚目を引いた人が最終チャレンジ。そこで終了','CHAOSはランダムイベント付き、CUSTOMはA〜Qの効果を自分で決められる(この端末に保存)']},
 {id:'rr',c:'引き金を引け',name:'ロシアンルーレット',min:1,d:'6発中1発が当たり。順番に引き金を引く',
  rules:['6発のうち1発だけが当たり。順番に引き金を引いていく','当たった人が負け。それ以外の全員が勝ち']},
 {id:'npc',c:'NPCに紛れて探せ',name:'NPC潜伏戦',min:1,d:'居酒屋のNPCにまぎれて、ほかのプレイヤーを見つける60秒',
  rules:['全員が居酒屋の「NPCと同じ見た目の人」になる。NPCも同じ動きでうろうろしている','左のスティックで歩く。右の「つかまえる」で、目の前の人をつかまえる','プレイヤーをつかまえたら+100点。NPCをつかまえたら-50点で、しばらく固まる(まわりにバレる)','乾杯タイムに「乾杯」ボタンでNPCに合わせたら+50点。最後までつかまらなければ+30点','「走る」は速いけどNPCは走らないので目立つ。「乾杯／座る」で近くの席に座ってやり過ごせる','つかまったら3秒後に別の場所から復帰。60秒で終了。一番点が高い人が勝ち、一番低い人が負け','1人でもボットと練習できる(練習は勝ち負けに入らない)']}
];
const SCOPES=[['lose','負けた人'],['worst','一番負けた人だけ'],['notwin','勝った人以外'],['pick','勝った人が指名'],['all','全員']];

/* ================= ユーティリティ ================= */
const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const rnd=n=>Math.floor(Math.random()*n);
const pick=a=>a[rnd(a.length)];
// お題は山札方式。同一セッション中は一巡するまで重複させず、次の周の最初も直前と重複させない。
const topicDecks=new WeakMap();
const pickTopic=a=>{let d=topicDecks.get(a);if(!d||!d.left.length){const last=d?.last;const left=shuffle(a);if(left.length>1&&left[left.length-1]===last){[left[0],left[left.length-1]]=[left[left.length-1],left[0]]}d={left,last};topicDecks.set(a,d)}d.last=d.left.pop();return d.last};
const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=rnd(i+1);[a[i],a[j]]=[a[j],a[i]]}return a};
const range=n=>[...Array(n).keys()];
const uniq=a=>[...new Set(a)];
const fmt=s=>{s=Math.max(0,Math.ceil(s));return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')};
const CARD=c=>['A','2','3','4','5','6','7','8','9','10','J','Q','K'][c-1];
const SUIT=['♠','♥','♦','♣'];
// トランプの表面(四隅の数字とマーク・中央の大きな数字)。s が無いときは数字だけのカード
const face=(r,s)=>`<span class="pcf${s==='♥'||s==='♦'?' red':''}${s?'':' nosuit'}"><i class="pc-i">${r}${s?'<br>'+s:''}</i><b>${r}</b>${s?`<em>${s}</em>`:''}<i class="pc-i br">${r}${s?'<br>'+s:''}</i></span>`;
const hlFace=c=>face(CARD(c),SUIT[c%4]);
const DIE=d=>'⚀⚁⚂⚃⚄⚅'[d-1];
const rid=()=>Math.random().toString(36).slice(2,10);
const ls={get(k){try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}},del(k){try{localStorage.removeItem(k)}catch(e){}}};
const PFX='nomige-v3-';
// 合言葉:ひらがな/カタカナ・全角/半角・大文字/小文字・空白の違いは同じ部屋とみなす
const normPw=t=>String(t||'').normalize('NFKC').toLowerCase().replace(/\s+/g,'').replace(/[ァ-ヶ]/g,c=>String.fromCharCode(c.charCodeAt(0)-0x60)).slice(0,20);
const h53=(t,seed)=>{let a=0xdeadbeef^seed,b=0x41c6ce57^seed;for(let i=0;i<t.length;i++){const c=t.charCodeAt(i);a=Math.imul(a^c,2654435761);b=Math.imul(b^c,1597334677)}a=Math.imul(a^(a>>>16),2246822507)^Math.imul(b^(b>>>13),3266489909);b=Math.imul(b^(b>>>16),2246822507)^Math.imul(a^(a>>>13),3266489909);return (4294967296*(2097151&b)+(a>>>0)).toString(36)};
const roomId=pw=>PFX+h53(normPw(pw),1)+h53(normPw(pw),7);
const PW_A=['からあげ','たこやき','ぎょうざ','おでん','ラーメン','すきやき','もつなべ','えだまめ','やきとり','ハイボール'];
const PW_B=['パンダ','ペンギン','カピバラ','コアラ','ラッコ','タヌキ','フクロウ','イルカ','ゴリラ','ハムスター'];
const randPw=()=>pick(PW_A)+pick(PW_B)+(10+rnd(90));
let toastT=null;
const toast=t=>{const el=$('#toast');el.textContent=t;clearTimeout(toastT);toastT=setTimeout(()=>el.textContent='',1800)};

/* ================= 端末の機能(音・振動・スリープ防止) ================= */
const native=()=>!!(window.Capacitor&&window.Capacitor.isNativePlatform&&window.Capacitor.isNativePlatform());
const plugs={};
const plug=n=>{if(!native())return null;if(plugs[n]!==undefined)return plugs[n];const C=window.Capacitor;let p=null;try{p=C.registerPlugin?C.registerPlugin(n):(C.Plugins&&C.Plugins[n])||null}catch(e){p=(C.Plugins&&C.Plugins[n])||null}return plugs[n]=p};
const reduceOS=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
const dev={peek:ls.get('nm-peek')!==false,snd:ls.get('nm-snd')!==false,vib:ls.get('nm-vib')!==false,motion:ls.get('nm-motion')||(reduceOS?'off':'full')};
const MOTION={full:'標準',lite:'控えめ',off:'オフ'};
const applyMotion=()=>{document.documentElement.dataset.motion=dev.motion;document.documentElement.dataset.peek=dev.peek?'on':'off'};applyMotion();
try{const mq=matchMedia('(prefers-reduced-motion: reduce)');const onMq=()=>{if(ls.get('nm-motion'))return;dev.motion=mq.matches?'off':'full';applyMotion();try{c3sync()}catch(e){}};mq.addEventListener?mq.addEventListener('change',onMq):mq.addListener&&mq.addListener(onMq)}catch(e){}
let AC=null,NOISE=null;
const unlock=()=>{if(!AC){try{AC=new(window.AudioContext||window.webkitAudioContext)()}catch(e){}}if(AC&&AC.state==='suspended')AC.resume().catch(()=>{})};
const tone=(f,d,type='sine',v=.15,when=0)=>{if(!AC)return;const t=AC.currentTime+when,o=AC.createOscillator(),g=AC.createGain();o.type=type;o.frequency.setValueAtTime(f,t);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g).connect(AC.destination);o.start(t);o.stop(t+d+.02)};
const noise=(d,v,when=0,hp=1200)=>{if(!AC)return;if(!NOISE){NOISE=AC.createBuffer(1,AC.sampleRate,AC.sampleRate);const c=NOISE.getChannelData(0);for(let i=0;i<c.length;i++)c[i]=Math.random()*2-1}
 const t=AC.currentTime+when,s=AC.createBufferSource(),f=AC.createBiquadFilter(),g=AC.createGain();s.buffer=NOISE;f.type='highpass';f.frequency.value=hp;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0001,t+d);s.connect(f).connect(g).connect(AC.destination);s.start(t);s.stop(t+d+.02)};
const sweep=(f0,f1,d,type='square',v=.08,when=0)=>{if(!AC)return;const t=AC.currentTime+when,o=AC.createOscillator(),g=AC.createGain();o.type=type;o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(f1,t+d);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0001,t+d+.15);o.connect(g).connect(AC.destination);o.start(t);o.stop(t+d+.2)};
const coins=(n,span,when=0)=>{for(let i=0;i<n;i++){const w=when+Math.random()*span;tone(1800+Math.random()*1800,.07,'triangle',.05,w);if(i%3===0)noise(.03,.04,w,5000)}};
const SFX={
 tap:()=>tone(660,.05,'triangle',.06),
 start:()=>{[523,659,784,1047].forEach((f,i)=>tone(f,.18,'square',.06,i*.08));noise(.3,.08,.32,3000)},
 // リーチ:だんだん速く高くなる連打 → 上昇音 → ドン
 drum:()=>{let t=0;for(let i=0;i<16;i++){tone(440+i*45,.05,'square',.05,t);t+=Math.max(.025,.075-i*.003)}sweep(300,1800,.45,'sawtooth',.06,.3);noise(.6,.2,.75,2500);tone(70,.45,'sine',.35,.75)},
 // 大当たり:キュイーン → ファンファーレ → 玉がジャラジャラ
 win:()=>{sweep(400,2600,.5,'square',.07);sweep(600,3200,.5,'triangle',.05,.05);[523,659,784,1047,1319,1568].forEach((f,i)=>tone(f,.22,'square',.07,.45+i*.07));[1047,1319,1568].forEach(f=>tone(f,.9,'square',.05,.9));coins(28,1.0,.9)},
 lose:()=>{[392,311,262,196].forEach((f,i)=>tone(f,.32,'sawtooth',.07,i*.14))},
 // 飲む人確定:サイレン → ドンドン → キュイン → ジャラジャラ
 drink:()=>{for(let i=0;i<6;i++)tone(i%2?660:990,.12,'square',.08,i*.12);tone(70,.35,'sine',.35,.75);tone(70,.35,'sine',.35,.95);noise(.4,.2,.75,500);sweep(500,2400,.35,'square',.07,1.1);[784,988,1175,1568].forEach((f,i)=>tone(f,.2,'square',.07,1.4+i*.07));coins(20,.8,1.6)},
 // セーフ:軽いチャイムと少しの玉
 reveal:()=>{[1319,1760].forEach((f,i)=>tone(f,.25,'triangle',.08,i*.09));coins(8,.5,.15)},
 card:()=>{noise(.06,.12,0,4000);tone(880,.09,'triangle',.1,.05)},
 dice:()=>{[0,.08,.17,.26,.36,.48,.62,.79,.99,1.23,1.48].forEach((t,i)=>{const v=.15-i*.009;noise(.035,v,t,1800);tone(250+rnd(420),.065,'triangle',v*.65,t);tone(810+rnd(520),.045,'sine',v*.32,t+.008)})},
 chinStop:()=>{noise(.04,.06,0,1500);tone(420,.12,'triangle',.09)},
 chinHit:()=>{[659,880,1175].forEach((f,i)=>tone(f,.18,'triangle',.10,i*.075))},
 spin:()=>range(14).forEach(i=>noise(.02,.08,i*.05*(1+i*.08),3000)),
 click:()=>{noise(.05,.3,0,2500);tone(140,.08,'square',.12)},
 bang:()=>{noise(.7,.5,0,200);tone(70,.5,'sawtooth',.25)},
 pick:()=>{tone(1047,.1,'square',.07);tone(1319,.2,'square',.07,.1)},
 tick:()=>tone(1000,.03,'square',.04),
 // KING'S CUP:めくった数字で音程が上がる。絵札は和音、キングは鐘
 ...Object.fromEntries(range(12).map(i=>['kc'+(i+1),()=>{noise(.05,.1,0,4500);const f=330*Math.pow(2,i/12);tone(f,.16,'triangle',.09,.03);if(i>=10){tone(f*1.26,.2,'triangle',.07,.08);tone(f*1.5,.26,'triangle',.06,.13)}}])),
 kc13:()=>{noise(.06,.1,0,4000);[0,.11,.22].forEach((w,i)=>{tone(523*[1,1.26,1.5][i],1.2,'sine',.08,w);tone(1046*[1,1.26,1.5][i],.8,'sine',.03,w)});tone(65,.9,'sine',.3,.05)},
 kcHeart:()=>{tone(55,.16,'sine',.4);tone(48,.18,'sine',.32,.22)},
 npHit:()=>{noise(.12,.1,0,1800);sweep(300,900,.1,'triangle',.05)},npMiss:()=>noise(.18,.05,0,900),npTick:()=>tone(520,.09,'triangle',.08),npGo:()=>{tone(784,.12,'square',.07);tone(1047,.3,'square',.07,.1)},
 npCatch:()=>{tone(180,.14,'sawtooth',.12);coins(8,.3,.05);tone(1319,.25,'triangle',.07,.12)},npCaught:()=>{sweep(520,90,.5,'sawtooth',.09);noise(.3,.12,0,600)},
 npWrong:()=>{tone(160,.25,'square',.09);tone(120,.3,'square',.09,.18)},npCatchFar:()=>{tone(330,.1,'triangle',.05);noise(.08,.05,0,2500)},npWrongFar:()=>tone(200,.18,'square',.04),
 npMimic:()=>{[523,659,784].forEach((f,i)=>tone(f,.2,'triangle',.07,i*.07));coins(6,.25,.15)},npToast:()=>{[1568,2093,1760].forEach((f,i)=>tone(f,.5,'sine',.07,i*.09));noise(.05,.05,.05,6000)},
 npDark:()=>{sweep(900,60,.8,'sawtooth',.07);noise(.5,.08,0,300)},npEnd:()=>{[784,659,523].forEach((f,i)=>tone(f,.5,'triangle',.09,i*.14));tone(262,.9,'sine',.1,.45)},
 kcGo:()=>{tone(1568,.25,'square',.09);tone(2093,.3,'square',.06,.05)},
 kcFinal:()=>{tone(40,1.2,'sine',.45);noise(.9,.25,0,150);sweep(200,2600,1.1,'sawtooth',.06,.25);[523,659,784,1047,1319,1568,2093].forEach((f,i)=>tone(f,.35,'square',.07,1.3+i*.08));[1047,1319,1568].forEach(f=>tone(f,1.4,'triangle',.06,1.9));coins(40,1.4,1.9)}
};
const HEAVY=new Set(['lose','bang','drink','kcFinal','kc13','npCatch','npCaught','npWrong']);
const buzz=k=>{if(!dev.vib)return;const h=plug('Haptics');
 if(h&&h.impact)h.impact({style:HEAVY.has(k)?'HEAVY':'LIGHT'}).catch(()=>{});
 else if(navigator.vibrate)try{navigator.vibrate(HEAVY.has(k)?[60,40,60,40,120]:15)}catch(e){}};
const sfx=k=>{if(dev.snd&&AC&&SFX[k])try{SFX[k]()}catch(e){}if(!['tap','tick','drum','spin','dice','kcHeart','npTick','npMiss','npHit','npCatchFar','npWrongFar'].includes(k)&&!/^kc([1-9]|1[0-2])$/.test(k))buzz(k)};
let wl=null;
const awake=async()=>{try{const K=plug('KeepAwake');if(K&&K.keepAwake){await K.keepAwake();return}
 if(navigator.wakeLock&&!wl){wl=await navigator.wakeLock.request('screen');wl.addEventListener('release',()=>{wl=null})}}catch(e){}};

/* ================= 接続まわり ================= */
// 再接続用の合い鍵(128ビット)。暗号学的に安全な乱数だけで作る。作れない端末では通信を使わない
const mkTok=()=>{try{if(!(window.crypto&&crypto.getRandomValues))return null;const a=new Uint8Array(16);crypto.getRandomValues(a);return [...a].map(x=>x.toString(16).padStart(2,'0')).join('')}catch(e){return null}};
const me={pid:ls.get('nm-pid')||rid(),tok:(/^[0-9a-f]{32}$/.test(ls.get('nm-tok')||'')?ls.get('nm-tok'):mkTok()),name:ls.get('nm-name')||'',adult:ls.get('nm-adult')};
ls.set('nm-pid',me.pid);if(me.tok)ls.set('nm-tok',me.tok);
let mode=null,H=null,peer=null,conn=null,code=null,ever=false,rt=null,tries=0;
const conns=new Map();
const app=$('#app');
const net=t=>{$('#net').textContent=t||''};
let last='';
const played=new Set(),fxSeen=new Set();
// 画面の差し替え。演出(.fx)は同じものを2度再生しない
let scr='',pending=0,sfxTimers=[];
const show=h=>{pending=0;app.classList.remove('busy');if(h===last)return;last=h;
 const keep={},ae=document.activeElement&&document.activeElement.dataset?document.activeElement.dataset.f:null;
 app.querySelectorAll('[data-f]').forEach(i=>keep[i.dataset.f+'|'+i.dataset.k]=i.value);
 const openRules=!!app.querySelector('details.rules[open]');
 app.innerHTML=h;
 const ns=(app.querySelector('[data-scr]')||{}).dataset?.scr||'';if(ns!==scr){scr=ns;sfxTimers.forEach(clearTimeout);sfxTimers=[];app.classList.remove('enter');void app.offsetWidth;app.classList.add('enter');window.scrollTo(0,0)}
 app.querySelectorAll('[data-f]').forEach(i=>{const v=keep[i.dataset.f+'|'+i.dataset.k];if(v!=null)i.value=v;if(i.dataset.f===ae)i.focus()});
 if(openRules){const d=app.querySelector('details.rules');if(d)d.open=true}
 const wr=$('#wr'),wm=$('#wm');if(wr&&wm)wm.style.left=wr.value+'%';
 app.querySelectorAll('[data-rem]').forEach(e=>{e.dataset.end=Date.now()+ +e.dataset.rem;e.textContent=fmt(+e.dataset.rem/1000)});
 app.querySelectorAll('.kc-go[data-go]').forEach(e=>{e.dataset.at=Date.now()+ +e.dataset.go;kcGoTick(e,true)});
 c3sync();k3sync();npsync();
 app.querySelectorAll('.fx').forEach(e=>{const id=e.dataset.fx;if(fxSeen.has(id))e.classList.add('done');else fxSeen.add(id)});
 app.querySelectorAll('[data-sfx]').forEach(e=>{const id=e.dataset.sid;if(id&&!played.has(id)){played.add(id);const d=dev.motion==='off'?0:(+e.dataset.delay||0);if(dev.motion==='off'&&e.dataset.sfx==='drum')return;d?sfxTimers.push(setTimeout(()=>sfx(e.dataset.sfx),d)):sfx(e.dataset.sfx)}});
 if(played.size>400)played.clear();if(fxSeen.size>400)fxSeen.clear()};
/* --- チンチロ3D(チンチロ画面でだけ遅延読み込み。使えない時は今までのCSS版で遊べる) --- */
let C3=null,c3Loading=false,c3Fail=false,c3Shown=0;
const c3ok=()=>dev.motion!=='off'&&!c3Fail;
const c3off=()=>document.querySelectorAll('.c3-on,.c3-wait').forEach(e=>e.classList.remove('c3-on','c3-wait'));
const c3sync=()=>{const m=app.querySelector('.c3-mount');c3Shown=performance.now();
 if(C3){if(!C3.sync(m,c3ok(),c3Shown))c3off();return}
 if(!m||!c3ok()||c3Loading)return;c3Loading=true;
 import('./chin3d/chin3d.js').then(mod=>mod.create({audio:()=>dev.snd&&AC?AC:null,sfx:k=>sfx(k),markPlayed:sid=>played.add(sid),motion:()=>dev.motion,
  onFail:()=>{c3Fail=true;const c=C3;C3=null;c3off();try{c&&c.dispose()}catch(e){}},
  onIdle:()=>{const c=C3;C3=null;try{c&&c.dispose()}catch(e){}}}))
 .then(c=>{C3=c;c3Loading=false;const m2=app.querySelector('.c3-mount');if(!C3.sync(m2,c3ok(),m2===m?c3Shown:performance.now()))c3off()})
 .catch(e=>{console.warn('chin3d',e);c3Fail=true;c3Loading=false})};
/* --- KING'S CUP 3D(同じ考え方。使えない時は2D版のテーブル) --- */
let K3=null,k3Loading=false,k3Fail=false;
const k3off=()=>{document.querySelectorAll('.k3-on').forEach(e=>e.classList.remove('k3-on'));document.body.classList.remove('kc3')};
const k3sync=()=>{const m=app.querySelector('.kc3-mount'),ok=dev.motion!=='off'&&!k3Fail;
 if(K3){if(!K3.sync(m,ok))k3off();return}
 if(!m||!ok||k3Loading)return;k3Loading=true;
 import('./kc3d/kc3d.js').then(mod=>mod.create({motion:()=>dev.motion,unlock,tick:()=>sfx('tap'),
  buzz:k=>{if(!dev.vib)return;try{navigator.vibrate&&navigator.vibrate(k==='final'?[80,60,80,60,300]:k==='heavy'?[60,40,60]:20)}catch(e){}},
  pick:id=>{const b=app.querySelector('.kc-draw');if(b){b.dataset.v=String(id);b.click()}},
  onFail:()=>{k3Fail=true;const c=K3;K3=null;k3off();try{c&&c.dispose()}catch(e){}},
  onIdle:()=>{const c=K3;K3=null;try{c&&c.dispose()}catch(e){}}}))
 .then(c=>{K3=c;k3Loading=false;const m2=app.querySelector('.kc3-mount');if(!K3.sync(m2,dev.motion!=='off'&&!k3Fail))k3off()})
 .catch(e=>{console.warn('kc3d',e);k3Fail=true;k3Loading=false})};
window.__nomigeK3=()=>K3&&K3.info();window.__nomigeK3freeze=ms=>K3&&K3.freeze(ms);
window.__nomigeC3=()=>C3&&C3.info();window.__nomigeC3freeze=t=>C3&&C3.freeze(t);
// KING'S CUP:ヘブンのGOサイン(各端末の時計で出す)と、キング3枚目からの心拍
const kcGoTick=(e,first)=>{if(e.classList.contains('go'))return;const late=Date.now()-(+e.dataset.at);if(late<0)return;e.classList.add('go');e.innerHTML='<b>GO!</b>';if(!first||late<800){sfx('kcGo')}};
setInterval(()=>{app.querySelectorAll('.kc-go[data-at]').forEach(e=>kcGoTick(e,false))},50);
setInterval(()=>{if(document.visibilityState==='visible'&&app.querySelector('.kc-stage.danger:not(.final)'))sfx('kcHeart')},1050);
let lastSec=-1;
setInterval(()=>{app.querySelectorAll('[data-end]').forEach(e=>{const r=(+e.dataset.end-Date.now())/1000;e.textContent=fmt(r);const s=Math.ceil(r);if(s<=10&&s>0&&s!==lastSec){lastSec=s;sfx('tick');e.classList.toggle('hurry',true)}})},250);

const urlCode=String(new URLSearchParams(location.search).get('r')||'').trim().slice(0,20);
const joinUrl=c=>{const web=/^https?:$/.test(location.protocol)&&!/^(localhost|127\.|192\.168\.)/.test(location.hostname);return (web?location.origin+location.pathname:WEB_URL)+'?r='+encodeURIComponent(c)};

/* --- ロビー(端末内だけの画面) --- */
const LOGO='<h1 class="logo"><img src="img/logo.jpg" alt="のみゲーBOX" width="120" height="120"></h1>';
const gate=()=>show(`<div class="gate">${LOGO}<p class="center">はじめに確認させてください。</p><div class="card"><p class="q">あなたは20歳以上ですか？</p><p class="muted">20歳未満の人は飲む対象から外れます(お酒は出ません)。</p><div class="row"><button data-l="adult" data-v="1">はい</button><button class="g" data-l="adult" data-v="0">いいえ</button></div></div></div>`);
const lobby=(msg='')=>{mode=null;net('');if(me.adult==null)return gate();
 show(`${LOGO}<p class="muted center">各自のスマホで同時に遊ぶパーティーゲーム集(1〜10人)</p>
${msg?`<p class="pen">${esc(msg)}</p>`:''}
<div class="card"><label for="nmIn"><b>あなたの名前</b></label><input type="text" id="nmIn" maxlength="10" value="${esc(me.name)}" autocomplete="nickname" enterkeyhint="done"></div>
<div class="card"><label for="pwIn"><b>合言葉で遊ぶ</b></label><p class="muted">同じ合言葉を入れた人どうしが、同じ部屋に入れます。最初に入った人がホスト(進行役)</p><input type="text" id="pwIn" maxlength="20" placeholder="例:からあげパンダ42" value="${esc(urlCode)}" aria-label="合言葉" autocomplete="off" enterkeyhint="go"><div class="row"><button data-l="enter" style="flex:2">入る</button><button class="g" data-l="randpw" style="flex:1">おまかせ</button></div><p class="muted">知らない人と被らないよう、少し変わった合言葉がおすすめ</p></div>
<div class="card"><b>1台で遊ぶ</b><p class="muted">通信なし。このスマホを回して遊びます</p><button class="g" data-l="solo">1台で遊ぶ</button></div>
<div class="row devrow"><button class="g" data-l="howto">遊び方</button><button class="g" data-l="snd">音 ${dev.snd?'オン':'オフ'}</button><button class="g" data-l="vib">振動 ${dev.vib?'オン':'オフ'}</button><button class="g" data-l="motion">演出 ${MOTION[dev.motion]}</button><button class="g" data-l="peek">自分のカード ${dev.peek?'伏せる':'いつも表'}</button></div>
<p class="note">年齢の設定は<button class="g mini" data-l="regate">変更</button></p>`)};
const howto=()=>show(`<h1>遊び方</h1><p>全員が同じ合言葉を入れて「入る」を押すと、同じ部屋に集まれます。最初に入った人がホスト(進行役)。QRコードや招待URLからでも入れます。スマホが1台しかない時は「1台で遊ぶ」で、画面の指示に従ってスマホを渡してください。</p>
${GAMES.map(g=>`<div class="card"><h2>${g.name}</h2><p class="muted">${g.min}人から</p><ol>${g.rules.map(r=>`<li>${r}</li>`).join('')}</ol></div>`).join('')}
<div class="card"><h2>勝ち負けと飲む人</h2><ol><li>どのゲームも「勝った人」「負けた人」「一番負けた人」が決まる</li><li>飲む人の範囲はホストが選ぶ:負けた人/一番負けた人だけ/勝った人以外/勝った人が指名/全員</li><li>選ばれた人が飲む(1口か2口)。20歳未満・年齢未確認の人は飲まずにセーフ</li><li>勝ち・負け・飲んだ回数は「成績」で見られる</li></ol></div>
<button data-l="back">戻る</button>`);
const takeName=()=>{const v=($('#nmIn')?.value||'').trim().slice(0,10);if(!v){lobby('名前を入れてね');return false}me.name=v;ls.set('nm-name',v);return true};
const cleanup=()=>{try{peer&&peer.destroy()}catch(e){}peer=null;conn=null;conns.clear();clearTimeout(rt);rt=null};

const L={
 adult(b){me.adult=b.v==='1';ls.set('nm-adult',me.adult);lobby()},
 regate(){me.adult=null;ls.del('nm-adult');gate()},
 solo(){if(!takeName())return;H=null;startHost(null,false,true)},
 enter(){if(!takeName())return;if(!me.tok){lobby('この端末では安全な接続を作れないため、通信で遊べません。「1台で遊ぶ」を使ってね');return}const c=($('#pwIn')?.value||'').trim().slice(0,20);if(normPw(c).length<2){lobby('合言葉は2文字以上');return}H=null;startGuest(c,true)},
 rejoin(){if(code)startGuest(code,false)},
 randpw(){const i=$('#pwIn');if(i){i.value=randPw();i.focus()}},
 leave(){if(mode==='host')ls.del('nm-host');const K=plug('KeepAwake');K&&K.allowSleep&&K.allowSleep().catch(()=>{});cleanup();if(/^https?:$/.test(location.protocol))history.replaceState(null,'',location.pathname);lobby()},
 howto(){howto()},back(){lobby()},
 snd(){dev.snd=!dev.snd;ls.set('nm-snd',dev.snd);toast('音 '+(dev.snd?'オン':'オフ'));if(!mode)lobby()},
 vib(){dev.vib=!dev.vib;ls.set('nm-vib',dev.vib);toast('振動 '+(dev.vib?'オン':'オフ'));if(!mode)lobby()},
 peek(){dev.peek=!dev.peek;ls.set('nm-peek',dev.peek);applyMotion();toast('自分のカード '+(dev.peek?'伏せる(長押しで見る)':'いつも表'));if(!mode)lobby()},
 motion(){const k=Object.keys(MOTION);dev.motion=k[(k.indexOf(dev.motion)+1)%k.length];ls.set('nm-motion',dev.motion);applyMotion();c3sync();k3sync();toast('演出 '+MOTION[dev.motion]);if(!mode)lobby()},
 settings(){openSheet()},
 mclose(){closeSheet()},
 cyes(){const c=confirmAct;closeSheet();if(c)fire(c,true)},
 share(b){const url=b.url;if(navigator.share)navigator.share({title:'のみゲーBOX',text:'合言葉「'+code+'」で入ってね',url}).catch(()=>{});else navigator.clipboard?.writeText(url).then(()=>toast('URLをコピーした'),()=>toast('コピーできませんでした'))}
};

/* --- ホスト --- */
const startHost=(c,resume,offline)=>{cleanup();mode='host';code=offline?null:c;
 if(!H)H={host:me.pid,players:[],local:[],seat:me.pid,hand:null,offline:!!offline,mode:'soft',scope:'lose',sips:1,turn:0,g:null,view:'hub',authV:5};
 H.local=H.local||[];H.offline=!!offline;H.scope=H.scope||'lose';H.sips=H.sips||1;
 if(H.authV!==5){if(H.g){H.g=null;H.view='hub'}H.players.forEach(p=>{if(p.id!==H.host&&!H.local.includes(p.id)&&!p.tok){let n;do{n='old-'+rid()}while(H.players.some(x=>x.id===n));p.oldId=p.id;p.id=n;p.name=(p.name+'(旧)').slice(0,12);p.on=false;p.legacy=true}});H.authV=5}
 // 廃止されたゲームの保存状態はメニューへ戻す（参加者・成績は保持）。
 if(H.g&&!GAMES.some(g=>g.id===H.g.type)){H.g=null;H.view='hub';H.hand=null}
 H.ep=(H.ep||0)+1;lastBase=null;seenOps.clear();
 H.players.forEach(p=>{p.on=p.id===me.pid||H.local.includes(p.id);p.w=p.w||0;p.l=p.l||0;p.pen=p.pen||0;if(H.local.includes(p.id)&&!p.ageSet){p.adult=false;p.age='unknown';p.ageSet=true}if(H.local.includes(p.id))p.adult=p.age==='adult'});addPlayer(me.pid,me.name,me.adult);
 if(H.mode==='drink'&&!me.adult)H.mode='soft';
 if(offline){net('');bc();return}
 net('部屋を準備中…');bc();
 if(typeof Peer!=='function'){net('通信できません。「1台で遊ぶ」なら遊べます');return}
 peer=new Peer(roomId(c),PEER_OPT);
 peer.on('open',()=>{tries=0;net('');if(/^https?:$/.test(location.protocol))history.replaceState(null,'','?r='+encodeURIComponent(c));bc()});
 peer.on('connection',cn=>{cn.on('data',d=>onData(cn,d));cn.on('close',()=>drop(cn));cn.on('error',()=>drop(cn))});
 peer.on('disconnected',()=>net('通信サーバーとの接続が切れた。再接続中…'));
 peer.on('reconnected',()=>{net('');sent.clear();bc()});
 peer.on('error',e=>{
  if(e.type==='unavailable-id'){if(resume&&tries++<5){net('部屋を復元中…');setTimeout(()=>startHost(c,true,false),3000)}else{tries=0;H=null;startGuest(c,false)}}
  else if(e.type==='peer-unavailable'){}
  else{net('通信エラー。部屋を作り直しています…');clearTimeout(rt);rt=setTimeout(()=>{rt=null;if(mode==='host'&&code===c)startHost(c,true,false)},3000)}});
};
const pl=id=>H.players.find(p=>p.id===id);
const onDevice=id=>id===H.host||H.local.includes(id);
const addPlayer=(id,name,adult)=>{const p=pl(id);if(p){p.name=name;p.on=true;p.adult=!!adult;return true}
 if(H.players.length>=10){const off=H.players.findIndex(x=>!x.on&&!onDevice(x.id)&&!(H.g&&H.g.ps.includes(x.id)));if(off<0)return false;H.players.splice(off,1)}
 H.players.push({id,name,w:0,l:0,pen:0,on:true,adult:!!adult});return true};
const onData=(cn,d)=>{if(!d||typeof d!=='object')return;cn.rx=Date.now();
 if(d.t==='hb'){cn.hb=true;if(cn.pid)hbOk.add(cn.pid);if(cn.pid&&conns.get(cn.pid)===cn&&typeof d.h==='string'&&d.h!==fh(sent.get(cn.pid)||''))sendFrame(cn.pid,cn,true);return}
 if(d.t==='need'){if(cn.pid&&conns.get(cn.pid)===cn)sendFrame(cn.pid,cn,true);return}
 if(d.t==='np'){if(cn.pid&&conns.get(cn.pid)===cn&&NPM)NPM.hostInput(cn.pid,d);return}
 if(d.t==='hello'){if(d.v!==PROTO){try{cn.send({t:'old',v:PROTO})}catch(e){}return}
  const id=String(d.pid||'').slice(0,20),name=String(d.name||'').trim().slice(0,10)||'ゲスト',tok=typeof d.tok==='string'?d.tok:'';if(!id||onDevice(id))return;
  if(!/^[0-9a-f]{32}$/.test(tok)){try{cn.send({t:'old',v:PROTO})}catch(e){}return}
  const known=pl(id);if(known&&known.tok!==tok){try{cn.send({t:'taken'})}catch(e){}return}
  if((H.banned||[]).includes(id)||(H.locked&&!pl(id))){try{cn.send({t:(H.banned||[]).includes(id)?'kicked':'locked'})}catch(e){}return}
  if(!addPlayer(id,name,d.adult===true)){try{cn.send({t:'full'})}catch(e){}return}
  if(!known)pl(id).tok=tok;
  cn.pid=id;sent.delete(id);if(hbOk.has(id))cn.hb=true;const old=conns.get(id);conns.set(id,cn);if(old&&old!==cn)try{old.close()}catch(e){}bc()}
 else if(d.t==='act'&&cn.pid&&conns.get(cn.pid)===cn){doAct(cn.pid,d.a,d.v,d.f,false,d.ctx,d.op);try{cn.send({t:'ack',op:String(d.op||'').slice(0,80)})}catch(e){}}};
const drop=cn=>{if(cn.pid&&conns.get(cn.pid)===cn){conns.delete(cn.pid);sent.delete(cn.pid);const p=pl(cn.pid);if(p)p.on=false;bc()}};
// 心拍:4秒ごとに互いに送る。新しい版の相手から20秒ほどなにも届かなければ切れたとみなす(スマホが寝ていた後は猶予)
let hbTick=Date.now(),hbN=0;const hbOk=new Set();
setInterval(()=>{const now=Date.now(),slept=now-hbTick>9000;hbTick=now;
 if(mode==='host'){for(const [id,c] of conns){if(!c.open)continue;if(slept||!c.rx)c.rx=now;
   if(c.hb&&now-c.rx>22000){try{c.close()}catch(e){}drop(c);continue}
   try{c.send({t:'hb',h:fh(sent.get(id)||'')});hbN++}catch(e){if(window.__sbdbg)console.log('[sb] hb err',e&&e.message)}}}
 else if(mode==='guest'){if(slept)hostRx=now;
  if(conn&&conn.open){try{conn.send({t:'hb',h:fh(last||'')})}catch(e){}if(hostHb&&now-hostRx>20000){const c=conn;try{c.close()}catch(e){}if(conn===c)retry(true)}}}
 flushOut()},4000);
const saveHost=()=>ls.set('nm-host',{code,H});
// 通信の安定化:同じ画面は送り直さない(新しい版の参加者だけ。古い版には毎回送る)
const sent=new Map(),fh=x=>{let h=2166136261;for(let i=0;i<x.length;i++){h^=x.charCodeAt(i);h=Math.imul(h,16777619)}return(h>>>0).toString(36)};
const sendFrame=(id,c,force)=>{const f=frame(id);if(!force&&c.hb&&sent.get(id)===f)return;sent.set(id,f);try{c.send({t:'v',h:f})}catch(e){}};
const bc=()=>{if(mode!=='host')return;syncEp();saveHost();
 if(!pl(H.seat))H.seat=H.host;
 show(H.hand&&pl(H.hand)?handScreen(H.hand):frame(H.seat));
 for(const p of H.players){if(onDevice(p.id))continue;const c=conns.get(p.id);if(c&&c.open)sendFrame(p.id,c)}};
const HOSTONLY=new Set(['npcStart','npcBots','insTime','insMaster','insGo','redo','game','menu','settle','reset','mode','scope','sips','force','insGive','insVoteGo','again','next','seat','seatOk','seatNo','addLocal','kick','lock']);
const ctxBase=()=>H.view==='settle'?'settle':!H.g?'hub':`${H.g.id}:${H.g.phase}:${H.g.round||0}:${H.g.n||0}`;
let lastBase=null;const seenOps=new Map();
// 受付単位(画面・ラウンド)が変わるたびに世代番号を進め、重複履歴を捨てる
const syncEp=()=>{const b=ctxBase();if(b!==lastBase){if(lastBase!==null)H.ep=(H.ep||0)+1;lastBase=b;seenOps.clear()}};
const ctxOf=()=>{syncEp();return `${ctxBase()}#${H.ep||0}`};
const doAct=(pid,a,v,f,hostDev,ctx,op)=>{if(typeof a!=='string'||!Object.hasOwn(A,a))return;if(HOSTONLY.has(a)&&!hostDev)return;
 syncEp();if(ctx!==ctxOf()){bc();return}
 {const key=hostDev?'@host':pid,ops=seenOps.get(key)||new Set();if(!op||ops.has(op)||ops.size>=2000){bc();return}ops.add(op);seenOps.set(key,ops)}
 try{A[a](pid,v==null?'':String(v),f&&typeof f==='object'?f:{},hostDev)}catch(e){console.error(e)}bc()};
setInterval(()=>{if(mode!=='host'||!H||!H.g||H.g.type!=='ins')return;const g=H.g;
 if(g.phase==='q'&&Date.now()>=g.end){insFail();bc()}else if(g.phase==='d'&&Date.now()>=g.end){g.phase='vote';bc()}},500);

/* --- ゲスト --- */
const PEER_OPT={config:{iceServers:[{urls:['stun:stun.l.google.com:19302','stun:stun1.l.google.com:19302','stun:stun.cloudflare.com:3478']},
 {urls:['turn:eu-0.turn.peerjs.com:3478','turn:us-0.turn.peerjs.com:3478'],username:'peerjs',credential:'peerjsp'},
 {urls:['turn:openrelay.metered.ca:80','turn:openrelay.metered.ca:443','turns:openrelay.metered.ca:443?transport=tcp'],username:'openrelayproject',credential:'openrelayproject'}]}};
let stageT=0;
const stage=(msg,hint)=>{const e=$('#stage');if(e)e.textContent=msg;clearTimeout(stageT);if(hint)stageT=setTimeout(()=>{const h=$('#stageHint');if(h&&mode==='guest'&&!ever)h.hidden=false},hint)};
const startGuest=(c,auto)=>{cleanup();mode='guest';code=c;ever=false;hostHb=false;net('接続中…');
 show(`<p>合言葉「${esc(c)}」の部屋を探しています…</p><p class="hint" id="stage">通信サーバーに接続中…(1/2)</p><div class="card" id="stageHint" hidden><b>つながらないとき</b><p>・ホストのスマホでアプリを開いたままにする<br>・2人とも同じWi-Fi、または2人ともモバイル通信にする<br>・LINEなどのアプリ内ではなくSafari/Chromeで開く</p><button data-l="rejoin">もう一度つなぐ</button></div><button class="g" data-l="leave">やめる</button>`);
 if(typeof Peer!=='function'){lobby('通信できません。ネット接続を確認してね');return}
 peer=new Peer(PEER_OPT);stage('通信サーバーに接続中…(1/2)',10000);
 peer.on('open',()=>{stage('ホストのスマホに接続中…(2/2)',12000);connect()});
 peer.on('error',e=>{if(e.type==='peer-unavailable'&&!ever){cleanup();if(auto){H=null;startHost(c,false,false);toast('新しい部屋を作りました。あなたがホストです')}else lobby('部屋が見つかりません。合言葉を確認してね')}else retry()});
 peer.on('disconnected',()=>{if(ever)net('通信サーバーとの接続が切れた。再接続中…')});
 peer.on('reconnected',()=>{if(!conn||!conn.open)retry(true);else net('')});
};
const connect=()=>{if(!peer||peer.destroyed)return;
 // つなぎ直す時は前の接続を必ず閉じる(2本並ぶと、ホストが送る線と受け取る線がずれて固まる)
 {const old=conn;conn=null;try{old&&old.close()}catch(e){}}
 conn=peer.connect(roomId(code),{reliable:true});const my=conn;
 my.on('open',()=>{if(conn!==my){try{my.close()}catch(e){}return}ever=true;rtN=0;net('');hostRx=Date.now();if(/^https?:$/.test(location.protocol))history.replaceState(null,'','?r='+encodeURIComponent(code));my.send({t:'hello',v:PROTO,pid:me.pid,tok:me.tok,name:me.name,adult:me.adult===true});setTimeout(()=>flushOut(true),600)});
 my.on('data',d=>{if(!d||conn!==my)return;hostRx=Date.now();
  if(d.t==='hb'){hostHb=true;hbN++;if(typeof d.h==='string'&&d.h!==fh(last||''))try{my.send({t:'need'})}catch(e){}return}
  if(d.t==='ack'){outbox.delete(d.op);pending=0;app.classList.remove('busy');return}
  if(d.t==='np'){npGuestIn(d);return}
  if(d.t==='v'&&typeof d.h==='string')show(d.h);
  else if(d.t==='full'){cleanup();lobby('満員(10人)です')}
  else if(d.t==='locked'){cleanup();lobby('この部屋は締め切られています')}
  else if(d.t==='kicked'){cleanup();if(/^https?:$/.test(location.protocol))history.replaceState(null,'',location.pathname);lobby('ホストに外されました')}
  else if(d.t==='old'){cleanup();lobby('ホストとアプリの版が違います。両方を最新にしてね')}
  else if(d.t==='taken'){cleanup();lobby('この参加者は別の端末で参加中です。同じ端末から入り直してね')}});
 my.on('close',()=>{if(conn===my)retry()});my.on('error',()=>{if(conn===my)retry()})};
// 再接続:すぐ(回線が戻った・画面に戻った時)か、2.5秒→3.75秒→5秒(最大5秒)の間隔で
let rtN=0;
const retry=now=>{if(mode!=='guest')return;if(rt){if(!now)return;clearTimeout(rt);rt=null}net('ホストとの接続が切れた。再接続中…');
 const wait=now?150:Math.min(5000,2500+rtN*1250);rtN++;
 rt=setTimeout(()=>{rt=null;if(!peer||peer.destroyed)return;if(conn&&conn.open)return;try{conn&&conn.close()}catch(e){}connect()},wait)};
// 送った操作は、ホストから受領通知が来るまで送り直す(同じ操作はホストが1回だけ処理する)。つながっていない間は取っておく
const outbox=new Map();
const flushOut=all=>{const now=Date.now();for(const [op,o] of outbox){if(now-o.at>25000||o.n>=5){outbox.delete(op);continue}
 if(conn&&conn.open&&(all||now-o.t>2500)){o.t=now;o.n++;try{conn.send(o.m)}catch(e){}}}};
setInterval(()=>{if(mode==='guest'&&outbox.size)flushOut()},1000);
let hostRx=0,hostHb=false;
window.__nomigeNet=()=>({mode,open:!!(conn&&conn.open),hostHb,sinceHost:Date.now()-hostRx,retrying:!!rt,out:outbox.size,guests:[...conns.values()].filter(c=>c.open).length,hbN,cs:[...conns.entries()].map(([id,c])=>({id:id.slice(0,4),open:c.open,hb:!!c.hb,rx:Date.now()-(c.rx||0)})),tick:Date.now()-hbTick});
window.addEventListener('online',()=>{try{peer&&peer.reconnect()}catch(e){}if(mode==='host')net(peer&&peer.disconnected?'通信サーバーに再接続中…':'');if(mode==='guest'&&(!conn||!conn.open))retry(true)});
window.addEventListener('offline',()=>{if(mode==='host'||mode==='guest')net('このスマホがオフラインです。電波・Wi-Fiを確認してね(戻れば自動でつながります)')});
document.addEventListener('visibilitychange',()=>{if(document.visibilityState!=='visible')return;wl=null;if(mode)awake();try{peer&&peer.reconnect()}catch(e){}
 if(mode==='guest'){hostRx=Date.now();if(!conn||!conn.open)retry(true);else try{conn.send({t:'hb',h:fh(last||'')})}catch(e){}}
 if(mode==='host'&&peer&&peer.disconnected)try{peer.reconnect()}catch(e){}});

/* --- 操作の送信 --- */
// 端末だけで完結する小窓(設定・確認)
let confirmAct=null;
const sheetEl=()=>$('#modal');
let opener=null;
const openSheet=(html,focusL)=>{const m=sheetEl();if(!m)return;if(m.hidden)opener=document.activeElement;
 m.innerHTML=`<div class="sheet" role="dialog" aria-modal="true" aria-labelledby="sheetTitle">${html||`<h2 id="sheetTitle">設定</h2><button class="g" data-l="snd" data-keep="1">音 ${dev.snd?'オン':'オフ'}</button><button class="g" data-l="vib" data-keep="1">振動 ${dev.vib?'オン':'オフ'}</button><button class="g" data-l="motion" data-keep="1">演出 ${MOTION[dev.motion]}</button><button class="g" data-l="peek" data-keep="1">自分のカード ${dev.peek?'伏せる':'いつも表'}</button><button data-l="mclose">閉じる</button>`}</div>`;m.hidden=false;app.inert=true;
 const t=(focusL&&m.querySelector(`button[data-l="${focusL}"]`))||m.querySelector('button');t&&t.focus()};
const closeSheet=()=>{const m=sheetEl();const was=m&&!m.hidden;if(m){m.hidden=true;m.innerHTML=''}confirmAct=null;app.inert=false;
 if(was){const back=opener&&document.contains(opener)?opener:app.querySelector('button');back&&back.focus()}opener=null};
document.addEventListener('keydown',e=>{const m=sheetEl();
 if(m&&!m.hidden){if(e.key==='Escape'){e.preventDefault();closeSheet();return}
  if(e.key==='Tab'){const fs=[...m.querySelectorAll('button,input')];if(!fs.length)return;const i=fs.indexOf(document.activeElement);
   if(e.shiftKey&&(i<=0)){e.preventDefault();fs[fs.length-1].focus()}else if(!e.shiftKey&&i===fs.length-1){e.preventDefault();fs[0].focus()}}return}
 if(e.key==='Escape'&&app.querySelector('.fx:not(.done) .drum,.fx.intro:not(.done)'))skipFx()});
// 演出をすぐ終わらせる(ゲームの進行には関係しない)
const skipFx=()=>{app.querySelectorAll('.fx').forEach(e=>e.classList.add('done'))};
let lastK='',lastT=0,opSeq=0;
const FINAL=new Set(['insGo','undo','redo','sanOk','wOk','wClue','insOk','insVote','insGot','insGive','insVoteGo','itoCheck','cRoll','hlCh','memFlip','rrPull','pickTo','again','next','game','menu','reset','kick','settle','addLocal','force']);
const fire=(c,ok)=>{
 if(c.confirm&&!ok){confirmAct=c;openSheet(`<p class="q" id="sheetTitle">${esc(c.confirm)}</p><div class="row"><button data-l="cyes">はい</button><button class="g" data-l="mclose">やめる</button></div>`);return}
 if(c.l){L[c.l]?.(c);if(c.keep&&!sheetEl().hidden)openSheet(null,c.l);return}
 if(!c.a)return;
 const fin=FINAL.has(c.a),k=c.a+':'+c.v+':'+JSON.stringify(c.f||{});if(fin&&k===lastK&&Date.now()-lastT<400)return;lastK=k;lastT=Date.now();
 const op=me.pid+'-'+(++opSeq)+'-'+rid();
 if(mode==='host')doAct(H.seat,c.a,c.v,c.f,true,c.ctx,op);
 else{if(fin){if(pending&&Date.now()-pending<1500)return;pending=Date.now();app.classList.add('busy')}
  const m={t:'act',a:c.a,v:c.v,f:c.f,ctx:c.ctx,op};outbox.set(op,{m,at:Date.now(),t:Date.now(),n:conn&&conn.open?1:0});
  if(conn&&conn.open)conn.send(m);else toast('接続中…つながったら送ります')}};
document.addEventListener('click',e=>{
 if(gestT&&e.detail>0)return; // ドラッグ直後の指離れはタップ扱いしない
 if(e.target.closest('.intro,.drum')){skipFx();return}
 if(e.target.id==='modal'){closeSheet();return}
 const b=e.target.closest('button');if(!b||b.disabled)return;
 if(b.dataset.slide&&e.detail>0&&!b.dataset.gest){toast(b.dataset.slide);b.closest('.slide')?.classList.add('nudge');setTimeout(()=>b.closest('.slide')?.classList.remove('nudge'),400);return}
 unlock();sfx('tap');if(mode)awake();
 if(b.dataset.copy){navigator.clipboard?.writeText(b.dataset.copy).then(()=>toast('コピーした'),()=>toast('コピーできませんでした'));return}
 const f={};app.querySelectorAll('[data-f]').forEach(i=>f[i.dataset.f]=i.value);
 fire({a:b.dataset.a,v:b.dataset.v,l:b.dataset.l,url:b.dataset.url,keep:b.dataset.keep,confirm:b.dataset.confirm,f,ctx:b.dataset.a?(app.querySelector('[data-ctx]')||{dataset:{}}).dataset.ctx:undefined})});
// KING'S CUP:カスタムの効果選択
document.addEventListener('change',e=>{const t=e.target;if(t.matches&&t.matches('select[data-kccust]')){unlock();fire({a:'kcCust',v:t.dataset.kccust+':'+t.value,f:{},ctx:(app.querySelector('[data-ctx]')||{dataset:{}}).dataset.ctx})}});
document.addEventListener('input',e=>{if(e.target.id==='wr'){const m=$('#wm');if(m)m.style.left=e.target.value+'%'}});
document.addEventListener('keydown',e=>{if(e.key!=='Enter'||!e.target.matches('input[type=text]'))return;const b=e.target.closest('.kc-free')?.querySelector('button')||e.target.closest('.card')?.querySelector('button:not(.mini)');if(b){e.preventDefault();b.click()}});


/* ================= 手で触る操作 =================
   入力方法を増やすだけ。最後は必ず既存のボタン(同じアクション)を押すので、判定・合札・重複防止は今までと同じ */
const press=sel=>{const b=sel&&app.querySelector(sel);if(!b||b.disabled)return false;b.dataset.gest='1';b.click();return true};
let gs=null,gestT=0;
const gReset=el=>{if(!el)return;el.style.transform='';el.classList.remove('dragging')};
app.addEventListener('pointerdown',e=>{
 const pk=e.target.closest('.peek');if(pk){pk.classList.add('open');gs={k:'peek',el:pk};return}
 const tr=e.target.closest('.meter .track');if(tr&&$('#wr')){gs={k:'dial',el:tr};dial(tr,e.clientX);e.preventDefault();return}
 const z=e.target.closest('[data-gz]');if(!z||e.button>0)return;
 const k=z.dataset.gz;if(k==='slide'?!e.target.closest('.thumb'):e.target.closest('button'))return;
 gs={k,el:k==='slide'?z.querySelector('.thumb'):z,z,x:e.clientX,y:e.clientY,t:Date.now(),id:e.pointerId};
 try{z.setPointerCapture(e.pointerId)}catch(_){}gs.el.classList.add('dragging');unlock()});
const dial=(tr,x)=>{const r=tr.getBoundingClientRect(),w=$('#wr');if(!w||!r.width)return;w.value=String(Math.round(Math.max(0,Math.min(100,(x-r.left)/r.width*100))));w.dispatchEvent(new Event('input',{bubbles:true}))};
app.addEventListener('pointermove',e=>{if(!gs)return;
 if(gs.k==='dial'){if(gs.el.isConnected)dial(gs.el,e.clientX);return}
 if(gs.k==='peek'||!gs.el.isConnected)return;
 const dx=e.clientX-gs.x,dy=e.clientY-gs.y;
 if(gs.k==='swipe')gs.el.style.transform=`translateY(${Math.max(-70,Math.min(70,dy))}px) rotate(${dy/14}deg)`;
 else if(gs.k==='flick'){if(!gs.el.classList.contains('c3-on'))gs.el.style.transform=`translate(${dx*.6}px,${dy*.6}px) rotate(${dx/6}deg)`}
 else if(gs.k==='drag')gs.el.style.transform=`translateY(${dy}px)`;
 else if(gs.k==='slide'){const max=gs.z.clientWidth-gs.el.offsetWidth-8;gs.max=max;gs.p=Math.max(0,Math.min(1,dx/max));gs.el.style.transform=`translateX(${gs.p*max}px)`}});
const gEnd=e=>{const g=gs;gs=null;if(!g)return;
 if(g.k==='peek'){g.el.classList.remove('open');return}
 if(g.k==='dial'||!g.el.isConnected)return;
 const dx=e.clientX-g.x,dy=e.clientY-g.y,dt=Math.max(1,Date.now()-g.t),dist=Math.hypot(dx,dy),cancel=e.type==='pointercancel';
 let ok=false;if(dist>10){gestT=1;setTimeout(()=>{gestT=0},0)}
 if(!cancel&&g.k==='swipe'&&Math.abs(dy)>45&&Math.abs(dy)>Math.abs(dx))ok=press(dy<0?g.z.dataset.up:g.z.dataset.down);
 else if(!cancel&&g.k==='flick'&&(dist>110||dist>55&&dist/dt>.35)){g.el.classList.add('thrown');
  const sp=Math.min(1,dist/dt/1.4),b=app.querySelector(g.z.dataset.go);if(b)b.dataset.v=(dx/dist*sp).toFixed(2)+','+(dy/dist*sp).toFixed(2);ok=press(g.z.dataset.go)}
 else if(!cancel&&g.k==='slide'&&g.p>=.88)ok=press('.slide .thumb');
 else if(!cancel&&g.k==='drag'){const h=g.el.offsetHeight||44,n=Math.round(dy/h);if(n){const ctx=(app.querySelector('[data-ctx]')||{dataset:{}}).dataset.ctx;for(let i=0;i<Math.abs(n);i++)fire({a:'mv',v:n>0?'1':'-1',f:{},ctx});ok=true;sfx('tap')}}
 if(ok)buzz('tap');if(g.el.isConnected)gReset(g.el)};
app.addEventListener('pointerup',gEnd);app.addEventListener('pointercancel',gEnd);
app.addEventListener('contextmenu',e=>{if(e.target.closest('.peek,[data-gz]'))e.preventDefault()});
document.addEventListener('keydown',e=>{const pk=e.target.closest&&e.target.closest('.peek');if(pk&&(e.key===' '||e.key==='Enter')){e.preventDefault();pk.classList.toggle('open')}});
document.addEventListener('focusout',e=>{if(e.target.classList&&e.target.classList.contains('peek'))e.target.classList.remove('open')});

/* ================= 画面の部品 ================= */
const nm=id=>{const p=pl(id);return esc(p?p.name:'?')};
// 自分だけのカード。設定「伏せる」のときは押している間だけ表になる
const peek=(inner,cls='')=>`<div class="card center peek ${cls}" tabindex="0" role="button" aria-label="自分のカード(押している間だけ表示)"><div class="peek-in">${inner}</div><div class="peek-cv" aria-hidden="true"><b>長押しでめくる</b><span>周りに見られないように</span></div></div>`;
const drinkFor=id=>!!(pl(id)&&pl(id).adult);
const penText=id=>drinkFor(id)?`${H.sips}口飲む`:'20歳未満・未確認なのでセーフ';
const G=(type,pid,phase)=>{const g=H.g;return g&&g.type===type&&g.phase!=='done'&&(!phase||g.phase===phase)&&g.ps.includes(pid)?g:null};
const isHost=pid=>onDevice(pid);
const sound=(k,sid,delay=0)=>`<i hidden data-sfx="${k}" data-sid="${sid}" data-delay="${delay}"></i>`;
const fx=(cls,id,inner='',tag='div',attrs='')=>`<${tag} class="fx ${cls}" data-fx="${id}" ${attrs}>${inner}</${tag}>`;
const passBtn=(pid,id)=>onDevice(pid)&&onDevice(id)&&id!==pid?` <button class="g mini" data-a="seat" data-v="${esc(id)}">${nm(id)}に渡す</button>`:'';
const STW={'確認状況':['確認済み','まだ'],'投票状況':['投票済み','まだ'],'選択状況':['選択済み','まだ'],'予想状況':['予想済み','まだ'],'回答状況':['回答済み','まだ']};
const status=(pid,ids,ok,label='回答状況',dl,tl)=>{const w=STW[label]||['済み','まだ'];dl=dl||w[0];tl=tl||w[1];return `<div class="card"><b>${label}</b><p>${ids.map(id=>{const off=pl(id)&&!pl(id).on,d=ok(id);return `<span class="st ${d?'done':off?'off':'todo'}">${d?'✓ ':''}${nm(id)}<small>${d?dl:off?'切断中':tl}</small></span>${d?'':passBtn(pid,id)}`}).join('')}</p>${isHost(pid)&&!ids.every(ok)?'<button class="g" data-a="force">待たずに進める(ホスト)</button>':''}</div>`};
const labelRows=marks=>{const rows=[],out=[];marks.map((m,i)=>({m,i})).sort((a,b)=>a.m.v-b.m.v).forEach(({m,i})=>{if(!m.l){out[i]=0;return}let r=rows.findIndex(end=>m.v-end>=13);if(r<0){r=rows.length;rows.push(-99)}rows[r]=m.v;out[i]=r});return{out,n:Math.max(1,rows.length)}};
const meter=(pair,marks,t,cls='')=>{const LR=labelRows(marks),z=t==null?'':[[15,.25],[9,.45],[4,.7]].map(([w,o])=>`<div class="zone" style="left:${t-w}%;width:${w*2}%;opacity:${o}"></div>`).join('');
 return `<div class="meter ${cls}"><div class="ends"><span>← ${esc(pair[0])}</span><span>${esc(pair[1])} →</span></div><div class="track" style="height:${Math.max(56,LR.n*26+8)}px">${z}${marks.map((m,i)=>`<div class="mk ${m.c||''}" ${m.id?`id="${m.id}"`:''} style="left:${m.v}%;--i:${i}">${m.l?`<span style="top:${4+LR.out[i]*26}px;${m.v>75?'left:auto;right:7px':''}">${m.l}</span>`:''}</div>`).join('')}</div></div>`};
const rulesBox=type=>{const g=GAMES.find(x=>x.id===type);return g?`<details class="rules"><summary>遊び方</summary><ol>${g.rules.map(r=>`<li>${r}</li>`).join('')}</ol></details>`:''};
const gameImg=type=>`img/games/${type}.png`;
const badge=type=>`<div class="ghead"><img src="${gameImg(type)}" alt="${GAMES.find(x=>x.id===type).name}"></div>`;
// ゲーム開始の演出(各スマホで1回だけ)
const intro=(g,pid)=>fx('intro',g.id+'i',`<img src="${gameImg(g.type)}" alt=""><p>スタート！</p>`)+sound('start',g.id+'s'+pid);
const confetti=()=>`<div class="confetti">${range(28).map(i=>`<i style="left:${rnd(100)}%;--d:${(rnd(60)/100).toFixed(2)}s;--x:${rnd(80)-40}px;--r:${rnd(720)}deg;background:${pick(['#E2AD48','#C3262B','#FBEFD6','#58B36A','#2F6FC4'])}"></i>`).join('')}</div>`;

const nx=(k,t)=>`<div class="nextact ${k}"><span>${{act:'あなたの番',done:'完了',wait:'待機中'}[k]}</span><p>${t}</p></div>`;
const NX={
 san:(g,p)=>g.done[p]?['done','回答済み。みんなを待っています']:['act',p===g.host?'自分の1〜3位を3つ選んで「決定」':`${nm(g.host)}の1〜3位を予想して「決定」`],
 ito:(g,p)=>['act',(g.words||{})[p]?'名前をドラッグして小さい順に並ぶ。全員そろったら「答え合わせ」':'自分の数字を表す例えを入力して「出す」'],
 ins:(g,p)=>g.phase==='setup'?(isHost(p)?['act','質問時間とマスターを決めて「役職を配る」']:['wait','ホストが設定しています']):g.phase==='role'?(g.ready[p]?['done','確認済み。みんなを待っています']:['act','役職を確認して「隠す」']):g.phase==='q'?(p===g.m?['act','正解が出たら「正解が出た！」']:['act',`マスター${nm(g.m)}に、はい・いいえで答えられる質問をしよう`]):g.phase==='d'?['act','話し合い。インサイダーは誰？']:(g.votes[p]?['done','投票済み。みんなを待っています']:['act','インサイダーだと思う人に投票']),
 wave:(g,p)=>p===g.psy?(g.phase==='clue'?['act','ヒントを1つ入れて送る']:['wait','みんなの予想を待っています']):g.phase==='clue'?['wait',`${nm(g.psy)}がヒントを考え中`]:(g.gs[p]!=null?['done','予想済み。みんなを待っています']:['act','スライダーで位置を決めて「決定」']),
 hl:(g,p)=>!g.st[p].alive?['wait','脱落。みんなを見守ろう']:g.ch[p]?['done','選択済み。みんなを待っています']:['act','次のカードは上か下か。カードを上下にはじく'],
 chin:(g,p)=>g.hs[p]?['done','確定。みんなを待っています']:g.rolling?.[p]?['wait','サイコロが転がっています…']:['act',(g.tries[p]||0)?'目なし！ もう一度振ろう':'お椀をはじいてサイコロを振る'],
 mem:(g,p)=>g.phase==='reveal'?['wait','2枚の数字を確認しよう']:p===memCur(g)?['act',g.open.length?'2枚目を選ぼう':'1枚目を選ぼう']:['wait',`${nm(memCur(g))}の番`],
 kc:(g,p)=>g.phase==='setup'?(onDevice(p)?['act','モードを選んで「ゲーム開始」']:['wait','ホストが準備しています']):g.phase==='final'?['act','最後のキング！最終チャレンジ']:g.phase==='fx'?(kcCtl(g,p,onDevice(p))?['act','カードの効果を進めよう']:['wait',`${nm(g.fx.by)}のカードの効果`]):(p===kcCur(g)||onDevice(p)?['act',`${nm(kcCur(g))}の番:好きなカードを1枚引く`]:['wait',`${nm(kcCur(g))}がカードを選んでいます`]),
 rr:(g,p)=>p===rrCur()?['act','あなたの番。引き金を右へスライド']:['wait',`${nm(rrCur())}の番`],
 npc:(g,p)=>g.phase==='setup'?(onDevice(p)?['act','ボットの人数を決めて「スタート」']:['wait','ホストが準備しています']):['act','NPCに紛れて、ほかのプレイヤーを見つけよう']
};
const handScreen=id=>`<i hidden data-ctx="${ctxOf()}"></i><div class="hand"><p class="muted">スマホを渡してください</p><p class="big">${nm(id)}</p><p class="muted">本人以外は画面を見ないで</p><button data-a="seatOk">${nm(id)}です、見る</button><button class="g" data-a="seatNo">やめる</button></div>`;
const frame=pid=>`<i hidden data-ctx="${ctxOf()}"></i>`+frame0(pid);
const frame0=pid=>{const dv=onDevice(pid),seats=dv&&H.local.length?`<div class="seats">${[H.host,...H.local].filter(pl).map(id=>`<button class="g mini ${id===pid?'on':''}" data-a="seat" data-v="${esc(id)}">${nm(id)}</button>`).join('')}</div>`:'';
 return `<div class="top"><span class="who">${H.offline?'1台モード':`<b>${esc(code)}</b>`} ${H.players.filter(p=>p.on).length}人</span><span>${nm(pid)}</span>${dv&&(H.g&&H.g.phase!=='done'||H.view==='settle')?`<button class="g mini" data-a="menu" ${H.g&&H.g.phase!=='done'?'data-confirm="ゲームを中断してメニューに戻りますか？"':''}>中断</button>`:''}<button class="g mini" data-l="settings">設定</button><button class="g mini" data-l="leave" data-confirm="${pid===H.host&&!H.offline?'部屋から出ますか？ホストが出ると部屋が閉じます':'部屋から出ますか？'}">退出</button></div>${seats}${body(pid)}`};
const body=pid=>{const g=H.g;
 if(H.view==='settle')return '<i hidden data-scr="settle"></i>'+settle(pid);
 if(!g)return `<i hidden data-scr="hub-${pid}"></i>`+hub(pid);
 if(g.phase==='done')return `<i hidden data-scr="r-${g.id}-${pid}"></i>`+result(pid);
 if(!g.ps.includes(pid))return `${badge(g.type)}<div class="card"><p>このゲームの途中で入ったので、次のゲームから参加。</p></div>${scores(pid)}`;
 const [k,t]=NX[g.type](g,pid);
 return `<i hidden data-scr="g-${g.id}-${g.phase}-${pid}"></i>`+intro(g,pid)+badge(g.type)+nx(k,t)+P[g.type](pid)+(isHost(pid)?'<button class="g" data-a="redo" data-confirm="結果を残さず、同じゲームを最初からやり直しますか？(お題・カードは配り直し)">配り直してやり直す(ホスト)</button>':'')+rulesBox(g.type)};
const scores=pid=>`<div class="card"><table><tr><th>名前</th><th class="n">勝</th><th class="n">負</th><th class="n">飲</th>${isHost(pid)&&!H.g?'<th></th>':''}</tr>${H.players.map(p=>`<tr><td>${esc(p.name)}${p.on?'':' <span class="muted">(切断)</span>'}${H.local.includes(p.id)?` <span class="muted">(この端末・${p.age==='adult'?'20歳以上':p.age==='minor'?'20歳未満':'年齢未確認'})</span>`:''}</td><td class="n">${p.w}</td><td class="n">${p.l}</td><td class="n">${p.pen}</td>${isHost(pid)&&!H.g?`<td class="n">${p.id!==H.host?`<button class="g mini" data-a="kick" data-v="${esc(p.id)}" aria-label="${esc(p.name)}を外す" data-confirm="${esc(p.name)}を外しますか？">外す</button>`:''}</td>`:''}</tr>`).join('')}</table></div>`;
const qrSvg=url=>{try{if(typeof qrcode!=='function')return'';const q=qrcode(0,'M');q.addData(url);q.make();return q.createSvgTag({cellSize:4,margin:2,scalable:true})}catch(e){return''}};
const hub=pid=>{const on=H.players.filter(p=>p.on).length;
 if(!isHost(pid))return `${nx('wait','ホストがゲームを選んでいます')}<div class="card"><b>今のルール</b><p>${SCOPES.find(s=>s[0]===H.scope)[1]}が飲む(${H.sips}口)</p></div>${scores(pid)}`;
 const url=H.offline?'':joinUrl(code);
 const invite=H.offline?'':`<div class="card invite"><div class="inv-top"><div><p class="muted">この合言葉で入ってもらう</p><p class="code">${esc(code)}</p><p class="muted">QRを読むか、招待を送ってね</p></div><div class="qr">${qrSvg(url)}</div></div><div class="row"><button class="g" data-l="share" data-url="${esc(url)}">招待を送る</button><button class="g" data-copy="${esc(url)}">URLをコピー</button></div><button class="g ${H.locked?'on':''}" data-a="lock">${H.locked?'締め切り中(タップで解除)':'部屋を締め切る'}</button></div>`;
 const local=`<div class="card"><b>このスマホで遊ぶ人を追加</b><p class="muted">スマホを持っていない人。順番が来たら画面の指示でスマホを渡します</p><input type="text" data-f="lname" data-k="local" maxlength="10" placeholder="名前" aria-label="追加する人の名前"><p class="muted">その人の年齢を聞いて、当てはまるボタンで追加。20歳未満と未確認の人は飲みません(セーフ)</p><div class="row wrap3"><button class="g" data-a="addLocal" data-v="1" ${H.players.length>=10?'disabled':''}>20歳以上</button><button class="g" data-a="addLocal" data-v="m" ${H.players.length>=10?'disabled':''}>20歳未満</button><button class="g" data-a="addLocal" data-v="0" ${H.players.length>=10?'disabled':''}>未確認</button></div></div>`;
 const rules=`<div class="card"><b>誰が飲む？</b><div class="row wrap3">${SCOPES.map(([k,l])=>`<button class="g ${H.scope===k?'on':''}" data-a="scope" data-v="${k}">${l}</button>`).join('')}</div>
 <b>飲む量</b><div class="row"><button class="g ${H.sips===1?'on':''}" data-a="sips" data-v="1">1口</button><button class="g ${H.sips===2?'on':''}" data-a="sips" data-v="2">2口</button></div><p class="muted">飲酒は任意。ソフトドリンク・パスで参加OK。20歳未満・年齢未確認の人は飲酒不可。一気はなし</p></div>`;
 return `${nx('act','ゲームを選んでタップ')}${invite}<h2 class="marquee">ゲームを選ぶ</h2><div class="menu">${GAMES.map(g=>`<button class="game" data-a="game" data-v="${g.id}" ${on<g.min?'disabled':''} aria-label="${g.name}:${g.d}(${g.min}人から)"><img src="${gameImg(g.id)}" alt="" loading="lazy"><b class="gname">${g.name}</b><small>${g.c}</small><em>${g.min}人〜</em></button>`).join('')}</div>
 ${rules}${scores(pid)}${local}<button class="ng" data-a="settle">成績を見る</button>`};

/* --- 結果発表:ドラムロール → ハンコ → 中身 --- */
const waveList=g=>`<div class="card"><b>予想の一覧(正解 ${g.t})</b><table><tr><th>名前</th><th class="n">予想</th><th class="n">ズレ</th></tr>${g.ps.filter(x=>x!==g.psy&&g.gs[x]!=null).sort((a,b)=>Math.abs(g.gs[a]-g.t)-Math.abs(g.gs[b]-g.t)).map(x=>`<tr><td>${nm(x)}</td><td class="n">${g.gs[x]}</td><td class="n">${Math.abs(g.gs[x]-g.t)}</td></tr>`).join('')}</table></div>`;
const result=pid=>{const g=H.g,r=g.res,win=r.win.includes(pid),drink=r.drinkers.some(x=>x.id===pid)&&drinkFor(pid),lose=r.lose.includes(pid);
 const kind=drink?'drink':win?'win':lose?'safe':'even';
 const stampTxt={drink:'飲め！',win:'勝ち！',safe:'負け…でもセーフ',even:'セーフ'}[kind];
 const id=g.id+'r'+pid;
 const canPick=r.pick&&!r.picked&&r.win.some(w=>w===pid||(onDevice(pid)&&onDevice(w)));
 const pickUi=r.pick&&!r.picked?(canPick?`<div class="card pickcard"><b>${r.win.length>1?'勝った人で相談して':nm(r.win[0])+'が'}、飲む人を指名！</b><div class="row wrap3">${g.ps.filter(x=>!r.win.includes(x)||g.ps.length===1).map(x=>`<button data-a="pickTo" data-v="${esc(x)}">${nm(x)}</button>`).join('')}</div></div>`:`<div class="card"><p>${r.win.map(nm).join('・')}が飲む人を指名中…</p></div>`):'';
 const dk=r.drinkers.filter(x=>drinkFor(x.id)),pass=r.drinkers.filter(x=>!drinkFor(x.id));
 const drinkers=dk.length||pass.length?`<div class="card drinkers"><b>飲む人</b>${dk.length?dk.map(x=>`<p class="pen big2">${nm(x.id)}:${H.sips}口</p>`).join(''):'<p class="big2">なし</p>'}${pass.length?`<p class="muted">${pass.map(x=>nm(x.id)).join('・')}は20歳未満・未確認なのでセーフ</p>`:''}</div>`:(r.pick&&!r.picked?'':'<div class="card drinkers"><b>飲む人</b><p class="big2">なし</p></div>');
 return `${fx('reveal '+kind,id,`<div class="drum"><span>結果発表</span></div>${kind==='win'?confetti():''}${kind==='drink'?'<div class="flash"></div>':''}<p class="stamp ${kind}">${stampTxt}</p>`)}
 ${sound('drum',id+'d')}${sound(kind==='drink'?'drink':kind==='win'?'win':'reveal',id+'s',800)}
 <div class="fx after" data-fx="${id}a">${badge(g.type)}${canPick?nx('act','飲む人を指名しよう'):''}<h2>${r.title}</h2>${pickUi}${drinkers}<div class="card body">${r.body}</div>${g.type==='wave'?waveList(g):''}
 ${isHost(pid)?`<button class="nextbig" data-a="again">次へ(もう1回)</button><div class="row"><button class="g" data-a="next">別のゲーム(おまかせ)</button><button class="g" data-a="menu">メニュー</button></div>`:nx('wait','ホストが次を選んでいます')}${scores(pid)}</div>`};
const settle=pid=>{const o=[...H.players].sort((a,b)=>b.w-a.w||a.l-b.l),n=o.length,king=[...H.players].sort((a,b)=>b.l-a.l)[0];
 return `${sound('win','settle'+o.map(p=>p.w+'.'+p.l).join(','))}<h2>今日の成績</h2>${n?`<div class="card center"><p class="muted">MVP</p><p class="big">${esc(o[0].name)}</p><p>${o[0].w}勝${o[0].l}敗</p>${king&&king.l?`<p class="muted">負け王:${esc(king.name)}(${king.l}敗)</p>`:''}</div>`:''}
 <div class="card"><table><tr><th>順位</th><th>名前</th><th class="n">勝</th><th class="n">負</th><th class="n">飲</th></tr>${o.map((p,r)=>`<tr><td>${r+1}</td><td>${esc(p.name)}</td><td class="n">${p.w}</td><td class="n">${p.l}</td><td class="n">${p.pen}</td></tr>`).join('')}</table></div>
 ${isHost(pid)?'<button class="ng" data-a="reset" data-confirm="成績を全部リセットしますか？">成績をリセット</button><button class="g" data-a="menu">メニューへ</button>':''}`};

/* ================= 勝ち負けの決着 ================= */
// win:勝った人 lose:負けた人 worst:一番負けた人 → ホストの設定で罰を受ける人を決める
const finish=(title,body,o)=>{const g=H.g,win=uniq(o.win||[]),lose=uniq(o.lose||[]).filter(x=>!win.includes(x)),worst=uniq(o.worst&&o.worst.length?o.worst:lose);
 win.forEach(id=>{const p=pl(id);if(p)p.w++});lose.forEach(id=>{const p=pl(id);if(p)p.l++});
 let ids=[],pk=false;
 if(o.drink)ids=uniq(o.drink);else if(H.scope==='lose')ids=lose;else if(H.scope==='worst')ids=worst;else if(H.scope==='notwin')ids=g.ps.filter(x=>!win.includes(x));else if(H.scope==='all')ids=g.ps;
 else if(H.scope==='pick'){if(win.length)pk=true;else ids=lose}
 const drinkers=ids.map(id=>{const p=pl(id);if(p&&drinkFor(id))p.pen++;return{id,t:penText(id)}});
 g.phase='done';g.res={title,body,win,lose,drinkers,pick:pk,picked:null}};
/* ================= ゲーム ================= */
const I={},P={},A={},F={};
A.mode=(p,v)=>{if(v==='soft'||(v==='drink'&&pl(H.host).adult))H.mode=v};
A.scope=(p,v)=>{if(SCOPES.some(s=>s[0]===v))H.scope=v};
A.sips=(p,v)=>{if(v==='1'||v==='2')H.sips=+v};
A.game=(p,v)=>{const gm=GAMES.find(x=>x.id===v);const ps=H.players.filter(x=>x.on).map(x=>x.id);if(!gm||ps.length<gm.min)return;H.view='hub';I[v](ps);H.g.id=rid()};
// 確定の取り消し(全員そろう前だけ。そろった瞬間に結果へ進むので、その後の取り消しは合札違いで無効)
A.undo=pid=>{const g=H.g;if(!g||g.phase==='done'||!g.ps.includes(pid))return;
 if(g.type==='san'&&g.done[pid])delete g.done[pid];
 else if(g.type==='wave'&&g.phase==='guess'&&g.gs[pid]!=null)delete g.gs[pid];
 else if(g.type==='hl'&&g.phase==='play'&&g.ch[pid])delete g.ch[pid]};
// 配り直し:結果を記録せず同じゲームを最初から。出題者の順番は進めない
A.redo=()=>{const g=H.g;if(!g||g.phase==='done')return;if(['san','wave'].includes(g.type))H.turn=Math.max(0,H.turn-1);A.game(H.host,g.type)};
A.again=()=>{if(H.g)A.game(H.host,H.g.type)};
A.next=()=>{const on=H.players.filter(p=>p.on).length,cur=H.g&&H.g.type,ok=GAMES.filter(g=>g.min<=on&&g.id!==cur);if(ok.length)A.game(H.host,pick(ok).id)};
A.menu=()=>{H.g=null;H.view='hub';H.hand=null};
A.settle=()=>{H.view='settle'};
A.reset=()=>{H.players.forEach(p=>{p.w=0;p.l=0;p.pen=0});H.view='hub'};
A.force=()=>{const g=H.g;if(g&&g.phase!=='done'&&F[g.type])F[g.type]()};
A.pickTo=(pid,v,f,hd)=>{const g=H.g,r=g&&g.phase==='done'&&g.res;if(!r||!r.pick||r.picked||!g.ps.includes(v))return;
 if(!r.win.some(w=>w===pid||(hd&&onDevice(w))))return;r.picked=v;const p=pl(v);if(p)p.pen++;r.drinkers.push({id:v,t:penText(v)})};
// 1台モードの席
A.seat=(p,v)=>{if(!pl(v)||!onDevice(v))return;if(v===H.seat){H.hand=null;return}H.hand=v};
A.seatOk=()=>{if(H.hand&&pl(H.hand))H.seat=H.hand;H.hand=null};
A.seatNo=()=>{H.hand=null};
A.addLocal=(p,v,f)=>{const n=String(f.lname||'').trim().slice(0,10);if(!n||H.players.length>=10)return;const id='L'+rid();H.players.push({id,name:n,w:0,l:0,pen:0,on:true,age:v==='1'?'adult':v==='m'?'minor':'unknown',adult:v==='1',ageSet:true});H.local.push(id)};
A.lock=()=>{H.locked=!H.locked};
A.kick=(p,v)=>{if(v===H.host||H.g)return;const i=H.players.findIndex(x=>x.id===v);if(i<0)return;H.players.splice(i,1);H.local=H.local.filter(x=>x!==v);const c=conns.get(v);if(c){try{c.send({t:'kicked'})}catch(e){}setTimeout(()=>{try{c.close()}catch(e){}},300)}conns.delete(v);if(!v.startsWith('L'))(H.banned=H.banned||[]).push(v);if(H.seat===v)H.seat=H.host};

/* --- サンレンタン(全員同時に回答) --- */
I.san=ps=>{const t=pickTopic(SAN);H.g={type:'san',ps,host:ps[H.turn++%ps.length],q:t.q,o:t.o,sel:{},done:{},phase:'pick'}};
P.san=pid=>{const g=H.g,st=status(pid,g.ps,id=>!!g.done[id]);
 const title=pid===g.host?'あなたが出題者:自分の1〜3位':`${nm(g.host)}の1〜3位を予想`;
 if(g.done[pid])return `<h2>${title}</h2><p class="q">${esc(g.q)}</p><p>回答済み。みんなを待っています</p><button class="g" data-a="undo">やっぱり選び直す</button>${st}`;
 const s=g.sel[pid]||[];
 return `<h2>${title}</h2><p class="q">${esc(g.q)}</p>${g.o.map((o,i)=>{const r=s.indexOf(i);return `<button class="opt ${r>=0?'sel':''}" data-a="rank" data-v="${i}"><i class="${r>=0?'r'+(r+1):''}">${r>=0?r+1:''}</i>${esc(o)}</button>`}).join('')}
 <p class="muted">タップした順に1位・2位・3位。もう一度タップで取り消し</p><button data-a="sanOk" ${s.length<3?'disabled':''}>決定</button>${st}`};
A.rank=(pid,v)=>{const g=G('san',pid);if(!g||g.done[pid])return;const i=+v;if(!(i>=0&&i<7))return;const s=g.sel[pid]=g.sel[pid]||[],k=s.indexOf(i);if(k>=0)s.splice(k,1);else if(s.length<3)s.push(i)};
A.sanOk=pid=>{const g=G('san',pid);if(!g||g.done[pid]||(g.sel[pid]||[]).length!==3)return;g.done[pid]=[...g.sel[pid]];if(g.ps.every(id=>g.done[id]))sanEnd()};
F.san=()=>{if(!H.g.done[H.g.host])return A.menu();sanEnd()};
const scoreSan=(g,a)=>{const c=g.filter(x=>a.includes(x)).length;
 if(g.every((x,i)=>x===a[i]))return[6,'サンレンタン'];if(c===3)return[4,'サンレンプク'];
 if(g[0]===a[0]&&g[1]===a[1])return[3,'ニレンタン'];if(c===2)return[2,'プクプク'];if(g[0]===a[0])return[1,'タン'];return[0,'ハズレ']};
const sanEnd=()=>{const g=H.g,ans=g.done[g.host],gs=g.ps.filter(id=>id!==g.host&&g.done[id]);
 const Ls=gs.map(id=>[id,...scoreSan(g.done[id],ans)]);
 const mx=Math.max(0,...Ls.map(x=>x[1])),mn=Math.min(...Ls.map(x=>x[1]));
 const win=Ls.filter(x=>x[1]===mx&&mx>0).map(x=>x[0]);
 let lose=mn<mx||mx===0?Ls.filter(x=>x[1]===mn).map(x=>x[0]):[];
 const flop=Ls.length&&mx<2;if(flop)lose=[...lose,g.host];
 if(Ls.some(x=>x[1]===6))win.push(g.host);
 const sh=a=>a.map((x,i)=>`<b>${i+1}位</b> ${esc(g.o[x])}`).join(' ');
 finish('答え合わせ',`<p class="q">${esc(g.q)}</p><p class="answer"><b>${nm(g.host)}の答え</b><br>${sh(ans)}</p>${Ls.map(([id,s,l])=>`<p>${nm(id)}:<b>${l}(${s}点)</b><br><span class="muted">${sh(g.done[id])}</span></p>`).join('')}${flop?`<p class="muted">全員2点未満。${nm(g.host)}も負け</p>`:''}${Ls.some(x=>x[1]===6)?`<p class="muted">サンレンタンが出たので${nm(g.host)}も勝ち</p>`:''}`,{win,lose})};

/* --- ito(自分の数字は自分のスマホにだけ表示) --- */
I.ito=ps=>{const nums={};shuffle(range(100).map(x=>x+1)).slice(0,ps.length).forEach((n,i)=>nums[ps[i]]=n);H.g={type:'ito',ps,th:pickTopic(ITO),nums,order:shuffle(ps),phase:'play'}};
P.ito=pid=>{const g=H.g,k=g.order.indexOf(pid),others=H.local.length&&onDevice(pid)?`<p class="muted">この端末の人の数字は、上の名前ボタンでスマホを渡して確認</p>`:'';
 return `<div class="card center itoth"><p class="muted">お題</p><p class="q">${esc(g.th.t)}</p><p class="scale"><span>1 ${esc(g.th.lo)}</span><span>100 ${esc(g.th.hi)}</span></p></div>${peek(`<p class="muted">${nm(pid)}の数字(人に見せない)</p><div class="pc num">${face(g.nums[pid])}</div>`)}${others}
 <div class="card itoword"><b>自分の例え(数字は書かない)</b><div class="inrow"><input type="text" data-f="word" data-k="${g.id}-w-${esc(pid)}" maxlength="20" placeholder="例:${g.th.t.includes('動物')?'ライオン':'ゾウ'}" value="${esc((g.words||{})[pid]||'')}" aria-label="自分の例え"><button class="g" data-a="itoWord">${(g.words||{})[pid]?'変える':'出す'}</button></div><p class="muted">みんなの画面の並び順に表示される。名前を上下にドラッグ(または↑↓)して小さい順に並ぼう</p></div>
 <div class="card"><b class="edge">↑ 小さい(${esc(g.th.lo)})</b><ul class="ord">${g.order.map((id,i)=>`<li class="${id===pid?'me':''}" ${id===pid?'data-gz="drag"':''}><b>${i+1}</b><span>${nm(id)}${(g.words||{})[id]?`<em class="itow">「${esc(g.words[id])}」</em>`:'<em class="itow none">考え中…</em>'}</span>${id===pid?`<button class="g mini" data-a="mv" data-v="-1" ${k===0?'disabled':''} aria-label="上へ">↑</button><button class="g mini" data-a="mv" data-v="1" ${k===g.order.length-1?'disabled':''} aria-label="下へ">↓</button>`:''}</li>`).join('')}</ul><b class="edge">↓ 大きい(${esc(g.th.hi)})</b></div>
 <button data-a="itoCheck">全員並んだ、答え合わせ</button>`};
A.itoWord=(pid,v,f)=>{const g=G('ito',pid);if(!g)return;const w=String(f.word||'').trim().slice(0,20);g.words=g.words||{};if(w)g.words[pid]=w;else delete g.words[pid]};
A.mv=(pid,v)=>{const g=G('ito',pid);if(!g)return;const o=g.order,i=o.indexOf(pid),j=i+(+v>0?1:-1);if(i<0||j<0||j>=o.length)return;[o[i],o[j]]=[o[j],o[i]]};
A.itoCheck=pid=>{const g=G('ito',pid);if(!g)return;const sorted=[...g.order].sort((a,b)=>g.nums[a]-g.nums[b]);
 const wrong=g.order.filter((id,i)=>sorted[i]!==id),right=g.ps.filter(id=>!wrong.includes(id));
 finish(wrong.length?`${wrong.length}人ズレ`:'全員成功！',`<p class="q">${esc(g.th.t)}</p><ul class="ord reveal-list">${g.order.map(id=>`<li><span class="${wrong.includes(id)?'pen':''}">${wrong.includes(id)?'✕':'✓'} ${nm(id)}${(g.words||{})[id]?`<em class="itow">「${esc(g.words[id])}」</em>`:''}</span><b>${g.nums[id]}</b></li>`).join('')}</ul>`,{win:wrong.length?right:g.ps,lose:wrong})};

/* --- インサイダー(役職は本人のスマホにだけ) --- */
I.ins=ps=>{H.g={type:'ins',ps,ready:{},votes:{},phase:'setup',qt:H.insT||3,mset:ps.includes(H.insM)?H.insM:'rand'}};
// 準備:質問時間(分)とマスター(おまかせ/指名)。決めたら役職を配る
A.insTime=(p,v)=>{const g=G('ins',p,'setup');const n=+v;if(!g||![2,3,4,5].includes(n))return;g.qt=H.insT=n};
A.insMaster=(p,v)=>{const g=G('ins',p,'setup');if(!g||(v!=='rand'&&!g.ps.includes(v)))return;g.mset=H.insM=v};
A.insGo=p=>{const g=G('ins',p,'setup');if(!g)return;g.m=g.mset==='rand'?pick(g.ps):g.mset;g.ins=pick(g.ps.filter(x=>x!==g.m));g.w=pickTopic(WORDS);g.phase='role'};
const roleCard=(g,pid)=>pid===g.m?`<p class="big">マスター</p><p>お題 <b class="big">${esc(g.w)}</b></p><p>質問に「はい・いいえ・わからない」だけで答える</p>`
 :pid===g.ins?`<p class="big pen">インサイダー</p><p>お題 <b class="big">${esc(g.w)}</b></p><p>庶民のふりをして正解に誘導。最後にバレたら負け</p>`
 :`<p class="big">庶民</p><p>マスターに質問して、${g.qt||3}分以内にお題を当てよう。答えを知るインサイダーが紛れてる</p>`;
P.ins=pid=>{const g=H.g;
 if(g.phase==='setup')return `<div class="card"><b>質問時間</b><div class="row wrap3">${[2,3,4,5].map(n=>`<button class="g ${g.qt===n?'on':''}" data-a="insTime" data-v="${n}" ${isHost(pid)?'':'disabled'}>${n}分</button>`).join('')}</div>
  <b>マスター(お題を知っていて、質問に答える人)</b><div class="row wrap3"><button class="g ${g.mset==='rand'?'on':''}" data-a="insMaster" data-v="rand" ${isHost(pid)?'':'disabled'}>おまかせ</button>${g.ps.map(id=>`<button class="g ${g.mset===id?'on':''}" data-a="insMaster" data-v="${esc(id)}" ${isHost(pid)?'':'disabled'}>${nm(id)}</button>`).join('')}</div><p class="muted">インサイダーはマスター以外からランダム</p></div>${isHost(pid)?'<button data-a="insGo">役職を配る</button>':''}`;
 if(g.phase==='role')return `<h2>${nm(pid)}の役職</h2>${g.ready[pid]?'<div class="card center"><p>確認済み(役職は隠しています)</p></div><p>みんなを待っています</p>':`${peek(roleCard(g,pid),'flipin')}<button data-a="insOk">確認した、隠す</button>`}${status(pid,g.ps,id=>!!g.ready[id],'確認状況')}`;
 if(g.phase==='q')return `<div class="card center"><p>質問タイム ／ マスター:<b>${nm(g.m)}</b></p><p class="huge timer" data-rem="${g.end-Date.now()}"></p></div>
  ${pid===g.m?`<div class="card center"><p>お題 <b class="big">${esc(g.w)}</b></p></div><button data-a="insGot">正解が出た！</button>`:pid===g.ins?`<p class="muted">あなたはインサイダー(お題:${esc(g.w)})</p>`:''}${pid!==g.m&&onDevice(pid)&&onDevice(g.m)?`<button class="g" data-a="insGot">正解が出た！(マスター${nm(g.m)}が判定)</button>`:pid===g.m?'':'<p>マスターに質問して当てよう</p>'}
  ${isHost(pid)?'<button class="ng" data-a="insGive" data-confirm="ギブアップしますか？全員の負けになります">ギブアップ(ホスト)</button>':''}`;
 if(g.phase==='d')return `<div class="card center"><p>お題は「${esc(g.w)}」。インサイダーは誰？</p><p class="huge timer" data-rem="${g.end-Date.now()}"></p><p class="muted">話し合い:質問にかかった時間に応じて30〜90秒</p></div>${isHost(pid)?'<button data-a="insVoteGo">投票へ(ホスト)</button>':''}`;
 if(g.votes[pid])return `<h2>投票済み</h2>${status(pid,g.ps,id=>!!g.votes[id],'投票状況')}`;
 return `<h2>${nm(pid)}の投票:インサイダーは誰？</h2>${g.ps.filter(id=>id!==pid).map(id=>`<button class="g" data-a="insVote" data-v="${esc(id)}" data-confirm="${nm(id)}に投票しますか？(変更できません)">${nm(id)}</button>`).join('')}${status(pid,g.ps,id=>!!g.votes[id],'投票状況')}`};
const insStart=()=>{const g=H.g;g.phase='q';g.t0=Date.now();g.end=g.t0+(g.qt||3)*60000};
A.insOk=pid=>{const g=G('ins',pid,'role');if(!g)return;g.ready[pid]=1;if(g.ps.every(id=>g.ready[id]))insStart()};
A.insGot=pid=>{const g=G('ins',pid,'q');if(!g||(pid!==g.m&&!onDevice(pid)))return;if(Date.now()>=g.end){insFail();return}const used=(Date.now()-g.t0)/1000;g.end=Date.now()+Math.min(90,Math.max(30,Math.round(used)))*1000;g.phase='d'};
A.insGive=()=>{if(H.g&&H.g.type==='ins'&&H.g.phase!=='done')insFail()};
A.insVoteGo=()=>{if(H.g&&H.g.type==='ins'&&H.g.phase==='d')H.g.phase='vote'};
A.insVote=(pid,v)=>{const g=G('ins',pid,'vote');if(!g||g.votes[pid]||v===pid||!g.ps.includes(v))return;g.votes[pid]=v;if(g.ps.every(id=>g.votes[id]))insTally()};
F.ins=()=>{const g=H.g;if(g.phase==='setup')A.insGo(H.host);else if(g.phase==='role')insStart();else if(g.phase==='vote')insTally()};
const insFail=()=>{const g=H.g;finish('時間切れ…全員負け',`<p>お題は「${esc(g.w)}」</p><p class="reveal-name">インサイダーは <b>${nm(g.ins)}</b></p>`,{win:[],lose:g.ps,worst:g.ps})};
const insTally=()=>{const g=H.g,cnt={};Object.values(g.votes).forEach(v=>cnt[v]=(cnt[v]||0)+1);
 const mx=Math.max(0,...Object.values(cnt)),top=Object.keys(cnt).filter(k=>cnt[k]===mx),hit=top.length===1&&top[0]===g.ins,others=g.ps.filter(id=>id!==g.ins);
 finish(hit?'インサイダー確保！':'インサイダーの勝ち',`<p>お題「${esc(g.w)}」</p><p class="reveal-name">インサイダーは <b>${nm(g.ins)}</b></p>${g.ps.map(id=>`<p>${nm(id)}:${cnt[id]||0}票</p>`).join('')}`,
  hit?{win:others,lose:[g.ins]}:{win:[g.ins],lose:others,worst:top.filter(x=>x!==g.ins).length?top.filter(x=>x!==g.ins):others})};

/* --- ウェーブレングス(正解位置はヒント役にだけ) --- */
I.wave=ps=>{H.g={type:'wave',ps,psy:ps[H.turn++%ps.length],pair:pickTopic(WAVE),t:5+rnd(91),clue:'',gs:{},phase:'clue'}};
P.wave=pid=>{const g=H.g,gu=g.ps.filter(id=>id!==g.psy),st=status(pid,gu,id=>g.gs[id]!=null,'予想状況');
 if(pid===g.psy){if(g.phase==='clue')return `<h2>${nm(pid)}がヒント役</h2>${meter(g.pair,[{v:g.t,c:'t'}],g.t)}<p>白い線の位置を表すヒントを1つ入れて送ろう(物・人・言葉など)</p><input type="text" data-f="clue" data-k="${g.id}" maxlength="20" placeholder="ヒント" aria-label="ヒント" enterkeyhint="send"><button data-a="wClue">ヒントを送る</button>`;
  return `<h2>ヒント「${esc(g.clue)}」</h2>${meter(g.pair,[{v:g.t,c:'t'}],g.t)}${st}`}
 if(g.phase==='clue')return `<h2>ヒント待ち</h2><p>${nm(g.psy)}がヒントを考え中${passBtn(pid,g.psy)}</p>${meter(g.pair,[])}`;
 if(g.gs[pid]!=null)return `<h2>ヒント「${esc(g.clue)}」</h2><p>予想済み(${g.gs[pid]})。みんなを待っています</p><button class="g" data-a="undo">予想をやり直す</button>${st}`;
 return `<h2>ヒント「${esc(g.clue)}」</h2><p class="muted">${nm(pid)}の予想:${nm(g.psy)}のヒントから位置を当てる</p>${meter(g.pair,[{v:50,id:'wm'}])}<input type="range" id="wr" data-f="pos" data-k="${g.id}-${esc(pid)}" min="0" max="100" value="50" aria-label="予想の位置"><p class="hint">メーターを指でなぞっても動かせる</p><button data-a="wOk">決定</button>`};
A.wClue=(pid,v,f)=>{const g=G('wave',pid,'clue');if(!g||pid!==g.psy)return;const c=String(f.clue||'').trim().slice(0,20);if(!c)return;g.clue=c;g.phase='guess'};
A.wOk=(pid,v,f)=>{const g=G('wave',pid,'guess');if(!g||pid===g.psy||g.gs[pid]!=null)return;const n=Math.round(+f.pos);if(!(n>=0&&n<=100))return;g.gs[pid]=n;if(g.ps.every(id=>id===g.psy||g.gs[id]!=null))waveEnd()};
F.wave=()=>{if(H.g.phase==='clue')return A.menu();waveEnd()};
const waveEnd=()=>{const g=H.g,pt=d=>d<=4?4:d<=9?3:d<=15?2:0;
 const Ls=g.ps.filter(id=>id!==g.psy&&g.gs[id]!=null).map(id=>{const d=Math.abs(g.gs[id]-g.t);return[id,d,pt(d)]});
 if(!Ls.length)return A.menu();
 const mnd=Math.min(...Ls.map(x=>x[1])),mxd=Math.max(...Ls.map(x=>x[1])),best=Ls.filter(x=>x[1]===mnd);
 const win=best.filter(x=>x[2]>0).map(x=>x[0]);let lose=Ls.length>1?Ls.filter(x=>x[1]===mxd&&mxd>mnd).map(x=>x[0]):Ls.filter(x=>x[2]===0).map(x=>x[0]);
 const nobody=Ls.every(x=>x[2]===0);if(nobody)lose=[...Ls.map(x=>x[0]),g.psy];else if(best.some(x=>x[2]>=3))win.push(g.psy);
 finish(`ヒント「${esc(g.clue)}」の結果`,meter(g.pair,[{v:g.t,c:'t',l:'正解'},...Ls.map(([id])=>({v:g.gs[id],l:nm(id)}))],g.t,'sweep')+Ls.map(([id,d])=>`<p>${nm(id)}:ズレ ${d}</p>`).join('')+(nobody?`<p class="muted">誰も近づけなかった。${nm(g.psy)}も負け</p>`:best.some(x=>x[2]>=3)?`<p class="muted">いいヒント！${nm(g.psy)}も勝ち</p>`:''),{win,lose,worst:nobody?[g.psy,...Ls.filter(x=>x[1]===mxd).map(x=>x[0])]:lose})};

/* --- ハイ&ロー(サバイバル) --- */
I.hl=ps=>{const st={};ps.forEach(id=>st[id]={alive:true,out:0});H.g={type:'hl',ps,st,ch:{},card:1+rnd(13),prev:0,round:0,log:'',phase:'play',streak:0}};
P.hl=pid=>{const g=H.g,s=g.st[pid],alive=g.ps.filter(id=>g.st[id].alive),solo=g.ps.length===1;
 const L=g.last,DIR={up:'⬆ ハイ',down:'⬇ ロー',same:'＝ 同じ数字'};
 let roundBox='';
 if(L&&g.round){const meOut=L.miss.includes(pid),meIn=!meOut&&L.ch[pid];
  const stampT=L.all?'全員ハズレ！やり直し':meOut?'脱落…':meIn?'セーフ！':'';
  roundBox=`${sound('card',g.id+'c'+g.round)}<div class="card center hlround"><div class="hlflip"><span class="hlc old">${hlFace(L.prev)}</span><span class="arr">→</span>${fx('hlc new flip',g.id+'n'+g.round+pid,hlFace(L.nx),'span')}</div><p class="hldir ${L.dir}">${DIR[L.dir]}</p>
  ${L.all?'<p class="big2">全員ハズレ！この回はやり直し</p>':L.miss.length?`<p class="hlout">脱落:${L.miss.map(id=>`<b>${nm(id)}</b>`).join(' ')}</p>`:'<p class="big2">全員セーフ！</p>'}
  ${stampT?fx('hlst '+(meOut||L.all?'drink':'win'),g.id+'st'+g.round+pid,stampT,'p'):''}</div>${sound(meOut?'lose':L.miss.length||L.all?'reveal':'win',g.id+'snd'+g.round+pid,300)}`}
 const board=solo?'':`<div class="card"><b>生き残り ${alive.length}/${g.ps.length}</b><p>${g.ps.map(id=>{const o=!g.st[id].alive;return `<span class="st ${o?'off hlx':'done'}">${o?'✕ ':''}${nm(id)}<small>${o?g.st[id].out+'回目で脱落':g.ch[id]?'選択済み':'まだ'}</small></span>`}).join('')}</p>${isHost(pid)&&alive.some(id=>!g.ch[id])?'<button class="g" data-a="force">待たずに進める(ホスト)</button>':''}</div>`;
 const hi=Math.round((13-g.card)/13*100),lo=Math.round((g.card-1)/13*100);
 let mine;if(!s.alive)mine=`<p class="pen">脱落(${s.out}回目)。みんなを見守ろう</p>`;
 else if(g.ch[pid])mine=`<p>選択:<b>${{h:'ハイ',l:'ロー'}[g.ch[pid]]}</b>。みんなを待っています</p><button class="g" data-a="undo">選び直す</button>`;
 else mine=`<p class="hint">カードを上にはじくとハイ、下でロー</p><div class="row"><button data-a="hlCh" data-v="h">ハイ ${hi}%</button><button data-a="hlCh" data-v="l">ロー ${lo}%</button></div>`;
 return `${roundBox}<div class="card center hlnow" ${s.alive&&!g.ch[pid]?'data-gz="swipe" data-up="[data-a=hlCh][data-v=h]" data-down="[data-a=hlCh][data-v=l]"':''}><p class="muted">${g.round?'今のカード。次はこれより上か下か':'最初のカード。次はこれより上か下か'}</p>${g.round?`<div class="pc">${hlFace(g.card)}</div>`:fx('flip pc',g.id+'c0'+pid,hlFace(g.card),'div')}<p>${solo?`${g.streak}連続(5連続で勝ち)`:`残り ${alive.length}人`}</p></div>${mine}<p class="muted">同じ数字はセーフ</p>${board}`};
A.hlCh=(pid,v)=>{const g=G('hl',pid,'play'),s=g&&g.st[pid];if(!s||!s.alive||g.ch[pid]||!['h','l'].includes(v))return;g.ch[pid]=v;if(g.ps.filter(id=>g.st[id].alive).every(id=>g.ch[id]))hlResolve()};
F.hl=()=>{const g=H.g;g.ps.forEach(id=>{if(g.st[id].alive&&!g.ch[id])g.ch[id]=pick(['h','l'])});hlResolve()};
const hlResolve=()=>{const g=H.g,prev=g.card,nx=1+rnd(13),alive=g.ps.filter(id=>g.st[id].alive);g.round++;
 const miss=alive.filter(id=>nx!==prev&&!((g.ch[id]==='h'&&nx>prev)||(g.ch[id]==='l'&&nx<prev)));
 g.last={prev,nx,dir:nx>prev?'up':nx<prev?'down':'same',miss:[...miss],ch:{...g.ch},all:miss.length===alive.length&&alive.length>1};
 g.card=nx;g.ch={};const solo=g.ps.length===1;
 if(solo){if(miss.length){g.st[g.ps[0]].alive=false;return finish('ハイ&ロー:外れ',`<p>${CARD(prev)} → <b>${CARD(nx)}</b></p><p>${g.streak}連続で終了</p>`,{win:[],lose:g.ps})}
  g.streak++;g.log=`${CARD(prev)} → ${CARD(nx)} 当たり！`;if(g.streak>=5)return finish('ハイ&ロー:5連続！',`<p>${CARD(prev)} → <b>${CARD(nx)}</b></p>`,{win:g.ps,lose:[]});return}
 if(miss.length===alive.length){g.log=`${CARD(prev)} → ${CARD(nx)} 全員ハズレ！やり直し`;return}
 miss.forEach(id=>{g.st[id].alive=false;g.st[id].out=g.round});
 g.log=`${CARD(prev)} → ${CARD(nx)}${miss.length?' '+miss.map(nm).join('・')+'が脱落':' 全員セーフ'}`;
 const left=g.ps.filter(id=>g.st[id].alive);
 if(left.length<=1){const outs=g.ps.filter(id=>!g.st[id].alive),first=Math.min(...outs.map(id=>g.st[id].out));
  finish(`${left.map(nm).join('')}の勝ち！`,`<p class="muted">最後:${g.log}</p>${[...outs].sort((a,b)=>g.st[b].out-g.st[a].out).map(id=>`<p>${nm(id)}:${g.st[id].out}回目で脱落</p>`).join('')}`,{win:left,lose:outs,worst:outs.filter(id=>g.st[id].out===first)})}};

/* --- チンチロ(全員同時) --- */
const hand=d=>{const[a,b,c]=[...d].sort((x,y)=>x-y);
 if(a===b&&b===c)return a===1?{r:100,n:'ピンゾロ'}:{r:90+a,n:`${a}のゾロ目`};
 if(a===4&&b===5&&c===6)return{r:80,n:'シゴロ'};
 if(a===1&&b===2&&c===3)return{r:-1,n:'ヒフミ'};
 if(a===b)return{r:c,n:`${c}の目`};if(b===c)return{r:a,n:`${a}の目`};
 return{r:0,n:'目なし'}};
I.chin=ps=>{H.g={type:'chin',ps,d:{},rolls:{},tries:{},hs:{},rolling:{},phase:'roll'}};
const CHIN_MS=2700;
const PIPS={1:[4],2:[0,8],3:[0,4,8],4:[0,2,6,8],5:[0,2,4,6,8],6:[0,2,3,5,6,8]};
const chinDie=(v,i,rolling=false)=>`<div class="chin-die d${i} ${rolling?'tumbling':''}" style="--i:${i}" aria-label="${rolling?'転がるサイコロ':v+'の目'}"><div class="chin-face">${range(9).map(p=>`<i class="${PIPS[v].includes(p)?'pip':''}"></i>`).join('')}</div></div>`;
const chinRollDice=()=>[4,5,2].map((v,i)=>chinDie(v,i,true)).join('');
P.chin=pid=>{const g=H.g,d=g.d[pid],h=g.hs[pid],t=g.tries[pid]||0,r=g.rolling?.[pid],can=!h&&!r;
 const elapsed=r?Math.max(0,Math.min(CHIN_MS,Date.now()-r.start)):0;
 const cue=r?sound('dice',g.id+'roll'+pid+r.seq):t?sound(h&&h.r>0?'chinHit':'chinStop',g.id+'land'+pid+t):'';
 const role=r?'転がっています…':h?h.n:t?'目なし・振り直し！':'投げ入れよう';
 const c3=r?{k:r.seq,st:'roll',d:r.d,fl:r.fl}:t&&d?{k:t,st:'rest',d,fl:g.fl?.[pid]}:{k:0,st:'idle',d:[1,3,5]};
 const mount=`<div class="c3-mount" data-c3key="${esc(g.id+':'+pid+':'+c3.k)}" data-c3st="${c3.st}" data-c3d="${c3.d.join(',')}" data-c3el="${r?elapsed:0}" data-c3fl="${(c3.fl||[0,-.55]).join(',')}"></div>`;
 const special=!r&&h&&h.r>=80?' special':!r&&h&&h.r<0?' bust':'';
 return `${cue}<div class="card center chin-stage${special}"><div class="chin-top"><span>${nm(pid)}</span><span>第 ${r?Math.min(3,t+1):Math.max(1,t)} 投 / 3</span></div><div class="chin-attempts">${range(3).map(i=>`<i class="${i<t?'used':i===t&&!h?'active':''}">${i+1}</i>`).join('')}</div><div class="chin-bowl tray ${r?'is-rolling':can?'ready':''}" style="--elapsed:-${elapsed}ms" ${can?'data-gz="flick" data-go="[data-a=cRoll]"':''}>${mount}<div class="chin-rim"></div><div class="chin-interior"><div class="chin-dice">${r?chinRollDice():d?d.map((v,i)=>chinDie(v,i)).join(''):[1,3,5].map((v,i)=>chinDie(v,i)).join('')}</div></div>${!d&&!r?'<span class="chin-hint-overlay">お椀をはじく</span>':''}</div><p class="chin-role" aria-live="polite">${role}</p><p class="muted">${r?'止まるまでお待ちください':h?'役が確定しました':t?'残り '+(3-t)+' 回':'上にフリック、またはボタンで投げる'}</p>${can?`<button class="chin-throw" data-a="cRoll">${t?'もう一度振る':'サイコロを投げる'}</button>`:''}</div>
 ${(g.rolls[pid]||[]).length?`<div class="card chin-history"><b>投球履歴</b>${g.rolls[pid].map((v,i)=>`<p><span>${i+1}投目</span><strong>${v.map(DIE).join(' ')}</strong><span>${hand(v).n}</span></p>`).join('')}</div>`:''}
 <div class="card"><b>みんなの役</b>${g.ps.map(id=>`<p>${nm(id)}:${g.hs[id]?`<b>${g.hs[id].n}</b>`:`<span class="st ${pl(id)&&!pl(id).on?'off':'todo'}">${g.rolling?.[id]?'投球中…':pl(id)&&!pl(id).on?'切断中':(g.tries[id]||0)?'振り直し中':'まだ'}</span>${passBtn(pid,id)}`}</p>`).join('')}${isHost(pid)&&!g.ps.every(id=>g.hs[id])&&!Object.keys(g.rolling||{}).length?'<button class="g" data-a="force" data-confirm="未確定の人を目なしとして終了しますか？">待たずに進める(ホスト)</button>':''}</div>`};
const chinFlick=v=>{const a=String(v||'').split(',').map(Number);return a.length===2&&a.every(Number.isFinite)?a.map(x=>Math.round(Math.max(-1,Math.min(1,x))*100)/100):[0,-.55]};
A.cRoll=(pid,v)=>{const g=G('chin',pid,'roll');if(!g||g.hs[pid]||(g.tries[pid]||0)>=3)return;g.rolling=g.rolling||{};if(g.rolling[pid])return;const now=Date.now();g.rolling[pid]={start:now,end:now+CHIN_MS,seq:(g.tries[pid]||0)+1,d:[0,0,0].map(()=>1+rnd(6)),fl:chinFlick(v)}};
const chinResolve=(g,pid)=>{const r=g.rolling?.[pid];if(!r||g.phase!=='roll')return false;delete g.rolling[pid];const rs=g.rolls[pid]||(g.rolls[pid]=[]);rs.push(r.d);g.d[pid]=r.d;(g.fl=g.fl||{})[pid]=r.fl;g.tries[pid]=rs.length;const h=hand(r.d);if(h.r!==0||rs.length>=3)g.hs[pid]=h;return true};
setInterval(()=>{if(mode!=='host'||H?.g?.type!=='chin'||H.g.phase!=='roll')return;const g=H.g;let changed=false;for(const id of Object.keys(g.rolling||{})){if(Date.now()>=g.rolling[id].end)changed=chinResolve(g,id)||changed}if(changed){if(g.ps.every(id=>g.hs[id]))g.finishAt=Date.now()+1100;bc()}if(g.finishAt&&Date.now()>=g.finishAt){chinEnd();bc()}},100);
F.chin=()=>{const g=H.g;if(Object.keys(g.rolling||{}).length)return;g.ps.forEach(id=>{if(!g.hs[id])g.hs[id]=g.d[id]?hand(g.d[id]):{r:0,n:'目なし'}});chinEnd()};
const chinEnd=()=>{const g=H.g,hs=g.hs,ps=g.ps,rs=ps.map(id=>hs[id].r),mx=Math.max(...rs),mn=Math.min(...rs);
 const lines=[...ps].sort((a,b)=>hs[b].r-hs[a].r).map(id=>`<p>${nm(id)}:${g.d[id]?g.d[id].map(DIE).join(''):''} <b>${hs[id].n}</b></p>`).join('');
 if(mx===mn)return finish('全員同じ役で引き分け',lines,{win:[],lose:[]});
 finish(`${ps.filter(id=>hs[id].r===mx).map(nm).join('・')}の勝ち！`,lines,{win:ps.filter(id=>hs[id].r===mx),lose:ps.filter(id=>hs[id].r===mn)})};

/* --- 4種類神経衰弱（8枚・手番制） --- */
I.mem=ps=>{H.g={type:'mem',ps,deck:shuffle([1,1,2,2,3,3,4,4]),taken:Array(8).fill(null),open:[],pts:Object.fromEntries(ps.map(id=>[id,0])),ci:H.turn++%ps.length,n:0,phase:'play',msg:'',end:0}};
const memCur=g=>g.ps[g.ci];
const memNext=g=>{for(let i=0;i<g.ps.length;i++){g.ci=(g.ci+1)%g.ps.length;if(pl(memCur(g))?.on)break}};
const memScore=g=>`<table><tr><th>名前</th><th class="n">ペア</th></tr>${[...g.ps].sort((a,b)=>g.pts[b]-g.pts[a]).map(id=>`<tr><td>${nm(id)}</td><td class="n">${g.pts[id]}</td></tr>`).join('')}</table>`;
const memEnd=g=>{const vals=g.ps.map(id=>g.pts[id]),hi=Math.max(...vals),lo=Math.min(...vals);const win=hi===lo?[]:g.ps.filter(id=>g.pts[id]===hi),lose=hi===lo?[]:g.ps.filter(id=>g.pts[id]===lo);finish(hi===lo?'引き分け！':`${win.map(nm).join('・')}の勝ち！`,memScore(g),{win,lose})};
P.mem=pid=>{const g=H.g,cur=memCur(g),mine=pid===cur,can=mine&&g.phase==='play';return `<div class="card center"><p class="muted">残り ${4-g.taken.filter(x=>x!==null).length/2} ペア</p><p class="big2">${nm(cur)} の番</p><div class="mem-grid">${g.deck.map((v,i)=>{const taken=g.taken[i]!==null,open=g.open.includes(i);return `<button class="mem-tile ${taken?'matched':open?'face':'back'}" data-a="memFlip" data-v="${i}" ${!can||taken||open?'disabled':''} aria-label="カード${i+1}${taken?' 獲得済み':open?' 数字'+v:' 裏向き'}">${taken||open?face(v,SUIT[v-1]):''}</button>`}).join('')}</div><p class="mem-msg" aria-live="polite">${g.msg||'同じ数字を2枚そろえよう'}</p>${!mine?passBtn(pid,cur):''}${isHost(pid)&&g.phase==='play'&&!pl(cur)?.on?'<button class="g" data-a="force">切断中の人を飛ばす</button>':''}</div><div class="card"><b>獲得ペア</b>${memScore(g)}</div>`};
A.memFlip=(pid,v)=>{const g=G('mem',pid,'play');if(!g||pid!==memCur(g)||!/^[0-7]$/.test(v))return;const i=+v;if(g.taken[i]!==null||g.open.includes(i)||g.open.length>=2)return;g.open.push(i);g.n++;if(g.open.length===1){g.msg='2枚目を選んでね';return}g.phase='reveal';g.end=Date.now()+1800;g.msg=g.deck[g.open[0]]===g.deck[g.open[1]]?'ペア成立！':'残念、違う数字！'};
const memResolve=g=>{if(g.phase!=='reveal'||g.open.length!==2)return;const [i,j]=g.open,cur=memCur(g);if(g.deck[i]===g.deck[j]){g.taken[i]=cur;g.taken[j]=cur;g.pts[cur]++;g.msg='ペア獲得！ もう一度';}else{memNext(g);g.msg='次の人の番！'}g.open=[];g.end=0;g.n++;if(g.taken.every(x=>x!==null))return memEnd(g);if(!pl(memCur(g))?.on)memNext(g);g.phase='play'};
F.mem=()=>{const g=H.g;if(g.phase!=='play'||pl(memCur(g))?.on)return;g.open=[];g.n++;memNext(g);g.msg='次の人の番！'};
setInterval(()=>{if(mode==='host'&&H?.g?.type==='mem'&&H.g.phase==='reveal'&&Date.now()>=H.g.end){memResolve(H.g);bc()}},250);

/* --- KING'S CUP(1台でも通信でも。好きなカードを選んで効果を発動、4枚目のキングで終了) ---
   操作できる人:カードを引くのは今の番の人(このスマホの人なら誰でも代わりに押せる)。
   効果の進行は、引いた人かホストの端末。飲酒は求めない。ミッションはいつでもパスできる。 */
const KC=window.NOMIGE_DATA.KC;
const KC_EFF={wave:'ウェーブ',name:'指名',self:'自分',ground:'グラウンド',thumb:'親指マスター',team:'チームバトル',heaven:'ヘブン',mate:'運命共同体',shiri:'しりとり',yama:'山手線ゲーム',rule:'ルールメーカー',qm:'質問マスター'};
const KC_DESC={wave:'引いた人から順にポーズをリレー。失敗した人がミッション',name:'好きな人を1人指名してミッション',self:'引いた本人がミッションに挑戦',ground:'全員が机に手を置く。最後の人がミッション',
 thumb:'次の5まで親指マスター。好きな時に机に親指を置き、最後に気づいた人がミッション',team:'2チームに分かれて対決。負けたチームがミッション',heaven:'GOサインで全員が手を上げる。最後の人とフライングした人がミッション',
 mate:'1人を選んでペア。以降、どちらかのミッションは2人で',shiri:'5秒しりとり。詰まった人がミッション',yama:'お題に沿って順番に答える(6秒)。詰まった人がミッション',rule:'特殊ルールを追加(最大3つ。超えたら一番古いルールが消える)',qm:'次のQまで質問マスター。質問に答えてしまった人がミッション'};
// いつものルール:カードごとの説明(引いた時に大きく出す)
const KC_HOUSE={1:['引いた人以外がグイ','others'],2:['指名された人がグイ','nameDrink'],3:['引いた人がグイ','selfDrink'],4:['男子がグイ','allMen'],5:['引いた人の左右がグイ','sides'],
 6:['男子がグイ','allMen'],7:['出たら片手を上げて、遅い人がグイ','heavenDrink'],8:['連帯責任の相棒を決める(次の8で前の相棒は解消)','mate1'],9:['好きなゲーム(負けた人がグイ)','freeGame'],
 10:['次のターンの人は3枚引く','three'],11:['好きなルールを作る','rule'],12:['クエスチョンマスター(次のQで前の人は解消)','qm'],13:['キング。4枚目を引いた人がショットをグイ','king']};
const KC_HOUSE_EFF={others:'引いた人以外',nameDrink:'指名',selfDrink:'引いた人',allMen:'男子',sides:'左右',heavenDrink:'片手を上げろ',mate1:'連帯責任',freeGame:'好きなゲーム',three:'3枚引き'};
const KC_FREE=[['shiri','しりとり(5秒)'],['yama','山手線ゲーム'],['heaven','片手を上げろ(遅い人)'],['ground','机に手を置け(遅い人)'],['team','チームバトル'],['wave','ポーズリレー'],['free','その他(口で決めたゲーム)']];
const KC_DEF={1:'wave',2:'name',3:'self',4:'ground',5:'thumb',6:'team',7:'heaven',8:'mate',9:'shiri',10:'yama',11:'rule',12:'qm'};
const KC_MODES={house:['いつものルール','うちのルール表どおり(飲みゲー版・ジョーカー入り54枚)'],classic:['CLASSIC','基本のルール'],chaos:['CHAOS','ターン逆転・能力の入れ替え・突発ミニゲームなどランダムイベントあり'],custom:['CUSTOM','A〜Qの効果を自分で決める(この端末に保存)']};
// 0〜51:トランプ、52・53:ジョーカー(いつものルールだけ)
const kcRank=id=>id>=52?0:id%13+1,kcSuitI=id=>id>=52?(id===52?0:1):Math.floor(id/13)%4;
const kcName=id=>id>=52?'JOKER':CARD(kcRank(id))+SUIT[kcSuitI(id)];
const kcFace=id=>id>=52?`<span class="pcf joker${id===53?' red':''}"><i class="pc-i">J<br>★</i><b>★</b><em>JOKER</em><i class="pc-i br">J<br>★</i></span>`:face(CARD(kcRank(id)),SUIT[kcSuitI(id)]);
const kcCur=g=>g.ps[g.ci];
const kcEffOf=(g,r)=>r===0?'joker':r===13?'king':g.mode==='house'?KC_HOUSE[r][1]:(g.mode==='custom'?g.custom:KC_DEF)[r];
const kcCustOk=c=>c&&typeof c==='object'&&range(12).every(i=>Object.hasOwn(KC_EFF,c[i+1]));
const kcAlive=g=>g.ps.filter(id=>pl(id));
// ペアは1段だけたどる(連鎖・無限ループにしない)
const kcWithMates=(g,ids)=>{const out=[...ids];ids.forEach(id=>{const p=g.pairs.find(x=>x.includes(id));if(p){const o=p[0]===id?p[1]:p[0];if(!out.includes(o))out.push(o)}});return out};
const kcLog=(g,t)=>{g.log.push(t);if(g.log.length>80)g.log.shift()};
const kcMission=(g,ids,why)=>{const m=pick(KC.MISSIONS);g.fx.m={who:kcWithMates(g,ids),t:m.t,c:m.c,st:'open',why:why||''}};
I.kc=ps=>{const c=ls.get('nm-kc-custom');H.g={type:'kc',schema:1,ps,phase:'setup',mode:ls.get('nm-kc-mode')||'house',custom:kcCustOk(c)?c:{...KC_DEF},
 ring:[],drawn:[],ci:H.turn%ps.length,dir:1,turn:0,kings:0,kingBy:[],rules:[],ruleLog:[],thumb:null,qm:null,pairs:[],cur:null,fx:null,hist:[],log:[],mg:[],pts:{},seq:0,t0:0,skip:false,n:0};
 if(!KC_MODES[H.g.mode])H.g.mode='house';H.g.jokers=0;H.g.extra=0};
A.kcMode=(pid,v,f,hd)=>{const g=G('kc',pid,'setup');if(!g||!hd||!KC_MODES[v])return;g.mode=v;ls.set('nm-kc-mode',v)};
A.kcCust=(pid,v,f,hd)=>{const g=G('kc',pid,'setup');if(!g||!hd)return;const [r,e]=String(v).split(':');const n=+r;if(!(n>=1&&n<=12)||!Object.hasOwn(KC_EFF,e))return;g.custom[n]=e;ls.set('nm-kc-custom',g.custom)};
A.kcCustReset=(pid,v,f,hd)=>{const g=G('kc',pid,'setup');if(!g||!hd)return;g.custom={...KC_DEF};ls.set('nm-kc-custom',g.custom)};
A.kcStart=(pid,v,f,hd)=>{const g=G('kc',pid,'setup');if(!g||!hd)return;
 // 52枚に固有ID(0〜51)。Fisher-Yatesで混ぜ、その順に円形に並べる
 const N=g.mode==='house'?54:52;g.ring=shuffle(range(N));g.drawn=range(N).map(()=>0);g.jokers=0;g.extra=0;g.phase='pick';g.t0=Date.now();g.n++;kcLog(g,`${KC_MODES[g.mode][0]}モードで開始`)};
const kcCtl=(g,pid,hd)=>hd||pid===(g.fx&&g.fx.by);
A.kcPick=(pid,v,f,hd)=>{const g=G('kc',pid,'pick');if(!g||g.kings>=4)return;if(!(pid===kcCur(g)||(hd&&onDevice(kcCur(g)))||hd))return;
 const id=+v;if(!/^\d{1,2}$/.test(String(v))||id<0||id>=g.ring.length||g.drawn[id])return;
 g.drawn[id]=1;const by=kcCur(g),r=kcRank(id),eff=kcEffOf(g,r);g.seq++;g.cur={id,by,n:g.seq};g.hist.push({id,by,eff});
 if(eff==='king'){g.kings++;g.kingBy.push(by);kcLog(g,`${nm(by)}がキング${g.kings}枚目(${kcName(id)})`);
  if(g.kings>=4){g.phase='final';g.fx={k:'final',by,ch:g.mode==='house'?'ショットをグイ！':pick(KC.FINAL),st:'open'};g.n++;return}
  g.fx={k:'king',by}}else g.fx=kcFxInit(g,eff,by);
 g.phase='fx';g.n++};
const kcFxInit=(g,k,by)=>{const fx={k,by,step:'play'};
 if(k==='wave')fx.pose=pick(KC.POSES);
 else if(k==='name'||k==='mate')fx.step='target';
 else if(k==='team'){const s=shuffle(kcAlive(g)),h=Math.ceil(s.length/2);fx.teams=[s.slice(0,h),s.slice(h)];if(rnd(2)){const q=pick(KC.QUIZ);fx.quiz=q}else fx.battle=pick(KC.BATTLES)}
 else if(k==='heaven')fx.step='ready';
 else if(k==='shiri'||k==='yama'){fx.step='ready';fx.lim=k==='shiri'?5000:6000;if(k==='yama')fx.topic=pickTopic(KC.TOPICS);
  const s=kcAlive(g),i0=Math.max(0,s.indexOf(by));fx.order=range(s.length).map(i=>s[((i0+i*g.dir)%s.length+s.length)%s.length]);fx.i=0;fx.cnt=0}
 else if(k==='rule'){fx.step='pick';fx.opts=shuffle(KC.RULES.filter(r=>!g.rules.includes(r))).slice(0,6)}
 if(k==='self')kcMission2(g,fx,[by],'自分のカード');
 const al=kcAlive(g);
 if(k==='others')kcMission2(g,fx,al.filter(x=>x!==by),'引いた人以外');
 if(k==='selfDrink')kcMission2(g,fx,[by],'引いた人');
 if(k==='allMen')kcMission2(g,fx,al,'男子');
 if(k==='sides'){const i=al.indexOf(by),L=al.length;kcMission2(g,fx,L<2?[]:uniq([al[(i-1+L)%L],al[(i+1)%L]]).filter(x=>x!==by),'左右')}
 if(k==='nameDrink'||k==='mate1')fx.step='target';
 if(k==='heavenDrink'){fx.k='heaven';fx.house=true;fx.step='ready'}
 if(k==='freeGame')fx.step='pick';
 if(k==='three'){g.three=true;kcLog(g,`${nm(by)}が10:次の人は3枚引く`)}
 if(k==='joker'){g.jokers++;if(g.jokers>=2)kcMission2(g,fx,[by],'ジョーカー2枚目','shot2');kcLog(g,`${nm(by)}がジョーカー${g.jokers}枚目`)}
 if(k==='thumb'){g.thumb=by;kcLog(g,`${nm(by)}が親指マスターに`)}
 if(k==='qm'){g.qm=by;kcLog(g,`${nm(by)}が質問マスターに`)}
 return fx};
const kcDrinkT=amt=>amt==='shot2'?'ショット2杯':amt==='shot'?'ショット':`${H.sips}口`;
const kcMission2=(g,fx,ids,why,amt)=>{if(g.mode==='house'){const w=kcWithMates(g,ids);fx.m={who:w,t:`${kcDrinkT(amt)}グイ！`,c:'グイ',st:'open',why,drink:true,mate:w.length>ids.length};return}
 const m=pick(KC.MISSIONS);fx.m={who:kcWithMates(g,ids),t:m.t,c:m.c,st:'open',why}};
A.kcDo=(pid,v,f,hd)=>{const g=H.g;if(!g||g.type!=='kc'||!['fx','final'].includes(g.phase)||!g.fx||!kcCtl(g,pid,hd))return;const fx=g.fx,[cmd,arg]=String(v).split('|');
 const isP=id=>g.ps.includes(id)&&!!pl(id);
 // ミッションの結果(どれでも共通。パスはいつでも自由)
 if(fx.m&&fx.m.st==='open'&&['mdone','mpass','mre'].includes(cmd)){
  if(cmd==='mre'){const m=pick(KC.MISSIONS.filter(x=>x.t!==fx.m.t));fx.m.t=m.t;fx.m.c=m.c;g.n++;return}
  fx.m.st=cmd==='mdone'?'done':'pass';fx.m.who.forEach(id=>{g.pts[id]=(g.pts[id]||0)+(cmd==='mdone'?1:0)});
  kcLog(g,`${fx.m.who.map(nm).join('・')}:「${fx.m.t}」${cmd==='mdone'?'クリア':'パス'}`);g.n++;return}
 if(fx.k==='final'){if(['fdone','fpass'].includes(cmd)&&fx.st==='open'){fx.st=cmd==='fdone'?'done':'pass';kcEnd(g)}return}
 if(fx.m)return;
 if(fx.k==='wave'||fx.k==='ground'){if(cmd==='fail'&&isP(arg)){g.mg.push(`${KC_EFF[fx.k]}:${nm(arg)}がミッション`);kcMission2(g,fx,[arg],KC_EFF[fx.k])}else if(cmd==='safe'){fx.step='safe';g.mg.push(`${KC_EFF[fx.k]}:全員セーフ`)}}
 else if(fx.k==='nameDrink'&&fx.step==='target'&&cmd==='target'&&isP(arg)&&arg!==fx.by){fx.step='play';fx.target=arg;kcMission2(g,fx,[arg],`${nm(fx.by)}からの指名`)}
 else if(fx.k==='mate1'&&fx.step==='target'&&cmd==='target'&&isP(arg)&&arg!==fx.by){g.pairs=[[fx.by,arg]];fx.step='done';fx.target=arg;kcLog(g,`${nm(fx.by)}と${nm(arg)}が連帯責任`)}
 else if(fx.k==='freeGame'&&fx.step==='pick'&&cmd==='game'&&KC_FREE.some(x=>x[0]===arg)){
  if(arg==='free'){fx.step='free'}else{const nf=kcFxInit(g,arg,fx.by);nf.via='好きなゲーム';g.fx=nf}}
 else if(fx.k==='freeGame'&&fx.step==='free'&&cmd==='fail'&&isP(arg)){g.mg.push(`好きなゲーム:${nm(arg)}の負け`);kcMission2(g,fx,[arg],'好きなゲームの負け')}
 else if(fx.k==='name'&&fx.step==='target'&&cmd==='target'&&isP(arg)&&arg!==fx.by){fx.step='play';fx.target=arg;kcMission2(g,fx,[arg],`${nm(fx.by)}からの指名`)}
 else if(fx.k==='mate'&&fx.step==='target'&&cmd==='target'&&isP(arg)&&arg!==fx.by){
  // ペアは重複させない:2人のどちらかを含む古いペアは解消してから組む
  g.pairs=g.pairs.filter(p=>!p.includes(fx.by)&&!p.includes(arg));g.pairs.push([fx.by,arg]);fx.step='done';fx.target=arg;kcLog(g,`${nm(fx.by)}と${nm(arg)}が運命共同体に`)}
 else if(fx.k==='team'&&fx.step==='play'&&(cmd==='win0'||cmd==='win1')){const w=+cmd.slice(3),lose=fx.teams[1-w];fx.step='done';fx.win=w;
  g.mg.push(`チームバトル:${fx.teams[w].map(nm).join('・')}の勝ち`);kcMission2(g,fx,lose,'チームバトルの負け')}
 else if(fx.k==='heaven'){if(cmd==='go'&&fx.step==='ready'){fx.step='wait';fx.go=Date.now()+1300+rnd(2700)}
  else if(fx.step==='wait'&&(cmd==='last'||cmd==='fly')&&isP(arg)){g.mg.push(`ヘブン:${nm(arg)}が${cmd==='fly'?'フライング':'最後'}`);kcMission2(g,fx,[arg],cmd==='fly'?'フライング':'ヘブンで最後')}
  else if(fx.step==='wait'&&cmd==='safe'){fx.step='safe';g.mg.push('ヘブン:全員セーフ')}}
 else if(fx.k==='shiri'||fx.k==='yama'){const who=fx.order[fx.i%fx.order.length];
  if(cmd==='start'&&fx.step==='ready'){fx.step='run';fx.end=Date.now()+fx.lim}
  else if((cmd==='said'||cmd==='skip')&&(fx.step==='run'||fx.step==='timeout')){fx.i++;fx.cnt+=cmd==='said'?1:0;fx.step='run';fx.end=Date.now()+fx.lim}
  else if(cmd==='fail'&&(fx.step==='run'||fx.step==='timeout')){fx.step='done';g.mg.push(`${KC_EFF[fx.k]}:${nm(who)}が詰まった(${fx.cnt}回つながった)`);kcMission2(g,fx,[who],`${KC_EFF[fx.k]}で詰まった`)}
  else if(cmd==='stop'&&fx.step!=='done'){fx.step='done';g.mg.push(`${KC_EFF[fx.k]}:${fx.cnt}回つながって終了`)}}
 else if(fx.k==='rule'&&fx.step==='pick'){let r=null;
  if(cmd==='rule'&&/^\d$/.test(arg)&&fx.opts[+arg])r=fx.opts[+arg];
  else if(cmd==='text'){const t=String(f.kcrule||'').trim().slice(0,24);if(t)r=t}
  else if(cmd==='reroll'){fx.opts=shuffle(KC.RULES.filter(x=>!g.rules.includes(x))).slice(0,6)}
  if(r){if(g.rules.length>=3){const old=g.rules.shift();kcLog(g,`ルール「${esc(old)}」が解除`)}g.rules.push(r);g.ruleLog.push({r,by:fx.by});fx.step='done';fx.rule=r;kcLog(g,`${nm(fx.by)}がルール「${esc(r)}」を追加`)}}
 else if(fx.k==='power'&&fx.step==='target'&&cmd==='target'&&isP(arg)){fx.step='play';g.mg.push(`${fx.p==='thumb'?'親指マスター':'質問マスター'}:${nm(arg)}がひっかかった`);kcMission2(g,fx,[arg],fx.p==='thumb'?'親指に気づくのが最後':'質問マスターに答えた')}
 else return;
 g.n++};
// 親指マスター・質問マスターの発動(カードを選ぶ番の間ならいつでも)
A.kcPower=(pid,v,f,hd)=>{const g=G('kc',pid,'pick');if(!g||!['thumb','qm'].includes(v))return;const holder=v==='thumb'?g.thumb:g.qm;if(!holder)return;
 if(!(hd||pid===holder))return;g.fx={k:'power',p:v,by:holder,step:'target',noAdv:true};g.phase='fx';g.n++};
A.kcRuleOff=(pid,v,f,hd)=>{const g=H.g;if(!g||g.type!=='kc'||g.phase==='done'||!g.ps.includes(pid)&&!hd)return;const i=+v;if(!(i>=0&&i<g.rules.length))return;const r=g.rules.splice(i,1)[0];kcLog(g,`ルール「${esc(r)}」を解除`);g.n++};
// 「次へ」を出してよいか(必要な選択が済んだか)。行き詰まった時のために「飛ばす」はいつでも使える
const kcCanNext=g=>{const fx=g.fx,k=fx.k,mr=fx.m&&fx.m.st!=='open';if(fx.m&&!mr)return false;
 if(['thumb','qm','king','chaos'].includes(k))return true;if(k==='wave'||k==='ground'||k==='heaven')return fx.step==='safe'||mr;
 if(['name','self','power','nameDrink','selfDrink','others','allMen','sides'].includes(k))return mr||(fx.m&&!fx.m.who.length);if(['mate','rule','mate1'].includes(k))return fx.step==='done';if(k==='three')return true;if(k==='joker')return !fx.m||mr;if(k==='freeGame')return mr;if(k==='team')return fx.step==='done'&&mr;
 if(k==='shiri'||k==='yama')return fx.step==='done'&&(!fx.m||mr);return true};
A.kcNext=(pid,v,f,hd)=>{const g=G('kc',pid,'fx');if(!g||!g.fx||!kcCtl(g,pid,hd))return;if(v!=='skip'&&!kcCanNext(g))return;
 if(v==='skip')kcLog(g,`${KC_EFF[g.fx.k]||'効果'}を飛ばした`);kcAdvance(g,g.fx.noAdv)};
const kcAdvance=(g,stay)=>{g.fx=null;g.cur=null;g.phase='pick';g.n++;if(stay)return;
 if(g.extra>0){g.extra--;return} // 10の効果:同じ人がもう1枚
 if(g.three){g.three=false;g.extra=2;const L=g.ps.length;g.turn++;g.ci=((g.ci+g.dir)%L+L)%L;return}
 const L=g.ps.length;g.turn++;g.ci=((g.ci+g.dir)%L+L)%L;if(g.skip){g.skip=false;g.ci=((g.ci+g.dir)%L+L)%L}
 if(g.mode==='chaos'&&g.kings<4&&g.turn>=2&&rnd(100)<28)kcChaos(g)};
const kcChaos=(g)=>{const ev=pick(KC.CHAOS),by=kcCur(g);kcLog(g,'CHAOS:'+ev.t);
 if(ev.k==='reverse')g.dir*=-1;
 else if(ev.k==='swap'){[g.thumb,g.qm]=[g.qm,g.thumb]}
 else if(ev.k==='repair'){const s=shuffle(kcAlive(g));g.pairs=[];for(let i=0;i+1<s.length;i+=2)g.pairs.push([s[i],s[i+1]])}
 else if(ev.k==='rulechg'){const r=pick(KC.RULES.filter(x=>!g.rules.includes(x)));if(g.rules.length)g.rules[rnd(g.rules.length)]=r;else g.rules.push(r);g.ruleLog.push({r,by:null})}
 else if(ev.k==='skip')g.skip=true;
 if(ev.k==='heaven'||ev.k==='team'){g.fx=kcFxInit(g,ev.k,by);g.fx.chaos=ev.t;g.fx.noAdv=true;g.phase='fx';return}
 g.fx={k:'chaos',by,ev:ev.t,noAdv:true};g.phase='fx'};
const kcEnd=g=>{const last=g.kingBy[3]||g.kingBy[g.kingBy.length-1],mins=Math.max(1,Math.round((Date.now()-g.t0)/60000));
 const rows=(a,f)=>a.length?a.map(f).join(''):'<li class="muted">なし</li>';
 const top=[...g.ps].sort((a,b)=>(g.pts[b]||0)-(g.pts[a]||0));
 const body=`<div class="kc-res"><p class="kc-res-final">最終チャレンジ:「${esc(g.fx.ch)}」${g.fx.st==='pass'?'(パス)':''}</p>
 <table><tr><td>ゲーム時間</td><td class="n">${mins}分</td></tr><tr><td>引いたカード</td><td class="n">${g.drawn.filter(Boolean).length}枚</td></tr><tr><td>モード</td><td class="n">${KC_MODES[g.mode][0]}</td></tr></table>
 <b>キングを引いた人</b><ol>${g.kingBy.map((id,i)=>`<li>${i+1}枚目:${nm(id)}</li>`).join('')}</ol>
 ${g.mode==='house'?'':`<b>ミッションをクリアした数</b><ol>${top.map(id=>`<li>${nm(id)}:${g.pts[id]||0}</li>`).join('')}</ol>`}
 <b>ミニゲームの結果</b><ul>${rows(g.mg.slice(-10),t=>`<li>${t}</li>`)}</ul>
 <b>特殊ルールの履歴</b><ul>${rows(g.ruleLog,x=>`<li>${esc(x.r)}${x.by?`(${nm(x.by)})`:'(CHAOS)'}</li>`)}</ul>
 <b>名場面</b><ul>${rows(g.log.filter(t=>/クリア|キング|CHAOS|運命共同体/.test(t)).slice(-8),t=>`<li>${t}</li>`)}</ul></div>`;
 finish(`${nm(last)}が最後のキング！`,body,{win:[],lose:[last],drink:[]})};
F.kc=()=>{const g=H.g;if(g.phase==='pick'&&!pl(kcCur(g))?.on){kcLog(g,`${nm(kcCur(g))}を飛ばした`);kcAdvance(g,false)}};
// しりとり・山手線の時間切れ(判定は参加者:失敗にするか、セーフで続けるか選ぶ)
setInterval(()=>{const g=mode==='host'&&H&&H.g;if(!g||g.type!=='kc'||g.phase!=='fx'||!g.fx)return;const fx=g.fx;
 if((fx.k==='shiri'||fx.k==='yama')&&fx.step==='run'&&Date.now()>=fx.end){fx.step='timeout';g.n++;bc()}},200);

/* --- KING'S CUP の画面 --- */
const kcChips=(g,ids,cmd,ex)=>`<div class="kc-chips">${ids.filter(id=>pl(id)&&id!==ex).map(id=>`<button class="g" data-a="kcDo" data-v="${cmd}|${esc(id)}">${nm(id)}</button>`).join('')}</div>`;
const kcMissionBox=(g,can)=>{const m=g.fx.m;if(!m)return'';const who=m.who.map(nm).join('・');
 if(m.drink){const ok=m.who.filter(drinkFor),safe=m.who.filter(x=>!drinkFor(x));
  return `<div class="kc-mission drink ${m.st}"><p class="kc-mc">グイ${m.why?` ・ ${esc(m.why)}`:''}</p><p class="kc-mwho">${ok.length?ok.map(nm).join('・'):'なし'}${m.mate?'(相棒も連帯責任)':''}</p><p class="kc-mt">${esc(m.t)}</p>${safe.length?`<p class="muted kc-safe">${safe.map(nm).join('・')}は20歳未満・未確認なのでセーフ(ソフトドリンクでも可)</p>`:''}
  ${m.st==='open'?(can?`<div class="row"><button data-a="kcDo" data-v="mdone">飲んだ！</button><button class="g" data-a="kcDo" data-v="mpass">パス</button></div>`:'<p class="muted">グイ中…</p>'):`<p class="kc-mres">${m.st==='done'?'ナイスグイ！':'パス'}</p>`}<p class="kc-note">飲むのは自分のペースで。一気・無理はなし</p></div>`}
 return `<div class="kc-mission ${m.st}"><p class="kc-mc">${esc(m.c)}${m.why?` ・ ${esc(m.why)}`:''}</p><p class="kc-mwho">${who}${m.who.length>1?'(ペアで)':''}</p><p class="kc-mt">${esc(m.t)}</p>
 ${m.st==='open'?(can?`<div class="row"><button data-a="kcDo" data-v="mdone">やった！</button><button class="g" data-a="kcDo" data-v="mpass">パス</button></div><button class="g mini" data-a="kcDo" data-v="mre">別のミッション</button>`:'<p class="muted">挑戦中…</p>'):`<p class="kc-mres">${m.st==='done'?'クリア！':'パス'}</p>`}</div>`};
const kcNextP=g=>{const L=g.ps.length;return g.ps[((g.ci+g.dir)%L+L)%L]};
const kcFxBody=(g,pid,can)=>{const fx=g.fx,k=fx.k,ps=kcAlive(g);let h='';
 if(k==='wave')h=`<p class="kc-big">ポーズ:「${esc(fx.pose)}」</p><p>${nm(fx.by)}から順番に、ポーズをリレー！</p>${!fx.m&&fx.step==='play'&&can?`<p class="muted">失敗した人は？</p>${kcChips(g,ps,'fail')}<button class="g" data-a="kcDo" data-v="safe">全員成功</button>`:''}`;
 else if(k==='ground')h=`<p class="kc-big">全員、机に手を置け！</p>${!fx.m&&fx.step==='play'&&can?`<p class="muted">最後の人は？</p>${kcChips(g,ps,'fail')}<button class="g" data-a="kcDo" data-v="safe">同時(全員セーフ)</button>`:''}`;
 else if(k==='name')h=fx.step==='target'?(can?`<p>ミッションを与える人を指名</p>${kcChips(g,ps,'target',fx.by)}`:`<p>${nm(fx.by)}が指名中…</p>`):'';
 else if(k==='self')h=`<p>${nm(fx.by)}が挑戦！</p>`;
 else if(k==='thumb')h=`<p class="kc-big">${nm(fx.by)}が親指マスター</p><p>好きなタイミングで机に親指を置こう。気づいた人から真似して、最後の人がミッション。発動したら「親指発動」ボタンで記録</p>`;
 else if(k==='qm')h=`<p class="kc-big">${nm(fx.by)}が質問マスター</p><p>質問マスターの質問に答えてしまった人がミッション。次のQまで続く</p>`;
 else if(k==='mate')h=fx.step==='target'?(can?`<p>ペアを組む人を選ぶ</p>${kcChips(g,ps,'target',fx.by)}`:`<p>${nm(fx.by)}が相手を選んでいます…</p>`):`<p class="kc-big">${nm(fx.by)} & ${nm(fx.target)}</p><p>運命共同体！どちらかのミッションは2人で挑戦(次の8で組み直し)</p>`;
 else if(k==='team'){const T=fx.teams;h=`<div class="kc-teams"><div><b>チームA</b>${T[0].map(nm).join('<br>')}</div><span>VS</span><div><b>チームB</b>${T[1].map(nm).join('<br>')}</div></div>
  ${fx.quiz?`<p class="kc-big">早押しクイズ:${esc(fx.quiz.q)}</p><details class="kc-ans"><summary>答えを見る</summary><p>${esc(fx.quiz.a)}</p></details>`:`<p class="kc-big">${esc(fx.battle)}</p>`}
  ${fx.step==='play'&&can?`<div class="row"><button data-a="kcDo" data-v="win0">Aの勝ち</button><button data-a="kcDo" data-v="win1">Bの勝ち</button></div>`:''}`}
 else if(k==='heaven'){h=fx.step==='ready'?`<p class="kc-big">GOサインで全員手を上げろ！</p><p class="muted">合図の前に上げたらフライング</p>${can?'<button class="nextbig" data-a="kcDo" data-v="go">スタート</button>':''}`
  :fx.step==='wait'?`<div class="kc-go" data-go="${fx.go-Date.now()}"><b>構えて…</b></div>${!fx.m&&can?`<p class="muted">最後の人・フライングした人は？</p><b class="kc-lab">最後</b>${kcChips(g,ps,'last')}<b class="kc-lab">フライング</b>${kcChips(g,ps,'fly')}<button class="g" data-a="kcDo" data-v="safe">全員セーフ</button>`:''}`:''}
 else if(k==='shiri'||k==='yama'){const who=fx.order[fx.i%fx.order.length];
  h=`${k==='yama'?`<p class="kc-big">お題:${esc(fx.topic)}</p>`:'<p class="kc-big">しりとり</p>'}<p class="muted">${fx.order.map(nm).join(' → ')}</p>`+
  (fx.step==='ready'?(can?`<button class="nextbig" data-a="kcDo" data-v="start">スタート(${fx.lim/1000}秒)</button>`:''):
   fx.step==='done'?'':`<div class="kc-turn"><p>${nm(who)}の番</p>${fx.step==='run'?`<p class="huge timer kc-timer" data-rem="${fx.end-Date.now()}"></p>`:'<p class="kc-big pen">時間切れ！</p>'}<p class="muted">つながった:${fx.cnt}回</p></div>
   ${can?`<div class="row"><button data-a="kcDo" data-v="said">言えた(次の人)</button><button class="ng" data-a="kcDo" data-v="fail">${nm(who)}の失敗</button></div><div class="row"><button class="g" data-a="kcDo" data-v="skip">スキップ</button><button class="g" data-a="kcDo" data-v="stop">終わる</button></div>`:''}`)}
 else if(k==='rule')h=fx.step==='pick'?(can?`<p>追加するルールを選ぶ</p><div class="kc-rules-pick">${fx.opts.map((r,i)=>`<button class="g" data-a="kcDo" data-v="rule|${i}">${esc(r)}</button>`).join('')}</div><button class="g mini" data-a="kcDo" data-v="reroll">ほかの候補</button>
  <div class="kc-free"><input type="text" data-f="kcrule" data-k="${g.id}" maxlength="24" placeholder="自由に入力" aria-label="自由入力のルール"><button data-a="kcDo" data-v="text">追加</button></div>`:`<p>${nm(fx.by)}がルールを考え中…</p>`):`<p class="kc-big">新ルール:「${esc(fx.rule)}」</p>`;
 else if(k==='king')h=`<p class="kc-big">キング ${g.kings}枚目</p><p>${['','黄金の光がカップに集まる…','カップのエネルギーが増していく…','危険！ 次のキングで最終ミッション'][g.kings]}</p>`;
 else if(k==='power')h=fx.step==='target'?(can?`<p>${fx.p==='thumb'?'親指を置くのが最後だった人':'質問マスターに答えてしまった人'}は？</p>${kcChips(g,ps,'target',fx.by)}`:'<p>確認中…</p>'):'';
 else if(k==='chaos')h=`<p class="kc-big">${esc(fx.ev)}</p>`;
 else if(k==='nameDrink')h=fx.step==='target'?(can?`<p>グイする人を指名</p>${kcChips(g,ps,'target',fx.by)}`:`<p>${nm(fx.by)}が指名中…</p>`):'';
 else if(k==='mate1')h=fx.step==='target'?(can?`<p>連帯責任の相棒を選ぶ</p>${kcChips(g,ps,'target',fx.by)}`:`<p>${nm(fx.by)}が相棒を選んでいます…</p>`):`<p class="kc-big">${nm(fx.by)} & ${nm(fx.target)}</p><p>どちらかがグイの時は2人でグイ(次の8で解消)</p>`;
 else if(k==='freeGame')h=fx.step==='pick'?(can?`<p>やるゲームを選ぶ</p><div class="kc-rules-pick">${KC_FREE.map(([k2,n])=>`<button class="g" data-a="kcDo" data-v="game|${k2}">${n}</button>`).join('')}</div>`:`<p>${nm(fx.by)}がゲームを選んでいます…</p>`):fx.step==='free'&&!fx.m?(can?`<p>負けた人は？</p>${kcChips(g,ps,'fail')}`:'<p>ゲーム中…</p>'):'';
 else if(k==='three')h=`<p class="kc-big">次の人(${nm(kcNextP(g))})は3枚引く</p>`;
 else if(k==='joker')h=`<p class="kc-big">ジョーカー ${g.jokers}枚目</p><p>${g.jokers>=2?'2枚目を引いた人がショット2杯':'2枚目を引いた人がショット2杯！'}</p>`;
 return h};
const kcFxPanel=(g,pid)=>{const fx=g.fx,can=kcCtl(g,pid,onDevice(pid)),c=g.cur,nxt=kcCanNext(g);
 const title=fx.k==='power'?(fx.p==='thumb'?'親指マスター発動':'質問マスター発動'):fx.k==='chaos'?'CHAOS イベント':fx.k==='king'?'キング':fx.k==='joker'?'ジョーカー':(fx.house&&fx.k==='heaven')?'片手を上げろ':(KC_EFF[fx.k]||KC_HOUSE_EFF[fx.k]||'');
 const hr=g.mode==='house'&&c&&!fx.via?(kcRank(c.id)===0?'ジョーカー:2枚目を引いた人がショット2杯':KC_HOUSE[kcRank(c.id)][0]):'';
 return `<div class="card kc-fx kc-k-${fx.k}">${c?`<div class="kc-drawn fx flip" data-fx="${g.id}d${c.n}">${kcFace(c.id)}</div>`:''}
 <p class="kc-eff">${fx.chaos?`<span class="kc-chaos">CHAOS</span> `:''}${c?`${kcName(c.id)} `:''}<b>${title}</b></p>${hr?`<p class="kc-house">${esc(hr)}</p>`:''}${fx.via?`<p class="muted">${esc(fx.via)}</p>`:''}${!hr&&fx.k in KC_DESC?`<p class="muted kc-desc">${KC_DESC[fx.k]}</p>`:''}
 ${kcFxBody(g,pid,can)}${kcMissionBox(g,can)}
 ${can?(nxt?'<button class="nextbig" data-a="kcNext">次へ</button>':'<button class="g mini kc-skip" data-a="kcNext" data-v="skip" data-confirm="この効果を飛ばして次の人へ進みますか？">飛ばす</button>'):''}${!can?`<p class="muted">${nm(fx.by)}が進めています</p>`:''}</div>`};
// カードの効果一覧(A〜K。CUSTOMの割り当ても反映)
const kcRef=(g,open)=>`<details class="kc-ref" ${open?'open':''}><summary>カードの効果一覧(A〜K${g.mode==='house'?'・JOKER':''})</summary><ul>${range(13).map(i=>{const r=i+1,e=kcEffOf(g,r);
 if(g.mode==='house')return `<li><b>${CARD(r)}</b><span><em>${esc(KC_HOUSE[r][0])}</em></span></li>`;
 return `<li><b>${CARD(r)}</b><span><em>${e==='king'?'キングスカップ':KC_EFF[e]}</em>${e==='king'?'1〜3枚目でカップにエネルギーがたまる。4枚目を引いた人が最終チャレンジ→終了':KC_DESC[e]}</span></li>`}).join('')}${g.mode==='house'?'<li><b>★</b><span><em>JOKER:2枚目を引いた人がショット2杯</em></span></li>':''}</ul>${g.mode==='house'?'<p class="muted">グイ=部屋の設定の量(1口/2口)。20歳未満・未確認の人はセーフ。パスもOK</p>':''}</details>`;
const kcStatus=(g,pid)=>{const pair=g.pairs.map(p=>`${nm(p[0])}&${nm(p[1])}`).join('、');
 return `<div class="card kc-status">
 <div class="kc-rules"><b>特殊ルール</b>${g.rules.length?g.rules.map((r,i)=>`<span class="kc-rule">${esc(r)}<button class="mini g" data-a="kcRuleOff" data-v="${i}" aria-label="ルール「${esc(r)}」を解除">×</button></span>`).join(''):'<span class="muted">なし(Jで追加)</span>'}</div>
 <div class="kc-powers"><span>親指マスター:<b>${g.thumb?nm(g.thumb):'—'}</b>${g.thumb&&g.phase==='pick'&&(onDevice(pid)||pid===g.thumb)?'<button class="g mini" data-a="kcPower" data-v="thumb">親指発動</button>':''}</span>
 <span>質問マスター:<b>${g.qm?nm(g.qm):'—'}</b>${g.qm&&g.phase==='pick'&&(onDevice(pid)||pid===g.qm)?'<button class="g mini" data-a="kcPower" data-v="qm">答えた人がいる</button>':''}</span>
 <span>${g.mode==='house'?'連帯責任':'運命共同体'}:<b>${pair||'—'}</b></span><span>順番:<b>${g.dir>0?'時計回り':'逆回り'}</b></span></div>
 <div class="kc-hist"><b>カード履歴(${g.hist.length}枚)</b><div>${g.hist.slice(-12).reverse().map(x=>`<span class="kc-mini${[1,2].includes(kcSuitI(x.id))?' red':''}" title="${nm(x.by)}">${kcName(x.id)}</span>`).join('')||'<span class="muted">まだなし</span>'}</div></div>${kcRef(g,g.turn<1&&g.phase==='pick')}</div>`};
const kcSetup=(g,pid)=>{const hd=onDevice(pid);
 if(!hd)return `<div class="card center"><p class="big2">ホストがモードを選んでいます</p><p>${KC_MODES[g.mode][0]}:${KC_MODES[g.mode][1]}</p></div>`;
 return `<div class="card kc-setup"><b>モード</b><div class="kc-modes">${Object.entries(KC_MODES).map(([k,[n,d]])=>`<button class="g ${g.mode===k?'on':''}" data-a="kcMode" data-v="${k}"><b>${n}</b><small>${d}</small></button>`).join('')}</div>
 ${g.mode==='custom'?`<b>カードの効果(Kは変更不可)</b><div class="kc-cust">${range(12).map(i=>{const r=i+1;return `<label><span>${CARD(r)}</span><select data-kccust="${r}" aria-label="${CARD(r)}の効果">${Object.entries(KC_EFF).map(([k,n])=>`<option value="${k}" ${g.custom[r]===k?'selected':''}>${n}</option>`).join('')}</select></label>`}).join('')}<label><span>K</span><select disabled><option>キングスカップ</option></select></label></div><button class="g mini" data-a="kcCustReset">基本に戻す</button>`:''}
 <p class="muted">飲酒は自由。どのミッションもパスOK。危険なこと・一気飲みはなし</p>${kcRef(g,true)}</div><button class="nextbig" data-a="kcStart">ゲーム開始</button>`};
P.kc=pid=>{const g=H.g;if(g.phase==='setup')return kcSetup(g,pid);
 const cur=kcCur(g),left=g.ring.length-g.drawn.filter(Boolean).length,can=g.phase==='pick'&&(pid===cur||onDevice(pid));
 const danger=g.kings>=3?' danger':'';
 const st={key:g.id,ring:g.ring,drawn:g.drawn.join(''),cur:g.cur?[g.cur.id,g.cur.n]:null,kings:g.kings,ph:g.phase,can:can?1:0,fin:g.phase==='final'?nm(g.fx.by):''};
 const hud=`<div class="kc-hud"><div><small>いまの番</small><b>${nm(cur)}</b></div><div><small>残りカード</small><b>${left}<i>/${g.ring.length}</i></b></div><div><small>残りキング</small><b class="kc-crowns">${range(4).map(i=>`<i class="${i<g.kings?'gone':''}">♛</i>`).join('')}</b></div></div>`;
 // 3Dが使えない時の2D版:2重の円にカードの裏を並べる(外26枚・内26枚)
 const ring2d=`<div class="kc-ring2d" role="group" aria-label="カードを選ぶ">${g.ring.map((id,i)=>g.drawn[id]?'':`<button class="kc-back ${i%2?'in':'out'}" style="--a:${(Math.floor(i/2)*720/g.ring.length+(i%2)*7).toFixed(1)}deg" data-a="kcPick" data-v="${id}" ${can?'':'disabled'} aria-label="カードを引く"></button>`).join('')}</div>`;
 // 引いたカードの説明はテーブルの上にも大きく出す
 const capT=g.phase==='fx'&&g.cur?(g.mode==='house'?(kcRank(g.cur.id)===0?'2枚目のジョーカーでショット2杯':KC_HOUSE[kcRank(g.cur.id)][0]):(g.fx.k==='king'?`キング ${g.kings}枚目`:(KC_EFF[g.fx.k]||''))):'';
 const cap=capT?`<div class="kc-cap fx" data-fx="${g.id}cap${g.cur.n}"><b>${kcName(g.cur.id)}</b><span>${esc(capT)}</span></div>`:'';
 const stage=`<div class="kc-stage${danger}${g.phase==='final'?' final':''}${g.phase!=='pick'?' fxp':''}" data-kings="${g.kings}">${cap}<div class="kc3-mount" data-kc="${esc(JSON.stringify(st))}"></div>
  <div class="kc-cup2d" aria-hidden="true"><i style="--e:${g.kings/4}"></i></div>${g.phase==='pick'?ring2d:''}
  ${g.phase==='pick'&&can?`<p class="kc-hint">${'カードをタップして引く'}<span class="kc-hint3d">左右にスワイプで回す・カードを2回タップで引く</span></p><button class="nextbig kc-draw" data-a="kcPick" data-v="" hidden>このカードを引く</button>`:g.phase==='pick'?`<p class="kc-hint">${nm(cur)}がカードを選んでいます</p>`:''}</div>`;
 const fin=g.phase==='final'?`${sound('kcFinal',g.id+'fin')}<div class="kc-final fx" data-fx="${g.id}fin"><div class="kc-final-card">${kcFace(g.cur.id)}</div><p class="kc-final-name">${nm(g.fx.by)}</p><p class="kc-final-t">最後のキング！</p>${confetti()}</div>
  <div class="card kc-fx kc-k-final"><p class="kc-eff"><b>最終チャレンジ</b></p><p class="kc-big">${nm(g.fx.by)}:「${esc(g.fx.ch)}」</p>${g.mode==='house'&&!drinkFor(g.fx.by)?'<p class="muted">20歳未満・未確認なのでソフトドリンクでOK</p>':''}${kcCtl(g,pid,onDevice(pid))?`<div class="row"><button data-a="kcDo" data-v="fdone">${g.mode==='house'?'飲んだ！':'やった！'}</button><button class="g" data-a="kcDo" data-v="fpass">パス</button></div>`:`<p class="muted">挑戦中…</p>`}</div>`:'';
 const snd=g.cur?sound(g.phase==='final'?'tap':'kc'+kcRank(g.cur.id),g.id+'c'+g.cur.n,dev.motion==='off'?0:650):'';
 return `${snd}${hud}${stage}${g.phase==='fx'?kcFxPanel(g,pid):''}${fin}${kcStatus(g,pid)}`};

/* --- ロシアンルーレット(手番制) --- */
I.rr=ps=>{H.g={type:'rr',ps,b:rnd(6),pos:0,ci:H.turn%ps.length,msg:'',n:0,phase:'play'}};
const rrCur=()=>H.g.ps[H.g.ci];
const rrNext=()=>{const g=H.g;g.ci=(g.ci+1)%g.ps.length;g.n++};
const cyl=(g,pid)=>fx('cyl',g.id+'y'+g.pos+pid,range(6).map(i=>`<i class="${i<g.pos?'fired':''}" style="--a:${i*60}deg"></i>`).join('')+'<b></b>');
P.rr=pid=>{const g=H.g,left=6-g.pos,cur=rrCur();
 return `${g.n?sound('click',g.id+'p'+g.n):''}<div class="card center">${cyl(g,pid)}<p>残り ${left} 発中 1発が当たり</p><p class="huge">${Math.round(100/left)}%</p><p class="big">${nm(cur)} の番${pl(cur)&&!pl(cur).on?' <span class="st off">切断中</span>':''}</p>${g.msg?`<p>${g.msg}</p>`:''}</div>
 ${pid===cur?`<div class="slide" data-gz="slide"><span aria-hidden="true">引き金を右へスライド ›››</span><button class="ng thumb" data-a="rrPull" data-slide="右へスライドして引いてね" aria-label="引き金を引く">●</button></div>`:`<p>${nm(cur)}が引くのを待っています${passBtn(pid,cur)}</p>`}
 ${isHost(pid)&&pid!==cur&&!onDevice(cur)?'<button class="g" data-a="force">この人を飛ばす(ホスト)</button>':''}`};
A.rrPull=pid=>{const g=G('rr',pid);if(!g||pid!==rrCur())return;
 if(g.pos===g.b){H.turn=g.ci+1;return finish(`当たり！ ${nm(pid)}`,`${sound('bang',g.id+'bang')}<p>${g.pos+1}発目で当たった</p>`,{win:g.ps.filter(x=>x!==pid),lose:[pid]})}
 g.msg=`${nm(pid)}:セーフ`;g.pos++;rrNext()};
F.rr=()=>{H.g.msg=`${nm(rrCur())}を飛ばした`;rrNext()};


/* --- NPC潜伏戦(リアルタイム。ゲームの中身はホスト端末の中で動き、位置は専用の通信で配る) --- */
// 画面の中身(HTML)は部屋の状態が変わった時だけ配り、動きは npc3d の中だけで配る。ホスト:全員の位置を計算して配る/ゲスト:操作を送って受け取った位置を描く
let NPM=null,npLoading=null,npStarting=false,npInit=null,npLast=null;
const npLoad=()=>npLoading||(npLoading=import('./npc3d/npc3d.js').then(mod=>{NPM=mod.create({motion:()=>dev.motion,sfx:k=>sfx(k),audio:()=>dev.snd&&AC?AC:null,
  send:(pid,msg)=>{const c=conns.get(pid);if(c&&c.open)try{c.send(msg)}catch(e){}},
  sendHost:msg=>{if(conn&&conn.open)try{conn.send(msg)}catch(e){}},
  canQuit:()=>mode==='host',quit:()=>{if(mode!=='host')return;if(NPM)NPM.stop();H.g=null;H.view='hub';H.hand=null;bc()},
  onEnd:r=>npEnd(r)});return NPM}).catch(e=>{console.warn('npc3d',e);npLoading=null;toast('NPC潜伏戦の読み込みに失敗しました');return null}));
const npGuestIn=d=>{if(d.k==='i')npInit=d;else if(d.k==='s')npLast=d;if(NPM)NPM.guestMsg(d)};
const npsync=()=>{const m=app.querySelector('.np-mount');document.body.classList.toggle('np-play',!!m);
 if(!m){if(NPM){NPM.sync(null);if(NPM.running&&!(mode==='host'&&H&&H.g&&H.g.type==='npc'&&H.g.phase==='play')){NPM.stop();npInit=npLast=null}}return}
 npLoad().then(M=>{if(!M||!app.querySelector('.np-mount'))return;
  if(mode==='guest'&&!M.running){M.guestBegin();if(npInit)M.guestMsg(npInit);if(npLast)M.guestMsg(npLast)}
  M.sync(app.querySelector('.np-mount'),true);
  // ホストが再読み込みした等で、動いていないのに「プレイ中」になっている時は準備画面へ戻す
  if(mode==='host'&&!npStarting&&!M.running&&H&&H.g&&H.g.type==='npc'&&H.g.phase==='play'){H.g.phase='setup';bc()}})};
I.npc=ps=>{const hs=ps.filter(id=>id===H.host||!onDevice(id));H.g={type:'npc',ps:hs.length?hs:ps,phase:'setup',bots:hs.length<=1?3:Math.max(0,4-hs.length),n:0,res:null}};
const NPBOT=['ボット1','ボット2','ボット3','ボット4','ボット5','ボット6','ボット7','ボット8','ボット9'];
A.npcBots=(pid,v,f,hd)=>{const g=G('npc',pid,'setup');if(!g||!hd)return;g.bots=Math.max(0,Math.min(Math.max(0,10-g.ps.length),+v|0))};
A.npcStart=(pid,v,f,hd)=>{const g=G('npc',pid,'setup');if(!g||!hd||npStarting)return;
 npStarting=true;g.phase='play';g.n++;g.t0=Date.now();bc();
 const humans=g.ps.map(id=>({id,bot:false}));
 npLoad().then(M=>{if(!M||!H||H.g!==g||g.phase!=='play'){npStarting=false;return}
  const bots=range(g.bots).map(i=>({id:'bot'+(i+1),bot:true,skill:.4+Math.random()*.3}));
  M.hostStart({players:[...humans,...bots],myPid:H.host,guests:g.ps.filter(id=>id!==H.host&&conns.has(id)),seed:(Math.random()*4294967296)>>>0});npStarting=false;npsync()})
  .catch(()=>{npStarting=false;if(H&&H.g===g){g.phase='setup';bc()}})};
const npEnd=r=>{const g=H&&H.g;if(!g||g.type!=='npc'||g.phase!=='play')return;npStarting=false;
 const name=id=>String(id).startsWith('bot')?NPBOT[(+String(id).slice(3)||1)-1]||'ボット':nm(id),hum=r.filter(x=>!x.bot&&g.ps.includes(x.id)),all=r;
 const top=hum.length?Math.max(...hum.map(x=>x.score)):0,low=hum.length?Math.min(...hum.map(x=>x.score)):0;
 const practice=hum.length<2,win=practice||top===low?[]:hum.filter(x=>x.score===top).map(x=>x.id),lose=practice||top===low?[]:hum.filter(x=>x.score===low).map(x=>x.id);
 const tbl=`<table><tr><th>順位</th><th>名前</th><th class="n">得点</th><th class="n">つかまえた</th><th class="n">まちがい</th></tr>${all.map((x,i)=>`<tr><td>${i+1}</td><td>${name(x.id)}</td><td class="n">${x.score}</td><td class="n">${x.hits}</td><td class="n">${x.wrongs}</td></tr>`).join('')}</table>`;
 const best=all[0],title=practice?'練習おわり':win.length?`${win.map(nm).join('・')}の勝ち！`:'引き分け';
 finish(title,`<p>${best?`最高得点:${name(best.id)}(${best.score}点)`:''}</p>${tbl}${practice?'<p class="muted">ボットとの練習は勝ち負けに入りません</p>':''}`,{win,lose});
 bc()};
P.npc=pid=>{const g=H.g;
 if(g.phase==='setup'){const hs=onDevice(pid),max=Math.max(0,10-g.ps.length);
  return `<div class="card"><b>居酒屋のNPCにまぎれろ</b><p>全員が「NPCそっくりの人」になって、60秒間ほかのプレイヤーを探してつかまえます。</p><p class="muted">人は${g.ps.length}人。NPCは自動で何十人かが店内にいます。${g.ps.length<2?'1人のときはボットと練習できます(練習は勝ち負けに入りません)。':''}</p></div>
  ${hs?`<div class="card"><b>ボットの人数</b><div class="row wrap3">${range(Math.min(7,max+1)).map(n=>`<button class="g ${g.bots===n?'on':''}" data-a="npcBots" data-v="${n}">${n}人</button>`).join('')}</div><p class="muted">ボットはプレイヤーのふりをしてNPCに紛れます。遊ぶ人が少ないときに</p></div><button class="nextbig" data-a="npcStart">スタート</button>`:'<p class="muted">ホストが「スタート」を押すのを待っています</p>'}`}
 return `<div class="np-mount" data-np="1"></div><div class="card center"><p class="muted">ゲーム画面を読み込み中…</p></div>`};
window.__nomigeNP=()=>NPM&&NPM.info();
/* ================= 起動 ================= */
if('serviceWorker' in navigator&&/^https:$/.test(location.protocol)&&!native())navigator.serviceWorker.register('sw.js').catch(()=>{});
const saved=ls.get('nm-host');
if(saved&&saved.H&&saved.H.host===me.pid&&saved.H.scope&&(saved.H.offline||(urlCode&&normPw(saved.code)===normPw(urlCode)))){H=saved.H;startHost(saved.code,true,saved.H.offline)}
else if(urlCode&&me.name&&me.adult!=null)startGuest(urlCode,true);
else lobby();
window.__nomige={get H(){return H},get mode(){return mode},get pid(){return me.pid}};
}
