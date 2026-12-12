// 共享 GLSL 片段（GLSL ES 3.00）

export const PRECISION = /* glsl */ `
precision highp float;
precision highp int;
precision highp sampler2D;
precision highp sampler3D;
`;

// 全屏三角形顶点着色器
export const FULLSCREEN_VERT = /* glsl */ `
precision highp float;
in vec3 position;
out vec2 vUv;
void main() {
  vUv = position.xy * 0.5 + 0.5;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`;

export const HASH = /* glsl */ `
// 无正弦哈希（Dave Hoskins）
float hash11(float p) { p = fract(p * 0.1031); p *= p + 33.33; p *= p + p; return fract(p); }
float hash12(vec2 p) { vec3 p3 = fract(vec3(p.xyx) * 0.1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
float hash13(vec3 p3) { p3 = fract(p3 * 0.1031); p3 += dot(p3, p3.zyx + 31.32); return fract((p3.x + p3.y) * p3.z); }
vec2 hash22(vec2 p) { vec3 p3 = fract(vec3(p.xyx) * vec3(0.1031, 0.1030, 0.0973)); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.xx + p3.yz) * p3.zy); }
vec3 hash33(vec3 p3) { p3 = fract(p3 * vec3(0.1031, 0.1030, 0.0973)); p3 += dot(p3, p3.yxz + 33.33); return fract((p3.xxy + p3.yxx) * p3.zyx); }
vec4 hash43(vec3 p) { vec4 p4 = fract(vec4(p.xyzx) * vec4(0.1031, 0.1030, 0.0973, 0.1099)); p4 += dot(p4, p4.wzxy + 33.33); return fract((p4.xxyz + p4.yzzw) * p4.zywx); }
// 交错梯度噪声（用于步进抖动 / 抖动量化）
float ign(vec2 p) { return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))); }
`;

export const NOISE3 = /* glsl */ `
// 3D simplex 噪声（Ian McEwan / Ashima Arts，MIT）
vec4 permute(vec4 x) { return mod(((x * 34.0) + 1.0) * x, 289.0); }
vec4 taylorInvSqrt(vec4 r) { return 1.79284291400159 - 0.85373472095314 * r; }
float snoise(vec3 v) {
  const vec2 C = vec2(1.0 / 6.0, 1.0 / 3.0);
  const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);
  vec3 i = floor(v + dot(v, C.yyy));
  vec3 x0 = v - i + dot(i, C.xxx);
  vec3 g = step(x0.yzx, x0.xyz);
  vec3 l = 1.0 - g;
  vec3 i1 = min(g.xyz, l.zxy);
  vec3 i2 = max(g.xyz, l.zxy);
  vec3 x1 = x0 - i1 + C.xxx;
  vec3 x2 = x0 - i2 + C.yyy;
  vec3 x3 = x0 - D.yyy;
  i = mod(i, 289.0);
  vec4 p = permute(permute(permute(i.z + vec4(0.0, i1.z, i2.z, 1.0)) + i.y + vec4(0.0, i1.y, i2.y, 1.0)) + i.x + vec4(0.0, i1.x, i2.x, 1.0));
  float n_ = 0.142857142857;
  vec3 ns = n_ * D.wyz - D.xzx;
  vec4 j = p - 49.0 * floor(p * ns.z * ns.z);
  vec4 x_ = floor(j * ns.z);
  vec4 y_ = floor(j - 7.0 * x_);
  vec4 x = x_ * ns.x + ns.yyyy;
  vec4 y = y_ * ns.x + ns.yyyy;
  vec4 h = 1.0 - abs(x) - abs(y);
  vec4 b0 = vec4(x.xy, y.xy);
  vec4 b1 = vec4(x.zw, y.zw);
  vec4 s0 = floor(b0) * 2.0 + 1.0;
  vec4 s1 = floor(b1) * 2.0 + 1.0;
  vec4 sh = -step(h, vec4(0.0));
  vec4 a0 = b0.xzyw + s0.xzyw * sh.xxyy;
  vec4 a1 = b1.xzyw + s1.xzyw * sh.zzww;
  vec3 p0 = vec3(a0.xy, h.x);
  vec3 p1 = vec3(a0.zw, h.y);
  vec3 p2 = vec3(a1.xy, h.z);
  vec3 p3 = vec3(a1.zw, h.w);
  vec4 norm = taylorInvSqrt(vec4(dot(p0, p0), dot(p1, p1), dot(p2, p2), dot(p3, p3)));
  p0 *= norm.x; p1 *= norm.y; p2 *= norm.z; p3 *= norm.w;
  vec4 m = max(0.6 - vec4(dot(x0, x0), dot(x1, x1), dot(x2, x2), dot(x3, x3)), 0.0);
  m = m * m;
  return 42.0 * dot(m * m, vec4(dot(p0, x0), dot(p1, x1), dot(p2, x2), dot(p3, x3)));
}
float fbm3(vec3 p) {
  float a = 0.5, s = 0.0;
  for (int i = 0; i < 4; i++) { s += a * snoise(p); p = p * 2.03 + vec3(13.1, 7.7, 3.3); a *= 0.5; }
  return s;
}
`;

