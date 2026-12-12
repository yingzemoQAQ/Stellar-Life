// 浏览器端功能测试：node tests/browser.test.mjs [--swiftshader] [--size 1440x810] [--url http://127.0.0.1:5173/]
// 用本机 Edge（无头）真实加载页面，逐项验证交互功能、不同质量的演化路径、科学参数、
// 极端输入、渲染结果与性能，并把截图存到 artifacts/test/。
import puppeteer from 'puppeteer-core';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { formatAge, formatMass, formatLum, sig, int } from '../src/utils/format.js';
import { AU_RSUN, R_SUN_KM, G_SI, C_SI, M_SUN_KG } from '../src/science/constants.js';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const args = process.argv.slice(2);
const opt = (k, d) => { const i = args.indexOf(k); return i >= 0 ? args[i + 1] : d; };
const [W, H] = opt('--size', '1440x810').split('x').map(Number);
const swiftshader = args.includes('--swiftshader');
const url = opt('--url', pathToFileURL(path.join(root, 'index.html')).href);
const outDir = path.join(root, 'artifacts', 'test');
fs.mkdirSync(outDir, { recursive: true });

const results = [];
const section = (t) => console.log(`\n■ ${t}`);
function check(name, ok, detail = '') {
  results.push({ name, ok: !!ok, detail: String(detail) });
  console.log(`  ${ok ? '✓' : '✗'} ${name}${detail ? '  — ' + detail : ''}`);
}
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const near = (a, b, rel) => Math.abs(a - b) <= rel * Math.abs(b);

const browser = await puppeteer.launch({
  executablePath: process.env.EDGE || 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
  headless: true,
  args: [
    '--no-sandbox', '--hide-scrollbars', '--mute-audio', `--window-size=${W},${H}`,
    ...(swiftshader
      ? ['--use-angle=swiftshader', '--enable-unsafe-swiftshader']
      : ['--enable-gpu', '--use-angle=d3d11', '--ignore-gpu-blocklist', '--enable-unsafe-swiftshader']),
  ],
  defaultViewport: { width: W, height: H, deviceScaleFactor: 1 },
});
const page = await browser.newPage();
const errors = [];
page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
page.on('pageerror', (e) => errors.push('pageerror: ' + e.message));

const state = () => page.evaluate(() => window.__STELLAR__.getState());
const setState = (o) => page.evaluate((x) => window.__STELLAR__.setState(x), o);
const shot = (name) => page.screenshot({ path: path.join(outDir, `${name}.png`) });
const visible = (sel) => page.$eval(sel, (el) => !el.hidden && el.getClientRects().length > 0);
const text = (sel) => page.$eval(sel, (el) => el.textContent.trim());
const pixelStats = () => page.evaluate(() => {
  const app = window.__STELLAR__.app;
  app.render(0.016);
  const gl = app.pipeline.gl;
  gl.bindFramebuffer(gl.FRAMEBUFFER, null);
  const w = gl.drawingBufferWidth, h = gl.drawingBufferHeight;
  const buf = new Uint8Array(w * h * 4);
  gl.readPixels(0, 0, w, h, gl.RGBA, gl.UNSIGNED_BYTE, buf);
  let sum = 0, max = 0, bright = 0, dark = 0, sat = 0;
  const n = w * h;
  for (let i = 0; i < n; i++) {
    const r = buf[i * 4], g = buf[i * 4 + 1], b = buf[i * 4 + 2];
    const l = r * 0.2126 + g * 0.7152 + b * 0.0722;
    const hi = Math.max(r, g, b), lo = Math.min(r, g, b);
    sum += l; if (l > max) max = l;
    if (l > 235) bright++;
    if (l < 6) dark++;
    // 只统计「明亮且高饱和」的像素：暗部的深蓝背景不算霓虹色
    if (hi > 96 && (hi - lo) / hi > 0.9) sat++;
  }
  return { w, h, mean: sum / n, max, brightFrac: bright / n, darkFrac: dark / n, satFrac: sat / n };
});

