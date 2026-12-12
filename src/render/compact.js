// 致密天体：中子星（磁极热斑、辐射束、偶极磁力线）与黑洞（史瓦西光子路径积分 + 吸积盘）
import * as THREE from 'three';
import { FULLSCREEN_VERT, PRECISION, HASH, BLACKBODY, VIEW_RAY, SKY } from './glsl.js';
import { makeMaterial } from './pipeline.js';
import { fullscreenTriangle, skyUniforms } from './sky.js';
import { TAU, smoothstep, clamp } from '../core/math.js';

const ADDITIVE = {
  transparent: true,
  blending: THREE.CustomBlending, blendEquation: THREE.AddEquation,
  blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor,
  depthWrite: false,
};

const NS_VERT = /* glsl */ `
precision highp float;
in vec3 position;
in vec3 normal;
uniform mat4 modelMatrix;
uniform mat4 viewMatrix;
uniform mat4 projectionMatrix;
out vec3 vObj;
out vec3 vN;
out vec3 vW;
void main() {
  vObj = position;
  vec4 w = modelMatrix * vec4(position, 1.0);
  vW = w.xyz;
  vN = normalize(mat3(modelMatrix) * normal);
  gl_Position = projectionMatrix * viewMatrix * w;
}
`;

const NS_FRAG = /* glsl */ `
${PRECISION}
${BLACKBODY}
uniform sampler3D uNoise;
uniform vec3 cameraPosition;
uniform float uTemp;
uniform float uIntensity;
uniform float uTime;
uniform vec3 uMag;
in vec3 vObj;
in vec3 vN;
in vec3 vW;
out vec4 outColor;
void main() {
  vec3 n = normalize(vObj);
  vec3 V = normalize(cameraPosition - vW);
  float mu = clamp(dot(normalize(vN), V), 0.0, 1.0);
  float md = abs(dot(n, normalize(uMag)));
  float cap = smoothstep(0.78, 0.98, md);
  float crust = texture(uNoise, n * 1.7 + vec3(0.0, uTime * 0.02, 0.0)).r;
  float Tc = clamp(uTemp, 3000.0, 40000.0);
  vec3 col = bb(Tc) * (0.30 + 2.8 * cap * cap + 0.45 * crust) * (0.5 + 0.5 * mu);
  col += bb(Tc) * pow(1.0 - mu, 2.5) * 1.4;
  outColor = vec4(col * uIntensity, 1.0);
}
`;

const BEAM_VERT = /* glsl */ `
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

const BEAM_FRAG = /* glsl */ `
${PRECISION}
uniform sampler3D uNoise;
uniform vec3 cameraPosition;
uniform float uTime;
uniform float uIntensity;
uniform vec3 uColor;
in vec3 vN;
in vec3 vW;
in float vT;
in vec3 vO;
out vec4 outColor;
void main() {
  vec3 V = normalize(cameraPosition - vW);
  float f = abs(dot(normalize(vN), V));
  float prof = pow(clamp(f, 0.0, 1.0), 2.0);
  float fall = pow(max(1.0 - vT, 0.0), 1.4) * smoothstep(0.0, 0.06, vT);
  float ang = atan(vO.x, vO.z);
  float streak = texture(uNoise, vec3(cos(ang) * 0.35, sin(ang) * 0.35, vT * 1.4 - uTime * 1.5)).r;
  outColor = vec4(uColor * (prof * fall * (0.45 + 1.3 * streak) * uIntensity), 1.0);
}
`;

const HALO_VERT = /* glsl */ `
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

const HALO_FRAG = /* glsl */ `
${PRECISION}
uniform sampler3D uNoise;
uniform float uStrength;
uniform float uTime;
in vec2 vLocal;
out vec4 outColor;
void main() {
  float d = length(vLocal);
  if (d > 1.0) discard;
  // 脉冲星风星云：中心亮、外缘渐隐的同步辐射辉光，带有缓慢流动的纤维状纹理
  float r = max(d, 0.02);
  float glow = 0.008 * pow(r, -1.25) * pow(1.0 - d, 1.6);
  vec3 q = vec3(vLocal * 2.2, uTime * 0.03);
  float n = textureLod(uNoise, q, 0.0).r;
  float n2 = textureLod(uNoise, q * 2.3 + 0.4, 0.0).b;
  float fil = 0.80 + 0.5 * pow(1.0 - abs(2.0 * n2 - 1.0), 2.0) + 0.3 * n;
  outColor = vec4(vec3(0.26, 0.52, 1.0) * (glow * fil * uStrength), 1.0);
}
`;

