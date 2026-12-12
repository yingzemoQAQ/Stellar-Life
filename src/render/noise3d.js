// 可平铺 3D 噪声纹理（RGBA8, 64³）：
//   R = Perlin fBm（基频 4，4 个倍频程）      —— 大尺度结构
//   G = Worley F1（6 格/周期，反相）          —— 团块
//   B = Perlin fBm（基频 8，3 个倍频程）      —— 中尺度结构
//   A = Perlin fBm（基频 16，2 个倍频程）     —— 细节
import * as THREE from 'three';
import { mulberry32 } from '../core/math.js';

function fade(t) { return t * t * t * (t * (t * 6 - 15) + 10); }

function makePerlin(seed) {
  const rnd = mulberry32(seed);
  const p = new Uint8Array(256);
  for (let i = 0; i < 256; i++) p[i] = i;
  for (let i = 255; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1));
    const t = p[i]; p[i] = p[j]; p[j] = t;
  }
  const perm = new Uint8Array(512);
  for (let i = 0; i < 512; i++) perm[i] = p[i & 255];
  const G = 16;
  const gx = new Float32Array(G), gy = new Float32Array(G), gz = new Float32Array(G);
  for (let i = 0; i < G; i++) {
    const z = rnd() * 2 - 1;
    const a = rnd() * Math.PI * 2;
    const r = Math.sqrt(1 - z * z);
    gx[i] = r * Math.cos(a); gy[i] = r * Math.sin(a); gz[i] = z;
  }
  const grad = (h, x, y, z) => { const k = h & 15; return gx[k] * x + gy[k] * y + gz[k] * z; };
  // 周期性：period 为整数格数
  return function noise(x, y, z, period) {
    const X = Math.floor(x), Y = Math.floor(y), Z = Math.floor(z);
    const fx = x - X, fy = y - Y, fz = z - Z;
    const u = fade(fx), v = fade(fy), w = fade(fz);
    const x0 = ((X % period) + period) % period, x1 = (x0 + 1) % period;
    const y0 = ((Y % period) + period) % period, y1 = (y0 + 1) % period;
    const z0 = ((Z % period) + period) % period, z1 = (z0 + 1) % period;
    const a = perm[perm[perm[x0] + y0] + z0], b = perm[perm[perm[x1] + y0] + z0];
    const c = perm[perm[perm[x0] + y1] + z0], d = perm[perm[perm[x1] + y1] + z0];
    const e = perm[perm[perm[x0] + y0] + z1], f = perm[perm[perm[x1] + y0] + z1];
    const g = perm[perm[perm[x0] + y1] + z1], h = perm[perm[perm[x1] + y1] + z1];
    const n000 = grad(a, fx, fy, fz), n100 = grad(b, fx - 1, fy, fz);
    const n010 = grad(c, fx, fy - 1, fz), n110 = grad(d, fx - 1, fy - 1, fz);
    const n001 = grad(e, fx, fy, fz - 1), n101 = grad(f, fx - 1, fy, fz - 1);
    const n011 = grad(g, fx, fy - 1, fz - 1), n111 = grad(h, fx - 1, fy - 1, fz - 1);
    const nx00 = n000 + u * (n100 - n000), nx10 = n010 + u * (n110 - n010);
    const nx01 = n001 + u * (n101 - n001), nx11 = n011 + u * (n111 - n011);
    const nxy0 = nx00 + v * (nx10 - nx00), nxy1 = nx01 + v * (nx11 - nx01);
    return nxy0 + w * (nxy1 - nxy0);
  };
}