// ------------------------------------------------------------------ A 启动与渲染
section('A 启动与渲染');
await page.goto(url, { waitUntil: 'load' });
await page.waitForFunction('window.__STELLAR__ && window.__STELLAR__.ready', { timeout: 60000 });
check('页面加载完成，调试接口就绪', true, url.startsWith('file:') ? 'file://' : url);
const glInfo = await page.evaluate(() => {
  const gl = window.__STELLAR__.app.pipeline.gl;
  const ext = gl.getExtension('WEBGL_debug_renderer_info');
  return {
    webgl2: window.__STELLAR__.app.pipeline.isWebGL2,
    renderer: ext ? gl.getParameter(ext.UNMASKED_RENDERER_WEBGL) : 'n/a',
    floatRT: !!gl.getExtension('EXT_color_buffer_float'),
    halfFloatLinear: !!gl.getExtension('OES_texture_float_linear'),
    size: [gl.drawingBufferWidth, gl.drawingBufferHeight],
  };
});
check('WebGL2 + 半浮点渲染目标', glInfo.webgl2 && glInfo.floatRT, `${glInfo.renderer}`);
check('画布尺寸与视口一致', glInfo.size[0] === W && glInfo.size[1] === H, glInfo.size.join('×'));

check('启动页可见、界面隐藏', await visible('#intro') && await page.evaluate(() => document.body.classList.contains('intro-up')));
await sleep(900);
await shot('a01_intro');
await page.click('#introGo');
await sleep(900);
const s1 = await state();
check('点击「开始演化」后启动页关闭并开始播放', !(await visible('#intro')) && s1.playing && s1.s > 0, `s=${s1.s.toFixed(4)}`);
check('界面在启动页关闭后淡入', !(await page.evaluate(() => document.body.classList.contains('intro-up'))));

const f0 = s1.frames;
await page.waitForFunction((n) => window.__STELLAR__.getState().frames >= n, { timeout: 60000 }, f0 + 40);
check('渲染循环持续出帧', (await state()).frames >= f0 + 40);
await setState({ M: 1, s: 0.35, playing: false });
await sleep(600);
const px = await pixelStats();
check('主序星画面非全黑、非过曝', px.mean > 1.5 && px.brightFrac < 0.35 && px.max > 150, `平均亮度 ${px.mean.toFixed(1)}，高亮占比 ${(px.brightFrac * 100).toFixed(1)}%`);
await shot('a02_ms');

// ------------------------------------------------------------------ B 交互功能
section('B 交互功能');
// B1 初始质量：滑块
await page.$eval('#massRange', (el) => { el.value = String(Math.log10(20)); el.dispatchEvent(new Event('input', { bubbles: true })); });
await sleep(200);
let st = await state();
check('质量滑块改变初始质量（对数刻度）', near(st.M0, 20, 1e-3) && st.fate === 'ns', `M0=${st.M0.toFixed(3)} 结局=${st.fate}`);
// B2 数字输入
await page.click('#massNum', { clickCount: 3 });
await page.keyboard.type('8');
await page.keyboard.press('Enter');
await sleep(200);
st = await state();
check('数字框输入初始质量', near(st.M0, 8, 1e-6), `M0=${st.M0}`);
// B3 预设
await page.click('.chip[data-m="0.3"]');
await sleep(200);
st = await state();
check('质量预设按钮', near(st.M0, 0.3, 1e-6) && st.fate === 'wd-he', `M0=${st.M0} 结局=${st.fate}`);
await page.click('.chip[data-m="1"]');
await sleep(150);

// B4 时间轴拖动
await setState({ M: 1, s: 0.3, playing: false });
const tl = await page.$eval('#tl', (el) => { const r = el.getBoundingClientRect(); return { x: r.left, y: r.top, w: r.width, h: r.height }; });
await page.mouse.move(tl.x + tl.w * 0.2, tl.y + 10);
await page.mouse.down();
await page.mouse.move(tl.x + tl.w * 0.55, tl.y + 10, { steps: 6 });
await sleep(120);
const mid = await state();
const tipShown = await visible('#tlTip');
const tipText = tipShown ? await text('#tlTip') : '';
await page.mouse.up();
check('时间轴拖动定位', near(mid.s, 0.55, 0.02) && mid.phase === 'giant', `s=${mid.s.toFixed(3)} 阶段=${mid.phase}`);
check('拖动时显示阶段提示', tipShown, tipText);

