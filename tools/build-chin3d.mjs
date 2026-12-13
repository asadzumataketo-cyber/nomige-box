// チンチロ3Dのビルド。three(必要な部分だけ)+ Rapier + 自作コードを1つのESMにまとめる。
// Rapier の compat 版は wasm を base64 で JS に埋め込んでいて重い(約4MB)ので、
// 埋め込みを外して同じフォルダの .wasm を読むように置き換える(gzip 配信で約1.2MB)。
import { build } from 'esbuild';
import { readFileSync, writeFileSync, copyFileSync, mkdirSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, join } from 'node:path';
const require = createRequire(import.meta.url);
const root = new URL('..', import.meta.url).pathname, out = join(root, 'chin3d');
const rapDir = join(root, 'node_modules/@dimforge/rapier3d-compat');
const rapMjs = join(rapDir, 'dist/rapier.mjs');
const rapierUnembed = {
  name: 'rapier-unembed',
  setup(b) {
    b.onLoad({ filter: /rapier3d-compat[\\/]dist[\\/]rapier\.mjs$/ }, () => {
      let s = readFileSync(rapMjs, 'utf8');
      const re = /module_or_path:([A-Za-z_$][\w$]*)\.toByteArray\("[A-Za-z0-9+/=]{100000,}"\)\.buffer/;
      if (!re.test(s)) throw new Error('rapier: 埋め込みwasmが見つからない(版が変わった?)');
      s = s.replace(re, 'module_or_path:new URL("./rapier_wasm3d_bg.wasm",import.meta.url)');
      return { contents: s, loader: 'js' };
    });
  }
};
mkdirSync(out, { recursive: true });
await build({
  entryPoints: [join(out, 'src/index.js')], bundle: true, format: 'esm', minify: true, target: ['es2020', 'safari15'],
  outfile: join(out, 'chin3d.js'), plugins: [rapierUnembed], legalComments: 'none', logLevel: 'info',
  banner: { js: '/* のみゲーBOX チンチロ3D。three.js (MIT) と Rapier (Apache-2.0) を含む。ライセンスは chin3d/LICENSES.txt */' }
});
copyFileSync(join(rapDir, 'dist/rapier_wasm3d_bg.wasm'), join(out, 'rapier_wasm3d_bg.wasm'));
// KING'S CUP 3D(three.js だけ。物理は使わない)
await build({
  entryPoints: [join(root, 'kc3d/src/index.js')], bundle: true, format: 'esm', minify: true, target: ['es2020', 'safari15'],
  outfile: join(root, 'kc3d/kc3d.js'), legalComments: 'none', logLevel: 'info',
  banner: { js: '/* のみゲーBOX KING\'S CUP 3D。three.js (MIT) を含む。ライセンスは chin3d/LICENSES.txt */' }
});
// NPC潜伏戦3D(three.js だけ)
await build({
  entryPoints: [join(root, 'npc3d/src/index.js')], bundle: true, format: 'esm', minify: true, target: ['es2020', 'safari15'],
  outfile: join(root, 'npc3d/npc3d.js'), legalComments: 'none', logLevel: 'info',
  banner: { js: '/* のみゲーBOX NPC潜伏戦3D。three.js (MIT) を含む。ライセンスは chin3d/LICENSES.txt */' }
});
const three = join(root, 'node_modules/three');
writeFileSync(join(out, 'LICENSES.txt'),
  '本フォルダの chin3d.js / rapier_wasm3d_bg.wasm には以下のライブラリが含まれます。\n\n' +
  '==== three.js 0.187.0 (MIT) https://threejs.org ====\n' + readFileSync(join(three, 'LICENSE'), 'utf8') +
  '\n\n==== Rapier (@dimforge/rapier3d-compat 0.21.0, Apache-2.0) https://rapier.rs ====\n' + readFileSync(join(rapDir, 'LICENSE'), 'utf8'));
console.log('ok');
