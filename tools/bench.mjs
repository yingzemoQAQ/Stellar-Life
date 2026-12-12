// 无垂直同步上限的帧耗时基准：暂停 rAF 循环，同步连续调用 app.render()，
// 每帧用 1×1 readPixels 强制等待 GPU 完成，得到真实单帧成本（不受显示器刷新率限制）。
// 用法：node tools/bench.mjs '[{"name":"主序星","state":{"M":1,"s":0.3}}]' [--size 1440x810] [--frames 40] [--gpu]
import puppeteer from 'puppeteer-core';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const args = process.argv.slice(2);
const cases = JSON.parse(args[0] || '[{"name":"主序星","state":{"M":1,"s":0.3,"playing":false}}]');
const opt = (k, d) => { const i = args.indexOf(k); return i >= 0 ? args[i + 1] : d; };
const [W, H] = opt('--size', '1440x810').split('x').map(Number);
const frames = Number(opt('--frames', '40'));
const useGpu = args.includes('--gpu');
const url = opt('--url', pathToFileURL(path.join(root, 'index.html')).href);

const browser = await puppeteer.launch({
  executablePath: process.env.EDGE || 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
  headless: true,
  args: [
    '--no-sandbox', '--hide-scrollbars', '--mute-audio',
    `--window-size=${W},${H}`,
    ...(useGpu
      ? ['--enable-gpu', '--use-angle=d3d11', '--ignore-gpu-blocklist', '--enable-unsafe-swiftshader']
      : ['--use-angle=swiftshader', '--enable-unsafe-swiftshader']),
  ],
  defaultViewport: { width: W, height: H, deviceScaleFactor: 1 },
});

const page = await browser.newPage();
await page.goto(url, { waitUntil: 'load' });
await page.waitForFunction('window.__STELLAR__ && window.__STELLAR__.ready', { timeout: 60000 });
await page.evaluate(() => window.__STELLAR__.dismissIntro(false));

const rows = [];
for (const c of cases) {
  await page.evaluate((o) => window.__STELLAR__.setState(o), { playing: false, ...(c.state || {}) });
  await new Promise((r) => setTimeout(r, c.settle || 1800));
  const r = await page.evaluate((n) => {
    const { app } = window.__STELLAR__;
    const gl = app.pipeline.gl;
    const px = new Uint8Array(4);
    app.running = false;
    const sync = () => { gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px); };
    for (let i = 0; i < 8; i++) { app.render(1 / 60); }
    sync();
    const ts = [];
    for (let i = 0; i < n; i++) {
      const t0 = performance.now();
      app.render(1 / 60);
      sync();
      ts.push(performance.now() - t0);
    }
    const info = {
      quality: app.pipeline.qualityName,
      size: `${app.pipeline.width}×${app.pipeline.height}`,
      renderer: (() => { const e = gl.getExtension('WEBGL_debug_renderer_info'); return e ? gl.getParameter(e.UNMASKED_RENDERER_WEBGL) : 'unknown'; })(),
    };
    app.start();
    ts.sort((a, b) => a - b);
    return { median: ts[ts.length >> 1], p95: ts[Math.floor(ts.length * 0.95)], min: ts[0], ...info };
  }, frames);
  rows.push({ name: c.name, ...r });
  console.log(`${c.name.padEnd(12)} ${r.size.padEnd(10)} ${r.quality.padEnd(7)} 中位 ${r.median.toFixed(2)} ms  p95 ${r.p95.toFixed(2)} ms  ≈ ${(1000 / r.median).toFixed(0)} FPS（无上限）`);
}
console.log(`GPU: ${rows[0]?.renderer}`);
await browser.close();