// B5 阶段跳转按钮
await page.click('[data-a="next"]');
await sleep(150);
st = await state();
const idxNext = st.phaseIndex;
await page.click('[data-a="prev"]');
await sleep(150);
st = await state();
check('上一 / 下一阶段按钮', idxNext === 4 && st.phaseIndex === 3, `next→${idxNext}，prev→${st.phaseIndex}`);

// B6/B7/B8 传输控制
const beforePlay = await state();
await page.click('[data-a="play"]');
await sleep(400);
const p1 = await state();
check('播放按钮', p1.playing && p1.s > beforePlay.s, `s=${beforePlay.s.toFixed(4)}→${p1.s.toFixed(4)}`);
await page.click('[data-a="play"]');
await sleep(120);
const p2 = await state();
await sleep(300);
const p3 = await state();
check('暂停按钮', !p2.playing && Math.abs(p3.s - p2.s) < 1e-9);
await page.click('[data-speed="4"]');
check('速度按钮 4×', (await state()).speed === 4);
await page.keyboard.press('2');
check('键盘 2 → 0.5×', (await state()).speed === 0.5);
await page.click('[data-speed="1"]');
await page.click('[data-a="reset"]');
await sleep(300);
st = await state();
check('重新开始按钮', st.playing && st.s < 0.02, `s=${st.s.toFixed(4)}`);
await setState({ playing: false, s: 0.35 });

// B9 自由视角
const c0 = await state();
await page.mouse.move(700, 200);
await page.mouse.down();
await page.mouse.move(820, 260, { steps: 6 });
await page.mouse.up();
await sleep(200);
const c1 = await state();
check('拖拽环绕视角', Math.abs(c1.camera.az - c0.camera.az) > 0.05 || Math.abs(c1.camera.el - c0.camera.el) > 0.05, `az ${c0.camera.az.toFixed(2)}→${c1.camera.az.toFixed(2)}，el ${c0.camera.el.toFixed(2)}→${c1.camera.el.toFixed(2)}`);
await page.mouse.wheel({ deltaY: -400 });
await sleep(250);
const c2 = await state();
check('滚轮缩放', Math.abs(c2.camera.zoom - c1.camera.zoom) > 0.02, `zoom ${c1.camera.zoom.toFixed(3)}→${c2.camera.zoom.toFixed(3)}`);
await page.mouse.click(700, 200, { count: 2 });
await sleep(900);
const c3 = await state();
check('双击复位视角', Math.abs(c3.camera.zoom - 1) < 0.08, `zoom=${c3.camera.zoom.toFixed(3)}`);

// B10 自动运镜
const auto0 = await page.evaluate(() => window.__STELLAR__.app.rig.auto);
await page.click('[data-a="camera"]');
const auto1 = await page.evaluate(() => window.__STELLAR__.app.rig.auto);
await page.click('[data-a="camera"]');
const auto2 = await page.evaluate(() => window.__STELLAR__.app.rig.auto);
check('自动运镜开关', auto0 !== auto1 && auto2 === auto0, `${auto0}→${auto1}→${auto2}`);

// B11 实时参数面板
await setState({ M: 1, s: 0.35, playing: false });
await sleep(300);
const model = await page.evaluate(() => {
  const a = window.__STELLAR__.app, s = a.st;
  return { age: s.age, M: s.M, R: s.R, T: s.T, L: s.L, phase: s.phase.name, sub: s.substage.name, rem: s.remaining.toNext, remLabel: s.remaining.label };
});
const ui = {
  age: await text('[data-k="age"]'), mass: await text('[data-k="mass"]'), rad: await text('[data-k="rad"]'),
  temp: await text('[data-k="temp"]'), lum: await text('[data-k="lum"]'), pname: await text('[data-k="pname"]'),
  psub: await text('[data-k="psub"]'), reml: await text('[data-k="reml"]'), rem: await text('[data-k="rem"]'),
};
check('参数面板：年龄', ui.age === formatAge(model.age), `${ui.age}（模型 ${model.age.toExponential(3)} 年）`);
check('参数面板：质量', ui.mass === formatMass(model.M), ui.mass);
check('参数面板：半径', ui.rad === sig(model.R, 3), `${ui.rad} R☉`);
check('参数面板：表面温度', ui.temp === int(model.T), `${ui.temp} K`);
check('参数面板：光度', ui.lum === formatLum(model.L), `${ui.lum} L☉`);
check('参数面板：当前阶段与子阶段', ui.pname === model.phase && ui.psub === model.sub, `${ui.pname} / ${ui.psub}`);
check('参数面板：剩余演化时间', ui.reml === model.remLabel && ui.rem.length > 0, `${ui.reml}：${ui.rem}`);
const sA = await state(); await setState({ s: 0.6 }); await sleep(250);
const sB = await state();
const uiB = { age: await text('[data-k="age"]'), lum: await text('[data-k="lum"]'), rad: await text('[data-k="rad"]') };
check('参数随演化实时变化', uiB.age !== ui.age && uiB.lum !== ui.lum && uiB.rad !== ui.rad, `年龄 ${ui.age}→${uiB.age}，光度 ${ui.lum}→${uiB.lum}`);

