// 物理状态 → 视觉参数映射。
// 所有"尺度"都经过压缩映射 rVis(R) = sqrt(R^0.8 + 0.0225)（R 以 R☉ 计），
// 使 0.01 R☉ 的白矮星到 1000 R☉ 的红超巨星都能在同一场景中呈现；
// 行星轨道参考环使用同一映射，因此"恒星大小相对轨道"的关系是自洽的。
//
// 亮度约定：恒星盘面、冕、风、壳层等以"屏幕亮度"（曝光后、色调映射前的目标值）给定，
// applyExposure() 再把它们换算成场景辐亮度，因此不同温度的恒星在画面上都不过曝，
// 而温度差异由颜色、临边昏暗与辉光尺度体现。
import { blackbodyLinear } from './blackbody.js';
import { clamp, lerp, smoothstep, easeOutCubic, easeInOut } from '../core/math.js';

export const R_VIS_FLOOR = 0.15;
export function rVis(R) { return Math.sqrt(Math.pow(Math.max(R, 0), 0.8) + 0.0225); }

const C_TEAL = [0.16, 0.78, 0.74];
const C_RED = [1.0, 0.26, 0.24];
const C_DUST = [1.0, 0.50, 0.26];
const C_SNR_IN = [0.30, 0.52, 1.0];
const C_SNR_OUT = [1.0, 0.36, 0.22];
const C_KEY = [0.25, 0.35, 0.62];
const SCREEN = 1.3;
const mix3 = (a, b, t) => [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)];

export function makeVisualContext(track) {
  const by = (id) => track.phases.find((p) => p.id === id);
  const giant = by('giant'), sn = by('sn'), proto = by('protostar');
  const lastKnot = (p) => (p ? p.knots[p.knots.length - 1] : null);
  const rAGB = giant ? lastKnot(giant).R : 0;
  const rPre = sn ? sn.knots[0].R : 0;
  return {
    track,
    RvAGB: rAGB ? rVis(rAGB) : 0,
    RvPre: rPre ? rVis(rPre) : 0,
    RvBirth: proto ? rVis(proto.knots[0].R) : 2,
    cloudScale: 1 + 0.35 * Math.log10(track.M0),
    hasPN: !!by('pn'),
  };
}

function starIntensity(T) {
  return clamp(Math.pow(Math.max(T, 800) / 5772, 1.7), 0.04, 80);
}

function baseByT(T) {
  const hot = smoothstep(6500, 12000, T);
  const cool = 1 - smoothstep(3500, 6000, T);
  return {
    cell: lerp(22, 10, cool),
    conv: lerp(0.14, 0.17, cool) * (1 - 0.15 * hot),
    soft: lerp(0.25, 0.85, cool) + 0.25 * hot,
    spot: 0.40 * cool + 0.14 * (1 - cool) * (1 - hot),
    plage: 1 - 0.7 * hot,
    limb: lerp(0.74, 0.56, hot),
    rim: lerp(0.12, 0.08, hot),
    corona: { strength: lerp(0.30, 0.34, hot) + 0.12 * cool, extent: lerp(3.0, 2.8, hot), streamer: 0.5, rim: 0.12, hot: 1.10 },
    prom: { activity: lerp(0.35, 0.08, hot) + 0.45 * cool, height: 1.0, alpha: 0.55, temp: clamp(T * 1.6, 6000, 20000) },
    wind: { density: lerp(0.10, 0.30, hot) + 0.12 * cool, speed: lerp(0.16, 0.55, hot), range: lerp(2.2, 3.6, hot), size: lerp(0.011, 0.008, hot), intensity: lerp(0.4, 0.6, hot), turb: 0.05, temp: clamp(T * 1.35, 3500, 30000) },
  };
}

