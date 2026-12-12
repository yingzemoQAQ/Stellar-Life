// STELLAR — 恒星演化模型（科普级近似）
// ---------------------------------------------------------------------------
// 输入：恒星初始质量 M0（M☉，0.1–100），输出：一条完整演化轨迹 track。
// track.sample(s) 是纯函数：s∈[0,1] 为归一化时间轴位置 → 任意时刻的物理状态。
//
// 近似范围（详见 docs/SCIENCE.md）：
//  · 太阳金属丰度、无自转、无双星相互作用；
//  · 各阶段持续时间取自已发表模型的大致拟合，误差约 ±20–50%；
//  · 阶段边界（8 M☉、25 M☉）依赖金属丰度与转动，真实范围分别约 7–10 与 18–30 M☉；
//  · R、T、L 始终满足斯特藩–玻尔兹曼关系 L = R²(T/5772)⁴（云核阶段除外）。
import {
  T_SUN, AU_RSUN, PC_AU, R_SUN_KM, RS_KM_PER_MSUN, NS_RADIUS_KM,
  MASS_MIN, MASS_MAX, AGE_UNIVERSE_YR,
} from './constants.js';

export const clamp = (x, a, b) => Math.min(b, Math.max(a, x));
const lerp = (a, b, t) => a + (b - a) * t;
const smoothstep = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };

// 单调三次插值（Fritsch–Carlson PCHIP）：保持单调、不过冲
export function pchip(xs, ys) {
  const n = xs.length;
  if (n === 1) return () => ys[0];
  const h = new Array(n - 1), d = new Array(n - 1), m = new Array(n);
  for (let i = 0; i < n - 1; i++) { h[i] = xs[i + 1] - xs[i]; d[i] = (ys[i + 1] - ys[i]) / h[i]; }
  m[0] = d[0]; m[n - 1] = d[n - 2];
  for (let i = 1; i < n - 1; i++) {
    if (d[i - 1] * d[i] <= 0) m[i] = 0;
    else {
      const w1 = 2 * h[i] + h[i - 1], w2 = h[i] + 2 * h[i - 1];
      m[i] = (w1 + w2) / (w1 / d[i - 1] + w2 / d[i]);
    }
  }
  return (x) => {
    if (x <= xs[0]) return ys[0];
    if (x >= xs[n - 1]) return ys[n - 1];
    let i = 0;
    while (x > xs[i + 1]) i++;
    const t = (x - xs[i]) / h[i], t2 = t * t, t3 = t2 * t;
    return (2 * t3 - 3 * t2 + 1) * ys[i] + (t3 - 2 * t2 + t) * h[i] * m[i]
         + (-2 * t3 + 3 * t2) * ys[i + 1] + (t3 - t2) * h[i] * m[i + 1];
  };
}

function logCurve(table, col) {
  const f = pchip(table.map(r => Math.log(r[0])), table.map(r => Math.log(r[col])));
  return (x) => Math.exp(f(Math.log(x)));
}

// 斯特藩–玻尔兹曼关系（太阳单位）
export const lumFrom = (R, T) => R * R * Math.pow(T / T_SUN, 4);
export const teffFrom = (R, L) => T_SUN * Math.pow(L / (R * R), 0.25);
export const radFrom = (L, T) => Math.sqrt(L) * Math.pow(T_SUN / T, 2);

// ---------------------------------------------------------------------------
// 经验表（太阳金属丰度）
// ---------------------------------------------------------------------------
// 零龄主序：[M/M☉, R/R☉, L/L☉]，T 由 L=4πR²σT⁴ 导出
const ZAMS_TABLE = [
  [0.10, 0.121, 0.00088],
  [0.20, 0.234, 0.0055],
  [0.50, 0.480, 0.041],
  [0.70, 0.644, 0.168],
  [1.00, 1.000, 1.000],
  [1.50, 1.500, 5.0],
  [2.00, 1.800, 17.5],
  [3.00, 2.600, 105],
  [5.00, 3.700, 560],
  [7.00, 4.600, 2200],
  [10.0, 5.600, 6200],
  [15.0, 6.900, 20000],
  [20.0, 8.000, 48000],
  [30.0, 9.600, 130000],
  [50.0, 11.5, 330000],
  [100.0, 14.5, 900000],
];
// 主序寿命：[M/M☉, yr]，拟合自已发表的太阳金属丰度模型
const MS_LIFE_TABLE = [
  [0.10, 5.8e12], [0.20, 1.6e12], [0.30, 6.0e11], [0.50, 1.3e11], [0.70, 5.5e10], [0.80, 2.7e10],
  [1.00, 1.0e10], [1.50, 3.2e9], [2.00, 1.6e9], [3.00, 6.0e8], [5.00, 1.1e8], [7.00, 4.8e7],
  [10.0, 2.2e7], [15.0, 1.1e7], [20.0, 7.5e6], [30.0, 4.8e6], [50.0, 3.4e6], [100.0, 2.8e6],
];
// 主序末（TAMS）相对 ZAMS 的半径、光度放大因子
const TAMS_R = [
  [0.1, 1.02], [0.5, 1.08], [0.7, 1.20], [1.0, 1.45], [1.5, 1.55], [2.0, 1.62], [3.0, 1.70],
  [5.0, 1.75], [10, 1.80], [20, 2.00], [50, 2.20], [100, 2.30],
];
const TAMS_L = [
  [0.1, 1.00], [0.5, 1.05], [0.7, 1.25], [1.0, 1.70], [1.5, 1.90], [2.0, 2.00], [3.0, 2.10],
  [5.0, 2.20], [10, 2.40], [20, 2.50], [50, 2.50], [100, 2.40],
];
// 红超巨星光度：[M/M☉, L/L☉]
const RSG_L = [
  [8, 1.6e4], [10, 5.5e4], [15, 1.2e5], [20, 2.4e5], [25, 3.6e5], [30, 5.0e5], [50, 7.5e5], [100, 1.2e6],
];
// 典型自转周期：[M/M☉, 天]
const ROT_TABLE = [
  [0.1, 12], [0.5, 18], [1.0, 25], [2.0, 8], [5.0, 2.5], [10, 1.2], [20, 0.8], [50, 0.6], [100, 0.5],
];