// B12 赫罗图点击跳转
const hrBox = await page.$eval('#hr', (el) => { const r = el.getBoundingClientRect(); return { x: r.left, y: r.top, w: r.width, h: r.height }; });
const hrPt = await page.evaluate(() => window.__STELLAR__.app.track.hrPath(720).find((q) => q.s >= 0.5 && q.ok));
const hx = 34 + ((4.65 - hrPt.logT) / 1.4) * (hrBox.w - 44);
const hy = hrBox.h - 24 - ((hrPt.logL + 5.2) / 11.8) * (hrBox.h - 36);
await page.mouse.click(hrBox.x + hx, hrBox.y + hy);
await sleep(250);
st = await state();
check('赫罗图点击轨迹跳转', Math.abs(st.s - hrPt.s) < 0.03, `点击 s=${hrPt.s.toFixed(3)} → 实际 s=${st.s.toFixed(3)}`);

// B13 路径对比
await page.click('[data-a="compare"]');
await sleep(400);
check('对比面板打开', await visible('#cmp'));
const rows0 = await page.$$eval('#cmpTable tbody tr', (r) => r.length);
await page.click('#cmpChips button[data-m="8"]');
await page.click('#cmpChips button[data-m="60"]');
await sleep(300);
const rows1 = await page.$$eval('#cmpTable tbody tr', (r) => r.length);
check('对比面板可选择 2–4 颗恒星', rows0 === 2 && rows1 === 4, `${rows0}→${rows1} 行`);
const cmpPx = await page.evaluate(() => {
  const c = document.getElementById('cmpHr');
  return { w: c.width, h: c.height };
});
check('对比赫罗图已绘制', cmpPx.w > 300 && cmpPx.h > 200, `${cmpPx.w}×${cmpPx.h}`);
await shot('b01_compare');
await page.click('#cmpTable tbody tr[data-m="60"]');
await sleep(400);
st = await state();
check('点击对比表格行切换恒星并开始演化', near(st.M0, 60, 1e-6) && st.playing && !(await visible('#cmp')), `M0=${st.M0}`);

// B14 沉浸模式
await setState({ playing: false, s: 0.3 });
await page.click('[data-a="immersive"]');
await sleep(600);
const imm = await page.evaluate(() => ({ cls: document.body.classList.contains('immersive'), dock: getComputedStyle(document.getElementById('dock')).opacity }));
check('沉浸模式隐藏界面', imm.cls && Number(imm.dock) < 0.05, `dock opacity=${imm.dock}`);
await shot('b02_immersive');
await page.keyboard.press('Escape');
await sleep(600);
check('Esc 退出沉浸模式', !(await page.evaluate(() => document.body.classList.contains('immersive'))));

// B15 画质
await page.click('[data-a="quality"]');
await sleep(300);
check('画质面板打开', await visible('#popQuality'));
await page.click('#qSeg button[data-q="low"]');
await sleep(500);
st = await state();
const qLow = st.quality;
await page.click('#qSeg button[data-q="high"]');
await sleep(500);
st = await state();
check('画质四档手动切换', qLow === 'low' && st.quality === 'high', `low→${qLow}，high→${st.quality}`);
// 手动选档会关闭自动适配，因此第一次点击重新打开、第二次点击再次关闭
const qa0 = await page.evaluate(() => window.__STELLAR__.app.stats.autoQuality);
await page.click('#qAuto');
await sleep(100);
const qa1 = await page.evaluate(() => window.__STELLAR__.app.stats.autoQuality);
await page.click('#qAuto');
await sleep(100);
const qa2 = await page.evaluate(() => window.__STELLAR__.app.stats.autoQuality);
check('自动适配开关', qa0 === false && qa1 === true && qa2 === false, `${qa0}→${qa1}→${qa2}`);
await page.keyboard.press('Escape');
await sleep(200);

