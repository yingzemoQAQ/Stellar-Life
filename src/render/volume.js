// 体积渲染（半分辨率光线步进）：
//   cloud  —— 分子云坍缩、吸积盘、双极空腔与喷流
//   nebula —— 渐近巨星支尘埃壳 / 行星状星云 / 超新星遗迹
import * as THREE from 'three';
import { FULLSCREEN_VERT, PRECISION, HASH, VIEW_RAY, RAY_SPHERE } from './glsl.js';
import { makeMaterial } from './pipeline.js';
import { fullscreenTriangle } from './sky.js';

const CLOUD_FRAG = /* glsl */ `
${PRECISION}
${HASH}
${VIEW_RAY}
${RAY_SPHERE}
uniform sampler3D uNoise;
uniform vec3 uCamPos;
uniform float uTime;
uniform float uFrame;
uniform float uRadius;
uniform float uCore;
uniform float uCollapse;
uniform float uClear;
uniform float uDisk;
uniform float uOpacity;
uniform float uExt;
uniform vec3 uStarColor;
uniform float uStarLum;
uniform float uAmbient;
uniform float uIR;
uniform float uStarR;
uniform float uDiskIn;
uniform float uDiskOut;
uniform float uSeed;
uniform vec3 uKeyDir;
uniform vec3 uKeyColor;
in vec2 vUv;
out vec4 outColor;

#define TEX(c) textureLod(uNoise, (c), 0.0)

float cloudField(vec3 p, bool cheap, out vec3 emis) {
  emis = vec3(0.0);
  float r = length(p);
  float re = length(p * vec3(1.0, 1.30, 1.0));   // 包层略扁（自转轴为 y）
  if (re > uRadius * 1.6 || r < 1e-3) return 0.0;
  float rc = re / uCore;

  // 内区旋转更快（较差自转），并随坍缩整体收缩
  float sw = uTime * 0.010 / (0.30 + rc * 0.55);
  float cs = cos(sw), sn = sin(sw);
  vec3 q = vec3(cs * p.x - sn * p.z, p.y, sn * p.x + cs * p.z);
  q *= mix(1.0, 2.0, uCollapse);

  float n0 = TEX(q * 0.030 + uSeed).r;        // 云体大尺度
  float n1 = TEX(q * 0.085 + 0.31 + uSeed).r; // 纤维
  float n2 = TEX(q * 0.240 + 0.57 + uSeed).b; // 细丝
  if (!cheap) {
    vec3 warp = TEX(q * 0.045 + uSeed).rgb - 0.5;
    n1 = TEX(q * 0.085 + warp * 0.22 + 0.31 + uSeed).r;
    n2 = TEX(q * 0.240 + warp * 0.30 + 0.57 + uSeed).b;
  }
  // 丝状结构：噪声等值面的薄层（带通），两层不同尺度相乘；云体给出大尺度成团性
  float r1 = pow(1.0 - abs(2.0 * n1 - 1.0), 4.0);
  float r2 = pow(1.0 - abs(2.0 * n2 - 1.0), 3.0);
  // 包层半径随低频噪声在 0.45~1.45 倍之间起伏 → 不规则云团，而不是一个球
  float x = re / (uRadius * (0.45 + 1.00 * n0));
  float env = pow(max(1.0 - x * x, 0.0), 1.6);
  float body = smoothstep(0.30, 0.74, n0 + (n1 - 0.5) * 0.9);
  float tex = body * (0.03 + 2.7 * r1 + 1.3 * r2 * (0.3 + 0.7 * r1));
  float prof = pow(1.0 + rc * rc, -0.45);
  env *= prof * tex;
  if (!cheap) {
    float n3 = TEX(q * 0.62 + 0.71).g;
    float r3 = pow(1.0 - abs(2.0 * n3 - 1.0), 2.0);
    env *= 0.45 + 1.1 * r3;
    float ang = atan(p.z, p.x);
    float arms = 0.5 + 0.5 * sin(2.0 * ang + 3.2 * log(r + 0.3) - uTime * 0.12);
    env *= mix(1.0, 0.40 + 1.1 * arms, uCollapse * smoothstep(3.0, 0.5, rc));
  }
  // 双极外流空腔（沙漏形）
  float ct = p.y / r;
  float ctWall = mix(0.985, 0.42, uClear * (0.35 + 0.65 * exp(-rc * 0.55)));
  float cav = smoothstep(ctWall - 0.14, ctWall + 0.14, abs(ct));
  env *= 1.0 - cav * smoothstep(0.0, 0.25, uClear);
  env *= 1.0 - 0.92 * uClear * smoothstep(0.3, 1.0, uClear);

  // 吸积盘（张角随半径增大）
  float disk = 0.0;
  if (uDisk > 0.001) {
    float h = uDiskIn * 0.10 * pow(r / uDiskIn, 1.22);
    float dp = exp(-(p.y * p.y) / (h * h)) * smoothstep(uDiskIn, uDiskIn * 1.3, r) * (1.0 - smoothstep(uDiskOut * 0.5, uDiskOut, r));
    float sp = 0.5 + 0.5 * sin(2.0 * atan(p.z, p.x) + 4.2 * log(r) - uTime * 0.45);
    disk = uDisk * dp * (0.35 + 0.9 * sp) * (0.5 + n2) * 2.4;
  }
  emis += vec3(1.0, 0.42, 0.16) * (uIR * (env + disk) * exp(-rc * 0.9) * 0.6);
  return (env + disk) * uOpacity;
}

vec3 lighting(vec3 p, vec3 rd, float r) {
  vec3 e;
  vec3 L = vec3(0.42, 0.54, 0.86) * uAmbient;
  // 外部主光（邻近亮星的反射光）：沿光方向四次采样求自遮挡
  if (uKeyColor.r + uKeyColor.g + uKeyColor.b > 0.002) {
    float o1 = cloudField(p + uKeyDir * 1.2, true, e);
    float o2 = cloudField(p + uKeyDir * 3.5, true, e);
    float o3 = cloudField(p + uKeyDir * 7.0, true, e);
    float o4 = cloudField(p + uKeyDir * 12.0, true, e);
    // 自遮挡用固定消光系数：云越稀薄也要有明暗面，否则会变成一张平铺的雾
    float key = exp(-(o1 * 1.2 + o2 * 2.3 + o3 * 3.5 + o4 * 5.0) * 0.60);
    float cosK = dot(rd, uKeyDir);
    float hgK = min(0.75 / pow(1.25 - cosK, 1.5), 1.9);
    L += uKeyColor * (key * (0.30 + 0.70 * hgK));
  }
  // 内部光源（原恒星）：径向衰减 + 自遮挡 + 前向散射
  if (uStarLum > 0.002) {
    float od = cloudField(p * 0.62, true, e) + cloudField(p * 0.28, true, e);
    float tau = od * r * 0.36 * uExt;
    float atten = exp(-tau) / (0.6 + r * r * 0.9);
    vec3 toStar = -p / max(r, 1e-3);
    float cosT = dot(rd, toStar);
    float hg = 0.6975 / pow(1.3025 - 1.1 * cosT, 1.5);
    L += uStarColor * (uStarLum * atten * (0.45 + hg));
  }
  return L;
}

void main() {
  vec3 ro = uCamPos;
  vec3 rd = viewRay(vUv * 2.0 - 1.0);
  vec2 bs = raySphere(ro, rd, vec3(0.0), uRadius * 1.5);
  if (bs.x > bs.y) { outColor = vec4(0.0, 0.0, 0.0, 1.0); return; }
  float t0 = max(bs.x, 0.0), t1 = bs.y;
  vec2 hs = raySphere(ro, rd, vec3(0.0), uStarR);
  if (hs.x > 0.0 && hs.x < t1) t1 = hs.x;
  float dt = (t1 - t0) / float(STEPS);
  float jit = ign(gl_FragCoord.xy + uFrame * vec2(47.0, 17.0));
  float t = t0 + dt * jit;
  vec3 S = vec3(0.0);
  float T = 1.0;
  for (int i = 0; i < STEPS; i++) {
    vec3 p = ro + rd * t;
    vec3 emis;
    float rho = cloudField(p, false, emis);
    if (rho > 1e-4) {
      vec3 L = lighting(p, rd, length(p));
      float a = 1.0 - exp(-rho * uExt * dt);
      // 致密团块的散射反照率更低（多次散射 + 尘埃吸收）→ 亮云中夹着暗带，而不是一团均匀的棉絮
      float alb = mix(1.0, 0.26, smoothstep(0.30, 1.15, rho));
      S += T * (a * L * alb + emis * dt);
      T *= 1.0 - a;
      if (T < 0.012) { T = 0.0; break; }
    }
    t += dt;
  }
  outColor = vec4(S, T);
}
`;

