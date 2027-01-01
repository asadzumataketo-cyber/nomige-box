// Web版(1つ上のフォルダ)を写して、iPhoneアプリに入れる www/ を作る。
// ・元のWeb版のファイルは書き換えない。アプリだけに要る違いは、全部このファイルと src/ と store/ に置く
// ・ストア版はお酒の言葉と絵を入れない(store/text.mjs の言い換えと store/img の絵)。最後に全部のファイルを調べ、残っていたら作らずに止まる
// ・SELFTEST=1 の時だけ、シミュレータで自動で動かして確かめる部品(tools/selftest.js)を足す。ストアに出す版には入らない
import { readFileSync, writeFileSync, mkdirSync, rmSync, cpSync, existsSync, readdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { STORE, N, check } from '../store/text.mjs';

const HERE = dirname(fileURLToPath(import.meta.url)), MOB = join(HERE, '..'), WEB = join(MOB, '..'), OUT = join(MOB, 'www');
const FONTS = [['yusei-magic', [400]], ['zen-kaku-gothic-new', [500, 700, 900]]];

// Web版のオフライン用の一覧(sw.js)を、そのまま「アプリに入れるファイル」として使う。一覧が2つに分かれないように
export const fileList = () => [...JSON.parse(readFileSync(join(WEB, 'sw.js'), 'utf8').match(/const FILES=(\[[^\]]*\])/)[1].replaceAll("'", '"'))]
  .filter(f => f !== './' && f !== 'manifest.webmanifest').concat('privacy.html');

// 通信の先は vendor/sbpeer.js に書いてある1か所だけ。アプリからは、そこにしかつながらないようにする
export const relayHost = () => new URL(readFileSync(join(WEB, 'vendor/sbpeer.js'), 'utf8').match(/SB_URL = '([^']+)'/)[1]).host;
export const csp = host => [
  "default-src 'self'", "script-src 'self' 'wasm-unsafe-eval'", "style-src 'self' 'unsafe-inline'", "img-src 'self' data: blob:",
  "font-src 'self'", `connect-src 'self' https://${host} wss://${host}`, "object-src 'none'", "frame-src 'none'", "form-action 'none'", "base-uri 'none'",
].join('; ');

const must = (s, from, to, what) => { if (!s.includes(from)) throw new Error(`${what} が見つからない。Web版の形が変わったので build-www.mjs を直す`); return s.replace(from, to); };

export const buildHtml = (html, { host, selftest = false } = {}) => {
  let h = must(html, '<meta charset="utf-8">', `<meta charset="utf-8">\n<meta http-equiv="Content-Security-Policy" content="${csp(host)}">`, 'charset');
  h = must(h, '<link rel="manifest" href="manifest.webmanifest">\n', '', 'manifest');
  h = must(h, '<link rel="stylesheet" href="style.css">', '<link rel="stylesheet" href="fonts/fonts.css">\n<link rel="stylesheet" href="style.css">', 'style.css');
  // Capacitorの部品と、アプリだけの調整は、ゲーム本体より先に読む
  h = must(h, '<script src="vendor/supabase.js"></script>', '<script src="capacitor.js"></script><script src="native.js"></script>\n<script src="vendor/supabase.js"></script>', 'supabase.js');
  // お題パックと自分たちのお題。お題のデータのあと、ゲーム本体の前に読む
  h = must(h, '<script src="app.js"></script>', '<script src="packs.js"></script><script src="topics.js"></script>\n<script src="app.js"></script>', 'app.js');
  h = must(h, '<link rel="stylesheet" href="style.css">', '<link rel="stylesheet" href="style.css"><link rel="stylesheet" href="topics.css">', 'style.css');
  if (selftest) h = must(h, '<script src="app.js"></script>', '<script src="app.js"></script>\n<script src="selftest.js"></script>', 'app.js');
  return h;
};
// 文字はネットから取らず、アプリに入れた物を使う(電波がなくても同じ見た目になる)
export const buildCss = css => must(css, css.match(/@import url\("https:\/\/fonts\.googleapis\.com[^"]*"\);\n?/)?.[0] ?? '\0', '', 'Googleの文字の読み込み');

const copy = (from, to) => { mkdirSync(dirname(to), { recursive: true }); cpSync(from, to); };
export const build = ({ selftest = false } = {}) => {
  rmSync(OUT, { recursive: true, force: true }); mkdirSync(OUT, { recursive: true });
  for (const f of fileList()) { if (!existsSync(join(WEB, f))) throw new Error('ファイルがない: ' + f); copy(join(WEB, f), join(OUT, f)); }
  const host = relayHost(), rd = f => (STORE[f] || (x => x))(readFileSync(join(WEB, f), 'utf8'));
  for (const f of Object.keys(STORE)) writeFileSync(join(OUT, f), rd(f));
  for (const f of readdirSync(join(MOB, 'store/img'), { recursive: true }).filter(f => /\.(png|jpg)$/.test(f))) copy(join(MOB, 'store/img', f), join(OUT, /^(icon-|apple)/.test(f) ? 'icons' : 'img', f));
  writeFileSync(join(OUT, 'index.html'), buildHtml(rd('index.html'), { host, selftest }));
  writeFileSync(join(OUT, 'style.css'), buildCss(rd('style.css')));
  writeFileSync(join(OUT, 'privacy.html'), readFileSync(join(MOB, 'store/privacy.html'), 'utf8').replaceAll('{{APP}}', N.app));
  let fonts = '';
  for (const [name, weights] of FONTS) {
    const dir = join(MOB, 'node_modules/@fontsource', name);
    for (const w of weights) for (const m of (readFileSync(join(dir, `${w}.css`), 'utf8') + '\n').matchAll(/@font-face \{[^}]*\}/g)) {
      const file = m[0].match(/url\(\.\/files\/([^)]+\.woff2)\)/)[1];
      copy(join(dir, 'files', file), join(OUT, 'fonts/files', file)); fonts += m[0] + '\n';
    }
    copy(join(dir, 'LICENSE'), join(OUT, 'fonts', name + '-LICENSE.txt'));
  }
  writeFileSync(join(OUT, 'fonts/fonts.css'), fonts);
  copy(join(MOB, 'node_modules/@capacitor/core/dist/capacitor.js'), join(OUT, 'capacitor.js'));
  for (const f of ['native.js', 'topics.js', 'topics.css']) copy(join(MOB, 'src', f), join(OUT, f));
  copy(join(MOB, 'store/packs.js'), join(OUT, 'packs.js'));
  if (selftest) copy(join(HERE, 'selftest.js'), join(OUT, 'selftest.js'));
  for (const f of readdirSync(OUT, { recursive: true }).filter(f => /\.(js|css|html|txt)$/.test(f) && f !== 'selftest.js')) check(f, readFileSync(join(OUT, f), 'utf8'));
  return OUT;
};
if (process.argv[1] === fileURLToPath(import.meta.url)) console.log('作成:', build({ selftest: process.env.SELFTEST === '1' }), process.env.SELFTEST === '1' ? '(自動確認つき)' : '');