// B16 键盘（此前刚用鼠标点过按钮 / 复选框，这里验证快捷键不会被残留焦点吞掉）
await setState({ M: 1, s: 0.3, playing: false });
const autoBefore = await page.evaluate(() => window.__STELLAR__.app.rig.auto);
await page.keyboard.press('Space');
await sleep(200);
const k1 = await state();
await page.keyboard.press('Space');
await sleep(150);
const k2 = await state();
await page.keyboard.press('ArrowRight');
await sleep(150);
const k3 = await state();
await page.keyboard.press('KeyR');
await sleep(200);
const k4 = await state();
await page.keyboard.press('KeyH');
await sleep(250);
const k5 = await visible('#popHelp');
await page.keyboard.press('Escape');
await sleep(150);
const k6 = !(await visible('#popHelp'));
await page.keyboard.press('KeyC');
const k7 = await page.evaluate(() => window.__STELLAR__.app.rig.auto);
await page.keyboard.press('KeyC');
check('键盘：空格播放/暂停、→ 下一阶段、R 重置、H 帮助、Esc 关闭', k1.playing && !k2.playing && k3.phaseIndex === 3 && k4.s < 0.02 && k5 && k6, `空格→${k1.playing}/${k2.playing}，→阶段${k3.phaseIndex}，R→s=${k4.s.toFixed(3)}，H→${k5}，Esc→${k6}`);
check('键盘：C 切换自动运镜', k7 === !autoBefore, `${autoBefore}→${k7}`);
await setState({ playing: false, s: 0.35 });

// ------------------------------------------------------------------ C 不同初始质量的演化路径
section('C 不同初始质量的演化路径');
const expectPath = {
  0.3: { fate: 'wd-he', ids: ['cloud', 'protostar', 'ms', 'wd'] },
  1: { fate: 'wd', ids: ['cloud', 'protostar', 'ms', 'giant', 'pn', 'wd'] },
  8: { fate: 'ns', ids: ['cloud', 'protostar', 'ms', 'rsg', 'sn', 'ns'] },
  20: { fate: 'ns', ids: ['cloud', 'protostar', 'ms', 'rsg', 'sn', 'ns'] },
  60: { fate: 'bh', ids: ['cloud', 'protostar', 'ms', 'wr', 'sn', 'bh'] },
};
const pathInfo = {};
for (const [M, exp] of Object.entries(expectPath)) {
  const info = await page.evaluate((m) => {
    const a = window.__STELLAR__.app;
    a.setMass(m);
    const tr = a.track;
    return { fate: tr.fate, ids: tr.phases.map((p) => p.id), tMS: tr.tMS, endAge: tr.endAge, remnant: tr.remnantMass, spectral: tr.spectral };
  }, Number(M));
  pathInfo[M] = info;
  check(`M=${M} M☉ 路径与结局`, info.fate === exp.fate && info.ids.join('>') === exp.ids.join('>'), `${info.ids.join(' › ')} → ${info.fate}，主序寿命 ${(info.tMS / 1e6).toFixed(1)} Myr，光谱型 ${info.spectral}`);
}
check('寿命随质量递减', pathInfo[0.3].tMS > pathInfo[1].tMS && pathInfo[1].tMS > pathInfo[8].tMS && pathInfo[8].tMS > pathInfo[20].tMS && pathInfo[20].tMS > pathInfo[60].tMS,
  [0.3, 1, 8, 20, 60].map((m) => `${m}:${(pathInfo[m].tMS / 1e6).toFixed(1)}Myr`).join('  '));
check('不同质量的结局不全相同', new Set(Object.values(pathInfo).map((p) => p.fate)).size === 4, [...new Set(Object.values(pathInfo).map((p) => p.fate))].join(' / '));
await setState({ M: 1 });