const LINE_VERT = /* glsl */ `
precision highp float;
in vec3 position;
in float aS;
uniform mat4 modelMatrix;
uniform mat4 viewMatrix;
uniform mat4 projectionMatrix;
out float vS;
void main() {
  vS = aS;
  gl_Position = projectionMatrix * viewMatrix * modelMatrix * vec4(position, 1.0);
}
`;
const LINE_FRAG = /* glsl */ `
${PRECISION}
uniform vec3 uColor;
uniform float uOpacity;
in float vS;
out vec4 outColor;
void main() { outColor = vec4(uColor * (uOpacity * (0.35 + 0.65 * vS)), 1.0); }
`;

const GLINT_VERT = /* glsl */ `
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
const GLINT_FRAG = /* glsl */ `
${PRECISION}
uniform float uGlint;
uniform vec3 uColor;
in vec2 vLocal;
out vec4 outColor;
void main() {
  float r = length(vLocal);
  float g = exp(-r * r * 26.0) + 0.16 * exp(-r * 5.0);
  g *= 1.0 - smoothstep(0.7, 1.0, r);
  outColor = vec4(uColor * (g * uGlint), 1.0);
}
`;

const BH_FRAG = /* glsl */ `
${PRECISION}
${HASH}
${BLACKBODY}
${VIEW_RAY}
${SKY}
uniform vec3 cameraPosition;
uniform float uTime;
uniform float uDisk;
uniform float uDiskIn;
uniform float uDiskOut;
uniform float uScale;
in vec2 vUv;
out vec4 outColor;

// 薄盘：Novikov–Thorne 温度分布 + 开普勒轨道多普勒因子 + 较差自转条纹
vec4 diskColor(vec3 hit, vec3 vdir) {
  float rr = length(hit.xz);
  float x = rr / uDiskIn;
  float tp = pow(x, -0.75) * pow(max(1.0 - sqrt(1.0 / x), 0.0), 0.25) / 0.488;
  float T = 7000.0 * tp;
  // rr < 1.5 时 beta 会超过 1，gamma 变成 NaN；夹住后盘面内缘只会被压暗，不会污染整条光线
  float beta = min(sqrt(0.5 / max(rr - 1.0, 0.05)), 0.985);
  float gamma = 1.0 / sqrt(1.0 - beta * beta);
  vec3 tang = normalize(vec3(-hit.z, 0.0, hit.x));
  float cosT = dot(tang, -vdir);
  float delta = 1.0 / (gamma * (1.0 - beta * cosT));
  float g = sqrt(max(1.0 - 1.0 / rr, 0.0)) * delta;
  float phi = atan(hit.z, hit.x);
  float om = 0.9 * pow(rr, -1.5);
  float tw = mod(uTime, 24.0);
  float phA = phi + om * tw;
  float phB = phi + om * mod(tw + 12.0, 24.0);
  float wA = 1.0 - abs(tw / 12.0 - 1.0);
  float nA = textureLod(uNoise, vec3(cos(phA) * 2.2, sin(phA) * 2.2, rr * 0.14), 0.0).r;
  float nB = textureLod(uNoise, vec3(cos(phB) * 2.2, sin(phB) * 2.2, rr * 0.14 + 0.5), 0.0).r;
  float streak = mix(nB, nA, wA);
  float fine = textureLod(uNoise, vec3(cos(phA) * 6.0, sin(phA) * 6.0, rr * 0.55), 0.0).g;
  float dens = smoothstep(uDiskIn, uDiskIn * 1.12, rr) * (1.0 - smoothstep(uDiskOut * 0.62, uDiskOut, rr));
  float I = dens * (0.10 + 1.6 * streak * streak + 0.45 * fine) * pow(g, 4.0) * (0.25 + 0.75 * tp);
  vec3 col = bb(clamp(T * g, 1000.0, 40000.0)) * I * uDisk * 1.1;
  return vec4(col, dens * 0.92);
}