// 动态 Worley（细胞）噪声：返回 (F1, F2)，特征点随时间在格内游走 → 对流翻腾
export const WORLEY = /* glsl */ `
vec2 worley3(vec3 p, float t) {
  vec3 ip = floor(p);
  vec3 fp = fract(p);
  float d1 = 8.0, d2 = 8.0;
  for (int k = -1; k <= 1; k++) {
    for (int j = -1; j <= 1; j++) {
      for (int i = -1; i <= 1; i++) {
        vec3 g = vec3(float(i), float(j), float(k));
        vec3 o = hash33(ip + g);
        o = 0.5 + 0.36 * sin(t + 6.2831853 * o);
        vec3 r = g + o - fp;
        float d = dot(r, r);
        if (d < d1) { d2 = d1; d1 = d; } else if (d < d2) { d2 = d; }
      }
    }
  }
  return sqrt(vec2(d1, d2));
}
`;

// 黑体色表：uBB 为 log(T) 映射的 1D 查找表（最大分量归一化）
export const BLACKBODY = /* glsl */ `
uniform sampler2D uBB;
const float BB_LOG_MIN = 6.907755278982137;   // ln(1000)
const float BB_LOG_RANGE = 3.6888794541139363; // ln(40000) - ln(1000)
vec3 bb(float T) {
  float u = (log(max(T, 1000.0)) - BB_LOG_MIN) / BB_LOG_RANGE;
  return texture(uBB, vec2(clamp(u, 0.002, 0.998), 0.5)).rgb;
}
`;

export const VIEW_RAY = /* glsl */ `
uniform vec3 uCamRight;
uniform vec3 uCamUp;
uniform vec3 uCamFwd;
uniform float uTanHalfFov;
uniform float uAspect;
vec3 viewRay(vec2 ndc) {
  return normalize(uCamFwd + ndc.x * uAspect * uTanHalfFov * uCamRight + ndc.y * uTanHalfFov * uCamUp);
}
`;

export const RAY_SPHERE = /* glsl */ `
// 返回 (tNear, tFar)，未命中时 tNear > tFar
vec2 raySphere(vec3 ro, vec3 rd, vec3 c, float r) {
  vec3 oc = ro - c;
  float b = dot(oc, rd);
  float cc = dot(oc, oc) - r * r;
  float h = b * b - cc;
  if (h < 0.0) return vec2(1e9, -1e9);
  h = sqrt(h);
  return vec2(-b - h, -b + h);
}
`;