const NEBULA_FRAG = /* glsl */ `
${PRECISION}
${HASH}
${VIEW_RAY}
${RAY_SPHERE}
uniform sampler3D uNoise;
uniform vec3 uCamPos;
uniform float uTime;
uniform float uFrame;
uniform float uShellR;
uniform float uThick;
uniform float uBipolar;
uniform float uFil;
uniform float uClump;
uniform float uIon;
uniform float uBright;
uniform float uExtN;
uniform float uRays;
uniform float uOpacityN;
uniform float uDrift;
uniform float uBound;
uniform float uInnerR;
uniform float uFill;
uniform float uStarR;
uniform vec3 uColIn;
uniform vec3 uColOut;
in vec2 vUv;
out vec4 outColor;

vec3 gRd;

float nebField(vec3 p, out vec3 emis) {
  emis = vec3(0.0);
  float r0 = length(p);
  if (r0 > uBound || r0 < 1e-3) return 0.0;
  vec3 n = p / r0;
  float ct = n.y;
  float shape = 1.0 + uBipolar * ct * ct;
  vec3 dr = vec3(0.0, uTime * 0.004, uTime * 0.003) * uDrift;
  // 方向噪声：沿径向几乎不变 → 纤维在视线方向上保持连贯（不会被积分抹平）
  vec3 dq = n + vec3(0.0, 0.0, r0 / uShellR * 0.80);
  float n1 = textureLod(uNoise, dq * 0.55 + dr, 0.0).r;
  float n2 = textureLod(uNoise, dq * 1.35 + 0.31 + dr * 1.5, 0.0).b;
  float n3 = textureLod(uNoise, dq * 2.90 + 0.63 + dr * 2.2, 0.0).g;
  float n4 = textureLod(uNoise, dq * 6.10 + 0.11 + dr * 3.0, 0.0).b;
  // 壳层半径随大尺度噪声起伏 → 不规则的外轮廓
  float r = r0 / (uShellR * shape * (0.95 + 0.10 * n1));
  // 薄壳：外缘锐利、内缘平缓 → 投影后临边增亮成环；外缘位置再被细丝扰动
  float x = (r - 1.0 + (n2 - 0.5) * 0.045 + (n4 - 0.5) * 0.02) / uThick;
  x *= x > 0.0 ? 1.6 : 1.0;
  float shell = exp(-x * x);
  float xh = (r - 0.93) / (uThick * 2.2);
  float halo = 0.10 * exp(-xh * xh) * (1.0 - smoothstep(0.96, 1.02, r));
  // 纤维：两层脊状噪声相乘；团块：细胞噪声的致密区
  float ridge = pow(1.0 - abs(2.0 * n2 - 1.0), 6.0);
  float ridge2 = pow(1.0 - abs(2.0 * n4 - 1.0), 4.0);
  float fil = mix(1.0, 0.22 + 2.4 * ridge * (0.35 + 1.5 * ridge2), uFil);
  float clump = mix(1.0, 0.20 + 2.0 * smoothstep(0.35, 0.9, n3), uClump);
  float rays = pow(textureLod(uNoise, n * 0.85 + vec3(r * 0.04, 0.0, 0.0), 0.0).r, 2.5);
  float dShell = (shell + halo) * fil * clump * (0.45 + 0.9 * n1) * mix(1.0, 0.35 + 1.5 * rays, uRays);
  // 空腔内的弥散填充：大尺度三维结构
  float dFill = 0.0;
  if (uFill > 0.001 && r < 0.98) {
    vec3 q = p / uShellR;
    vec3 w1 = textureLod(uNoise, q * 0.31 + vec3(0.21, uTime * 0.002, 0.13), 0.0).rgb;
    vec3 pf = textureLod(uNoise, q * 0.80 + (w1 - 0.5) * 0.35 + vec3(0.21, uTime * 0.002, 0.13), 0.0).rgb;
    float pfil = pow(1.0 - abs(2.0 * pf.b - 1.0), 3.0);
    float prof = 0.30 + 0.70 * smoothstep(0.10, 0.92, r);   // 中心空腔更暗 → 投影呈环状
    dFill = uFill * (1.0 - smoothstep(0.45, 0.98, r)) * (0.22 + 1.5 * pfil) * (0.35 + 0.9 * pf.r) * prof;
  }
  float d = dShell + dFill;
  if (d < 1e-4) return 0.0;
  // 电离分层：正对视线处看到内层的高电离发射（O III），临边处视线穿过外层低电离区（Hα / N II）
  float mu = abs(dot(n, gRd));
  float ion = clamp(uIon * 1.5 - (r - 0.72) * 1.6 + (n1 - 0.5) * 0.5 - 1.1 * (1.0 - mu) * (1.0 - mu), 0.0, 1.0);
  emis = (mix(uColOut, uColIn, ion) * dShell + uColIn * dFill) / d * uBright;
  return d * uOpacityN;
}

void march(vec3 ro, vec3 rd, float ta, float tb, int n, float jit, inout vec3 S, inout float T) {
  if (tb <= ta || n <= 0) return;
  float dt = (tb - ta) / float(n);
  float t = ta + dt * jit;
  for (int i = 0; i < STEPS; i++) {
    if (i >= n) break;
    vec3 p = ro + rd * t;
    vec3 emis;
    float d = nebField(p, emis);
    if (d > 1e-4) {
      float a = 1.0 - exp(-d * uExtN * dt);
      S += T * a * emis;
      T *= 1.0 - a;
      if (T < 0.012) { T = 0.0; break; }
    }
    t += dt;
  }
}

void main() {
  vec3 ro = uCamPos;
  vec3 rd = viewRay(vUv * 2.0 - 1.0);
  gRd = rd;
  vec2 bo = raySphere(ro, rd, vec3(0.0), uBound);
  if (bo.x > bo.y) { outColor = vec4(0.0, 0.0, 0.0, 1.0); return; }
  float t0 = max(bo.x, 0.0), t1 = bo.y;
  vec2 hs = raySphere(ro, rd, vec3(0.0), uStarR);
  bool hitStar = hs.x > 0.0 && hs.x < t1;
  float tEnd = hitStar ? hs.x : t1;
  float jit = ign(gl_FragCoord.xy + uFrame * vec2(47.0, 17.0));
  vec3 S = vec3(0.0);
  float T = 1.0;
  // 薄壳：壳层段步长小、空腔段步长大，避免大半径薄壳被稀疏采样
  vec2 bi = raySphere(ro, rd, vec3(0.0), uInnerR);
  if (uInnerR > 0.0 && bi.x < bi.y && bi.x > 0.0 && bi.x < tEnd) {
    int ns = STEPS * 2 / 5;
    march(ro, rd, t0, bi.x, ns, jit, S, T);
    march(ro, rd, bi.x, min(bi.y, tEnd), STEPS - 2 * ns, jit, S, T);
    if (bi.y < tEnd) march(ro, rd, bi.y, tEnd, ns, jit, S, T);
  } else {
    march(ro, rd, t0, tEnd, STEPS, jit, S, T);
  }
  outColor = vec4(S, T);
}
`;

