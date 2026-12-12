// 构建脚本：把 src/ 打包为可直接双击 index.html 运行的经典脚本（IIFE）。
// 用法：node tools/build.mjs [--watch] [--dev]
import * as esbuild from 'esbuild';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const watch = process.argv.includes('--watch');
const dev = watch || process.argv.includes('--dev');

const common = {
  bundle: true,
  target: ['es2020'],
  logLevel: 'info',
  legalComments: 'none',
  loader: { '.woff2': 'dataurl' },
  minify: !dev,
  sourcemap: dev ? 'inline' : false,
};

const js = {
  ...common,
  entryPoints: [path.join(root, 'src/main.js')],
  format: 'iife',
  outfile: path.join(root, 'dist/stellar.js'),
};

const css = {
  ...common,
  entryPoints: [path.join(root, 'src/styles/main.css')],
  outfile: path.join(root, 'dist/stellar.css'),
};

if (watch) {
  const a = await esbuild.context(js);
  const b = await esbuild.context(css);
  await a.watch();
  await b.watch();
  console.log('[build] watching…');
} else {
  const t0 = Date.now();
  await esbuild.build(js);
  await esbuild.build(css);
  console.log(`[build] done in ${Date.now() - t0} ms`);
}
