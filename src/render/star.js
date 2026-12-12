// 恒星本体：光球（对流米粒组织、黑子、谱斑、临边昏暗）、日冕、日珥、恒星风
import * as THREE from 'three';
import { PRECISION, HASH, NOISE3, WORLEY, BLACKBODY } from './glsl.js';
import { makeMaterial } from './pipeline.js';
import { mulberry32, TAU, smoothstep, easeOutCubic, clamp } from '../core/math.js';

const SURFACE_VERT = /* glsl */ `
precision highp float;
in vec3 position;
in vec3 normal;
uniform mat4 modelMatrix;
uniform mat4 viewMatrix;
uniform mat4 projectionMatrix;
out vec3 vObj;
out vec3 vWorld;
out vec3 vN;
void main() {
  vObj = position;
  vec4 w = modelMatrix * vec4(position, 1.0);
  vWorld = w.xyz;
  vN = normalize(mat3(modelMatrix) * normal);
  gl_Position = projectionMatrix * viewMatrix * w;
}
`;

const SURFACE_FRAG = /* glsl */ `
${PRECISION}
${HASH}
${NOISE3}
${WORLEY}
${BLACKBODY}
uniform vec3 cameraPosition;
uniform float uTime;
uniform float uPhase;
uniform float uTemp;
uniform float uIntensity;
uniform float uCell;
uniform float uConv;
uniform float uBoil;
uniform float uSpot;
uniform float uSpotDark;
uniform float uPlage;
uniform float uLimb;
uniform float uRim;
uniform float uEdge;
uniform float uGrav;
uniform float uFlash;
uniform float uSmooth;
uniform float uTurb;
uniform float uSoft;
uniform float uTint;
uniform float uFade;
in vec3 vObj;
in vec3 vWorld;
in vec3 vN;
out vec4 outColor;

vec3 rotY(vec3 p, float a) { float c = cos(a), s = sin(a); return vec3(c * p.x + s * p.z, p.y, -s * p.x + c * p.z); }

void main() {
  vec3 n = normalize(vObj);
  vec3 N = normalize(vN);
  vec3 V = normalize(cameraPosition - vWorld);
  float mu = clamp(dot(N, V), 0.0, 1.0);
  float lat = n.y;
  // 较差自转：高纬转动略慢
  vec3 p = rotY(n, uPhase * (1.0 - 0.22 * lat * lat));
  float px = length(fwidth(vObj));

  // 域扭曲，让结构更有机
  float wt = uTime * 0.015;
  vec3 w = vec3(snoise(p * 2.1 + vec3(0.0, wt, 0.0)),
                snoise(p * 2.1 + vec3(17.3, 0.0, -wt)),
                snoise(p * 2.1 + vec3(31.7, wt * 0.7, 0.0)));
  vec3 q = p + (0.045 + 0.10 * uTurb) * w;

  // ---- 对流：大尺度斑块 / 米粒 / 细米粒（按像素足迹淡出细节）----
  float f0 = uCell * 0.45, f1 = uCell, f2 = uCell * 2.6;
  float lod1 = 1.0 - smoothstep(0.22, 0.85, px * f1);
  float lod2 = 1.0 - smoothstep(0.22, 0.85, px * f2);
  float tb0 = fbm3(q * f0 * 1.25 + vec3(0.0, uTime * uBoil * 0.10, 0.0));
  float blotch = smoothstep(-0.40, 0.50, tb0);
  vec2 w0 = worley3(q * f0 + 11.0, uTime * uBoil * 0.45);
  float c0 = smoothstep(0.0, 0.36, w0.y - w0.x);
  float gran = (mix(c0, blotch, uSoft) - 0.60) * 0.52;
#if STAR_DETAIL >= 1
  vec2 w1 = worley3(q * f1, uTime * uBoil);
  float c1 = smoothstep(0.0, 0.36, w1.y - w1.x);
  gran += lod1 * (c1 - 0.62) * 0.60 * (1.0 - 0.45 * uSoft);
  float tb = fbm3(q * f1 * 1.7 + vec3(0.0, uTime * uBoil * 0.3, 0.0));
  gran += tb * 0.26 * lod1;
#endif
#if STAR_DETAIL >= 2
  vec2 w2 = worley3(q * f2 + 5.3, uTime * uBoil * 1.7);
  float c2 = smoothstep(0.0, 0.36, w2.y - w2.x);
  gran += lod1 * lod2 * (c2 - 0.62) * 0.30;
#endif
  float mott = snoise(q * f0 * 1.3 + vec3(0.0, uTime * uBoil * 0.12, 0.0));
  gran += 0.26 * mott * (1.0 - 0.5 * lod1);

  float dT = uConv * gran * (1.0 - uSmooth);
  float ls = snoise(q * 1.3 + vec3(0.0, uTime * 0.008, 5.0)) * 0.6 + snoise(q * 3.1 + 9.0) * 0.4;
  dT += 0.03 * ls * (1.0 - uSmooth);

  // ---- 磁活动：黑子（本影 / 半影）、谱斑、临边光斑、耀斑 ----
  float act = snoise(q * 2.7 + 40.0) * 0.72 + snoise(q * 5.9 + 9.0) * 0.28;
  float al = abs(lat);
  float belt = smoothstep(0.03, 0.20, al) * (1.0 - smoothstep(0.40, 0.68, al));
  float on = step(0.001, uSpot);
  float thr = mix(0.86, 0.16, uSpot);
  float umbra = smoothstep(thr, thr + 0.06, act) * belt * on;
  float penum = smoothstep(thr - 0.10, thr + 0.005, act) * belt * on;
  float plage = smoothstep(thr - 0.34, thr - 0.03, act) * belt * (1.0 - penum) * on;
  float penTex = 0.5 + 0.5 * snoise(q * f1 * 1.2 + 3.0);
  float fac = pow(1.0 - mu, 1.4) * smoothstep(-0.1, 0.7, snoise(q * 8.0 + 3.0)) * uSpot;
  float fl = smoothstep(0.50, 0.95, snoise(q * 4.5 + vec3(0.0, uTime * 0.3, 0.0))) * smoothstep(thr - 0.30, thr, act) * belt * uSpot;
  dT += -umbra * 0.32 * uSpotDark - penum * 0.12 * uSpotDark * penTex + plage * uPlage * 0.09 + fac * 0.07 + fl * uPlage * 0.30;

  float T = uTemp * (1.0 + dT);
  // 重力昏暗（快速自转星：赤道更暗）
  T *= pow(max(1.0 - uGrav * (1.0 - lat * lat), 0.15), 0.25);
  // 临边昏暗（T⁴ 律 → 临边同时变暗变红）
  float ld = 1.0 - uLimb * (1.0 - mu);
  float Tl = T * pow(ld, 0.25);
  float tr = T / uTemp;
  vec3 col = bb(Tl * uTint) * (tr * tr * tr * tr) * ld;

  // 色球网络与边缘辉光
  float net = pow(1.0 - clamp(w0.x * 1.25, 0.0, 1.0), 3.0);
  col += bb(uTemp * uTint) * uRim * (pow(1.0 - mu, 5.0) * (0.5 + 1.2 * net) + 0.10 * net * (1.0 - uSmooth));

  col *= uIntensity * uFlash;
  // uEdge > 0：临边透明（冷星 / 恒星风的模糊边缘）；uEdge < 0：由中心向外变透明（膨胀壳层）
  float alpha = 1.0;
  if (uEdge > 0.0) alpha = smoothstep(0.0, uEdge, mu);
  else if (uEdge < 0.0) alpha = mix(1.0, pow(1.0 - mu, 0.85), min(-uEdge, 1.0));
  alpha *= uFade;
  outColor = vec4(col * alpha, alpha);
}
`;