export class Volume {
  constructor({ noiseTex, camUniforms }) {
    const u = (v) => ({ value: v });
    this.mode = 'cloud';
    this.active = false;
    this.frame = 0;
    this.cloudU = {
      ...camUniforms,
      uNoise: u(noiseTex), uTime: u(0), uFrame: u(0), uRadius: u(20), uCore: u(4), uCollapse: u(0),
      uClear: u(0), uDisk: u(0), uOpacity: u(1), uExt: u(0.5),
      uStarColor: u(new THREE.Vector3(1, 0.7, 0.5)), uStarLum: u(0), uAmbient: u(0.3), uIR: u(0.3),
      uStarR: u(0), uDiskIn: u(2), uDiskOut: u(6), uSeed: u(0.17),
      uKeyDir: u(new THREE.Vector3(-0.85, 0.45, -0.35).normalize()), uKeyColor: u(new THREE.Vector3(0, 0, 0)),
    };
    this.nebU = {
      ...camUniforms,
      uNoise: u(noiseTex), uTime: u(0), uFrame: u(0), uShellR: u(5), uThick: u(0.25), uBipolar: u(0.3),
      uFil: u(0.6), uClump: u(0.5), uIon: u(1), uBright: u(1), uExtN: u(0.3),
      uRays: u(0.5), uOpacityN: u(1), uDrift: u(1), uBound: u(15), uInnerR: u(0), uFill: u(0), uStarR: u(0),
      uColIn: u(new THREE.Vector3(0.15, 0.85, 0.8)), uColOut: u(new THREE.Vector3(1.0, 0.22, 0.25)),
    };
    const defs = { STEPS: 56 };
    this.cloudMat = makeMaterial({ vertex: FULLSCREEN_VERT, fragment: CLOUD_FRAG, uniforms: this.cloudU, defines: { ...defs }, depthTest: false, depthWrite: false });
    this.nebMat = makeMaterial({ vertex: FULLSCREEN_VERT, fragment: NEBULA_FRAG, uniforms: this.nebU, defines: { ...defs }, depthTest: false, depthWrite: false });
    this.mesh = new THREE.Mesh(fullscreenTriangle(), this.cloudMat);
    this.mesh.frustumCulled = false;
    this.cam = new THREE.Camera();
  }

