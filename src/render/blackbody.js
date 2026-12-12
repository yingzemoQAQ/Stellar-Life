// 黑体色表：普朗克谱 × CIE 1931 色匹配函数（Wyman, Sloan & Shirley 2013 的多高斯拟合）
// → 线性 sRGB，最大分量归一化。用于恒星表面、日冕、吸积盘与 UI 强调色。
import * as THREE from 'three';

const T_MIN = 1000;
const T_MAX = 40000;
const N = 256;

function gauss(l, mu, s1, s2) {
  const s = l < mu ? s1 : s2;
  const t = (l - mu) / s;
  return Math.exp(-0.5 * t * t);
}
function cmf(l) {
  const x = 1.056 * gauss(l, 599.8, 37.9, 31.0) + 0.362 * gauss(l, 442.0, 16.0, 26.7) - 0.065 * gauss(l, 501.1, 20.4, 26.2);
  const y = 0.821 * gauss(l, 568.8, 46.9, 40.5) + 0.286 * gauss(l, 530.9, 16.3, 31.1);
  const z = 1.217 * gauss(l, 437.0, 11.8, 36.0) + 0.681 * gauss(l, 459.0, 26.0, 13.8);
  return [x, y, z];
}

// 线性 sRGB（未归一化的 XYZ→sRGB，D65）
function xyzToLinearRGB(X, Y, Z) {
  return [
    3.2406 * X - 1.5372 * Y - 0.4986 * Z,
    -0.9689 * X + 1.8758 * Y + 0.0415 * Z,
    0.0557 * X - 0.2040 * Y + 1.0570 * Z,
  ];
}

const table = new Float32Array(N * 3);

function compute() {
  const H = 6.62607015e-34, C = 2.99792458e8, KB = 1.380649e-23;
  for (let i = 0; i < N; i++) {
    const T = T_MIN * Math.pow(T_MAX / T_MIN, i / (N - 1));
    let X = 0, Y = 0, Z = 0;
    for (let l = 380; l <= 780; l += 5) {
      const lm = l * 1e-9;
      const B = Math.pow(lm, -5) / (Math.exp((H * C) / (lm * KB * T)) - 1);
      const [x, y, z] = cmf(l);
      X += B * x; Y += B * y; Z += B * z;
    }
    let [r, g, b] = xyzToLinearRGB(X, Y, Z);
    r = Math.max(r, 0); g = Math.max(g, 0); b = Math.max(b, 0);
    const m = Math.max(r, g, b, 1e-12);
    table[i * 3] = r / m; table[i * 3 + 1] = g / m; table[i * 3 + 2] = b / m;
  }
}
compute();

/** 线性 sRGB（最大分量为 1） */
export function blackbodyLinear(T) {
  const u = (Math.log(Math.min(Math.max(T, T_MIN), T_MAX) / T_MIN) / Math.log(T_MAX / T_MIN)) * (N - 1);
  const i = Math.min(N - 2, Math.floor(u));
  const f = u - i;
  return [
    table[i * 3] + (table[i * 3 + 3] - table[i * 3]) * f,
    table[i * 3 + 1] + (table[i * 3 + 4] - table[i * 3 + 1]) * f,
    table[i * 3 + 2] + (table[i * 3 + 5] - table[i * 3 + 2]) * f,
  ];
}

const toSrgb = (c) => (c <= 0.0031308 ? 12.92 * c : 1.055 * Math.pow(c, 1 / 2.4) - 0.055);

/** CSS 颜色（sRGB 编码），用于界面强调色 */
export function blackbodyCSS(T, sat = 1, gain = 1) {
  const [r, g, b] = blackbodyLinear(T);
  const l = 0.2126 * r + 0.7152 * g + 0.0722 * b;
  const adj = (c) => Math.min(1, Math.max(0, toSrgb(Math.min(1, (l + (c - l) * sat) * gain))));
  const h = (x) => Math.round(adj(x) * 255).toString(16).padStart(2, '0');
  return `#${h(r)}${h(g)}${h(b)}`;
}

export function createBlackbodyTexture() {
  const data = new Uint16Array(N * 4);
  for (let i = 0; i < N; i++) {
    data[i * 4] = THREE.DataUtils.toHalfFloat(table[i * 3]);
    data[i * 4 + 1] = THREE.DataUtils.toHalfFloat(table[i * 3 + 1]);
    data[i * 4 + 2] = THREE.DataUtils.toHalfFloat(table[i * 3 + 2]);
    data[i * 4 + 3] = THREE.DataUtils.toHalfFloat(1);
  }
  const tex = new THREE.DataTexture(data, N, 1, THREE.RGBAFormat, THREE.HalfFloatType);
  tex.minFilter = THREE.LinearFilter;
  tex.magFilter = THREE.LinearFilter;
  tex.wrapS = THREE.ClampToEdgeWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  tex.generateMipmaps = false;
  tex.needsUpdate = true;
  return tex;
}