const CORONA_VERT = /* glsl */ `
precision highp float;
in vec3 position;
uniform mat4 modelMatrix;
uniform mat4 viewMatrix;
uniform mat4 projectionMatrix;
uniform float uExtent;
out vec2 vLocal;
void main() {
  vLocal = position.xy;
  vec4 c = viewMatrix * modelMatrix * vec4(0.0, 0.0, 0.0, 1.0);
  c.xy += position.xy * uExtent;
  gl_Position = projectionMatrix * c;
}
`;

const GLOW_VERT = /* glsl */ `
precision highp float;
in vec3 position;
uniform mat4 modelMatrix;
uniform mat4 viewMatrix;
uniform mat4 projectionMatrix;
uniform float uSize;
out vec2 vLocal;
void main() {
  vLocal = position.xy;
  vec4 c = viewMatrix * modelMatrix * vec4(0.0, 0.0, 0.0, 1.0);
  c.xy += position.xy * uSize;
  gl_Position = projectionMatrix * c;
}
`;

const GLOW_FRAG = /* glsl */ `
${PRECISION}
${BLACKBODY}
uniform float uCore;
uniform float uStrength;
uniform float uTemp;
in vec2 vLocal;
out vec4 outColor;
void main() {
  float d = length(vLocal);
  if (d > 1.0) discard;
  float x = d / max(uCore, 1e-3);
  float core = exp(-x * x * 1.8);
  float halo = 0.06 * pow(1.0 - d, 2.5);
  outColor = vec4(bb(uTemp) * (core + halo) * uStrength, 1.0);
}
`;