  setSteps(n) {
    for (const m of [this.cloudMat, this.nebMat]) {
      if (m.defines.STEPS !== n) { m.defines.STEPS = n; m.needsUpdate = true; }
    }
  }

  setMode(mode) { this.mode = mode; }

  update(time, v) {
    this.frame = (this.frame + 1) % 64;
    const c = this.cloudU, n = this.nebU;
    c.uTime.value = time; c.uFrame.value = this.frame;
    n.uTime.value = time; n.uFrame.value = this.frame;
    const cv = v.cloud;
    this.active = v.volumeActive;
    this.mode = v.volumeMode;
    if (this.mode === 'cloud') {
      c.uRadius.value = cv.radius; c.uCore.value = cv.core; c.uCollapse.value = cv.collapse;
      c.uClear.value = cv.clear; c.uDisk.value = cv.disk;
      c.uKeyColor.value.set(cv.key[0], cv.key[1], cv.key[2]);
      c.uOpacity.value = cv.opacity; c.uExt.value = cv.ext;
      c.uStarColor.value.set(cv.starColor[0], cv.starColor[1], cv.starColor[2]);
      c.uStarLum.value = cv.starLum; c.uAmbient.value = cv.ambient; c.uIR.value = cv.ir;
      c.uStarR.value = cv.starR; c.uDiskIn.value = cv.diskIn; c.uDiskOut.value = cv.diskOut;
    } else {
      const nv = v.nebula;
      n.uShellR.value = nv.shellR; n.uThick.value = nv.thick; n.uBipolar.value = nv.bipolar;
      n.uFil.value = nv.fil; n.uClump.value = nv.clump;
      n.uIon.value = nv.ion; n.uBright.value = nv.bright; n.uExtN.value = nv.ext;
      n.uRays.value = nv.rays; n.uOpacityN.value = nv.opacity; n.uDrift.value = nv.drift;
      n.uFill.value = nv.fill;
      n.uBound.value = nv.shellR * ((1 + nv.bipolar) * 1.08 + 0.04);
      n.uInnerR.value = nv.shellR * Math.min(0.85, Math.max(0.45, 0.93 - 2.6 * nv.thick));
      n.uStarR.value = nv.starR;
      n.uColIn.value.set(nv.colIn[0], nv.colIn[1], nv.colIn[2]);
      n.uColOut.value.set(nv.colOut[0], nv.colOut[1], nv.colOut[2]);
    }
  }

  render(renderer, target) {
    this.mesh.material = this.mode === 'cloud' ? this.cloudMat : this.nebMat;
    renderer.setRenderTarget(target);
    renderer.render(this.mesh, this.cam);
  }
}