// ------------------------------------------------------------------ D 科学参数抽查（经由页面内的模型）
section('D 科学参数抽查');
const sci = await page.evaluate(() => {
  const a = window.__STELLAR__.app;
  const at = (M, s) => { a.setMass(M); a.setS(s); return a.track.sample(s); };
  const out = {};
  a.setMass(1);
  out.sunMid = at(1, 0.35);
  out.sunMS0 = at(1, 0.2569);
  out.wdEnd = at(1, 1.0);
  a.setMass(20);
  out.nsEnd = at(20, 1.0);
  out.rsg = at(20, 0.5);
  a.setMass(60);
  out.bhEnd = at(60, 1.0);
  out.wr = at(60, 0.5);
  a.setMass(0.3);
  out.lowMS = at(0.3, 0.6);
  a.setMass(1);
  return out;
});
{
  const s = sci.sunMid;
  check('太阳主序中段：T≈5772 K、R≈1 R☉、L≈1 L☉', near(s.T, 5772, 0.05) && near(s.R, 1, 0.15) && near(s.L, 1, 0.35), `T=${s.T.toFixed(0)} K，R=${s.R.toFixed(3)} R☉，L=${s.L.toFixed(3)} L☉，年龄 ${(s.age / 1e9).toFixed(2)} Gyr`);
  const sb = 4 * Math.PI * (s.R * 6.957e8) ** 2 * 5.670374419e-8 * s.T ** 4 / 3.828e26;
  check('主序光度满足斯特藩–玻尔兹曼定律', near(sb, s.L, 0.02), `4πR²σT⁴=${sb.toFixed(3)} L☉，模型 ${s.L.toFixed(3)} L☉`);
  const s0 = sci.sunMS0;
  // 主序前（林忠四郎–海耶轨迹）时长约 30 Myr，占主序寿命的 0.3%
  check('零龄主序：年龄 = 主序前时长（≪ 主序寿命），质量≈初始质量', s0.age > 0 && s0.age < 0.01 * pathInfo[1].tMS && near(s0.M, 1, 1e-3), `年龄 ${(s0.age / 1e6).toFixed(2)} Myr（主序寿命 ${(pathInfo[1].tMS / 1e9).toFixed(1)} Gyr），M=${s0.M.toFixed(4)}`);
}
{
  const w = sci.wdEnd;
  check('1 M☉ 终局白矮星：M≈0.5–0.65 M☉，R≈7000 km', w.M > 0.45 && w.M < 0.7 && w.R * R_SUN_KM > 5000 && w.R * R_SUN_KM < 12000, `M=${w.M.toFixed(3)} M☉，R=${(w.R * R_SUN_KM).toFixed(0)} km，T=${w.T.toFixed(0)} K`);
}
{
  const n = sci.nsEnd;
  check('20 M☉ 终局中子星：M≈1.2–1.6 M☉，R≈10–13 km', n.M > 1.1 && n.M < 1.7 && n.R * R_SUN_KM > 9 && n.R * R_SUN_KM < 14, `M=${n.M.toFixed(3)} M☉，R=${(n.R * R_SUN_KM).toFixed(1)} km`);
  const r = sci.rsg;
  check('20 M☉ 红超巨星：R>100 R☉，T<4500 K', r.R > 100 && r.T < 4500, `R=${r.R.toFixed(0)} R☉（${(r.R / AU_RSUN).toFixed(2)} AU），T=${r.T.toFixed(0)} K`);
}
{
  const b = sci.bhEnd;
  const rs = 2 * G_SI * (b.M * M_SUN_KG) / C_SI ** 2 / 1000;
  check('60 M☉ 终局黑洞：半径 = 史瓦西半径 2GM/c²', near(b.R * R_SUN_KM, rs, 0.01), `模型 ${(b.R * R_SUN_KM).toFixed(1)} km，2GM/c²=${rs.toFixed(1)} km，M=${b.M.toFixed(2)} M☉`);
  const w = sci.wr;
  check('60 M☉ 沃尔夫–拉叶星：T>40000 K，表面氢耗尽', w.T > 40000, `T=${w.T.toFixed(0)} K，R=${w.R.toFixed(1)} R☉，L=${w.L.toExponential(2)} L☉`);
}
{
  const l = sci.lowMS;
  check('0.3 M☉ 主序：T<4000 K（红矮星），寿命远超宇宙年龄', l.T < 4000 && pathInfo[0.3].tMS > 1.38e10, `T=${l.T.toFixed(0)} K，寿命 ${(pathInfo[0.3].tMS / 1e9).toFixed(0)} Gyr`);
}
{
  // 剩余时间单调性
  const mono = await page.evaluate(() => {
    const a = window.__STELLAR__.app;
    a.setMass(1);
    let prev = Infinity, ok = true;
    for (let s = 0; s <= 1.0001; s += 0.01) { const st = a.track.sample(Math.min(1, s)); if (st.remaining.toEnd > prev + 1e-6 * Math.abs(prev)) ok = false; prev = st.remaining.toEnd; }
    a.setS(0.35);
    return ok;
  });
  check('全程剩余时间随演化单调递减', mono);
}