const fZamsR = logCurve(ZAMS_TABLE, 1);
const fZamsL = logCurve(ZAMS_TABLE, 2);
const fMsLife = logCurve(MS_LIFE_TABLE, 1);
const fTamsR = logCurve(TAMS_R, 1);
const fTamsL = logCurve(TAMS_L, 1);
const fRsgL = logCurve(RSG_L, 1);
const fRot = logCurve(ROT_TABLE, 1);

export function zams(M) {
  const R = fZamsR(M), L = fZamsL(M);
  return { R, L, T: teffFrom(R, L) };
}
export const msLifetime = (M) => fMsLife(M);                       // yr
export const rotationPeriodDays = (M) => fRot(M);

/** 演化结局：wd-he 氦白矮星 / wd 碳氧白矮星 / ns 中子星 / bh 黑洞 */
export function fateOf(M0) {
  if (M0 < 0.5) return 'wd-he';
  if (M0 < 8) return 'wd';
  if (M0 < 25) return 'ns';
  return 'bh';
}

/** 初始–最终质量关系（Weidemann 2000 线性关系，>4 M☉ 平滑饱和到 ~1.05 M☉） */
export function finalWDMass(M0) {
  if (M0 < 0.5) return 0.95 * M0;
  const lin = 0.109 * M0 + 0.394;
  if (M0 <= 4) return lin;
  return 0.83 + 0.25 * (1 - Math.exp(-(M0 - 4) / 2.5));
}
/** 白矮星半径（Nauenberg 1972 近似），R☉ */
export function wdRadius(M) {
  const x = Math.pow(M / 1.44, 2 / 3);
  return 0.0112 * Math.sqrt(Math.max(1e-6, 1 / x - x));
}

const SPECTRAL = [
  ['O', 30000, 1e9], ['B', 10000, 30000], ['A', 7500, 10000], ['F', 6000, 7500],
  ['G', 5200, 6000], ['K', 3700, 5200], ['M', 2400, 3700],
];
export function spectralType(T) {
  for (const [c, lo, hi] of SPECTRAL) {
    if (T >= lo && T < hi) {
      const n = Math.min(9, Math.floor(10 * (Math.log(hi) - Math.log(T)) / (Math.log(hi) - Math.log(lo))));
      return `${c}${n}`;
    }
  }
  return T < 2400 ? 'L/T' : 'O';
}

export const PHASE_META = {
  cloud:     { name: '分子云',       nameEn: 'MOLECULAR CLOUD',   color: '#b98a6a' },
  protostar: { name: '原恒星',       nameEn: 'PROTOSTAR',         color: '#ff9a5c' },
  ms:        { name: '主序星',       nameEn: 'MAIN SEQUENCE',     color: '#ffe2b0' },
  giant:     { name: '红巨星',       nameEn: 'RED GIANT',         color: '#ff8a5a' },
  rsg:       { name: '红超巨星',     nameEn: 'RED SUPERGIANT',    color: '#ff6f4a' },
  wr:        { name: '沃尔夫–拉叶星', nameEn: 'WOLF–RAYET STAR',   color: '#8fc4ff' },
  pn:        { name: '行星状星云',   nameEn: 'PLANETARY NEBULA',  color: '#7fe0d0' },
  wd:        { name: '白矮星',       nameEn: 'WHITE DWARF',       color: '#cfe4ff' },
  sn:        { name: '超新星',       nameEn: 'SUPERNOVA',         color: '#ffffff' },
  ns:        { name: '中子星',       nameEn: 'NEUTRON STAR',      color: '#9fd8ff' },
  bh:        { name: '黑洞',         nameEn: 'BLACK HOLE',        color: '#ffb070' },
};

// ---------------------------------------------------------------------------
// 轨迹构建
// ---------------------------------------------------------------------------
const K = (p, a, R, T, M, extra) => ({ p, age: a, R, T, M, ...extra });

