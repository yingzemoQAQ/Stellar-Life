// 应用核心：状态、演化推进、视觉参数平滑、渲染调度
import * as THREE from 'three';
import { Pipeline, QUALITY_PRESETS, QUALITY_ORDER } from './render/pipeline.js';
import { createBlackbodyTexture, blackbodyCSS } from './render/blackbody.js';
import { createNoise3DTexture } from './render/noise3d.js';
import { createSky } from './render/sky.js';
import { Star } from './render/star.js';
import { Volume } from './render/volume.js';
import { Supernova } from './render/supernova.js';
import { Compact } from './render/compact.js';
import { OrbitRings } from './render/rings.js';
import { CameraRig } from './render/camera.js';
import { computeVisual, makeVisualContext, applyExposure } from './render/visual.js';
import { buildTrack } from './science/stellarModel.js';
import { clamp } from './core/math.js';

export const TOTAL_SECONDS = 170;
export const SPEEDS = [0.25, 0.5, 1, 2, 4];

const SMOOTH_RATE = 3.2;
const RATE_OVERRIDE = { radius: 9, flash: 12, exposure: 4.5, temp: 5, spinRate: 2, beam: 2, disk: 2 };

function smoothInto(cur, tgt, dt, snap) {
  for (const key in tgt) {
    const tv = tgt[key];
    const cv = cur[key];
    if (typeof tv === 'number') {
      if (snap || typeof cv !== 'number' || !Number.isFinite(cv)) cur[key] = tv;
      else cur[key] = cv + (tv - cv) * (1 - Math.exp(-(RATE_OVERRIDE[key] || SMOOTH_RATE) * dt));
    } else if (Array.isArray(tv)) {
      if (!Array.isArray(cv) || snap) cur[key] = tv.slice();
      else {
        const k = 1 - Math.exp(-SMOOTH_RATE * dt);
        for (let i = 0; i < tv.length; i++) cv[i] += (tv[i] - cv[i]) * k;
      }
    } else if (tv && typeof tv === 'object') {
      if (!cv || typeof cv !== 'object') cur[key] = {};
      smoothInto(cur[key], tv, dt, snap);
    } else {
      cur[key] = tv;
    }
  }
}

export class App {
  constructor(canvas) {
    this.canvas = canvas;
    this.pipeline = new Pipeline(canvas);
    const p = this.pipeline;
    this.bbTex = createBlackbodyTexture();
    this.noiseTex = createNoise3DTexture(64);

    this.sky = createSky({ noiseTex: this.noiseTex, bbTex: this.bbTex, camUniforms: p.camUniforms });
    p.scene.add(this.sky.mesh);

    this.compact = new Compact({ noiseTex: this.noiseTex, bbTex: this.bbTex, camUniforms: p.camUniforms });
    p.scene.add(this.compact.bhMesh);
    p.scene.add(this.compact.spinGroup);

    this.star = new Star({ bbTex: this.bbTex, noiseTex: this.noiseTex });
    p.scene.add(this.star.group);

    this.rings = new OrbitRings();
    p.scene.add(this.rings.mesh);

    this.supernova = new Supernova({ noiseTex: this.noiseTex, bbTex: this.bbTex });
    p.scene.add(this.supernova.group);

    this.volume = new Volume({ noiseTex: this.noiseTex, camUniforms: p.camUniforms });
    p.volume = this.volume;

    this.rig = new CameraRig(p.camera, canvas);

    this.M0 = 1;
    this.track = buildTrack(this.M0);
    this.ctx = makeVisualContext(this.track);
    this.s = 0;
    this.playing = false;
    this.started = false;
    this.speed = 1;
    this.tReal = 0;
    this.snapNext = true;
    this.v = null;
    this.st = this.track.sample(0);
    this.anchors = this.rings.anchors;
    this.listeners = {};
    this.stats = { fps: 60, frameMs: 16.7, quality: p.qualityName, autoQuality: true, frames: 0 };
    this._fpsAcc = 0; this._fpsFrames = 0; this._low = 0; this._high = 0; this._noUpUntil = 0; this._clock = 0;
    this.last = 0;
    this.running = false;
    this.safeBottom = 150;
    this.ui = null;

    p.onQualityChange = (q, name) => this._applyQuality(q, name);
    this._applyQuality(p.quality, p.qualityName);
  }

  on(evt, fn) { (this.listeners[evt] ||= []).push(fn); }
  emit(evt, ...args) { for (const fn of this.listeners[evt] || []) fn(...args); }

  _applyQuality(q, name) {
    this.volume.setSteps(q.volSteps);
    this.star.setDetail(q.starDetail);
    this.compact.setSteps(q.volSteps >= 56 ? 150 : q.volSteps >= 40 ? 120 : 90);
    const n = this.star.wind.geometry.getAttribute('aSeed').count;
    this.star.wind.geometry.setDrawRange(0, Math.round(n * q.particles));
    const m = this.supernova.ejecta.geometry.getAttribute('aSeed').count;
    this.supernova.ejecta.geometry.setDrawRange(0, Math.round(m * q.particles));
    this.stats.quality = name;
    this.emit('quality', name);
  }

  resize(w, h) {
    this.cssW = w; this.cssH = h;
    this.pipeline.resize(w, h);
  }

  setQuality(name, manual = true) {
    if (!QUALITY_PRESETS[name]) return;
    if (manual) this.stats.autoQuality = false;
    this.pipeline.setQuality(name);
  }