// ------------------------------------------------------------------ E 极端输入与异常
section('E 极端输入与异常');
const ext = await page.evaluate(() => {
  const a = window.__STELLAR__.app, out = {};
  a.setMass(-5); out.m1 = a.M0;
  a.setMass(1e9); out.m2 = a.M0;
  a.setMass(NaN); out.m3 = a.M0;
  a.setMass('abc'); out.m4 = a.M0;
  a.setMass(1); out.m5 = a.M0;
  a.setS(-1); out.s1 = a.s;
  a.setS(5); out.s2 = a.s;
  a.setS(NaN); out.s3 = a.s;
  a.setSpeed(0); out.v1 = a.speed;
  a.setSpeed(1e9); out.v2 = a.speed;
  a.setSpeed(1);
  a.setS(0.35);
  return out;
});
check('质量越界被钳制到 0.1–100 M☉，非法值保持当前质量', ext.m1 === 0.1 && ext.m2 === 100 && ext.m3 === 100 && ext.m4 === 100 && ext.m5 === 1, JSON.stringify(ext));
check('进度越界被钳制到 0–1，NaN → 0', ext.s1 === 0 && ext.s2 === 1 && ext.s3 === 0);
check('速度越界被钳制到 0.05–20', ext.v1 === 0.05 && ext.v2 === 20);
await page.click('#massNum', { clickCount: 3 });
await page.keyboard.type('abc');
await page.keyboard.press('Enter');
await sleep(200);
st = await state();
check('数字框输入非数字不崩溃', near(st.M0, 1, 1e-6), `M0=${st.M0}`);
const rapid = await page.evaluate(() => {
  const a = window.__STELLAR__.app;
  for (let i = 0; i < 40; i++) a.setMass(0.1 * Math.pow(1000, (i * 7 % 40) / 39));
  a.setMass(1); a.setS(0.35);
  return a.M0;
});
check('快速连续切换 40 次质量无异常', rapid === 1);

await page.setViewport({ width: 320, height: 480, deviceScaleFactor: 1 });
await sleep(500);
const small = await page.evaluate(() => {
  const d = document.getElementById('dock').getBoundingClientRect();
  return { w: Math.round(d.width), right: Math.round(window.innerWidth - d.right), bottom: Math.round(window.innerHeight - d.bottom), overflow: document.documentElement.scrollWidth > window.innerWidth };
});
check('320×480 窄屏：控制坞不溢出', !small.overflow && small.right >= 0 && small.w <= 320, `dock 宽 ${small.w}px`);
await shot('e01_320x480');
await page.setViewport({ width: 900, height: 640, deviceScaleFactor: 1 });
await sleep(500);
const med = await page.evaluate(() => ({ side: getComputedStyle(document.getElementById('side')).display, panelBtn: getComputedStyle(document.querySelector('[data-a="panel"]')).display }));
await page.click('[data-a="panel"]');
await sleep(200);
const medOpen = await page.evaluate(() => getComputedStyle(document.getElementById('side')).display);
check('900×640：侧栏收起并可用「参数」按钮展开', med.side === 'none' && med.panelBtn !== 'none' && medOpen !== 'none', `${med.side}→${medOpen}`);
await shot('e02_900x640');
await page.click('[data-a="panel"]');
await page.setViewport({ width: 2560, height: 1440, deviceScaleFactor: 1 });
await sleep(700);
const big = await page.evaluate(() => ({ size: [window.__STELLAR__.app.pipeline.width, window.__STELLAR__.app.pipeline.height], fps: window.__STELLAR__.app.stats.fps }));
check('2560×1440：渲染尺寸跟随窗口', big.size[0] === 2560 && big.size[1] === 1440, `${big.size.join('×')}，${big.fps.toFixed(0)} FPS`);
await shot('e03_2560x1440');
await page.setViewport({ width: W, height: H, deviceScaleFactor: 1 });
await sleep(400);