export function buildTrack(M0raw) {
  const M0 = clamp(Number.isFinite(+M0raw) ? +M0raw : 1, MASS_MIN, MASS_MAX);
  const Z = zams(M0);
  const tMS = msLifetime(M0);
  const fate = fateOf(M0);
  const phases = [];
  let age = 0;
  let remnantMassOut;
  const push = (def) => { phases.push(def); age = def.t1; };

  // ---- 1. 分子云与引力坍缩 -------------------------------------------------
  {
    const dur = M0 >= 8 ? 0.25e6 : 0.3e6;
    push({
      id: 'cloud', t0: age, t1: age + dur, weight: 1.0, ageOffset: 1,
      desc: '寒冷致密的分子云核在自身引力下坍缩。自由落体时间约数十万年，物质向中心汇聚，密度与温度不断升高。',
      knots: [
        K(0.00, age, 12000 * AU_RSUN, 10, 0.01 * M0, { L: 0 }),
        K(0.45, age + 0.40 * dur, 7000 * AU_RSUN, 11, 0.02 * M0, { L: 0 }),
        K(0.80, age + 0.85 * dur, 2500 * AU_RSUN, 16, 0.04 * M0, { L: 0.2 * M0 }),
        K(1.00, age + dur, 300 * AU_RSUN, 40, 0.12 * M0, { L: 2 * M0 }),
      ],
      substages: [
        { p: 0.00, name: '弥散分子云', nameEn: 'DIFFUSE CLOUD' },
        { p: 0.30, name: '致密核', nameEn: 'DENSE CORE' },
        { p: 0.65, name: '引力坍缩', nameEn: 'GRAVITATIONAL COLLAPSE' },
        { p: 0.92, name: '第一流体静力核', nameEn: 'FIRST HYDROSTATIC CORE' },
      ],
      remainingLabel: '距原恒星形成',
    });
  }

  // ---- 2. 原恒星 -----------------------------------------------------------
  const tPMS = 3e7 * Math.pow(M0, -1.6);
  const tAcc = Math.min(5e5 * Math.pow(M0, -0.3), 0.4 * tPMS);
  {
    const rBirth = 8.5 * Math.pow(M0, 0.6);
    const tBirth = clamp(3200 + 150 * Math.log2(M0), 2900, 4500);
    const tBase = Z.T * (0.72 + 0.21 * smoothstep(5200, 3400, Z.T));
    const t0 = age, t1 = age + tPMS;
    push({
      id: 'protostar', t0, t1, weight: 0.9, ageOffset: 1,
      desc: '被吸积物质加热而发光的原恒星。中心天体被气体尘埃包层和吸积盘包裹，两极喷出高速喷流；随后在赫氏收缩中缓慢收缩、升温。',
      knots: [
        K(0.00, t0, rBirth, tBirth, 0.12 * M0, { snap: true }),
        K(0.30, t0 + tAcc, 4.0 * Math.pow(M0, 0.6), tBirth + 250, 0.90 * M0),
        K(0.62, t0 + tAcc + 0.35 * (tPMS - tAcc), 1.5 * Z.R, tBase, 0.98 * M0),
        K(1.00, t1, Z.R, Z.T, M0),
      ],
      substages: [
        { p: 0.00, name: '吸积与物质下落', nameEn: 'ACCRETION · CLASS 0/I' },
        { p: 0.30, name: '赫氏收缩', nameEn: 'HAYASHI CONTRACTION' },
        { p: 0.62, name: '辐射收缩', nameEn: 'HENYEY TRACK' },
      ],
      remainingLabel: '距主序',
    });
  }

  // ---- 3. 主序星 -----------------------------------------------------------
  const mTams = M0 * (1 - 0.03 - 0.15 * smoothstep(2, 40, M0));
  const rTams = Z.R * fTamsR(M0);
  const lTams = Z.L * fTamsL(M0);
  const tTams = teffFrom(rTams, lTams);
  {
    const t0 = age, t1 = age + tMS;
    push({
      id: 'ms', t0, t1, weight: 1.45, ageOffset: 1,
      desc: '核心氢聚变为氦，释放的能量与引力平衡，恒星处于长期稳定状态。质量越大，光度越高，燃料消耗越快，寿命也越短。',
      knots: [
        K(0.00, t0, Z.R, Z.T, M0),
        K(1.00, t1, rTams, tTams, mTams),
      ],
      substages: [
        { p: 0.00, name: '零龄主序', nameEn: 'ZERO-AGE MAIN SEQUENCE' },
        { p: 0.08, name: '核心氢燃烧', nameEn: 'CORE HYDROGEN BURNING' },
        { p: 0.85, name: '主序末期', nameEn: 'TERMINAL-AGE MAIN SEQUENCE' },
      ],
      remainingLabel: '距主序结束',
    });
  }

  // ---- 4a. 红巨星（0.5 ≤ M0 < 8）------------------------------------------
  if (fate === 'wd') {
    const tSG = 1.3e9 * Math.pow(M0, -2.7);
    const tHB = 1e8 * Math.pow(M0, -1.2);
    const tAGB = 1.5e7 * Math.pow(M0, -0.6);
    const mWD = finalWDMass(M0);
    const rTip = 146 * Math.pow(M0, 0.9);
    const tTip = Math.min(3500, 3300 + 60 * (M0 - 1));
    const lClump = 50 * Math.pow(M0, 1.7);
    const tClump = 4700 + 450 * Math.max(0, M0 - 1.5);
    const rClump = radFrom(lClump, tClump);
    const lAGB = Math.min(1.2e5, 5500 * Math.pow(M0, 1.5));
    const tAGB_T = 3050;
    const rAGB = radFrom(lAGB, tAGB_T);
    const t0 = age, t1 = age + tSG + tHB + tAGB;
    const aTip = t0 + tSG, aHB = aTip + tHB, aAGB = aHB + tAGB;
    const flash = M0 < 2.2;
    push({
      id: 'giant', t0, t1, weight: 1.9, ageOffset: 1,
      desc: '核心氢耗尽后，恒星包层剧烈膨胀、表面冷却变红。氦燃烧开始后恒星短暂回落，随后沿渐近巨星支再次膨胀，并伴随强烈脉动和物质抛射。',
      knots: [
        K(0.00, t0, rTams, tTams, mTams),
        K(0.14, t0 + 0.5 * tSG, 1.5 * rTams, 0.88 * tTams, mTams),
        K(0.46, aTip, rTip, tTip, 0.985 * M0),
        K(0.48, aTip + 1e3, 0.9 * rTip, tTip * 1.02, 0.985 * M0),
        K(0.55, aTip + 0.12 * tHB, rClump, tClump, 0.975 * M0),
        K(0.70, aHB, 1.06 * rClump, tClump * 0.985, 0.975 * M0),
        K(0.93, aHB + 0.88 * tAGB, rAGB, tAGB_T, mWD + 0.35 * (0.975 * M0 - mWD)),
        K(1.00, aAGB, 1.06 * rAGB, tAGB_T - 80, mWD + 0.06 * (0.975 * M0 - mWD)),
      ],
      substages: [
        { p: 0.00, name: '亚巨星', nameEn: 'SUBGIANT' },
        { p: 0.14, name: '红巨星支', nameEn: 'RED GIANT BRANCH' },
        { p: 0.46, name: flash ? '氦闪' : '氦点火', nameEn: flash ? 'HELIUM FLASH' : 'HELIUM IGNITION' },
        { p: 0.48, name: M0 < 2.2 ? '红团簇' : '蓝环 · 氦燃烧', nameEn: M0 < 2.2 ? 'RED CLUMP' : 'BLUE LOOP · CORE He' },
        { p: 0.70, name: '渐近巨星支', nameEn: 'ASYMPTOTIC GIANT BRANCH' },
        { p: 0.93, name: '热脉冲与超星风', nameEn: 'THERMAL PULSES · SUPERWIND' },
      ],
      remainingLabel: '距行星状星云形成',
    });

    // ---- 5a. 行星状星云 ----------------------------------------------------
    const rWD = wdRadius(mWD);
    {
      const dur = 3e4;
      const t0 = age, t1 = age + dur;
      push({
        id: 'pn', t0, t1, weight: 1.15, ageOffset: 1,
        desc: '渐近巨星支末期的超星风将外包层抛向太空。裸露出的炽热核心发出强烈紫外辐射，电离并照亮膨胀的气壳，形成绚丽的行星状星云。',
        knots: [
          K(0.00, t0, 1.06 * rAGB, tAGB_T - 80, mWD + 0.06 * (0.975 * M0 - mWD)),
          K(0.18, t0 + 1e3, 12, 12000, mWD + 0.03 * (0.975 * M0 - mWD)),
          K(0.35, t0 + 4e3, 0.5, 60000, mWD + 0.005),
          K(0.55, t0 + 1e4, 0.10, 110000, mWD),
          K(1.00, t1, 1.6 * rWD, 70000, mWD),
        ],
        substages: [
          { p: 0.00, name: '包层抛射', nameEn: 'ENVELOPE EJECTION' },
          { p: 0.18, name: '后渐近巨星支', nameEn: 'POST-AGB' },
          { p: 0.35, name: '星云电离', nameEn: 'IONIZATION' },
          { p: 0.55, name: '星云膨胀', nameEn: 'NEBULA EXPANSION' },
          { p: 0.90, name: '星云弥散', nameEn: 'DISPERSAL' },
        ],
        remainingLabel: '距白矮星',
      });
    }

    // ---- 6a. 白矮星（碳氧）-------------------------------------------------
    push(wdPhase(age, mWD, 1.6 * rWD, 70000, { weight: 1.0, he: false }));
  }

  // ---- 4b/4c. 大质量恒星 ---------------------------------------------------
  if (fate === 'ns' || fate === 'bh') {
    const tPost = 0.1 * tMS;    const lRsg = fRsgL(M0);
    const tRsg = M0 < 15 ? 3700 : M0 < 25 ? 3600 : 3500;
    const rRsg = radFrom(lRsg, tRsg);
    const mPreSN = M0 >= 30 ? clamp(6 + 0.18 * M0, 8, 25) : mTams * 0.8;
    const hasWR = M0 >= 30;
    const shortRSG = hasWR && M0 < 60;
    let rPre, tPre, mPre;
    {
      const dur = shortRSG ? 0.25 * tPost : hasWR ? 0 : tPost;
      const t0 = age, t1 = age + dur;
      if (dur > 0) {
        const knots = shortRSG ? [
          K(0.00, t0, rTams, tTams, mTams),
          K(0.50, t0 + 0.3 * dur, rRsg, tRsg, mTams * 0.97),
          K(1.00, t1, 1.10 * rRsg, tRsg - 60, mTams * 0.9),
        ] : [
          K(0.00, t0, rTams, tTams, mTams),
          K(0.10, t0 + 0.02 * dur, rRsg, tRsg, mTams * 0.97),
          K(0.90, t0 + 0.9 * dur, 1.12 * rRsg, tRsg - 60, mTams * 0.85),
          K(1.00, t1, 1.16 * rRsg, tRsg - 90, mPreSN),
        ];
        rPre = knots[knots.length - 1].R; tPre = knots[knots.length - 1].T; mPre = knots[knots.length - 1].M;
        push({
          id: 'rsg', t0, t1, weight: shortRSG ? 0.55 : 1.5, ageOffset: 1,
          desc: '大质量恒星离开主序后迅速膨胀为红超巨星，半径可达太阳的数百至上千倍。核心依次点燃氦、碳、氖、氧、硅，形成洋葱状壳层结构。',
          knots,
          substages: shortRSG ? [
            { p: 0.00, name: '赫氏空隙', nameEn: 'HERTZSPRUNG GAP' },
            { p: 0.50, name: '红超巨星', nameEn: 'RED SUPERGIANT' },
          ] : [
            { p: 0.00, name: '赫氏空隙', nameEn: 'HERTZSPRUNG GAP' },
            { p: 0.10, name: '红超巨星', nameEn: 'RED SUPERGIANT' },
            { p: 0.88, name: '壳层燃烧', nameEn: 'SHELL BURNING · ONION SKIN' },
            { p: 0.97, name: '核心坍缩前夕', nameEn: 'PRE-COLLAPSE' },
          ],
          remainingLabel: hasWR ? '距沃尔夫–拉叶星' : '距超新星爆发',
        });
      } else {
        rPre = rTams; tPre = tTams; mPre = mTams;
      }
    }

    if (hasWR) {
      const dur = shortRSG ? 0.75 * tPost : tPost;
      const t0 = age, t1 = age + dur;
      const rWR = 3.2 + 0.03 * M0;
      const tWR = Math.min(80000, 55000 + 300 * (M0 - 30));
      const mStart = shortRSG ? mTams * 0.9 : mTams;
      const k = [
        K(0.00, t0, rPre, tPre, mStart),
        K(0.25, t0 + 0.2 * dur, rWR, tWR, mPreSN + 0.4 * (mStart - mPreSN)),
        K(0.90, t0 + 0.9 * dur, 0.9 * rWR, tWR + 4000, mPreSN * 1.03),
        K(1.00, t1, 0.85 * rWR, tWR + 6000, mPreSN),
      ];
      rPre = k[3].R; tPre = k[3].T; mPre = mPreSN;
      push({
        id: 'wr', t0, t1, weight: 1.05, ageOffset: 1,
        desc: '极强的恒星风吹散了氢包层，暴露出炽热的氦、碳、氧核心。沃尔夫–拉叶星表面温度可达数万至十万度，并以极高速率损失质量。',
        knots: k,
        substages: [
          { p: 0.00, name: '剥离氢包层', nameEn: 'ENVELOPE STRIPPING' },
          { p: 0.25, name: '氮序沃尔夫–拉叶星', nameEn: 'WN SEQUENCE' },
          { p: 0.55, name: '碳序沃尔夫–拉叶星', nameEn: 'WC SEQUENCE' },
          { p: 0.97, name: '核心坍缩前夕', nameEn: 'PRE-COLLAPSE' },
        ],
        remainingLabel: '距超新星爆发',
      });
    }

    // ---- 5b. 超新星 --------------------------------------------------------
    const remnantMass = fate === 'ns' ? 1.4 : 0.75 * mPreSN;
    remnantMassOut = remnantMass;
    const isBH = fate === 'bh';
    {
      const dur = 3e4;
      const t0 = age, t1 = age + dur;
      const D = 86400, Y = 3.15576e7;
      const rRem = isBH ? RS_KM_PER_MSUN * remnantMass / R_SUN_KM : NS_RADIUS_KM / R_SUN_KM;
      const remKnots = isBH ? [
        K(0.60, t0 + 2, rRem, 0, remnantMass, { L: 1500 * Math.pow(1 + 2, -5 / 3), snap: true }),
        K(0.75, t0 + 300, rRem, 0, remnantMass, { L: 1500 * Math.pow(1 + 300, -5 / 3) }),
        K(1.00, t1, rRem, 0, remnantMass, { L: 1500 * Math.pow(1 + dur, -5 / 3) }),
      ] : [
        K(0.60, t0 + 2, rRem, 5e6, remnantMass, { snap: true }),
        K(0.75, t0 + 300, rRem, 3e6, remnantMass),
        K(1.00, t1, rRem, 1e6, remnantMass),
      ];
      push({
        id: 'sn', t0, t1, weight: 1.5, ageOffset: 1,
        desc: isBH
          ? '核心质量超过中子星所能承受的极限，在不到一秒内坍缩为黑洞。激波冲破恒星表面，抛射物以每秒上万公里的速度飞散，留下一个黑洞。'
          : '铁核无法继续聚变，在不到一秒内坍缩。激波冲破恒星表面，抛射物以每秒上万公里的速度飞散，释放约 10⁵¹ 尔格的能量，核心留下中子星。',
        knots: [
          K(0.00, t0, rPre, tPre, mPre),
          K(0.07, t0 + 0.5 / Y, rPre, tPre, mPre),
          K(0.09, t0 + 10 / Y, rPre, tPre, mPre),
          K(0.11, t0 + 7200 / Y, 1.5 * rPre, 1e5, mPre),
          K(0.30, t0 + 20 * D / Y, 3.0 * rPre, 1.5e4, mPre),
          K(0.45, t0 + 110 * D / Y, 5.0 * rPre, 6000, mPre),
          K(0.58, t0 + 1.5, 8.0 * rPre, 4000, mPre),
          ...remKnots,
        ],
        substages: [
          { p: 0.00, name: '核心坍缩', nameEn: 'CORE COLLAPSE' },
          { p: 0.07, name: '激波突破', nameEn: 'SHOCK BREAKOUT' },
          { p: 0.11, name: '光球膨胀 · 平台期', nameEn: 'PLATEAU · PHOTOSPHERE' },
          { p: 0.45, name: '星云期', nameEn: 'NEBULAR PHASE' },
          { p: 0.60, name: '超新星遗迹', nameEn: 'SUPERNOVA REMNANT' },
        ],
        remainingLabel: '距遗迹阶段结束',
      });
    }

    // ---- 6b. 中子星 / 黑洞 --------------------------------------------------
    if (!isBH) {
      const t0 = age, t1 = age + 3e8;
      push({
        id: 'ns', t0, t1, weight: 1.6, ageOffset: 1,
        desc: '一颗直径约 20 公里的致密中子星，初始自转周期仅数十毫秒。强磁场驱动两束辐射随自转扫过空间，像灯塔一样产生脉冲；随后自转减慢、逐渐冷却。',
        knots: [
          K(0.00, t0, NS_RADIUS_KM / R_SUN_KM, 1e6, 1.4),
          K(0.30, t0 + 1e6, NS_RADIUS_KM / R_SUN_KM, 3e5, 1.4),
          K(0.62, t0 + 1e7, NS_RADIUS_KM / R_SUN_KM, 1.2e5, 1.4),
          K(1.00, t1, NS_RADIUS_KM / R_SUN_KM, 4e4, 1.4),
        ],
        substages: [
          { p: 0.00, name: '脉冲星', nameEn: 'PULSAR' },
          { p: 0.45, name: '自转减慢', nameEn: 'SPIN-DOWN' },
          { p: 0.70, name: '冷却', nameEn: 'COOLING' },
        ],
        remainingLabel: '距脉冲星熄灭',
      });
    } else {
      const t0 = age, t1 = age + 1e9;
      const rRem = RS_KM_PER_MSUN * remnantMass / R_SUN_KM;
      const accL = (dt) => 1500 * Math.pow(1 + dt, -5 / 3);
      push({
        id: 'bh', t0, t1, weight: 1.75, ageOffset: 1,
        desc: '恒星的遗骸是一个黑洞：引力强到连光也无法逃逸。回落物质形成炽热的吸积盘并逐渐耗尽；黑洞本身不发光，只能通过它对背景星光造成的引力透镜效应被“看见”。',
        knots: [
          K(0.00, t0, rRem, 0, remnantMass, { L: accL(3e4) }),
          K(0.20, t0 + 3e5, rRem, 0, remnantMass, { L: accL(3e5) }),
          K(0.50, t0 + 1e7, rRem, 0, remnantMass, { L: accL(1e7) }),
          K(1.00, t1, rRem, 0, remnantMass, { L: accL(1e9) }),
        ],
        substages: [
          { p: 0.00, name: '回落吸积盘', nameEn: 'FALLBACK DISK' },
          { p: 0.45, name: '吸积衰减', nameEn: 'ACCRETION DECAY' },
          { p: 0.75, name: '孤立黑洞', nameEn: 'ISOLATED BLACK HOLE' },
        ],
        remainingLabel: '距吸积盘消失',
      });
    }
  }

  // ---- 4d. 极低质量：主序后直接成为氦白矮星 --------------------------------
  if (fate === 'wd-he') {
    const mWD = finalWDMass(M0);
    const rWD = wdRadius(mWD);
    push(wdPhase(age, mWD, 1.6 * rWD, 60000, { weight: 1.0, he: true, from: { R: rTams, T: tTams, M: mTams } }));
  }

  return finalize(M0, phases, { Z, tMS, fate, remnantMass: remnantMassOut });
}