  setAutoQuality(on) { this.stats.autoQuality = !!on; }

  setMass(M) {
    const m = Number(M);
    if (!Number.isFinite(m)) return;
    const M0 = clamp(m, 0.1, 100);
    if (M0 === this.M0) return;
    this.M0 = M0;
    this.track = buildTrack(M0);
    this.ctx = makeVisualContext(this.track);
    this.s = 0;
    this.snapNext = true;
    this.rig.kick();
    this.emit('track', this.track);
  }

  setS(s, { snap = true } = {}) {
    this.s = clamp(Number.isFinite(s) ? s : 0, 0, 1);
    if (snap) { this.snapNext = true; this.rig.kick(); }
  }

  play() { if (this.s >= 1) this.s = 0; this.playing = true; this.started = true; this.emit('play'); }
  pause() { this.playing = false; this.emit('pause'); }
  toggle() { if (this.playing) this.pause(); else this.play(); }
  reset() { this.setS(0); this.playing = true; this.started = true; this.emit('reset'); }
  setSpeed(x) { const v = Number(x); this.speed = Number.isFinite(v) ? clamp(v, 0.05, 20) : 1; }

  jumpPhase(delta) {
    const ph = this.track.phases;
    const cur = this.track.phaseAt(this.s).index;
    const i = clamp(cur + delta, 0, ph.length - 1);
    this.setS(ph[i].s0 + 1e-4);
    this.emit('phase', ph[i]);
  }

  jumpToPhase(index) {
    const ph = this.track.phases[index];
    if (ph) { this.setS(ph.s0 + 1e-4); this.emit('phase', ph); }
  }

  start() {
    this.running = true;
    this.last = performance.now();
    const loop = (now) => {
      if (!this.running) return;
      requestAnimationFrame(loop);
      const raw = (now - this.last) / 1000;
      this.last = now;
      const dt = Math.min(0.1, Math.max(0, raw));
      this._stats(raw);
      this.step(dt);
      this.render(dt);
    };
    requestAnimationFrame(loop);
  }

  _stats(raw) {
    if (raw <= 0 || raw > 0.5) return;
    this._clock += raw;
    this._fpsAcc += raw; this._fpsFrames++;
    this.stats.frames++;
    if (this._fpsAcc >= 1.0) {
      this.stats.fps = this._fpsFrames / this._fpsAcc;
      this.stats.frameMs = 1000 / this.stats.fps;
      this._fpsAcc = 0; this._fpsFrames = 0;
      if (this.stats.autoQuality && document.visibilityState === 'visible') this._adapt();
    }
  }

  _adapt() {
    const fps = this.stats.fps;
    if (fps < 40) { this._low++; this._high = 0; } else if (fps > 57) { this._high++; this._low = 0; } else { this._low = 0; this._high = 0; }
    const idx = QUALITY_ORDER.indexOf(this.pipeline.qualityName);
    if (this._low >= 2 && idx > 0) {
      this.pipeline.setQuality(QUALITY_ORDER[idx - 1]);
      this._noUpUntil = this._clock + 45; this._low = 0;
      this.emit('autoquality', -1);
    } else if (this._high >= 6 && idx < QUALITY_ORDER.indexOf('high') && this._clock > this._noUpUntil) {
      this.pipeline.setQuality(QUALITY_ORDER[idx + 1]);
      this._noUpUntil = this._clock + 20; this._high = 0;
      this.emit('autoquality', 1);
    }
  }

  step(dt) {
    if (this.playing) {
      this.s += (dt * this.speed) / TOTAL_SECONDS;
      if (this.s >= 1) {
        this.s = 1;
        this.playing = false;
        this.emit('end', this.track);
      }
    }
    const prevPhase = this.st.phase;
    this.st = this.track.sample(this.s);
    if (this.st.phase !== prevPhase) this.emit('phase', this.st.phase);
    const target = computeVisual(this.st, this.ctx);
    // 曝光归一必须作用在"目标值"上：若先平滑再逐帧除以曝光，当曝光 < 1 时数值会指数发散
    applyExposure(target);
    if (!this.v) { this.v = target; this.snapNext = false; }
    else { smoothInto(this.v, target, dt, this.snapNext); this.snapNext = false; }
  }

  render(dt) {
    const v = this.v, p = this.pipeline;
    this.tReal += dt * (this.playing ? 1 : 0.5);
    const t = this.tReal;
    const pixelScale = p.height / (2 * this.rig.tanHalf);
    this.sky.uniforms.uSkyGain.value = v.skyGain;
    this.star.update(dt, t, v.star, p.camera, pixelScale);
    this.volume.update(t, v);
    this.supernova.update(t, v, pixelScale);
    this.compact.update(dt, t, v, p.camera, pixelScale);
    this.rig.update(dt, v.frame);
    this.anchors = this.rings.update(v, p.camera, this.cssW || 1280, this.cssH || 720, this.rig.tanHalf, this.safeBottom);
    const fu = p.finalUniforms;
    fu.uExposure.value = v.exposure;
    p.render(t);
    if (this.ui) this.ui.update(this);
  }

  /** 当前恒星的显示色（UI 强调色） */
  accentColor() {
    const T = this.st.T > 0 ? this.st.T : this.st.phase.id === 'bh' ? 4200 : 30000;
    return blackbodyCSS(clamp(T, 2200, 30000), 1.15, 1.0);
  }
}