function makeWorley(seed, cells) {
  const rnd = mulberry32(seed);
  const px = new Float32Array(cells * cells * cells);
  const py = new Float32Array(cells * cells * cells);
  const pz = new Float32Array(cells * cells * cells);
  for (let i = 0; i < px.length; i++) { px[i] = rnd(); py[i] = rnd(); pz[i] = rnd(); }
  // 返回 [F1, F2]（格单位）
  const out = [0, 0];
  return function worley(x, y, z) {
    const X = Math.floor(x), Y = Math.floor(y), Z = Math.floor(z);
    let d1 = 9, d2 = 9;
    for (let k = -1; k <= 1; k++) {
      const cz = (((Z + k) % cells) + cells) % cells;
      for (let j = -1; j <= 1; j++) {
        const cy = (((Y + j) % cells) + cells) % cells;
        for (let i = -1; i <= 1; i++) {
          const cx = (((X + i) % cells) + cells) % cells;
          const idx = (cz * cells + cy) * cells + cx;
          const dx = X + i + px[idx] - x, dy = Y + j + py[idx] - y, dz = Z + k + pz[idx] - z;
          const d = dx * dx + dy * dy + dz * dz;
          if (d < d1) { d2 = d1; d1 = d; } else if (d < d2) { d2 = d; }
        }
      }
    }
    out[0] = Math.sqrt(d1); out[1] = Math.sqrt(d2);
    return out;
  };
}

export function createNoise3DTexture(size = 64) {
  const N = size;
  const data = new Uint8Array(N * N * N * 4);
  const pA = makePerlin(1337), pB = makePerlin(4242), pC = makePerlin(9001);
  const wor = makeWorley(777, 6);
  // fBm 归一化范围（按采样统计后缩放到 0..1）
  const tmp = { r: new Float32Array(N * N * N), b: new Float32Array(N * N * N), a: new Float32Array(N * N * N), g: new Float32Array(N * N * N) };
  let idx = 0;
  for (let z = 0; z < N; z++) {
    for (let y = 0; y < N; y++) {
      for (let x = 0; x < N; x++) {
        const u = x / N, v = y / N, w = z / N;
        let r = 0, amp = 0.5, per = 4;
        for (let o = 0; o < 4; o++) { r += amp * pA(u * per, v * per, w * per, per); amp *= 0.5; per *= 2; }
        let b = 0; amp = 0.5; per = 8;
        for (let o = 0; o < 3; o++) { b += amp * pB(u * per, v * per, w * per, per); amp *= 0.5; per *= 2; }
        let a = 0; amp = 0.5; per = 16;
        for (let o = 0; o < 2; o++) { a += amp * pC(u * per, v * per, w * per, per); amp *= 0.5; per *= 2; }
        const wf = wor(u * 6, v * 6, w * 6);
        tmp.r[idx] = r; tmp.b[idx] = b; tmp.a[idx] = a; tmp.g[idx] = 1 - Math.min(1, wf[0] / 0.95);
        idx++;
      }
    }
  }
  const norm = (arr) => {
    let lo = Infinity, hi = -Infinity;
    for (let i = 0; i < arr.length; i++) { if (arr[i] < lo) lo = arr[i]; if (arr[i] > hi) hi = arr[i]; }
    const k = 1 / (hi - lo);
    for (let i = 0; i < arr.length; i++) arr[i] = (arr[i] - lo) * k;
  };
  norm(tmp.r); norm(tmp.b); norm(tmp.a); norm(tmp.g);
  for (let i = 0; i < N * N * N; i++) {
    data[i * 4] = Math.round(tmp.r[i] * 255);
    data[i * 4 + 1] = Math.round(tmp.g[i] * 255);
    data[i * 4 + 2] = Math.round(tmp.b[i] * 255);
    data[i * 4 + 3] = Math.round(tmp.a[i] * 255);
  }
  const tex = new THREE.Data3DTexture(data, N, N, N);
  tex.format = THREE.RGBAFormat;
  tex.type = THREE.UnsignedByteType;
  tex.minFilter = THREE.LinearMipmapLinearFilter;
  tex.magFilter = THREE.LinearFilter;
  tex.wrapS = tex.wrapT = tex.wrapR = THREE.RepeatWrapping;
  tex.generateMipmaps = true;
  tex.unpackAlignment = 1;
  tex.needsUpdate = true;
  return tex;
}