function wdPhase(age0, mWD, r0, t0Temp, { weight, he, from }) {
  const rWD = wdRadius(mWD);
  const L1 = lumFrom(r0, t0Temp);
  const coolL = (tau) => L1 * Math.pow(1 + tau / 3.1e6, -1.4);    // Mestel 冷却 ~ t^(-7/5)
  const dur = 1e10;
  const t0 = age0, t1 = age0 + dur;
  let knots;
  if (he) {
    const c = 1e9;
    knots = [
      K(0.00, t0, from.R, from.T, from.M),
      K(0.06, t0 + c, r0, t0Temp, mWD),
      K(0.22, t0 + 2 * c, rWD, teffFrom(rWD, coolL(1e7)), mWD),
      K(0.48, t0 + 3 * c, rWD, teffFrom(rWD, coolL(1e8)), mWD),
      K(0.74, t0 + 6 * c, rWD, teffFrom(rWD, coolL(1e9)), mWD),
      K(1.00, t1, rWD, teffFrom(rWD, coolL(1e10)), mWD),
    ];
  } else {
    knots = [
      K(0.00, t0, r0, t0Temp, mWD),
      K(0.03, t0 + 1e5, rWD, teffFrom(rWD, coolL(1e5)), mWD),
      K(0.22, t0 + 1e7, rWD, teffFrom(rWD, coolL(1e7)), mWD),
      K(0.48, t0 + 1e8, rWD, teffFrom(rWD, coolL(1e8)), mWD),
      K(0.74, t0 + 1e9, rWD, teffFrom(rWD, coolL(1e9)), mWD),
      K(1.00, t1, rWD, teffFrom(rWD, coolL(1e10)), mWD),
    ];
  }
  return {
    id: 'wd', t0, t1, weight, ageOffset: 1,
    desc: he
      ? '质量太小的恒星无法点燃氦。氢耗尽后整颗星直接收缩为氦白矮星，不再经历红巨星阶段，仅靠残余热量缓慢冷却。'
      : '电子简并压支撑的致密残骸，质量约为太阳的一半而大小仅与地球相当。它不再发生核聚变，只靠残余热量在数百亿年中缓慢冷却、变暗、变红。',
    knots,
    substages: he ? [
      { p: 0.00, name: '收缩为氦白矮星', nameEn: 'CONTRACTION' },
      { p: 0.06, name: '热白矮星', nameEn: 'HOT WHITE DWARF' },
      { p: 0.40, name: '冷却', nameEn: 'COOLING' },
      { p: 0.74, name: '冷白矮星', nameEn: 'COLD WHITE DWARF' },
    ] : [
      { p: 0.00, name: '热白矮星', nameEn: 'HOT WHITE DWARF' },
      { p: 0.22, name: '冷却', nameEn: 'COOLING' },
      { p: 0.74, name: '冷白矮星', nameEn: 'COLD WHITE DWARF' },
    ],
    remainingLabel: '本阶段剩余',
  };
}

