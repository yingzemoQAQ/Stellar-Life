// 入口：启动应用、挂接界面、暴露调试 / 自动化测试接口
import { App } from './app.js';
import { createUI } from './ui/ui.js';

function fatal(msg) {
  const el = document.getElementById('fatal');
  if (el) { el.hidden = false; el.querySelector('.fatal-text').textContent = msg; }
  console.error(msg);
}

function boot() {
  const canvas = document.getElementById('stage');
  let app;
  try {
    app = new App(canvas);
  } catch (e) {
    fatal(`无法初始化 WebGL2 渲染：${e && e.message ? e.message : e}`);
    return;
  }
  if (!app.pipeline.isWebGL2) {
    fatal('此浏览器不支持 WebGL2，无法运行本模拟。请使用新版 Chrome / Edge / Firefox / Safari。');
    return;
  }

  const fit = () => app.resize(window.innerWidth, window.innerHeight);
  window.addEventListener('resize', fit);
  fit();

  try {
    app.ui = createUI(app);
  } catch (e) {
    console.error('界面初始化失败：', e);
  }
  app.start();

  // 调试 / 自动化接口
  const api = {
    app,
    ready: true,
    dismissIntro(start = false) { app.ui?.dismissIntro(start); },
    getState() {
      const st = app.st;
      return {
        M0: app.M0, s: app.s, playing: app.playing, speed: app.speed,
        phase: st.phase.id, phaseIndex: st.phaseIndex, p: st.p, substage: st.substage.name,
        age: st.age, M: st.M, R: st.R, T: st.T, L: st.L, fate: app.track.fate,
        fps: app.stats.fps, quality: app.stats.quality, frames: app.stats.frames,
        camera: { az: app.rig.dirAz + app.rig.userAz, el: app.rig.dirEl + app.rig.userEl, zoom: app.rig.zoom, dist: app.rig.distance },
        visual: app.v ? { starRadius: app.v.star.radius, starVisible: app.v.star.visible, exposure: app.v.exposure, volume: app.v.volumeActive ? app.v.volumeMode : null, frame: app.v.frame } : null,
      };
    },
    setState(o = {}) {
      if (o.M !== undefined) app.setMass(o.M);
      if (o.s !== undefined) app.setS(o.s);
      if (o.speed !== undefined) app.setSpeed(o.speed);
      if (o.playing !== undefined) (o.playing ? app.play() : app.pause());
      if (o.quality !== undefined) app.setQuality(o.quality);
      if (o.auto !== undefined) app.rig.setAuto(o.auto);
      if (o.az !== undefined) { app.rig.userAz = o.az - app.rig.dirAz; app.rig.idle = 0; }
      if (o.el !== undefined) { app.rig.userEl = o.el - app.rig.dirEl; app.rig.idle = 0; }
      if (o.zoom !== undefined) { app.rig.zoom = o.zoom; app.rig.idle = 0; }
      if (o.immersive !== undefined) app.emit('requestImmersive', o.immersive);
      return api.getState();
    },
  };
  window.__STELLAR__ = api;
  app.emit('ready', api);
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
else boot();