const CORONA_FRAG = /* glsl */ `
${PRECISION}
${BLACKBODY}
uniform sampler3D uNoise;
uniform float uStrength;
uniform float uExtent;
uniform float uRadius;
uniform float uStreamer;
uniform float uRimC;
uniform float uTime;
uniform float uTemp;
uniform float uHot;
uniform float uTint;
uniform vec2 uPole;
in vec2 vLocal;
out vec4 outColor;
void main() {
  float b = length(vLocal) * uExtent;
  if (b < 0.985 * uRadius) discard;
  float r = max(b / uRadius, 1.0);
  vec2 dir = normalize(vLocal + 1e-5);
  float th = atan(dot(dir, vec2(-uPole.y, uPole.x)), dot(dir, uPole));
  float ct = cos(th);
  // 噪声纹理的基频是 4~8 周期/单位，坐标半径取 0.2~0.4 才能得到 10 条左右柔和的冕流
  float n = texture(uNoise, vec3(dir * 0.40, r * 0.05 - uTime * 0.004)).r;
  float n2 = texture(uNoise, vec3(dir * 0.22, r * 0.08 + uTime * 0.006)).b;
  float n3 = texture(uNoise, vec3(dir * 0.90, r * 0.12 - uTime * 0.010)).b;
  float st = smoothstep(0.25, 0.80, n2);
  float fine = pow(1.0 - abs(2.0 * n3 - 1.0), 2.0);
  float streamer = 1.0 + uStreamer * (0.6 * pow(abs(ct), 3.0) * (0.5 + 1.0 * n) + 0.9 * (st - 0.5) + 0.22 * (fine - 0.4));
  float core = pow(r, -5.0);
  float halo = 0.016 * pow(r, -1.9);
  float fade = 1.0 - smoothstep(0.55, 1.0, b / uExtent);
  vec3 c0 = bb(uTemp * uTint);
  vec3 cHot = bb(uTemp * uTint * uHot);
  vec3 col = mix(cHot, c0, smoothstep(1.0, 1.7, r)) * (core * streamer + halo) * fade * uStrength;
  col += cHot * uRimC * exp(-(r - 1.0) * 26.0);
  outColor = vec4(col, 1.0);
}
`;

const PROM_VERT = /* glsl */ `
precision highp float;
in vec3 aDir;
in vec3 aOff;
in vec3 aNormal;
in vec2 aU;
uniform mat4 modelMatrix;
uniform mat4 viewMatrix;
uniform mat4 projectionMatrix;
uniform float uGrow;
uniform float uLean;
uniform vec3 uLeanDir;
out float vU;
out vec3 vN;
out vec3 vW;
void main() {
  vec3 pos = aDir * (1.0 + aU.y * uGrow) + aOff * (0.6 + 0.4 * uGrow) + uLeanDir * aU.y * uLean;
  vec4 w = modelMatrix * vec4(pos, 1.0);
  vW = w.xyz;
  vN = normalize(mat3(modelMatrix) * aNormal);
  vU = aU.x;
  gl_Position = projectionMatrix * viewMatrix * w;
}
`;