// ---------------------------------------------------------------------------
// 归一化时间轴 + 插值器
// ---------------------------------------------------------------------------
function finalize(M0, phases, { Z, tMS, fate, remnantMass: remIn }) {
  const totalW = phases.reduce((a, p) => a + p.weight, 0);
  let acc = 0;
  phases.forEach((ph, i) => {
    ph.index = i;
    ph.s0 = acc / totalW;
    acc += ph.weight;
    ph.s1 = acc / totalW;
    ph.duration = ph.t1 - ph.t0;
    ph.meta = PHASE_META[ph.id];
    ph.name = ph.meta.name; ph.nameEn = ph.meta.nameEn;
    // 年龄映射：log(age - t0 + offset) 的 PCHIP
    const off = ph.ageOffset ?? 1;
    ph.ageAt = pchip(ph.knots.map(k => k.p), ph.knots.map(k => Math.log(k.age - ph.t0 + off)));
  });
  phases[phases.length - 1].s1 = 1;

  // 全局节点 → 分组（snap 处不连续；阶段边界处同一物理状态，只保留一个节点）
  const groups = [];
  let cur = null;
  for (const ph of phases) {
    for (const k of ph.knots) {
      const s = ph.s0 + k.p * (ph.s1 - ph.s0);
      if (!cur || k.snap) {
        cur = { xs: [], logR: [], logT: [], logM: [], logL: [], explicitL: true };
        groups.push(cur);
      } else if (s <= cur.xs[cur.xs.length - 1] + 1e-9) {
        cur.xs.pop(); cur.logR.pop(); cur.logT.pop(); cur.logM.pop();
        if (cur.logL.length > cur.xs.length) cur.logL.pop();
        cur.explicitL = true;
      }
      cur.xs.push(s);
      cur.logR.push(Math.log(k.R));
      cur.logT.push(Math.log(Math.max(k.T, 1)));
      cur.logM.push(Math.log(k.M));
      if (k.L === undefined) cur.explicitL = false; else cur.logL.push(Math.log(Math.max(k.L, 1e-30)));
    }
  }
  for (const g of groups) {
    g.fR = pchip(g.xs, g.logR);
    g.fT = pchip(g.xs, g.logT);
    g.fM = pchip(g.xs, g.logM);
    if (g.explicitL) g.fL = pchip(g.xs, g.logL);
    g.s0 = g.xs[0]; g.s1 = g.xs[g.xs.length - 1];
  }

  const tZams = phases.find(p => p.id === 'ms').t0;
  const endAge = phases[phases.length - 1].t1;
  const remnantMass = remIn ?? finalWDMass(M0);
  const fateNames = {
    'wd-he': ['氦白矮星', 'HELIUM WHITE DWARF'],
    wd: ['碳氧白矮星', 'C–O WHITE DWARF'],
    ns: ['中子星', 'NEUTRON STAR'],
    bh: ['黑洞', 'BLACK HOLE'],
  };

  const track = {
    M0, Z, tMS, fate, phases, endAge, tZams,
    remnantMass,
    remnantRadiusKm: fate === 'ns' ? NS_RADIUS_KM : fate === 'bh' ? RS_KM_PER_MSUN * remnantMass : wdRadius(remnantMass) * R_SUN_KM,
    fateName: fateNames[fate][0], fateNameEn: fateNames[fate][1],
    spectral: spectralType(Z.T),
    beyondUniverse: tZams > AGE_UNIVERSE_YR,
    totalWeight: totalW,
  };

  track.sample = (s) => sampleTrack(track, groups, s);
  track.hrPath = (n = 720) => hrPath(track, n);
  track.phaseAt = (s) => phaseAt(track, s);
  return track;
}

