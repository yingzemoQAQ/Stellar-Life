// 截图 / 冒烟工具：用本机 Edge（无头）打开页面，按给定状态截图并收集控制台错误。
// 用法：node tools/shot.mjs <outDir> '<JSON shots>' [--size 1440x810] [--gpu] [--url http://127.0.0.1:5173/]
import puppeteer from 'puppeteer-core';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const args = process.argv.slice(2);
const outDir = path.resolve(args[0] || path.join(root, 'artifacts', 'shots'));
const shots = JSON.parse(args[1] || '[{"name":"default"}]');
const opt = (k, d) => { const i = args.indexOf(k); return i >= 0 ? args[i + 1] : d; };
const [W, H] = opt('--size', '1440x810').split('x').map(Number);
const dsf = Number(opt('--dsf', '1'));
const useGpu = args.includes('--gpu');
const url = opt('--url', pathToFileURL(path.join(root, 'index.html')).href);

fs.mkdirSync(outDir, { recursive: true });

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
  defaultViewport: { width: W, height: H, deviceScaleFactor: dsf },
});

const page = await browser.newPage();
const logs = [];
page.on('console', (m) => { if (['error', 'warning'].includes(m.type())) logs.push(`[${m.type()}] ${m.text()}`); });
page.on('pageerror', (e) => logs.push(`[pageerror] ${e.message}`));

await page.goto(url, { waitUntil: 'load' });
await page.waitForFunction('window.__STELLAR__ && window.__STELLAR__.ready', { timeout: 60000 }).catch(() => logs.push('[tool] __STELLAR__ 未就绪'));

const results = [];
let introDismissed = false;
for (const sh of shots) {
  const t0 = Date.now();
  let state = null;
  try {
    if (!introDismissed && !sh.intro) {
      await page.evaluate(() => window.__STELLAR__.dismissIntro(false));
      introDismissed = true;
    }
    if (sh.size) await page.setViewport({ width: sh.size[0], height: sh.size[1], deviceScaleFactor: dsf });
    if (sh.state) state = await page.evaluate((o) => window.__STELLAR__.setState(o), sh.state);
    // steps 按给定顺序执行：{click} / {key} / {hover} / {wait} / {drag:[x1,y1,x2,y2]} / {wheel:[x,y,dy]} / {eval}
    for (const st of sh.steps || []) {
      if (st.click) { await page.click(st.click); state = await page.evaluate(() => window.__STELLAR__.getState()); }
      if (st.key) await page.keyboard.press(st.key);
      if (st.hover) await page.hover(st.hover);
      if (st.drag) {
        const [x1, y1, x2, y2] = st.drag;
        await page.mouse.move(x1, y1); await page.mouse.down();
        await page.mouse.move((x1 + x2) / 2, (y1 + y2) / 2, { steps: 4 }); await page.mouse.move(x2, y2, { steps: 4 });
        await page.mouse.up();
      }
      if (st.wheel) { await page.mouse.move(st.wheel[0], st.wheel[1]); await page.mouse.wheel({ deltaY: st.wheel[2] }); }
      if (st.wait) await new Promise((r) => setTimeout(r, st.wait));
      if (st.eval) {
        const r = await page.evaluate(st.eval);
        if (r !== undefined) console.log(`[eval ${sh.name}] ${JSON.stringify(r).slice(0, 3000)}`);
      }
    }
    if (sh.wait) await new Promise((r) => setTimeout(r, sh.wait));
    if (sh.eval) {
      const r = await page.evaluate(sh.eval);
      if (r !== undefined) console.log(`[eval ${sh.name}] ${JSON.stringify(r).slice(0, 3000)}`);
    }
    if (sh.frames) {
      const f0 = state ? state.frames : 0;
      await page.waitForFunction((n) => window.__STELLAR__.getState().frames >= n, { timeout: 120000 }, f0 + sh.frames);
    }
    if (sh.name && !sh.noShot) {
      const out = path.join(outDir, `${sh.name}.png`);
      if (sh.el) {
        const h = await page.$(sh.el);
        if (h) await h.screenshot({ path: out }); else logs.push(`[tool] ${sh.name}: 未找到元素 ${sh.el}`);
      } else {
        const o = { path: out };
        if (sh.clip) o.clip = { x: sh.clip[0], y: sh.clip[1], width: sh.clip[2], height: sh.clip[3] };
        await page.screenshot(o);
      }
    }
    state = await page.evaluate(() => window.__STELLAR__.getState());
  } catch (e) {
    logs.push(`[tool] ${sh.name}: ${e.message}`);
  }
  results.push({ name: sh.name, ms: Date.now() - t0, phase: state?.phase, fps: state?.fps && +state.fps.toFixed(1), s: state?.s });
  console.log(JSON.stringify(results[results.length - 1]));
}

if (logs.length) {
  console.log('--- console ---');
  for (const l of [...new Set(logs)].slice(0, 40)) console.log(l);
}
await browser.close();