const PROM_FRAG = /* glsl */ `
${PRECISION}
${BLACKBODY}
uniform sampler3D uNoise;
uniform vec3 cameraPosition;
uniform float uTime;
uniform float uAlpha;
uniform float uTemp;
uniform float uSeed;
in float vU;
in vec3 vN;
in vec3 vW;
out vec4 outColor;
void main() {
  vec3 V = normalize(cameraPosition - vW);
  float f = abs(dot(normalize(vN), V));
  float prof = pow(f, 1.6);
  float flow = 0.6 + 0.4 * sin(vU * 26.0 - uTime * 2.2 + uSeed * 40.0) * sin(vU * 9.0 + uSeed * 11.0);
  float knots = texture(uNoise, vec3(vU * 3.0 - uTime * 0.08, uSeed * 7.0, 0.3)).r;
  float ends = smoothstep(0.0, 0.08, vU) * smoothstep(1.0, 0.92, vU);
  vec3 col = bb(uTemp) * (0.3 + 1.5 * knots) * flow;
  outColor = vec4(col * prof * ends * uAlpha, 1.0);
}
`;

const WIND_VERT = /* glsl */ `
precision highp float;
in vec4 aSeed;
uniform mat4 modelMatrix;
uniform mat4 viewMatrix;
uniform mat4 projectionMatrix;
uniform float uTime;
uniform float uSpeed;
uniform float uRange;
uniform float uSize;
uniform float uDensity;
uniform float uPixelScale;
uniform float uTurb;
out float vAlpha;
out float vSeed;
void main() {
  vec3 dir = normalize(aSeed.xyz);
  float life = fract(uTime * uSpeed * (0.6 + 0.8 * aSeed.w) + aSeed.w * 7.0);
  float r = 1.03 + uRange * pow(life, 0.85);
  vec3 t1 = normalize(cross(dir, vec3(0.0, 1.0, 0.01)));
  vec3 t2 = cross(dir, t1);
  float ph = aSeed.w * 60.0 + uTime * 0.6;
  vec3 wob = (t1 * sin(ph + life * 6.0) + t2 * cos(ph * 1.3 + life * 5.0)) * uTurb * life;
  vec3 pos = dir * r + wob;
  vec4 mv = viewMatrix * modelMatrix * vec4(pos, 1.0);
  gl_Position = projectionMatrix * mv;
  gl_PointSize = clamp(uSize * (0.5 + aSeed.w) * uPixelScale / max(-mv.z, 0.01), 1.0, 24.0);
  float rank = fract(aSeed.w * 91.7);
  float vis = smoothstep(rank - 0.05, rank + 0.05, uDensity);
  vAlpha = vis * smoothstep(0.0, 0.08, life) * pow(1.0 - life, 1.6) / (r * r);
  vSeed = aSeed.w;
}
`;

const WIND_FRAG = /* glsl */ `
${PRECISION}
uniform vec3 uColor;
uniform float uIntensity;
in float vAlpha;
in float vSeed;
out vec4 outColor;
void main() {
  vec2 c = gl_PointCoord - 0.5;
  float d = dot(c, c) * 4.0;
  float a = exp(-d * 4.5) * (1.0 - smoothstep(0.7, 1.0, d));
  outColor = vec4(uColor * (uIntensity * a * vAlpha * (0.6 + 0.8 * vSeed)), 1.0);
}
`;

const JET_VERT = /* glsl */ `
precision highp float;
in vec3 position;
in vec3 normal;
in float aT;
uniform mat4 modelMatrix;
uniform mat4 viewMatrix;
uniform mat4 projectionMatrix;
out vec3 vN;
out vec3 vW;
out float vT;
out vec3 vO;
void main() {
  vec4 w = modelMatrix * vec4(position, 1.0);
  vW = w.xyz;
  vN = normalize(mat3(modelMatrix) * normal);
  vT = aT;
  vO = position;
  gl_Position = projectionMatrix * viewMatrix * w;
}
`;

const JET_FRAG = /* glsl */ `
${PRECISION}
uniform sampler3D uNoise;
uniform vec3 cameraPosition;
uniform float uTime;
uniform float uIntensity;
in vec3 vN;
in vec3 vW;
in float vT;
in vec3 vO;
out vec4 outColor;
void main() {
  vec3 V = normalize(cameraPosition - vW);
  float f = abs(dot(normalize(vN), V));
  float prof = pow(clamp(f, 0.0, 1.0), 2.2);
  float fall = smoothstep(0.0, 0.06, vT) * pow(max(1.0 - vT, 0.0), 1.5);
  float ang = atan(vO.x, vO.z);
  float knot = texture(uNoise, vec3(cos(ang) * 0.30, sin(ang) * 0.30, vT * 1.6 - uTime * 0.9)).r;
  float fine = texture(uNoise, vec3(cos(ang) * 0.9, sin(ang) * 0.9, vT * 4.0 - uTime * 2.2)).b;
  vec3 col = mix(vec3(1.0, 0.50, 0.36), vec3(0.62, 0.56, 1.0), smoothstep(0.10, 0.7, vT));
  outColor = vec4(col * (prof * fall * (0.10 + 1.2 * knot * knot + 0.35 * fine) * uIntensity), 1.0);
}
`;