vec3 trace(vec3 ro, vec3 rd) {
  vec3 x = ro;
  vec3 v = rd;
  vec3 cx = cross(x, v);
  float h2 = dot(cx, cx);
  vec3 col = vec3(0.0);
  float a = 0.0;
  bool captured = false;
  for (int i = 0; i < BH_STEPS; i++) {
    float r2 = dot(x, x);
    float r = sqrt(r2);
    if (r < 1.0) { captured = true; break; }
    if (r > 70.0 && dot(x, v) > 0.0) break;
    float dt = clamp(0.18 * (r - 0.6), 0.06, 6.0);
    vec3 acc = -1.5 * h2 * x / (r2 * r2 * r);
    vec3 xn = x + v * dt + 0.5 * acc * dt * dt;
    if (x.y * xn.y < 0.0) {
      float f = x.y / (x.y - xn.y);
      vec4 dc = diskColor(mix(x, xn, f), normalize(xn - x));
      col += (1.0 - a) * dc.rgb;
      a += (1.0 - a) * dc.a;
    }
    float rn2 = dot(xn, xn);
    vec3 accn = -1.5 * h2 * xn / (rn2 * rn2 * sqrt(rn2));
    v = normalize(v + 0.5 * (acc + accn) * dt);
    x = xn;
  }
  if (!captured) col += (1.0 - a) * sky(normalize(v));
  return col;
}