// 程序化星空 + 银河（BH 引力透镜着色器复用同一函数）
export const SKY = /* glsl */ `
uniform sampler3D uNoise;
uniform vec3 uGalN;
uniform vec3 uGalC;
uniform float uSkyGain;
uniform float uPixAngle;

vec2 octEnc(vec3 n) {
  n /= (abs(n.x) + abs(n.y) + abs(n.z));
  vec2 s = vec2(n.x >= 0.0 ? 1.0 : -1.0, n.z >= 0.0 ? 1.0 : -1.0);
  return (n.y >= 0.0 ? n.xz : (1.0 - abs(n.zx)) * s) * 0.5 + 0.5;
}
vec3 octDec(vec2 f) {
  f = f * 2.0 - 1.0;
  vec3 n = vec3(f.x, 1.0 - abs(f.x) - abs(f.y), f.y);
  float t = clamp(-n.y, 0.0, 1.0);
  n.x += n.x >= 0.0 ? -t : t;
  n.z += n.z >= 0.0 ? -t : t;
  return normalize(n);
}

// 恒星层：八面体映射把方向展开成 [0,1]² 的二维网格，每格至多一颗星。
// 采样最近的 2×2 格并用真实角距离计算亮度，因此恒星不会被格子边界截断。
vec3 starLayer(vec3 d, float N, float density, float bright, float seed) {
  vec2 g = octEnc(d) * N;
  vec2 base = floor(g - 0.5);
  vec3 acc = vec3(0.0);
  for (int j = 0; j < 2; j++) {
    for (int i = 0; i < 2; i++) {
      vec2 cell = base + vec2(float(i), float(j));
      vec4 h = hash43(vec3(cell, seed * 17.31));
      if (h.x > density) continue;
      vec2 c = (cell + 0.5 + (h.yz - 0.5) * 0.56) / N;
      float dist = length(d - octDec(c));
      float rank = h.x / density;
      // 亮度按幂律分布：极少数亮星 + 大量暗星（避免"均匀雪点"）
      float mag = pow(rank, 16.0);
      // 角半径不小于约 1 像素，避免亚像素恒星在镜头运动时闪烁
      float s0 = uPixAngle * (0.50 + 0.80 * mag);
      float s2 = s0 * s0 + 0.45 * uPixAngle * uPixAngle;
      float I = exp(-dist * dist / (2.0 * s2));
      float T = 3400.0 + 13000.0 * pow(h.w, 1.3);
      vec3 tint = mix(vec3(1.0), bb(T), 0.55);
      acc += tint * (I * bright * (0.02 + 2.4 * mag));
    }
  }
  return acc;
}

vec3 sky(vec3 d) {
  float b = dot(d, uGalN);
  float lon = dot(d, uGalC);
  float w = 0.16 + 0.08 * lon;
  float band = exp(-(b * b) / (w * w));
  float halo = exp(-(b * b) / (0.42 * 0.42));
  vec3 q = d * 2.4;
  float n1 = texture(uNoise, q * 0.40 + 0.13).r;
  float n2 = texture(uNoise, q * 1.15 + 0.41).r;
  float n3 = texture(uNoise, q * 2.90 + 0.77).b;
  float n4 = texture(uNoise, q * 6.70 + 0.29).g;
  float cloud = smoothstep(0.30, 0.75, n1 * 0.60 + n2 * 0.30 + n3 * 0.10);
  float lane = smoothstep(0.46, 0.62, n2 * 0.50 + n3 * 0.34 + n4 * 0.22);
  float dust = lane * exp(-(b * b) / (0.075 * 0.075));
  float bulge = exp(-(1.0 - lon) * 6.0);
  vec3 mwCol = mix(vec3(0.50, 0.62, 0.95), vec3(1.0, 0.84, 0.62), clamp(bulge * 1.2 + 0.25 * cloud, 0.0, 1.0));
  float mwI = band * (0.03 + 0.72 * cloud) * (1.0 + 2.6 * bulge) + 0.045 * halo * cloud;
  mwI *= 1.0 - 0.88 * dust;
  vec3 col = mwCol * mwI * 0.15;
  float h2 = smoothstep(0.66, 0.86, texture(uNoise, q * 1.9 + 0.7).b) * band * (1.0 - dust) * cloud;
  col += vec3(0.90, 0.16, 0.26) * h2 * 0.018;
  float boost = 1.0 + 2.4 * band * (1.0 - 0.6 * dust);
  col += starLayer(d, 260.0, 0.040, 1.0, 1.0);
  col += starLayer(d, 640.0, 0.045, 0.30, 2.0) * boost;
  col += starLayer(d, 1500.0, 0.020, 0.085, 3.0) * boost;
  return col * uSkyGain;
}
`;