function buildJetGeometry() {
  const seg = 28, rows = 18;
  const pos = [], nor = [], tt = [], idx = [];
  for (const sign of [1, -1]) {
    const base = pos.length / 3;
    for (let i = 0; i <= rows; i++) {
      const t = i / rows;
      const y = sign * (1.05 + 6.0 * t);
      const rad = 0.085 + 0.52 * Math.pow(t, 1.05);
      for (let j = 0; j <= seg; j++) {
        const a = (j / seg) * TAU;
        pos.push(Math.cos(a) * rad, y, Math.sin(a) * rad);
        nor.push(Math.cos(a), 0, Math.sin(a));
        tt.push(t);
      }
    }
    for (let i = 0; i < rows; i++) {
      for (let j = 0; j < seg; j++) {
        const a = base + i * (seg + 1) + j, b = a + 1, c = a + (seg + 1), d = c + 1;
        idx.push(a, c, b, b, c, d);
      }
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(pos), 3));
  g.setAttribute('normal', new THREE.BufferAttribute(new Float32Array(nor), 3));
  g.setAttribute('aT', new THREE.BufferAttribute(new Float32Array(tt), 1));
  g.setIndex(idx);
  return g;
}

const ADDITIVE = {
  transparent: true,
  blending: THREE.CustomBlending,
  blendEquation: THREE.AddEquation,
  blendSrc: THREE.OneFactor,
  blendDst: THREE.OneFactor,
  depthWrite: false,
};