function phaseAt(track, s) {
  s = Number.isFinite(s) ? clamp(s, 0, 1) : 0;
  const ph = track.phases;
  for (let i = 0; i < ph.length; i++) if (s < ph[i].s1 || i === ph.length - 1) return ph[i];
  return ph[ph.length - 1];
}

function sampleTrack(track, groups, sIn) {
  const s = Number.isFinite(sIn) ? clamp(sIn, 0, 1) : 0;
  const ph = phaseAt(track, s);
  const p = clamp((s - ph.s0) / (ph.s1 - ph.s0), 0, 1);
  const off = ph.ageOffset ?? 1;
  const age = ph.t0 + Math.exp(ph.ageAt(p)) - off;

  let g = groups[groups.length - 1], gi = groups.length - 1;
  for (let i = 0; i < groups.length; i++) {
    if (s < groups[i].s1 || i === groups.length - 1) { g = groups[i]; gi = i; break; }
  }
  const R = Math.exp(g.fR(s));
  let T = Math.exp(g.fT(s));
  const M = Math.exp(g.fM(s));
  let L, explicitL = false;
  if (g.explicitL) { L = Math.exp(g.fL(s)); explicitL = true; }
  else L = lumFrom(R, T);
  if (ph.id === 'bh') { T = 0; explicitL = true; }

  let si = 0;
  for (let i = 0; i < ph.substages.length; i++) if (p >= ph.substages[i].p) si = i;
  const sub = ph.substages[si];

  const st = {
    s, age, phase: ph, phaseIndex: ph.index, p, substage: sub, substageIndex: si, group: gi,
    M, R, T, L, explicitL,
    logT: T > 0 ? Math.log10(T) : NaN,
    logL: L > 0 ? Math.log10(L) : NaN,
    remaining: { toNext: Math.max(0, ph.t1 - age), toEnd: Math.max(0, track.endAge - age), label: ph.remainingLabel },
    extras: [],
  };
  st.extras = phaseExtras(track, st);
  return st;
}

