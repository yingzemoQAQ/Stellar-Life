// STELLAR 界面：品牌、阶段信息、实时参数、赫罗图、时间轴与控制坞、对比、画质、沉浸模式、启动页与结束卡
import { SPEEDS } from '../app.js';
import { QUALITY_ORDER } from '../render/pipeline.js';
import { buildTrack } from '../science/stellarModel.js';
import { AU_RSUN, R_SUN_KM } from '../science/constants.js';
import { formatAge, formatSpan, formatMass, formatLum, sig, int, formatLog } from '../utils/format.js';
import { HRDiagram, COMPARE_COLORS } from './hr.js';
import { clamp } from '../core/math.js';

const I = {
  play: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.2v13.6L19.5 12z"/></svg>',
  pause: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 5h3.6v14H7zM13.4 5H17v14h-3.6z"/></svg>',
  prev: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 5h2.2v14H6zM20 5.4v13.2L9.4 12z"/></svg>',
  next: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15.8 5H18v14h-2.2zM4 5.4v13.2L14.6 12z"/></svg>',
  reset: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4.5a7.5 7.5 0 1 1-7.1 5.1l1.7.6A5.7 5.7 0 1 0 12 6.3V9L7.6 5.4 12 1.8z"/></svg>',
  camera: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3.5 7.5h10a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2h-10a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2z" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M15.5 11.2l5-2.9v9.4l-5-2.9z" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/><circle cx="8.5" cy="13" r="2.3" fill="none" stroke="currentColor" stroke-width="1.5"/></svg>',
  compare: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3.5 18.5c3.5-9 7.5-10.5 17-12M3.5 12.5c5 3 9 2.5 17 6.5" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>',
  quality: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h9M17 7h3M4 12h3M11 12h9M4 17h11M19 17h1" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/><circle cx="15" cy="7" r="1.8" fill="none" stroke="currentColor" stroke-width="1.5"/><circle cx="9" cy="12" r="1.8" fill="none" stroke="currentColor" stroke-width="1.5"/><circle cx="17" cy="17" r="1.8" fill="none" stroke="currentColor" stroke-width="1.5"/></svg>',
  full: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  help: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8.5" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M9.6 9.6a2.5 2.5 0 1 1 3.6 2.3c-.8.5-1.2 1-1.2 2" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/><circle cx="12" cy="16.8" r="0.9"/></svg>',
  panel: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="4.5" width="17" height="15" rx="2" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M14.5 4.5v15" stroke="currentColor" stroke-width="1.5"/></svg>',
  close: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>',
};

const MARK = `<svg class="brand-mark" viewBox="0 0 32 32" aria-hidden="true">
  <ellipse cx="16" cy="16" rx="13.2" ry="5.4" transform="rotate(-24 16 16)" fill="none" stroke="currentColor" stroke-width="1"/>
  <circle cx="16" cy="16" r="4.6" fill="currentColor"/>
  <circle cx="27.4" cy="10.9" r="1.5" fill="currentColor"/>
</svg>`;

const PRESETS = [0.3, 1, 8, 20, 60];
const FATES = [
  { lo: 0.1, hi: 0.5, name: '氦白矮星' },
  { lo: 0.5, hi: 8, name: '碳氧白矮星' },
  { lo: 8, hi: 25, name: '中子星' },
  { lo: 25, hi: 100, name: '黑洞' },
];
const QUALITY_LABEL = { low: '低', medium: '中', high: '高', ultra: '极致' };
const CMP_MASSES = [0.3, 1, 3, 8, 20, 60, 100];
const LOG_MIN = -1, LOG_MAX = 2;
const pct = (M) => ((Math.log10(M) - LOG_MIN) / (LOG_MAX - LOG_MIN)) * 100;