function buildProminenceGeometry(rnd, height) {
  const segs = 40, sides = 7;
  // 中心方向与切向
  const lat = (0.08 + 0.5 * rnd()) * (rnd() < 0.5 ? -1 : 1);
  const lon = rnd() * TAU;
  const c = new THREE.Vector3(Math.cos(lat) * Math.cos(lon), Math.sin(lat), Math.cos(lat) * Math.sin(lon));
  const t = new THREE.Vector3(rnd() - 0.5, rnd() - 0.5, rnd() - 0.5).cross(c).normalize();
  const half = 0.09 + 0.16 * rnd();
  const A = c.clone().addScaledVector(t, -half).normalize();
  const B = c.clone().addScaledVector(t, half).normalize();
  const omega = A.angleTo(B);
  const sinO = Math.sin(omega);
  const thick = 0.012 + 0.016 * rnd();
  const n = segs + 1;
  const aDir = new Float32Array(n * sides * 3), aOff = new Float32Array(n * sides * 3);
  const aNormal = new Float32Array(n * sides * 3), aU = new Float32Array(n * sides * 2);
  const P = new THREE.Vector3(), T = new THREE.Vector3(), N1 = new THREE.Vector3(), N2 = new THREE.Vector3();
  const center = (u, out) => {
    const a = Math.sin((1 - u) * omega) / sinO, b = Math.sin(u * omega) / sinO;
    return out.set(A.x * a + B.x * b, A.y * a + B.y * b, A.z * a + B.z * b).normalize();
  };
  const lift = (u) => Math.pow(Math.sin(Math.PI * u), 0.85) * height;
  for (let i = 0; i < n; i++) {
    const u = i / segs;
    center(u, P);
    center(Math.min(1, u + 0.01), T).sub(center(Math.max(0, u - 0.01), N1)).normalize();
    N1.crossVectors(T, P).normalize();
    N2.crossVectors(T, N1).normalize();
    const rho = thick * (0.3 + 0.7 * Math.sin(Math.PI * u));
    for (let j = 0; j < sides; j++) {
      const ph = (j / sides) * TAU;
      const nx = Math.cos(ph) * N1.x + Math.sin(ph) * N2.x;
      const ny = Math.cos(ph) * N1.y + Math.sin(ph) * N2.y;
      const nz = Math.cos(ph) * N1.z + Math.sin(ph) * N2.z;
      const k = (i * sides + j) * 3;
      aDir[k] = P.x; aDir[k + 1] = P.y; aDir[k + 2] = P.z;
      aOff[k] = nx * rho; aOff[k + 1] = ny * rho; aOff[k + 2] = nz * rho;
      aNormal[k] = nx; aNormal[k + 1] = ny; aNormal[k + 2] = nz;
      aU[(i * sides + j) * 2] = u;
      aU[(i * sides + j) * 2 + 1] = lift(u);
    }
  }
  const idx = [];
  for (let i = 0; i < segs; i++) {
    for (let j = 0; j < sides; j++) {
      const a = i * sides + j, b = i * sides + ((j + 1) % sides);
      const c2 = (i + 1) * sides + j, d = (i + 1) * sides + ((j + 1) % sides);
      idx.push(a, c2, b, b, c2, d);
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('aDir', new THREE.BufferAttribute(aDir, 3));
  g.setAttribute('aOff', new THREE.BufferAttribute(aOff, 3));
  g.setAttribute('aNormal', new THREE.BufferAttribute(aNormal, 3));
  g.setAttribute('aU', new THREE.BufferAttribute(aU, 2));
  g.setIndex(idx);
  return { geometry: g, leanDir: t.clone().cross(c).normalize() };
}

export class Star {
  constructor({ bbTex, noiseTex, particles = 1 }) {
    this.group = new THREE.Group();
    this.rnd = mulberry32(20240607);
    const u = (v) => ({ value: v });

    this.surfaceU = {
      uBB: u(bbTex),
      uTime: u(0), uPhase: u(0), uTemp: u(5772), uIntensity: u(1), uCell: u(22), uConv: u(0.09),
      uBoil: u(0.5), uSpot: u(0.3), uSpotDark: u(1), uPlage: u(1), uLimb: u(0.6), uRim: u(0.3),
      uEdge: u(0), uGrav: u(0), uFlash: u(1), uSmooth: u(0), uTurb: u(0), uSoft: u(0.2), uTint: u(0.92), uFade: u(1),
    };
    this.mesh = new THREE.Mesh(
      new THREE.SphereGeometry(1, 160, 112),
      makeMaterial({
        vertex: SURFACE_VERT, fragment: SURFACE_FRAG, uniforms: this.surfaceU,
        defines: { STAR_DETAIL: 1 },
        transparent: true,
        blending: THREE.CustomBlending, blendEquation: THREE.AddEquation,
        blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor,
        depthWrite: true, depthTest: true,
      }),
    );
    this.mesh.renderOrder = 0;
    this.mesh.frustumCulled = false;
    this.group.add(this.mesh);

    // 日冕（面向相机的解析辉光）
    this.coronaU = {
      uBB: u(bbTex), uNoise: u(noiseTex), uStrength: u(0.3), uExtent: u(4.5), uRadius: u(1), uStreamer: u(0.6),
      uRimC: u(0.4), uTime: u(0), uTemp: u(5772), uHot: u(1.22), uTint: u(0.92), uPole: u(new THREE.Vector2(0, 1)),
    };
    this.corona = new THREE.Mesh(
      new THREE.PlaneGeometry(2, 2),
      makeMaterial({ vertex: CORONA_VERT, fragment: CORONA_FRAG, uniforms: this.coronaU, ...ADDITIVE, depthTest: false }),
    );
    this.corona.renderOrder = 3;
    this.corona.frustumCulled = false;
    this.group.add(this.corona);

    // 点状辉光：恒星在屏幕上只剩几个像素时（白矮星、行星状星云中心星）仍清晰可见
    this.glowU = { uBB: u(bbTex), uSize: u(1), uCore: u(0.2), uStrength: u(0), uTemp: u(5772) };
    this.glow = new THREE.Mesh(
      new THREE.PlaneGeometry(2, 2),
      makeMaterial({ vertex: GLOW_VERT, fragment: GLOW_FRAG, uniforms: this.glowU, ...ADDITIVE, depthTest: false }),
    );
    this.glow.renderOrder = 3;
    this.glow.frustumCulled = false;
    this.glow.visible = false;
    this.group.add(this.glow);

    // 日珥池
    this.promGroup = new THREE.Group();
    this.group.add(this.promGroup);
    this.proms = [];
    const PROM_COUNT = 12;
    for (let i = 0; i < PROM_COUNT; i++) {
      const rnd = mulberry32(1000 + i * 77);
      const { geometry, leanDir } = buildProminenceGeometry(rnd, 0.10 + 0.26 * rnd());
      const uniforms = {
        uBB: u(bbTex), uNoise: u(noiseTex), uTime: u(0), uAlpha: u(0), uTemp: u(9000),
        uSeed: u(rnd()), uGrow: u(0), uLean: u(0), uLeanDir: u(leanDir),
      };
      const mesh = new THREE.Mesh(geometry, makeMaterial({ vertex: PROM_VERT, fragment: PROM_FRAG, uniforms, ...ADDITIVE, depthTest: true }));
      mesh.renderOrder = 2;
      mesh.frustumCulled = false;
      mesh.visible = false;
      this.promGroup.add(mesh);
      this.proms.push({ mesh, uniforms, alive: false, age: 0, life: 10, wait: rnd() * 6, erupt: false, maxH: 1 });
    }

    // 双极喷流（原恒星阶段）
    this.jetU = { uNoise: u(noiseTex), uTime: u(0), uIntensity: u(0) };
    this.jets = new THREE.Mesh(
      buildJetGeometry(),
      makeMaterial({ vertex: JET_VERT, fragment: JET_FRAG, uniforms: this.jetU, ...ADDITIVE, side: THREE.DoubleSide, depthTest: true }),
    );
    this.jets.renderOrder = 3;
    this.jets.frustumCulled = false;
    this.jets.visible = false;
    this.group.add(this.jets);

    // 恒星风粒子
    const N = Math.round(9000 * particles);
    const seeds = new Float32Array(N * 4);
    const pr = mulberry32(555);
    for (let i = 0; i < N; i++) {
      const z = pr() * 2 - 1, a = pr() * TAU, r = Math.sqrt(1 - z * z);
      seeds[i * 4] = r * Math.cos(a); seeds[i * 4 + 1] = z; seeds[i * 4 + 2] = r * Math.sin(a); seeds[i * 4 + 3] = pr();
    }
    const wg = new THREE.BufferGeometry();
    wg.setAttribute('position', new THREE.BufferAttribute(new Float32Array(N * 3), 3));
    wg.setAttribute('aSeed', new THREE.BufferAttribute(seeds, 4));
    this.windU = {
      uTime: u(0), uSpeed: u(0.2), uRange: u(3), uSize: u(0.05), uDensity: u(0.2), uPixelScale: u(1000),
      uTurb: u(0.05), uColor: u(new THREE.Vector3(1, 1, 1)), uIntensity: u(0.5),
    };
    this.wind = new THREE.Points(wg, makeMaterial({ vertex: WIND_VERT, fragment: WIND_FRAG, uniforms: this.windU, ...ADDITIVE, depthTest: true }));
    this.wind.renderOrder = 4;
    this.wind.frustumCulled = false;
    this.group.add(this.wind);

    this.phase = 0;
    this.pulse = 0;
    this._pole = new THREE.Vector3();
  }

  setDetail(level) {
    if (this.mesh.material.defines.STAR_DETAIL !== level) {
      this.mesh.material.defines.STAR_DETAIL = level;
      this.mesh.material.needsUpdate = true;
    }
  }

  /**
   * @param v 视觉参数（见 render/visual.js）
   * @param camera 用于日冕极向投影
   * @param pixelScale 屏幕高度 / (2·tan(fov/2))
   */
  update(dt, time, v, camera, pixelScale) {
    const su = this.surfaceU;
    const g = this.group;
    g.visible = v.visible;
    if (!v.visible) return;
    this.phase += dt * v.rotSpeed;
    const pulse = v.pulsAmp > 0 ? 1 + v.pulsAmp * Math.sin(time * v.pulsRate) : 1;
    const R = v.radius * pulse;
    g.scale.set(R, R * (1 - v.oblate), R);
    su.uTime.value = time;
    su.uPhase.value = this.phase;
    su.uTemp.value = v.temp;
    su.uIntensity.value = v.intensity;
    su.uCell.value = v.cell;
    su.uConv.value = v.conv;
    su.uBoil.value = v.boil;
    su.uSpot.value = v.spot;
    su.uSpotDark.value = v.spotDark;
    su.uPlage.value = v.plage;
    su.uLimb.value = v.limb;
    su.uRim.value = v.rim;
    su.uEdge.value = v.edge;
    su.uGrav.value = v.grav;
    su.uFlash.value = v.flash;
    su.uSmooth.value = v.smooth;
    su.uTurb.value = v.turb;
    su.uSoft.value = v.soft;
    su.uFade.value = v.fade;

    // 日冕
    const cu = this.coronaU;
    cu.uStrength.value = v.corona.strength;
    cu.uExtent.value = v.corona.extent * R;
    cu.uRadius.value = R;
    cu.uStreamer.value = v.corona.streamer;
    cu.uRimC.value = v.corona.rim;
    cu.uTime.value = time;
    cu.uTemp.value = v.temp;
    cu.uHot.value = v.corona.hot;
    cu.uTint.value = v.tint;
    this.corona.visible = v.corona.strength > 0.001;
    // 把自转轴投影到屏幕平面
    this._pole.set(0, 1, 0).applyMatrix4(camera.matrixWorldInverse);
    const pl = Math.hypot(this._pole.x, this._pole.y);
    if (pl > 1e-4) cu.uPole.value.set(this._pole.x / pl, this._pole.y / pl); else cu.uPole.value.set(0, 1);

    const px = camera.position.length() / Math.max(pixelScale, 1);
    const rpx = R / px;
    const gk = smoothstep(6.0, 2.0, rpx) * Math.min(v.pointGlow || 0, 400);
    this.glow.visible = gk > 0.002;
    if (this.glow.visible) {
      const size = Math.max(R * 3.0, 9.0 * px);
      this.glowU.uSize.value = size;
      this.glowU.uCore.value = Math.min(Math.max(R / size, 0.16), 0.5);
      this.glowU.uStrength.value = gk;
      this.glowU.uTemp.value = v.temp;
    }

    this.jets.visible = v.jet > 0.002;
    this.jetU.uTime.value = time;
    this.jetU.uIntensity.value = v.jet * 0.55;

    // 日珥
    const act = v.prom.activity;
    const target = Math.round(act * this.proms.length);
    let alive = 0;
    for (const p of this.proms) if (p.alive) alive++;
    for (const p of this.proms) {
      if (!p.alive) {
        p.wait -= dt;
        if (p.wait <= 0 && alive < target) {
          p.alive = true; p.age = 0; p.life = 7 + this.rnd() * 12;
          p.erupt = this.rnd() < 0.22 * act;
          p.maxH = (0.5 + 0.5 * this.rnd()) * (0.6 + 0.9 * act);
          p.mesh.rotation.y = this.rnd() * TAU;
          p.mesh.rotation.x = (this.rnd() - 0.5) * 0.9;
          p.mesh.visible = true;
          alive++;
        } else {
          p.mesh.visible = false;
        }
        continue;
      }
      p.age += dt;
      const k = p.age / p.life;
      if (k >= 1) { p.alive = false; p.wait = 0.5 + this.rnd() * 5; p.mesh.visible = false; continue; }
      const grow = easeOutCubic(Math.min(1, k / 0.22)) * (1 - smoothstep(0.72, 1, k)) * p.maxH;
      p.uniforms.uGrow.value = grow * v.prom.height;
      p.uniforms.uLean.value = p.erupt ? k * k * 3.2 : 0;
      p.uniforms.uAlpha.value = v.prom.alpha * smoothstep(0, 0.08, k) * (1 - smoothstep(0.8, 1, k));
      p.uniforms.uTime.value = time;
      p.uniforms.uTemp.value = v.prom.temp;
    }
    this.promGroup.rotation.y = this.phase * 0.9;

    // 恒星风
    const wu = this.windU;
    wu.uTime.value = time;
    wu.uSpeed.value = v.wind.speed;
    wu.uRange.value = v.wind.range;
    wu.uSize.value = v.wind.size * R;
    wu.uDensity.value = clamp(v.wind.density, 0, 1);
    wu.uPixelScale.value = pixelScale;
    wu.uTurb.value = v.wind.turb;
    wu.uColor.value.set(v.wind.color[0], v.wind.color[1], v.wind.color[2]);
    wu.uIntensity.value = v.wind.intensity;
    this.wind.visible = v.wind.density > 0.002;
  }
}