export function computeVisual(st, ctx) {
  const id = st.phase.id;
  const p = st.p;
  const T = Math.max(st.T, 0);
  const Rv = rVis(st.R);
  const b = baseByT(Math.max(T, 2500));

  const v = {
    phaseId: id,
    star: {
      visible: true, radius: Rv, temp: Math.max(T, 1000), intensity: starIntensity(T), screen: SCREEN,
      cell: b.cell, conv: b.conv, boil: 0.5, spot: b.spot, spotDark: 1, plage: b.plage, limb: b.limb, rim: b.rim,
      edge: 0, grav: 0, flash: 1, smooth: 0, turb: 0, soft: b.soft, fade: 1, tint: 0.92,
      rotSpeed: 0.035, oblate: 0, pulsAmp: 0, pulsRate: 1.8, jet: 0, pointGlow: 1.6,
      corona: { ...b.corona }, prom: { ...b.prom }, wind: { ...b.wind, color: blackbodyLinear(b.wind.temp) },
    },
    volumeActive: false,
    volumeMode: 'cloud',
    cloud: {
      radius: 22 * ctx.cloudScale, core: 9, collapse: 0, clear: 0, disk: 0, opacity: 1, ext: 0.14,
      starColor: [1, 0.7, 0.5], starLum: 0, ambient: 0.035, ir: 0.3, starR: 0, diskIn: 2, diskOut: 6,
      key: C_KEY,
    },
    nebula: {
      shellR: 5, thick: 0.05, bipolar: 0.35, fil: 0.6, clump: 0.5, ion: 1, bright: 0,
      ext: 0.05, rays: 0.5, opacity: 1, drift: 1, starR: 0, fill: 0.04, colIn: C_TEAL, colOut: C_RED,
    },
    shock: { visible: false, radius: 1, bright: 0 },
    ejecta: { visible: false, age: 0, intensity: 0, radius: 1 },
    ns: { visible: false, spinRate: 6, beam: 1, temp: 20000, radius: R_VIS_FLOOR, glow: 1 },
    bh: { visible: false, disk: 0, glow: 1, scale: 1 },
    rings: 0,
    exposure: 1,
    exposureFixed: null,
    frame: { radius: Rv, fill: 0.56, el: 12, azRate: 0.035 },
    flash: 0,
    flashBright: 0,
    skyGain: 1,
  };
  const s = v.star;

  const setCloud = (o) => { v.volumeActive = true; v.volumeMode = 'cloud'; Object.assign(v.cloud, o); };
  const setNebula = (o) => { v.volumeActive = true; v.volumeMode = 'nebula'; Object.assign(v.nebula, o); };

  switch (id) {
    case 'cloud': {
      const k = smoothstep(0.55, 1.0, p);
      s.visible = p > 0.5;
      s.radius = 0.3 * ctx.RvBirth * k;
      s.temp = lerp(1300, 2300, k);
      s.intensity = 0.55 * k;
      s.cell = 5; s.conv = 0.2; s.soft = 0.6; s.boil = 0.9; s.spot = 0; s.edge = 0.3; s.rim = 0.2; s.limb = 0.85;
      s.corona.strength = 0.2 * k; s.prom.activity = 0; s.wind.density = 0;
      s.jet = smoothstep(0.93, 1.0, p) * 0.25;
      const shrink = 1 - 0.42 * easeInOut(p);
      setCloud({
        radius: 22 * ctx.cloudScale * shrink,
        core: lerp(9.0, 3.4, easeInOut(p)) * ctx.cloudScale,
        collapse: p, clear: 0, disk: smoothstep(0.80, 1.0, p),
        opacity: 1, ext: 0.14, starLum: 0.5 * k, ir: lerp(0.22, 0.95, p), ambient: 0.020,
        starColor: blackbodyLinear(s.temp), starR: s.visible ? s.radius : 0,
        diskIn: 1.3 * ctx.RvBirth, diskOut: 2.6 * ctx.RvBirth,
      });
      v.rings = 0;
      v.frame = { radius: v.cloud.radius * 0.42, fill: 0.84, el: 18, azRate: 0.05 };
      v.exposureFixed = 1.0;
      break;
    }
    case 'protostar': {
      s.cell = 5; s.conv = 0.22; s.soft = 0.6; s.boil = 0.9; s.spot = 0.35; s.edge = 0.12; s.rim = 0.2; s.limb = 0.82; s.turb = 0.3;
      s.intensity *= 0.85;
      s.corona.strength = 0.25; s.corona.extent = 3.2;
      s.prom.activity = 0.5; s.prom.alpha = 0.5;
      s.wind.density = 0.12; s.wind.speed = 0.14; s.wind.range = 2.2;
      const clear = smoothstep(0.02, 0.70, p);
      setCloud({
        radius: 22 * ctx.cloudScale * 0.58,
        core: 3.4 * ctx.cloudScale,
        collapse: 1, clear,
        disk: 1 - smoothstep(0.45, 0.92, p),
        opacity: 1 - smoothstep(0.55, 1.0, p), ext: 0.14,
        starLum: s.intensity * 1.2, ir: lerp(0.95, 0.3, p), ambient: 0.020,
        starColor: blackbodyLinear(s.temp), starR: Rv,
        diskIn: 1.3 * Rv, diskOut: 2.6 * Rv,
      });
      s.jet = (0.25 + 0.75 * smoothstep(0, 0.15, p)) * (1 - smoothstep(0.35, 0.72, p));
      v.rings = 0;
      v.frame = { radius: lerp(v.cloud.radius * 0.42, Math.max(Rv * 2.6, 7.5), smoothstep(0.0, 0.8, p)), fill: 0.84, el: 22, azRate: 0.045 };
      v.exposureFixed = 1.5;
      break;
    }
    case 'ms': {
      v.rings = 0.55 * smoothstep(0.04, 0.2, p);
      v.frame = { radius: Rv, fill: lerp(0.56, 0.62, p), el: lerp(13, 9, p), azRate: 0.035 };
      break;
    }
    case 'giant': {
      const g = smoothstep(0.0, 0.25, p), agb = smoothstep(0.62, 0.95, p);
      s.cell = lerp(b.cell, lerp(7.0, 4.0, agb), g);
      s.conv = lerp(b.conv, 0.19, g) + 0.05 * agb;
      s.soft = lerp(b.soft, 0.9, g);
      s.edge = 0.12 * smoothstep(0.05, 0.3, p) + 0.22 * agb;
      s.turb = 0.6 * g + 0.3 * agb;
      s.spot = lerp(b.spot, 0.10, g); s.spotDark = 0.6;
      s.limb = lerp(b.limb, 0.86, g);
      s.rim = 0.14;
      s.boil = lerp(0.5, 0.8, g);
      s.pulsAmp = 0.05 * agb; s.pulsRate = 1.9;
      s.corona.strength = lerp(b.corona.strength, 0.24, g); s.corona.extent = lerp(3.0, 2.4, g); s.corona.streamer = 0.4;
      s.prom.activity = 0.3; s.prom.alpha = 0.4;
      s.wind.density = lerp(b.wind.density, 0.30, g) + 0.2 * agb;
      s.wind.speed = lerp(0.16, 0.10, g); s.wind.range = lerp(2.2, 1.8, g); s.wind.size = lerp(0.011, 0.016, g);
      s.wind.turb = 0.12; s.wind.temp = clamp(T * 1.1, 3000, 9000); s.wind.color = blackbodyLinear(s.wind.temp);
      v.rings = 0.6;
      const dust = smoothstep(0.70, 0.97, p);
      if (dust > 0.001) {
        const c = blackbodyLinear(clamp(T, 2500, 6000));
        setNebula({
          shellR: Rv * 1.55, thick: 0.10, bipolar: 0.22, fil: 0.9, clump: 0.6, ion: 0.4,
          bright: 0.24 * dust, ext: 0.12, rays: 0.25, opacity: dust, drift: 0.4, starR: Rv, fill: 0.06,
          colIn: mix3(c, C_DUST, 0.5), colOut: mix3(c, C_DUST, 0.7),
        });
      }
      v.frame = { radius: Rv * (1 + 0.5 * dust), fill: lerp(0.62, 0.66, g), el: lerp(12, 17, g), azRate: 0.03 };
      break;
    }
    case 'pn': {
      const ion = smoothstep(0.12, 0.42, p);
      s.smooth = 1; s.cell = 30; s.conv = 0.02; s.soft = 1; s.spot = 0; s.plage = 0; s.limb = 0.4; s.rim = 0.10;
      s.corona.strength = 0.22; s.corona.extent = 3.0; s.corona.streamer = 0.5; s.pointGlow = 1.6;
      s.prom.activity = 0; s.wind.density = 0.25 * smoothstep(0.2, 0.5, p); s.wind.speed = 0.5; s.wind.range = 3.0; s.wind.size = 0.008;
      s.wind.temp = 30000; s.wind.color = blackbodyLinear(30000); s.wind.intensity = 0.45;
      // 中心星在画面上压得更小：星云才是主角
      s.radius = Rv / (1 + Rv / 2.6);
      const base = ctx.RvAGB * 1.25;
      const shellR = base * (1 + 1.9 * easeOutCubic(Math.min(1, p * 1.05)));
      setNebula({
        shellR, thick: lerp(0.085, 0.045, smoothstep(0, 0.45, p)), bipolar: 0.35 * smoothstep(0.1, 0.6, p),
        fil: 0.9, clump: 0.6, ion, ext: lerp(0.02, 0.05, ion), rays: 0.22 * smoothstep(0.2, 0.6, p),
        opacity: 1, drift: 1, fill: lerp(0.03, 0.16, ion),
        bright: (0.42 + 0.43 * smoothstep(0.15, 0.55, p)) * (1 - 0.72 * smoothstep(0.8, 1.0, p)),
        starR: Rv, colOut: mix3(C_DUST, C_RED, ion), colIn: mix3(C_DUST, C_TEAL, ion),
      });
      v.rings = 0;
      v.frame = { radius: Math.max(shellR * 1.12, Rv * 3), fill: 1.25, el: 24, azRate: 0.03 };
      break;
    }
    case 'wd': {
      const cool = smoothstep(9000, 4500, T);
      s.smooth = 1 - 0.6 * cool; s.cell = 26; s.conv = 0.05 * cool; s.soft = 1; s.spot = 0; s.plage = 0;
      s.limb = lerp(0.35, 0.7, cool); s.rim = 0.10;
      s.corona.strength = 0.30 * (1 - 0.6 * cool); s.corona.extent = 4.0; s.prom.activity = 0;
      s.wind.density = 0; s.pointGlow = 1.6;
      const fade = 1 - smoothstep(0.0, 0.22, p);
      const z = smoothstep(0.02, 0.30, p);
      s.screen = 2.0; s.limb = lerp(0.50, 0.70, cool);
      let startR = Rv;
      if (ctx.hasPN && fade > 0.001) {
        const shellR = ctx.RvAGB * 1.25 * 2.9 * (1 + 0.45 * smoothstep(0, 0.3, p));
        startR = shellR * 1.12;
        setNebula({
          shellR, thick: 0.045, bipolar: 0.35, fil: 0.9, clump: 0.6, ion: 1, ext: 0.05, rays: 0.22, opacity: fade, drift: 1,
          bright: 0.85 * 0.28 * fade, starR: Rv, fill: 0.16, colOut: C_RED, colIn: C_TEAL,
        });
      }
      v.rings = ctx.hasPN ? lerp(0.0, 0.5, smoothstep(0.15, 0.45, p)) : 0.5;
      v.frame = { radius: Math.exp(lerp(Math.log(startR), Math.log(Rv), z)), fill: lerp(1.25, 0.24, z), el: lerp(24, 12, z), azRate: 0.025 };
      break;
    }
    case 'rsg': {
      const g = smoothstep(0.0, 0.2, p);
      s.cell = lerp(b.cell, 4.2, g); s.conv = lerp(b.conv, 0.22, g); s.soft = lerp(b.soft, 0.92, g); s.turb = 0.9 * g; s.boil = 0.7;
      s.edge = 0.22 * g; s.spot = 0; s.limb = 0.90; s.rim = 0.14;
      s.pulsAmp = 0.02 * g; s.pulsRate = 1.25;
      s.corona.strength = 0.22; s.corona.extent = 2.3; s.corona.streamer = 0.4;
      s.prom.activity = 0.12; s.prom.alpha = 0.3;
      s.wind.density = 0.30; s.wind.speed = 0.10; s.wind.range = 1.7; s.wind.size = 0.018; s.wind.turb = 0.14;
      s.wind.temp = clamp(T * 1.1, 3000, 9000); s.wind.color = blackbodyLinear(s.wind.temp); s.wind.intensity = 0.35;
      v.rings = 0.6;
      v.frame = { radius: Rv, fill: 0.64, el: 14, azRate: 0.028 };
      break;
    }
    case 'wr': {
      // 沃尔夫–拉叶星：光球被光学厚的高速恒星风包裹 → 边缘模糊、表面平滑但仍可见大尺度结构
      s.smooth = 0.5; s.cell = 9; s.conv = 0.075; s.soft = 1; s.spot = 0; s.plage = 0; s.limb = 0.22; s.rim = 0.06;
      s.edge = 0.24; s.turb = 0.5;
      s.corona.strength = 0.24; s.corona.extent = 3.2; s.corona.streamer = 0.5; s.corona.rim = 0.03;
      s.prom.activity = 0; s.prom.alpha = 0;
      s.wind.density = 0.5; s.wind.speed = 0.9; s.wind.range = 4.0; s.wind.size = 0.008; s.wind.turb = 0.03;
      s.wind.temp = 60000; s.wind.color = blackbodyLinear(60000); s.wind.intensity = 0.6;
      v.rings = 0.5;
      v.frame = { radius: Rv * 1.5, fill: 0.72, el: 15, azRate: 0.03 };
      break;
    }
    case 'sn': {
      const pre = smoothstep(0.0, 0.07, p);
      const f = smoothstep(0.07, 0.085, p) * (1 - smoothstep(0.09, 0.22, p));
      const fire = p >= 0.09;
      const out = easeOutCubic(smoothstep(0.09, 0.60, p));
      s.visible = p < 0.36;
      s.screen = lerp(1.7, 1.0, smoothstep(0.10, 0.36, p));
      s.spot = 0; s.spotDark = 0.6;
      s.fade = 1 - smoothstep(0.22, 0.36, p);
      s.pulsAmp = 0.05 * pre * (1 - smoothstep(0.07, 0.09, p)); s.pulsRate = 5.0;
      s.turb = Math.max(s.turb, 0.8 * pre); s.boil = 1.2;
      if (fire) {
        // 火球：膨胀、冷却，由蓝白转为橙红；随后由中心向外变得透明（壳层化），露出内部的纤维状遗迹
        s.temp = lerp(30000, 5600, smoothstep(0.10, 0.36, p));
        s.intensity = starIntensity(s.temp);
        s.radius = ctx.RvPre * (1 + 1.25 * out);
        s.cell = 5.5; s.conv = 0.20; s.soft = 0.85; s.turb = 0.9; s.spot = 0;
        s.edge = -smoothstep(0.13, 0.33, p);
        s.limb = lerp(0.2, -0.55, smoothstep(0.12, 0.30, p)); s.rim = 0.10;
      }
      // 闪光：盘面亮度受曝光下限约束，超出部分交给闪光光晕与泛光，避免整个火球变成一块死白
      s.flash = 1 + Math.min(46 * f * f, 80 / Math.max(s.intensity, 1e-3) - 1);
      s.corona.strength *= 1 - smoothstep(0.07, 0.1, p);
      s.prom.activity *= 1 - smoothstep(0.05, 0.08, p);
      s.wind.density *= 1 - smoothstep(0.07, 0.12, p);
      const shockR = fire ? ctx.RvPre * (1.25 + 1.6 * out) : s.radius * 1.06;
      const ageK = smoothstep(0.09, 0.60, p);
      v.shock.visible = fire;
      v.shock.radius = shockR;
      // 激波与抛射物在遗迹阶段让位给纤维状壳层
      const late = smoothstep(0.22, 0.55, p);
      v.shock.bright = 1.1 * (1 - 0.5 * ageK) * smoothstep(0.09, 0.105, p) * (1 - 0.8 * late);
      v.ejecta.visible = fire;
      v.ejecta.age = shockR / (ctx.RvPre * 1.06) - 1;
      v.ejecta.intensity = 0.35 * (1 - 0.5 * ageK) * (1 - late);
      v.ejecta.radius = shockR;
      if (p >= 0.11) {
        setNebula({
          shellR: shockR * 0.96, thick: 0.045, bipolar: 0.06, fil: 0.9, clump: 0.7,
          ion: 0.50, ext: 0.006, rays: 0.15, opacity: 1, drift: 1.6, fill: 0.55, bright: 0.38 * smoothstep(0.11, 0.3, p),
          starR: s.visible ? s.radius : 0, colIn: C_SNR_IN, colOut: C_SNR_OUT,
        });
      }
      v.rings = 0.5 * (1 - smoothstep(0.07, 0.15, p));
      v.flash = f;
      v.frame = { radius: lerp(Math.max(Rv * 1.4, 2.2), shockR * 1.12, smoothstep(0.09, 0.5, p)), fill: 1.15, el: 22, azRate: 0.03 };
      break;
    }
    case 'ns': {
      s.visible = false;
      const zoom = smoothstep(0.04, 0.34, p);
      const shockR = ctx.RvPre * 2.85 * (1 + 1.2 * p);
      const fade = 1 - smoothstep(0.0, 0.22, p);
      if (fade > 0.001) {
        setNebula({
          shellR: shockR * 0.96, thick: 0.045, bipolar: 0.06, fil: 0.9, clump: 0.7,
          ion: 0.50, ext: 0.006, rays: 0.15, opacity: fade, drift: 1.6, fill: 0.55, bright: 0.38 * fade, starR: 0,
          colIn: C_SNR_IN, colOut: C_SNR_OUT,
        });
      }
      v.shock.visible = fade > 0.001; v.shock.radius = shockR; v.shock.bright = 0.45 * fade * fade;
      v.ejecta.visible = fade > 0.001; v.ejecta.age = shockR / (ctx.RvPre * 1.06) - 1; v.ejecta.intensity = 0.2 * fade; v.ejecta.radius = shockR;
      v.ns.visible = true;
      v.ns.spinRate = lerp(7.5, 0.9, smoothstep(0, 1, p));
      v.ns.beam = 1 - 0.85 * smoothstep(0.55, 1.0, p);
      v.ns.temp = clamp(T, 6000, 40000);
      v.ns.radius = R_VIS_FLOOR;
      v.rings = 0;
      v.frame = { radius: Math.exp(lerp(Math.log(shockR * 1.12), Math.log(1.25), zoom)), fill: 0.8, el: 26, azRate: 0.03 };
      break;
    }
    case 'bh': {
      s.visible = false;
      const zoom = smoothstep(0.02, 0.26, p);
      const shockR = ctx.RvPre * 2.85 * (1 + 1.2 * p);
      const fade = 1 - smoothstep(0.0, 0.20, p);
      if (fade > 0.001) {
        setNebula({
          shellR: shockR * 0.96, thick: 0.045, bipolar: 0.06, fil: 0.9, clump: 0.7,
          ion: 0.50, ext: 0.006, rays: 0.15, opacity: fade, drift: 1.6, fill: 0.55, bright: 0.38 * fade, starR: 0,
          colIn: C_SNR_IN, colOut: C_SNR_OUT,
        });
      }
      v.shock.visible = fade > 0.001; v.shock.radius = shockR; v.shock.bright = 0.45 * fade * fade;
      v.ejecta.visible = fade > 0.001; v.ejecta.age = shockR / (ctx.RvPre * 1.06) - 1; v.ejecta.intensity = 0.2 * fade; v.ejecta.radius = shockR;
      v.bh.visible = true;
      v.bh.disk = lerp(1.0, 0.5, smoothstep(0.3, 1.0, p));
      // 黑洞的视觉尺度必须远小于遗迹壳层（沃尔夫–拉叶星爆发后遗迹在画面上只有几个单位）
      v.bh.scale = clamp(shockR / 22, 0.15, 1);
      v.rings = 0;
      v.frame = { radius: Math.exp(lerp(Math.log(shockR * 1.12), Math.log(16 * v.bh.scale), zoom)), fill: 0.85, el: 12, azRate: 0.02 };
      break;
    }
    default:
      break;
  }

  // 行星状星云 / 尘埃壳是画面主体：相机必须留在壳层之外，否则整屏都是雾
  if (v.volumeActive && v.volumeMode === 'nebula' && v.nebula.opacity > 0.3 && v.nebula.bright > 0.004) {
    v.frame.radius = Math.max(v.frame.radius, v.nebula.shellR * (1 + v.nebula.bipolar) * 1.12);
  }

  // 曝光：让恒星盘面落在目标屏幕亮度上（相当于相机对恒星测光）
  const I = s.visible ? s.intensity * s.flash : SCREEN;
  v.exposure = v.exposureFixed != null ? v.exposureFixed : clamp(s.screen / I, 0.02, 8);
  return v;
}

// 把"屏幕亮度"换算成场景辐亮度（除以曝光），并让星空随曝光做部分补偿
export function applyExposure(v) {
  const e = v.exposure;
  v.cloud.starLum /= e;
  v.cloud.key = v.cloud.key.map((x) => x / e);
  v.cloud.ambient /= e;
  v.cloud.ir /= e;
  v.nebula.bright /= e;
  v.shock.bright /= e;
  v.ejecta.intensity /= e;
  v.ns.glow /= e;
  v.bh.glow /= e;
  v.star.corona.strength /= e;
  v.star.prom.alpha /= e;
  v.star.wind.intensity /= e;
  v.star.rim /= e;
  v.star.pointGlow /= e;
  v.flashBright = (v.flash * v.flash * 5.0) / e;
  v.skyGain = Math.pow(e, -0.75);
  return v;
}