function hrPath(track, n) {
  const pts = [];
  let prev = null;
  for (let i = 0; i <= n; i++) {
    const s = i / n;
    const st = track.sample(s);
    const ok = st.T >= 1000 && st.L > 0;
    pts.push({
      s, ok, logT: ok ? st.logT : NaN, logL: ok ? st.logL : NaN,
      phase: st.phaseIndex, group: st.group,
      // 不连续处（云核→原恒星、超新星→致密残骸）在图上断开
      snap: !!prev && prev.ok && ok && (st.group !== prev.group ||
        Math.abs(prev.logT - st.logT) > 0.45 || Math.abs(prev.logL - st.logL) > 2.0),
    });
    prev = pts[pts.length - 1];
  }
  return pts;
}

// 各阶段的附加物理量
function phaseExtras(track, st) {
  const { phase: ph, p, M, R } = st;
  const M0 = track.M0;
  const ex = [];
  const add = (key, label, labelEn, value, unit, digits = 2) => ex.push({ key, label, labelEn, value, unit, digits });
  switch (ph.id) {
    case 'cloud': {
      add('coreR', '云核半径', 'CORE RADIUS', R / AU_RSUN, 'AU', 0);
      const n = 1e4 * Math.pow(12000 * AU_RSUN / R, 1.5);
      add('dens', '数密度', 'NUMBER DENSITY', n, 'cm⁻³', 1);
      break;
    }
    case 'protostar': {
      const acc = p < 0.3 ? (0.78 * M0) / (5e5 * Math.pow(M0, -0.3)) : 0;
      add('mdot', '吸积率', 'ACCRETION RATE', acc, 'M☉/yr', 1);
      add('disk', '吸积盘', 'DISK', p < 0.75 ? 1 : 0, '', 0);
      break;
    }
    case 'ms': {
      const burned = clamp((st.age - ph.t0) / ph.duration, 0, 1);
      add('fuel', '核心氢剩余', 'CORE H REMAINING', (1 - burned) * 100, '%', 0);
      add('rot', '自转周期', 'ROTATION PERIOD', rotationPeriodDays(M0), '天', 1);
      break;
    }
    case 'giant': {
      let mdot = 0;
      if (p >= 0.93) mdot = 1e-4 * smoothstep(0.93, 1.0, p);
      else if (p >= 0.70) mdot = 1e-7 * Math.pow(10, 2.5 * smoothstep(0.70, 0.93, p));
      else if (p >= 0.14) mdot = 2e-8 * smoothstep(0.14, 0.46, p);
      add('mdot', '质量损失率', 'MASS-LOSS RATE', mdot, 'M☉/yr', 1);
      if (p >= 0.70) add('puls', '脉动周期', 'PULSATION PERIOD', 120 * Math.pow(M0, -0.6) * (0.6 + 0.8 * smoothstep(0.7, 0.93, p)), '天', 0);
      break;
    }
    case 'pn': {
      const dt = st.age - ph.t0;
      add('nebR', '星云半径', 'NEBULA RADIUS', (25 * dt) / PC_AU, 'pc', 3);
      add('vexp', '膨胀速度', 'EXPANSION SPEED', 25, 'km/s', 0);
      break;
    }
    case 'wd': {
      const tau = Math.max(0, st.age - ph.t0);
      add('cool', '冷却年龄', 'COOLING AGE', tau, 'yr', 2);
      add('dens', '平均密度', 'MEAN DENSITY', (M * 1.98847e30) / (4 / 3 * Math.PI * Math.pow(R * 6.957e8, 3)) / 1000, 'kg/cm³', 1);
      break;
    }
    case 'rsg': {
      add('mdot', '质量损失率', 'MASS-LOSS RATE', 2e-6 * smoothstep(0.05, 0.5, p), 'M☉/yr', 1);
      break;
    }
    case 'wr': {
      add('mdot', '质量损失率', 'MASS-LOSS RATE', 1e-5, 'M☉/yr', 1);
      add('env', '氢包层', 'H ENVELOPE', Math.max(0, 1 - p / 0.15), '', 2);
      break;
    }
    case 'sn': {
      const dt = Math.max(0, st.age - ph.t0);
      // 自由膨胀（~10⁴ km/s）→ 塞多夫–泰勒阶段（R ∝ t^0.4），过渡约在 150 yr
      const rFree = 0.010227 * dt;
      const rST = 8.4 * Math.pow(dt / 1e4, 0.4);
      const v = dt < 150 ? 10000 : 3913 * Math.pow(dt / 150, -0.6);
      add('shockV', '激波速度', 'SHOCK SPEED', v, 'km/s', 0);
      add('shockR', '激波半径', 'SHOCK RADIUS', Math.min(rFree, rST), 'pc', 3);
      add('energy', '爆发能量', 'EXPLOSION ENERGY', 1, '×10⁵¹ erg', 0);
      break;
    }
    case 'ns': {
      const dt = Math.max(0, st.age - track.phases[track.phases.length - 1].t0 + 3e4);
      const P = 0.03 * Math.sqrt(1 + (2 * dt) / 1.3e3);
      add('spin', '自转周期', 'SPIN PERIOD', P * 1000, 'ms', 2);
      add('B', '磁场强度', 'MAGNETIC FIELD', 3.4e12, 'G', 1);
      add('age', '特征年龄', 'CHARACTERISTIC AGE', dt / 2, 'yr', 2);
      break;
    }
    case 'bh': {
      const dt = Math.max(0, st.age - ph.t0 + 3e4);
      add('rs', '事件视界半径', 'EVENT HORIZON', RS_KM_PER_MSUN * M, 'km', 1);
      add('mdot', '吸积率', 'ACCRETION RATE', 1e-6 * Math.pow(1 + dt, -5 / 3), 'M☉/yr', 1);
      break;
    }
  }
  return ex;
}