void main() {
  vec3 rd = viewRay(vUv * 2.0 - 1.0);
  vec3 c = trace(cameraPosition / uScale, rd);
  // 任何 NaN/Inf 像素都会被泛光扩散成整屏白斑，必须在源头剔除
  if (any(isnan(c)) || any(isinf(c))) c = vec3(0.0);
  outColor = vec4(c, 1.0);
}
`;

function buildBeamGeometry() {
  const seg = 36, rows = 14;
  const pos = [], nor = [], tt = [], idx = [];
  for (const sign of [1, -1]) {
    const base = pos.length / 3;
    for (let i = 0; i <= rows; i++) {
      const t = i / rows;
      const d = 1.0 + 7.0 * t;
      const rad = d * (0.13 + 0.17 * t);
      for (let j = 0; j <= seg; j++) {
        const a = (j / seg) * TAU;
        pos.push(Math.cos(a) * rad, sign * d, Math.sin(a) * rad);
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

function buildFieldLines() {
  const pos = [], ss = [], idx = [];
  const shells = [3.4, 5.0, 7.0];
  const nAz = 10, segs = 44;
  for (const L of shells) {
    const th0 = Math.asin(Math.sqrt(1 / L));
    for (let k = 0; k < nAz; k++) {
      const az = (k / nAz) * TAU + L;
      const base = pos.length / 3;
      for (let i = 0; i <= segs; i++) {
        const th = th0 + (Math.PI - 2 * th0) * (i / segs);
        const r = L * Math.sin(th) * Math.sin(th);
        const x = r * Math.sin(th) * Math.cos(az), y = r * Math.cos(th), z = r * Math.sin(th) * Math.sin(az);
        pos.push(x, y, z);
        ss.push(Math.sin((i / segs) * Math.PI));
        if (i < segs) idx.push(base + i, base + i + 1);
      }
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(pos), 3));
  g.setAttribute('aS', new THREE.BufferAttribute(new Float32Array(ss), 1));
  g.setIndex(idx);
  return g;
}

export class Compact {
  constructor({ noiseTex, bbTex, camUniforms }) {
    const u = (v) => ({ value: v });
    this.spinGroup = new THREE.Group();
    this.magGroup = new THREE.Group();
    this.spinGroup.add(this.magGroup);
    this.inclination = 52 * (Math.PI / 180);
    this.magGroup.rotation.z = -this.inclination;
    this.magAxis = new THREE.Vector3(Math.sin(this.inclination), Math.cos(this.inclination), 0);

    this.nsU = { uBB: u(bbTex), uNoise: u(noiseTex), uTemp: u(20000), uIntensity: u(1), uTime: u(0), uMag: u(this.magAxis.clone()) };
    this.sphere = new THREE.Mesh(
      new THREE.SphereGeometry(1, 64, 48),
      makeMaterial({ vertex: NS_VERT, fragment: NS_FRAG, uniforms: this.nsU, depthTest: true, depthWrite: true }),
    );
    this.sphere.renderOrder = 0;
    this.sphere.frustumCulled = false;
    this.spinGroup.add(this.sphere);

    this.beamU = { uNoise: u(noiseTex), uTime: u(0), uIntensity: u(1), uColor: u(new THREE.Vector3(0.55, 0.75, 1.0)) };
    this.beams = new THREE.Mesh(
      buildBeamGeometry(),
      makeMaterial({ vertex: BEAM_VERT, fragment: BEAM_FRAG, uniforms: this.beamU, ...ADDITIVE, side: THREE.DoubleSide, depthTest: true }),
    );
    this.beams.renderOrder = 5;
    this.beams.frustumCulled = false;
    this.magGroup.add(this.beams);

    this.lineU = { uColor: u(new THREE.Vector3(0.30, 0.55, 1.0)), uOpacity: u(0.3) };
    this.lines = new THREE.LineSegments(
      buildFieldLines(),
      makeMaterial({ vertex: LINE_VERT, fragment: LINE_FRAG, uniforms: this.lineU, ...ADDITIVE, depthTest: true }),
    );
    this.lines.renderOrder = 4;
    this.lines.frustumCulled = false;
    this.magGroup.add(this.lines);

    this.glintU = { uGlint: u(0), uSize: u(6), uColor: u(new THREE.Vector3(0.6, 0.8, 1.0)) };
    this.glint = new THREE.Mesh(
      new THREE.PlaneGeometry(2, 2),
      makeMaterial({ vertex: GLINT_VERT, fragment: GLINT_FRAG, uniforms: this.glintU, ...ADDITIVE, depthTest: false }),
    );
    this.glint.renderOrder = 8;
    this.glint.frustumCulled = false;
    this.spinGroup.add(this.glint);

    // 脉冲星风星云辉光
    this.haloU = { uNoise: u(noiseTex), uSize: u(1), uStrength: u(1), uTime: u(0) };
    this.halo = new THREE.Mesh(
      new THREE.PlaneGeometry(2, 2),
      makeMaterial({ vertex: HALO_VERT, fragment: HALO_FRAG, uniforms: this.haloU, ...ADDITIVE, depthTest: false }),
    );
    this.halo.renderOrder = 2;
    this.halo.frustumCulled = false;
    this.spinGroup.add(this.halo);

    // 黑洞（全屏透镜通道）
    this.bhU = { ...camUniforms, ...skyUniforms(noiseTex, bbTex), uTime: u(0), uDisk: u(0), uDiskIn: u(3.0), uDiskOut: u(13.5), uScale: u(1) };
    this.bhMat = makeMaterial({
      vertex: FULLSCREEN_VERT, fragment: BH_FRAG, uniforms: this.bhU, defines: { BH_STEPS: 150 },
      depthTest: false, depthWrite: false,
    });
    this.bhMesh = new THREE.Mesh(fullscreenTriangle(), this.bhMat);
    this.bhMesh.frustumCulled = false;
    this.bhMesh.renderOrder = -90;

    this.spin = 0;
    this.pulse = 0;
    this._v = new THREE.Vector3();
    this._m = new THREE.Vector3();
  }

  setSteps(n) {
    if (this.bhMat.defines.BH_STEPS !== n) { this.bhMat.defines.BH_STEPS = n; this.bhMat.needsUpdate = true; }
  }

  update(dt, time, v, camera, pixelScale) {
    const ns = v.ns;
    this.spinGroup.visible = ns.visible;
    if (ns.visible) {
      this.spin += dt * ns.spinRate;
      this.spinGroup.rotation.y = this.spin;
      const R = ns.radius;
      this.spinGroup.scale.setScalar(R);
      this.nsU.uTemp.value = ns.temp;
      this.nsU.uIntensity.value = 1.0 * ns.glow;
      this.nsU.uTime.value = time;
      // 束流对准相机时产生脉冲
      this._m.copy(this.magAxis).applyAxisAngle(THREE.Object3D.DEFAULT_UP, this.spin);
      this._v.copy(camera.position).normalize();
      const al = Math.abs(this._m.dot(this._v));
      const p = smoothstep(Math.cos(0.30), Math.cos(0.05), al) * ns.beam;
      this.pulse = p;
      this.beamU.uTime.value = time;
      this.beamU.uIntensity.value = (0.9 + 1.5 * p) * ns.beam * ns.glow;
      this.lineU.uOpacity.value = 0.26 * ns.beam * ns.glow;
      this.haloU.uSize.value = 7.0;
      this.haloU.uStrength.value = ns.glow;
      this.haloU.uTime.value = time;
      this.glintU.uGlint.value = p * p * 2.6 * ns.glow;
      this.glintU.uSize.value = 7;
    } else {
      this.pulse = 0;
    }
    this.bhMesh.visible = v.bh.visible;
    if (v.bh.visible) {
      this.bhU.uTime.value = time;
      this.bhU.uDisk.value = v.bh.disk * v.bh.glow;
      this.bhU.uSkyGain.value = v.skyGain;
      this.bhU.uScale.value = v.bh.scale || 1;
    }
  }
}