export function createUI(app) {
  const hud = document.getElementById('hud');
  const labelsRoot = document.getElementById('labels');
  const intro = document.getElementById('intro');
  const root = document.documentElement;
  const $ = (sel, r = hud) => r.querySelector(sel);
  const set = (el, v) => { if (el._t !== v) { el._t = v; el.textContent = v; } };
  const setHTML = (el, v) => { if (el._h !== v) { el._h = v; el.innerHTML = v; } };
  const show = (el, on) => { if (el.hidden === on) el.hidden = !on; };

  hud.innerHTML = `
  <div class="scrim"></div>
  <header class="brand">${MARK}<div class="brand-text"><b>STELLAR</b><span>恒星的一生</span></div></header>

  <section class="phase" id="phase" aria-live="polite">
    <div class="phase-idx" data-k="idx"></div>
    <h1 class="phase-name" data-k="name"></h1>
    <div class="phase-en" data-k="en"></div>
    <div class="phase-sub"><span data-k="sub"></span><em data-k="suben"></em></div>
    <p class="phase-desc" data-k="desc"></p>
    <div class="phase-prog"><div class="bar"><i data-k="bar"></i></div><span data-k="pct"></span></div>
  </section>

  <aside class="side" id="side">
    <section class="panel params">
      <header class="panel-head"><h2>实时物理参数</h2><span class="tag">科普级近似</span></header>
      <dl class="stats">
        <div class="stat w2"><dt>恒星年龄</dt><dd><b data-k="age"></b></dd></div>
        <div class="stat"><dt>恒星质量</dt><dd><b data-k="mass"></b><i>M☉</i></dd></div>
        <div class="stat"><dt>恒星半径</dt><dd><b data-k="rad"></b><i data-k="radu"></i></dd></div>
        <div class="stat"><dt>表面温度</dt><dd><b data-k="temp"></b><i data-k="tempu">K</i></dd></div>
        <div class="stat"><dt>光度</dt><dd><b data-k="lum"></b><i>L☉</i></dd></div>
        <div class="stat w2"><dt data-k="reml"></dt><dd><b data-k="rem"></b><i data-k="rem2"></i></dd></div>
        <div class="stat w2"><dt>当前阶段</dt><dd><b data-k="pname"></b><i data-k="psub"></i></dd></div>
      </dl>
      <div class="extras" data-k="extras"></div>
      <p class="note">太阳金属丰度、无自转、无双星相互作用；阶段时长误差约 ±20–50%。详见 <code>docs/SCIENCE.md</code>。</p>
    </section>
    <section class="panel hr-panel">
      <header class="panel-head"><h2>赫罗图</h2><span class="tag" data-k="hrpos"></span></header>
      <div class="hr-wrap"><canvas id="hr" aria-label="赫罗图：当前恒星在温度–光度图上的位置"></canvas></div>
    </section>
  </aside>

  <footer class="dock" id="dock">
    <div class="tl" id="tl" role="slider" aria-label="演化时间轴" tabindex="0">
      <div class="tl-segs" id="tlSegs"></div>
      <div class="tl-head" id="tlHead"><i></i></div>
      <div class="tl-tip" id="tlTip" hidden></div>
    </div>
    <div class="dock-row">
      <div class="transport">
        <button class="tb" data-a="reset" aria-label="重新开始" title="重新开始 (R)">${I.reset}</button>
        <button class="tb" data-a="prev" aria-label="上一阶段" title="上一阶段 (←)">${I.prev}</button>
        <button class="tb play" data-a="play" aria-label="播放 / 暂停" title="播放 / 暂停 (空格)">${I.play}</button>
        <button class="tb" data-a="next" aria-label="下一阶段" title="下一阶段 (→)">${I.next}</button>
        <div class="speeds" role="group" aria-label="演化速度">
          ${SPEEDS.map((x) => `<button class="sp" data-speed="${x}">${x}×</button>`).join('')}
        </div>
      </div>
      <div class="mass">
        <div class="mass-head">
          <span class="lbl">初始质量</span>
          <span class="mass-val"><input class="mass-num" id="massNum" type="number" min="0.1" max="100" step="0.01" aria-label="初始质量（太阳质量）"><i>M☉</i></span>
          <span class="mass-fate" id="massFate"></span>
        </div>
        <div class="mass-ctl">
          <input class="mass-range" id="massRange" type="range" min="${LOG_MIN}" max="${LOG_MAX}" step="0.001" aria-label="初始质量滑块">
          <div class="fate-bar">
            ${FATES.map((f) => `<span style="left:${pct(f.lo)}%;width:${pct(f.hi) - pct(f.lo)}%"><em>${f.name}</em></span>`).join('')}
            <i class="fate-mark" id="fateMark"></i>
          </div>
        </div>
        <div class="mass-presets" role="group" aria-label="质量预设">
          ${PRESETS.map((m) => `<button class="chip" data-m="${m}">${m} M☉</button>`).join('')}
        </div>
      </div>
      <nav class="tools">
        <button class="tool" data-a="camera" aria-pressed="true" title="自动运镜 (C)">${I.camera}<span>运镜</span></button>
        <button class="tool" data-a="compare" title="演化路径对比 (B)">${I.compare}<span>对比</span></button>
        <button class="tool" data-a="quality" title="画质与性能">${I.quality}<span>画质</span></button>
        <button class="tool only-narrow" data-a="panel" title="显示 / 隐藏参数面板">${I.panel}<span>参数</span></button>
        <button class="tool" data-a="immersive" title="沉浸模式 (F)">${I.full}<span>沉浸</span></button>
        <button class="tool" data-a="help" title="操作与快捷键 (H)">${I.help}<span>帮助</span></button>
      </nav>
    </div>
  </footer>

  <div class="pop" id="popQuality" hidden>
    <h3>画质与性能</h3>
    <label class="check"><input type="checkbox" id="qAuto" checked><span>自动适配（按帧率升降档）</span></label>
    <div class="seg" id="qSeg">${QUALITY_ORDER.map((q) => `<button data-q="${q}">${QUALITY_LABEL[q]}</button>`).join('')}</div>
    <p class="hint"><b id="qFps">–</b> FPS<span class="sep"></span><span id="qRes"></span></p>
  </div>

  <div class="pop" id="popHelp" hidden>
    <h3>操作</h3>
    <ul class="keys">
      <li><kbd>拖拽</kbd><span>环绕视角</span></li>
      <li><kbd>滚轮</kbd><span>缩放（双指捏合亦可）</span></li>
      <li><kbd>双击</kbd><span>复位视角</span></li>
      <li><kbd>空格</kbd><span>暂停 / 继续</span></li>
      <li><kbd>← →</kbd><span>上一 / 下一阶段</span></li>
      <li><kbd>R</kbd><span>重新开始</span></li>
      <li><kbd>C</kbd><span>自动运镜</span></li>
      <li><kbd>B</kbd><span>演化路径对比</span></li>
      <li><kbd>F</kbd><span>沉浸模式</span></li>
    </ul>
    <p class="hint">停止操作约 6 秒后，自动运镜会重新接管视角。</p>
  </div>

  <div class="cmp" id="cmp" hidden>
    <div class="cmp-box" role="dialog" aria-label="演化路径对比">
      <header>
        <div><h2>演化路径对比</h2><p>选择 2–4 颗恒星：赫罗图叠加轨迹，下表比较寿命、路径与结局。点击表格行可直接切换到该恒星。</p></div>
        <button class="x" data-a="cmpClose" aria-label="关闭">${I.close}</button>
      </header>
      <div class="cmp-chips" id="cmpChips"></div>
      <div class="cmp-body">
        <div class="cmp-hr"><canvas id="cmpHr"></canvas></div>
        <div class="cmp-table-wrap"><table class="cmp-table" id="cmpTable"></table></div>
      </div>
    </div>
  </div>

  <div class="end" id="end" hidden>
    <div class="end-box" role="dialog" aria-label="演化结束">
      <div class="end-main">
        <div class="end-kicker">演化结束 · EVOLUTION COMPLETE</div>
        <h2 id="endFate"></h2>
        <p id="endDesc"></p>
      </div>
      <div class="end-side">
        <dl id="endStats"></dl>
        <div class="end-actions">
          <button class="btn primary" data-a="again">重新演化</button>
          <button class="btn" data-a="other">换一颗恒星</button>
          <button class="btn" data-a="cmpEnd">对比其他质量</button>
        </div>
      </div>
    </div>
  </div>

  <div class="toast" id="toast" hidden></div>
  <button class="imm-exit" id="immExit" aria-label="退出沉浸模式">Esc 退出沉浸</button>
  `;

  const el = {};
  for (const n of hud.querySelectorAll('[data-k]')) el[n.dataset.k] = n;
  const dock = $('#dock'), tl = $('#tl'), tlSegs = $('#tlSegs'), tlHead = $('#tlHead'), tlTip = $('#tlTip');
  const side = $('#side'), phaseBox = $('#phase');
  const massRange = $('#massRange'), massNum = $('#massNum'), massFate = $('#massFate'), fateMark = $('#fateMark');
  const popQuality = $('#popQuality'), popHelp = $('#popHelp'), cmp = $('#cmp'), endCard = $('#end'), toastEl = $('#toast');
  const hr = new HRDiagram($('#hr'));
  let cmpHr = null;

  // ---------------------------------------------------------------- 轨道标签
  const labels = (app.rings ? app.rings.orbits : []).map((o) => {
    const d = document.createElement('div');
    d.className = 'orbit-label';
    d.innerHTML = `<b>${o.name}</b><span>${o.au} AU</span>`;
    d.style.opacity = '0';
    labelsRoot.appendChild(d);
    return d;
  });

  // ---------------------------------------------------------------- 时间轴
  let segEls = [];
  let tlWidth = 1;
  let scrubbing = false, wasPlaying = false;

  function rebuildTimeline() {
    const tr = app.track;
    tlSegs.textContent = '';
    segEls = tr.phases.map((p) => {
      const b = document.createElement('button');
      b.className = 'tl-seg';
      b.style.flexGrow = String(p.s1 - p.s0);
      b.style.setProperty('--c', p.meta.color);
      const ticks = p.substages.slice(1).map((s) => `<u style="left:${(s.p * 100).toFixed(2)}%"></u>`).join('');
      b.innerHTML = `<i class="tl-bar"><i class="tl-fill"></i>${ticks}</i><span class="tl-name">${p.name}</span>`;
      b.tabIndex = -1;
      tlSegs.appendChild(b);
      return { root: b, fill: b.querySelector('.tl-fill'), phase: p, last: -1 };
    });
    hr.setTracks([{ track: tr, active: true }]);
    syncMass();
    layout();
    updatePhaseBlock(true);
  }

  function markNarrow() {
    for (const s of segEls) s.root.classList.toggle('narrow', s.root.offsetWidth < 58);
  }

  function tlS(e) {
    const r = tl.getBoundingClientRect();
    return clamp((e.clientX - r.left) / Math.max(1, r.width), 0, 1);
  }

  function tipAt(e) {
    const s = tlS(e);
    const st = app.track.sample(s);
    setHTML(tlTip, `<b>${st.phase.name}</b><span>${st.substage.name}</span><em>${formatAge(st.age)}</em>`);
    tlTip.style.left = `${(s * 100).toFixed(2)}%`;
    show(tlTip, true);
  }

  tl.addEventListener('pointerdown', (e) => {
    if (e.button !== 0) return;
    tl.setPointerCapture?.(e.pointerId);
    scrubbing = true;
    wasPlaying = app.playing;
    app.pause();
    app.setS(tlS(e));
    tipAt(e);
  });
  tl.addEventListener('pointermove', (e) => {
    if (scrubbing) { app.setS(tlS(e)); tipAt(e); } else tipAt(e);
  });
  const endScrub = () => {
    if (!scrubbing) return;
    scrubbing = false;
    show(tlTip, false);
    if (wasPlaying) app.play();
  };
  tl.addEventListener('pointerup', endScrub);
  tl.addEventListener('pointercancel', endScrub);
  tl.addEventListener('pointerleave', () => { if (!scrubbing) show(tlTip, false); });

  // ---------------------------------------------------------------- 传输控制
  const playBtn = $('[data-a="play"]');
  const speedBtns = [...hud.querySelectorAll('.sp')];
  function syncTransport() {
    setHTML(playBtn, app.playing ? I.pause : I.play);
    playBtn.classList.toggle('on', app.playing);
    for (const b of speedBtns) b.classList.toggle('on', Math.abs(Number(b.dataset.speed) - app.speed) < 1e-6);
  }
  playBtn.addEventListener('click', () => app.toggle());
  $('[data-a="reset"]').addEventListener('click', () => { hideEnd(); app.reset(); });
  $('[data-a="prev"]').addEventListener('click', () => app.jumpPhase(-1));
  $('[data-a="next"]').addEventListener('click', () => app.jumpPhase(1));
  for (const b of speedBtns) b.addEventListener('click', () => { app.setSpeed(Number(b.dataset.speed)); syncTransport(); });

  // ---------------------------------------------------------------- 初始质量
  const presetBtns = [...hud.querySelectorAll('.chip')];
  function syncMass() {
    const M = app.M0;
    if (document.activeElement !== massRange) massRange.value = String(Math.log10(M));
    if (document.activeElement !== massNum) massNum.value = formatMass(M);
    set(massFate, `→ ${app.track.fateName}`);
    fateMark.style.left = `${pct(M)}%`;
    for (const b of presetBtns) b.classList.toggle('on', Math.abs(Number(b.dataset.m) - M) < 1e-6);
    root.style.setProperty('--fate-w', `${pct(M)}%`);
  }
  massRange.addEventListener('input', () => { hideEnd(); app.setMass(Math.pow(10, Number(massRange.value))); });
  massNum.addEventListener('change', () => {
    // 数字框在输入非法字符时 value 为空字符串，Number('') === 0，必须单独排除
    const raw = massNum.value.trim();
    massNum.blur();
    if (raw !== '') { hideEnd(); app.setMass(Number(raw)); }
    syncMass();
  });
  massNum.addEventListener('keydown', (e) => { if (e.key === 'Enter') massNum.blur(); e.stopPropagation(); });
  for (const b of presetBtns) b.addEventListener('click', () => { hideEnd(); app.setMass(Number(b.dataset.m)); });

  // ---------------------------------------------------------------- 工具
  const camBtn = $('[data-a="camera"]');
  function syncCamera() {
    camBtn.classList.toggle('on', app.rig.auto);
    camBtn.setAttribute('aria-pressed', String(app.rig.auto));
  }
  function toggleCamera() { app.rig.setAuto(!app.rig.auto); if (app.rig.auto) app.rig.resetView(); syncCamera(); }
  camBtn.addEventListener('click', toggleCamera);

  const closePops = () => { show(popQuality, false); show(popHelp, false); };
  $('[data-a="quality"]').addEventListener('click', () => { const h = popQuality.hidden; closePops(); show(popQuality, h); });
  $('[data-a="help"]').addEventListener('click', () => { const h = popHelp.hidden; closePops(); show(popHelp, h); });
  $('[data-a="immersive"]').addEventListener('click', () => setImmersive(true));
  $('[data-a="panel"]').addEventListener('click', () => document.body.classList.toggle('side-open'));
  $('#immExit').addEventListener('click', () => setImmersive(false));
  document.addEventListener('pointerdown', (e) => {
    if (e.target.closest?.('.pop, .tool, .mass')) return;
    closePops();
  });
  // 鼠标点击按钮 / 复选框后移除焦点，避免随后的空格、回车重复触发该按钮而不是全局快捷键
  document.addEventListener('click', (e) => {
    const b = e.target.closest?.('button, input[type="checkbox"]');
    if (b && e.detail > 0) b.blur();
  });

  // 画质
  const qAuto = $('#qAuto'), qSeg = $('#qSeg'), qFps = $('#qFps'), qRes = $('#qRes');
  function syncQuality() {
    qAuto.checked = app.stats.autoQuality;
    for (const b of qSeg.children) b.classList.toggle('on', b.dataset.q === app.pipeline.qualityName);
  }
  qAuto.addEventListener('change', () => app.setAutoQuality(qAuto.checked));
  for (const b of qSeg.children) b.addEventListener('click', () => { app.setQuality(b.dataset.q); syncQuality(); });
  app.on('quality', syncQuality);
  app.on('autoquality', (dir) => {
    syncQuality();
    toast(dir < 0 ? `帧率偏低，已自动降至「${QUALITY_LABEL[app.pipeline.qualityName]}」画质` : `帧率充裕，已自动升至「${QUALITY_LABEL[app.pipeline.qualityName]}」画质`);
  });

  // ---------------------------------------------------------------- 沉浸模式
  let immersive = false;
  function setImmersive(on) {
    immersive = !!on;
    document.body.classList.toggle('immersive', immersive);
    closePops();
    if (immersive) document.documentElement.requestFullscreen?.().catch?.(() => {});
    else if (document.fullscreenElement) document.exitFullscreen?.().catch?.(() => {});
    layout();
  }
  document.addEventListener('fullscreenchange', () => {
    if (!document.fullscreenElement && immersive) { immersive = false; document.body.classList.remove('immersive'); layout(); }
  });

  // ---------------------------------------------------------------- 演化路径对比
  const cmpChips = $('#cmpChips'), cmpTable = $('#cmpTable');
  const trackCache = new Map();
  const getTrack = (M) => {
    if (Math.abs(M - app.M0) < 1e-9) return app.track;
    if (!trackCache.has(M)) trackCache.set(M, buildTrack(M));
    return trackCache.get(M);
  };
  let cmpSel = [1, 20];

  function renderCompare() {
    if (!cmpSel.some((m) => Math.abs(m - app.M0) < 1e-9)) cmpSel = [app.M0, ...cmpSel.slice(0, 3)];
    cmpSel = [...new Set(cmpSel)].sort((a, b) => a - b).slice(0, 4);
    const full = cmpSel.length >= 4;
    cmpChips.innerHTML = CMP_MASSES.map((m) => {
      const on = cmpSel.some((x) => Math.abs(x - m) < 1e-9);
      const cur = Math.abs(m - app.M0) < 1e-9;
      return `<button class="chip${on ? ' on' : ''}" data-m="${m}" ${!on && full ? 'disabled' : ''}>${m} M☉${cur ? '<i>当前</i>' : ''}</button>`;
    }).join('');
    const list = cmpSel.map((m, i) => ({ m, track: getTrack(m), color: COMPARE_COLORS[i % COMPARE_COLORS.length], active: Math.abs(m - app.M0) < 1e-9 }));
    if (!cmpHr) cmpHr = new HRDiagram($('#cmpHr'), { compact: true });
    cmpHr.setTracks(list.map((t) => ({ track: t.track, color: t.color, active: t.active })));
    cmpHr.draw(true);
    cmpTable.innerHTML = `<thead><tr><th>初始质量</th><th>光谱型</th><th>主序寿命</th><th>演化路径</th><th>结局</th><th>残骸质量</th></tr></thead><tbody>${
      list.map((t) => `<tr data-m="${t.m}" class="${t.active ? 'on' : ''}">
        <td><i class="dot" style="background:${t.color}"></i>${t.m} M☉${t.active ? ' <em>当前</em>' : ''}</td>
        <td>${t.track.spectral}</td>
        <td>${formatSpan(t.track.tMS)}</td>
        <td class="path">${t.track.phases.map((p) => `<span style="--c:${p.meta.color}">${p.name}</span>`).join('<b>›</b>')}</td>
        <td>${t.track.fateName}</td>
        <td>${sig(t.track.remnantMass, 2)} M☉</td>
      </tr>`).join('')}</tbody>`;
  }
  function openCompare() {
    closePops();
    hideEnd();
    show(cmp, true);
    renderCompare();
  }
  function closeCompare() { show(cmp, false); }
  $('[data-a="compare"]').addEventListener('click', openCompare);
  $('[data-a="cmpClose"]').addEventListener('click', closeCompare);
  cmp.addEventListener('pointerdown', (e) => { if (e.target === cmp) closeCompare(); });
  cmpChips.addEventListener('click', (e) => {
    const b = e.target.closest('button[data-m]');
    if (!b || b.disabled) return;
    const m = Number(b.dataset.m);
    const i = cmpSel.findIndex((x) => Math.abs(x - m) < 1e-9);
    if (i >= 0) { if (cmpSel.length > 2) cmpSel.splice(i, 1); } else if (cmpSel.length < 4) cmpSel.push(m);
    renderCompare();
  });
  cmpTable.addEventListener('click', (e) => {
    const r = e.target.closest('tr[data-m]');
    if (!r) return;
    app.setMass(Number(r.dataset.m));
    closeCompare();
    app.play();
  });

  // ---------------------------------------------------------------- 结束卡
  function showEnd() {
    const tr = app.track;
    const last = tr.phases[tr.phases.length - 1];
    set($('#endFate'), tr.fateName);
    set($('#endDesc'), last.desc);
    $('#endStats').innerHTML = `
      <div><dt>初始质量</dt><dd>${formatMass(tr.M0)} M☉</dd></div>
      <div><dt>主序寿命</dt><dd>${formatSpan(tr.tMS)}</dd></div>
      <div><dt>残骸质量</dt><dd>${sig(tr.remnantMass, 2)} M☉</dd></div>
      <div><dt>残骸半径</dt><dd>${int(tr.remnantRadiusKm)} km</dd></div>`;
    show(endCard, true);
  }
  function hideEnd() { show(endCard, false); }
  app.on('end', showEnd);
  endCard.addEventListener('click', (e) => {
    const a = e.target.closest('[data-a]')?.dataset.a;
    if (!a) { if (e.target === endCard) hideEnd(); return; }
    if (a === 'again') { hideEnd(); app.reset(); }
    else if (a === 'other') {
      hideEnd();
      const others = PRESETS.filter((m) => Math.abs(m - app.M0) > 1e-6);
      app.setMass(others[Math.floor(Math.random() * others.length)]);
      app.play();
    } else if (a === 'cmpEnd') openCompare();
  });

  // ---------------------------------------------------------------- 提示条
  let toastTimer = 0;
  function toast(msg) {
    toastEl.textContent = msg;
    show(toastEl, true);
    toastEl.classList.remove('in');
    void toastEl.offsetWidth;
    toastEl.classList.add('in');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => show(toastEl, false), 3200);
  }

  // ---------------------------------------------------------------- 启动页
  function dismissIntro(start) {
    introUp = false;
    document.body.classList.remove('intro-up');
    if (!intro || intro.hidden) { if (start && !app.playing) app.play(); return; }
    intro.classList.add('out');
    setTimeout(() => { intro.hidden = true; }, 700);
    if (start) app.play();
    layout();
  }
  if (intro) {
    const picks = [...intro.querySelectorAll('[data-m]')];
    const markPick = () => picks.forEach((b) => b.classList.toggle('on', Math.abs(Number(b.dataset.m) - app.M0) < 1e-6));
    for (const b of picks) b.addEventListener('click', () => { app.setMass(Number(b.dataset.m)); markPick(); });
    markPick();
    $('#introGo', intro)?.addEventListener('click', () => dismissIntro(true));
  } else {
    document.body.classList.remove('intro-up');
  }

  // ---------------------------------------------------------------- 键盘
  window.addEventListener('keydown', (e) => {
    if (e.target instanceof HTMLInputElement && e.target.type !== 'range') return;
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    const k = e.key.toLowerCase();
    // 键盘聚焦在按钮 / 复选框 / 滑块上时，交还给控件自身处理
    if (e.target instanceof HTMLButtonElement && (k === ' ' || k === 'enter')) return;
    if (e.target instanceof HTMLInputElement && e.target.type === 'range' && k.startsWith('arrow')) return;
    if (intro && !intro.hidden) {
      if (k === 'enter' || k === ' ') { e.preventDefault(); dismissIntro(true); }
      return;
    }
    if (k === 'escape') {
      if (!cmp.hidden) closeCompare();
      else if (!endCard.hidden) hideEnd();
      else if (!popQuality.hidden || !popHelp.hidden) closePops();
      else if (immersive) setImmersive(false);
      return;
    }
    if (!cmp.hidden) return;
    if (k === ' ') { e.preventDefault(); app.toggle(); }
    else if (k === 'arrowleft') { e.preventDefault(); app.jumpPhase(-1); }
    else if (k === 'arrowright') { e.preventDefault(); app.jumpPhase(1); }
    else if (k === 'r') { hideEnd(); app.reset(); }
    else if (k === 'f') setImmersive(!immersive);
    else if (k === 'c') toggleCamera();
    else if (k === 'b') openCompare();
    else if (k === 'h' || k === '?') { const h = popHelp.hidden; closePops(); show(popHelp, h); }
    else if (k >= '1' && k <= '5') { app.setSpeed(SPEEDS[Number(k) - 1]); syncTransport(); }
  });

  // ---------------------------------------------------------------- 布局
  let introUp = !!intro && !intro.hidden;
  function layout() {
    const h = window.innerHeight;
    const bare = immersive || introUp;
    const dockH = bare ? 0 : dock.offsetHeight + 28;
    app.safeBottom = bare ? 40 : dockH + 14;
    app.rig.shiftTarget = bare ? 0 : clamp((dockH - 70) / h, 0, 0.2);
    root.style.setProperty('--dock-h', `${dockH}px`);
    tlWidth = tl.clientWidth || 1;
    markNarrow();
    hr.dirty = true;
  }
  window.addEventListener('resize', layout);

  // 赫罗图点击跳转
  const hrCanvas = $('#hr');
  hrCanvas.addEventListener('click', (e) => {
    const r = hrCanvas.getBoundingClientRect();
    const p = hr.pick(e.clientX - r.left, e.clientY - r.top);
    if (p) { hideEnd(); app.setS(p.s); }
  });
  hrCanvas.addEventListener('pointermove', (e) => {
    const r = hrCanvas.getBoundingClientRect();
    hrCanvas.style.cursor = hr.pick(e.clientX - r.left, e.clientY - r.top) ? 'pointer' : 'default';
  });

  // ---------------------------------------------------------------- 阶段信息
  let lastPhase = null;
  function updatePhaseBlock(force) {
    const st = app.st, ph = st.phase;
    if (force || ph !== lastPhase) {
      lastPhase = ph;
      set(el.idx, `阶段 ${String(ph.index + 1).padStart(2, '0')} / ${String(app.track.phases.length).padStart(2, '0')}`);
      set(el.name, ph.name);
      set(el.en, ph.nameEn);
      set(el.desc, ph.desc);
      root.style.setProperty('--phase', ph.meta.color);
      phaseBox.classList.remove('swap');
      void phaseBox.offsetWidth;
      phaseBox.classList.add('swap');
    }
    set(el.sub, st.substage.name);
    set(el.suben, st.substage.nameEn);
    const p = Math.round(st.p * 100);
    if (el.bar._p !== p) { el.bar._p = p; el.bar.style.width = `${p}%`; set(el.pct, `本阶段 ${p}%`); }
  }

  // 附加物理量（随阶段变化）
  let extraKey = '';
  const extraEls = [];
  function updateExtras(st) {
    const key = st.extras.map((e) => e.key).join(',');
    if (key !== extraKey) {
      extraKey = key;
      el.extras.innerHTML = st.extras.map((e) => `<div class="stat"><dt>${e.label}</dt><dd><b></b><i>${e.unit}</i></dd></div>`).join('');
      extraEls.length = 0;
      for (const n of el.extras.querySelectorAll('.stat')) extraEls.push({ v: n.querySelector('b'), u: n.querySelector('i') });
    }
    st.extras.forEach((e, i) => {
      const t = extraEls[i];
      if (!t) return;
      let txt;
      if (e.key === 'disk') txt = e.value ? '有' : '无';
      else if (e.key === 'env') txt = `${Math.round(e.value * 100)}%`;
      else txt = sig(e.value, 3);
      set(t.v, txt);
      if (e.key === 'env') set(t.u, '');
    });
  }

  function updateParams() {
    const st = app.st, id = st.phase.id;
    set(el.age, formatAge(st.age));
    set(el.mass, formatMass(st.M));
    if (id === 'cloud') { set(el.rad, sig(st.R / AU_RSUN, 3)); set(el.radu, 'AU'); }
    else if (st.R < 0.1) { set(el.rad, int(st.R * R_SUN_KM)); set(el.radu, 'km'); }
    else { set(el.rad, sig(st.R, 3)); set(el.radu, st.R >= 100 ? `R☉ · ${sig(st.R / AU_RSUN, 2)} AU` : 'R☉'); }
    if (id === 'bh') { set(el.temp, '—'); set(el.tempu, '无有效温度'); }
    else { set(el.temp, int(st.T)); set(el.tempu, 'K'); }
    set(el.lum, formatLum(st.L));
    set(el.reml, st.remaining.label);
    set(el.rem, formatSpan(st.remaining.toNext));
    set(el.rem2, `全程剩余 ${formatSpan(st.remaining.toEnd)}`);
    set(el.pname, st.phase.name);
    set(el.psub, st.substage.name);
    set(el.hrpos, id === 'bh' ? `无有效温度 · log L ${formatLog(st.logL)}` : `log T ${formatLog(st.logT)} · log L ${formatLog(st.logL)}`);
    updateExtras(st);
  }

  function updateTimeline() {
    const s = app.s;
    tlHead.style.transform = `translateX(${(s * tlWidth).toFixed(1)}px)`;
    for (const seg of segEls) {
      const k = clamp((s - seg.phase.s0) / (seg.phase.s1 - seg.phase.s0), 0, 1);
      const q = Math.round(k * 1000);
      if (q !== seg.last) {
        seg.last = q;
        seg.fill.style.width = `${q / 10}%`;
        seg.root.classList.toggle('on', k > 0 && k < 1);
        seg.root.classList.toggle('done', k >= 1);
      }
    }
  }

  let frame = 0;
  let endShown = false;
  function update() {
    frame++;
    updatePhaseBlock(false);
    updateParams();
    updateTimeline();
    hr.setCursor(app.s, app.st);
    hr.draw();
    // 播放到头或把时间轴拖到终点（松手后）都算演化结束
    const atEnd = app.s >= 0.9995;
    if (atEnd && !scrubbing && !endShown) { endShown = true; showEnd(); }
    else if (!atEnd && endShown) { endShown = false; hideEnd(); }
    if (frame % 8 === 0) root.style.setProperty('--accent', app.accentColor());
    if (frame % 20 === 0 && !popQuality.hidden) {
      set(qFps, String(Math.round(app.stats.fps)));
      set(qRes, `${app.pipeline.width}×${app.pipeline.height}`);
    }
    const anchors = app.anchors;
    for (let i = 0; i < labels.length; i++) {
      const a = anchors[i], d = labels[i];
      if (!a) continue;
      if (a.alpha < 0.02) { if (d._on) { d._on = false; d.style.opacity = '0'; } continue; }
      d._on = true;
      d.style.opacity = a.alpha.toFixed(2);
      d.style.transform = `translate(${a.x.toFixed(1)}px, ${a.y.toFixed(1)}px)`;
    }
  }

  app.on('track', rebuildTimeline);
  app.on('phase', () => updatePhaseBlock(false));
  app.on('play', syncTransport);
  app.on('pause', syncTransport);
  app.on('reset', syncTransport);
  app.on('requestImmersive', setImmersive);

  rebuildTimeline();
  syncTransport();
  syncCamera();
  syncQuality();
  layout();

  return {
    update,
    dismissIntro,
    openCompare,
    closeCompare,
    setImmersive,
    toast,
    layout,
  };
}