// ------------------------------------------------------------------ F 性能
section('F 性能（当前视口）');
const perf = [];
for (const [M, s, label] of [[1, 0.05, '分子云'], [1, 0.2, '原恒星'], [1, 0.35, '主序星'], [1, 0.62, '红巨星'], [1, 0.78, '行星状星云'], [1, 0.95, '白矮星'], [20, 0.5, '红超巨星'], [20, 0.66, '超新星'], [20, 0.9, '中子星'], [60, 0.9, '黑洞']]) {
  await setState({ M, s, playing: false });
  await sleep(1300);
  const p = await state();
  perf.push({ label, M, s, fps: +p.fps.toFixed(1), quality: p.quality });
}
for (const p of perf) console.log(`    ${p.label.padEnd(6, '　')} M=${String(p.M).padEnd(3)} fps=${String(p.fps).padStart(6)}  画质=${p.quality}`);
const minFps = Math.min(...perf.map((p) => p.fps));
check('各阶段帧率均高于 24 FPS', minFps > 24, `最低 ${minFps} FPS（${swiftshader ? 'SwiftShader 软件渲染' : 'GPU'}）`);

// ------------------------------------------------------------------ G 视觉（各阶段截图 + 亮度统计）
section('G 各阶段渲染检查');
const visual = [];
const vshots = [
  [0.3, 0.05, 'cloud_0.3'], [0.3, 0.6, 'ms_0.3'], [0.3, 0.9, 'wd_0.3'],
  [1, 0.05, 'cloud_1'], [1, 0.2, 'protostar_1'], [1, 0.35, 'ms_1'], [1, 0.62, 'giant_1'], [1, 0.78, 'pn_1'], [1, 0.95, 'wd_1'],
  [20, 0.2, 'protostar_20'], [20, 0.33, 'ms_20'], [20, 0.5, 'rsg_20'], [20, 0.625, 'sn_flash_20'], [20, 0.7, 'snr_20'], [20, 0.9, 'ns_20'],
  [60, 0.33, 'ms_60'], [60, 0.5, 'wr_60'], [60, 0.62, 'sn_60'], [60, 0.9, 'bh_60'],
];
for (const [M, s, name] of vshots) {
  await setState({ M, s, playing: false });
  await sleep(700);
  const p = await pixelStats();
  await shot(`g_${name}`);
  visual.push({ name, M, s, ...p });
}
const badVis = visual.filter((v) => v.mean < 1.0 || v.brightFrac > 0.5 || v.max < 60);
check('19 个阶段的画面均非全黑 / 全白', badVis.length === 0, badVis.length ? badVis.map((v) => v.name).join(', ') : `平均亮度 ${Math.min(...visual.map((v) => v.mean)).toFixed(1)}–${Math.max(...visual.map((v) => v.mean)).toFixed(1)}`);
const neon = visual.filter((v) => v.satFrac > 0.35);
check('画面无大面积高饱和霓虹色', neon.length === 0, neon.length ? neon.map((v) => `${v.name} ${(v.satFrac * 100).toFixed(0)}%`).join(', ') : `最高高饱和占比 ${(Math.max(...visual.map((v) => v.satFrac)) * 100).toFixed(1)}%`);

// ------------------------------------------------------------------ 汇总
section('汇总');
const failed = results.filter((r) => !r.ok);
check('全程无控制台错误 / 页面异常', errors.length === 0, errors.slice(0, 3).join(' | '));
const report = {
  date: new Date().toISOString(),
  url, viewport: [W, H], renderer: glInfo.renderer, swiftshader,
  total: results.length, passed: results.length - failed.length, failed: failed.length,
  results, perf, visual, consoleErrors: errors,
};
fs.writeFileSync(path.join(outDir, 'report.json'), JSON.stringify(report, null, 2));
console.log(`\n通过 ${report.passed} / ${report.total}，失败 ${report.failed}`);
if (failed.length) { console.log('失败项：'); for (const f of failed) console.log('  ✗ ' + f.name + (f.detail ? '  — ' + f.detail : '')); }
await browser.close();
process.exit(failed.length ? 1 : 0);
