// 渲染管线：HDR 场景 → 体积合成 → Bloom → AgX 色调映射 → 屏幕
import * as THREE from 'three';
import { FULLSCREEN_VERT, PRECISION, HASH } from './glsl.js';
import { DEG } from '../core/math.js';

export function makeMaterial({ vertex, fragment, uniforms = {}, defines = {}, ...rest }) {
  return new THREE.RawShaderMaterial({
    glslVersion: THREE.GLSL3,
    vertexShader: vertex,
    fragmentShader: fragment,
    uniforms,
    defines,
    ...rest,
  });
}

export function sharedUniforms(u) {
  return u;
}

const COMBINE_FRAG = /* glsl */ `
${PRECISION}
uniform sampler2D tScene;
uniform sampler2D tVol;
uniform vec2 uVolTexel;
in vec2 vUv;
out vec4 outColor;
void main() {
  vec3 scene = texture(tScene, vUv).rgb;
  // 3×3 帐篷滤波上采样，压低体积步进噪点
  vec4 v = texture(tVol, vUv) * 4.0;
  v += (texture(tVol, vUv + vec2(uVolTexel.x, 0.0)) + texture(tVol, vUv - vec2(uVolTexel.x, 0.0))
      + texture(tVol, vUv + vec2(0.0, uVolTexel.y)) + texture(tVol, vUv - vec2(0.0, uVolTexel.y))) * 2.0;
  v += texture(tVol, vUv + uVolTexel) + texture(tVol, vUv - uVolTexel)
     + texture(tVol, vUv + vec2(uVolTexel.x, -uVolTexel.y)) + texture(tVol, vUv + vec2(-uVolTexel.x, uVolTexel.y));
  v /= 16.0;
  outColor = vec4(scene * clamp(v.a, 0.0, 1.0) + v.rgb, 1.0);
}
`;

const DOWN_FRAG = /* glsl */ `
${PRECISION}
uniform sampler2D tSrc;
uniform vec2 uTexel;
uniform float uKaris;
in vec2 vUv;
out vec4 outColor;
float luma(vec3 c) { return dot(c, vec3(0.2126, 0.7152, 0.0722)); }
vec3 S(float x, float y) { return texture(tSrc, vUv + vec2(x, y) * uTexel).rgb; }
float kw(vec3 c) { return 1.0 / (1.0 + luma(c)); }
void main() {
  vec3 a = S(-2.0, -2.0), b = S(0.0, -2.0), c = S(2.0, -2.0);
  vec3 d = S(-2.0, 0.0), e = S(0.0, 0.0), f = S(2.0, 0.0);
  vec3 g = S(-2.0, 2.0), h = S(0.0, 2.0), i = S(2.0, 2.0);
  vec3 j = S(-1.0, -1.0), k = S(1.0, -1.0), l = S(-1.0, 1.0), m = S(1.0, 1.0);
  if (uKaris > 0.5) {
    // 首级：拦截 NaN / Inf，避免单个坏像素经金字塔扩散到整屏
    if (any(isnan(a)) || any(isnan(b)) || any(isnan(c)) || any(isnan(d)) || any(isnan(e)) || any(isnan(f))
      || any(isnan(g)) || any(isnan(h)) || any(isnan(i)) || any(isnan(j)) || any(isnan(k)) || any(isnan(l)) || any(isnan(m))) {
      outColor = vec4(0.0, 0.0, 0.0, 1.0); return;
    }
    a = min(a, vec3(6.0e4)); b = min(b, vec3(6.0e4)); c = min(c, vec3(6.0e4));
    d = min(d, vec3(6.0e4)); e = min(e, vec3(6.0e4)); f = min(f, vec3(6.0e4));
    g = min(g, vec3(6.0e4)); h = min(h, vec3(6.0e4)); i = min(i, vec3(6.0e4));
    j = min(j, vec3(6.0e4)); k = min(k, vec3(6.0e4)); l = min(l, vec3(6.0e4)); m = min(m, vec3(6.0e4));
    vec3 g0 = (a + b + d + e) * 0.25, g1 = (b + c + e + f) * 0.25;
    vec3 g2 = (d + e + g + h) * 0.25, g3 = (e + f + h + i) * 0.25;
    vec3 g4 = (j + k + l + m) * 0.25;
    float w0 = kw(g0), w1 = kw(g1), w2 = kw(g2), w3 = kw(g3), w4 = kw(g4);
    float ws = (w0 + w1 + w2 + w3) * 0.125 + w4 * 0.5;
    outColor = vec4((g0 * w0 + g1 * w1 + g2 * w2 + g3 * w3) * 0.125 + g4 * w4 * 0.5, 1.0) / ws;
  } else {
    outColor = vec4(e * 0.125 + (a + c + g + i) * 0.03125 + (b + d + f + h) * 0.0625 + (j + k + l + m) * 0.125, 1.0);
  }
}
`;

const UP_FRAG = /* glsl */ `
${PRECISION}
uniform sampler2D tSrc;
uniform sampler2D tBase;
uniform vec2 uTexel;
uniform float uRadius;
uniform float uMix;
in vec2 vUv;
out vec4 outColor;
void main() {
  vec2 d = uTexel * uRadius;
  vec3 s = texture(tSrc, vUv).rgb * 4.0;
  s += (texture(tSrc, vUv + vec2(d.x, 0.0)).rgb + texture(tSrc, vUv - vec2(d.x, 0.0)).rgb
      + texture(tSrc, vUv + vec2(0.0, d.y)).rgb + texture(tSrc, vUv - vec2(0.0, d.y)).rgb) * 2.0;
  s += texture(tSrc, vUv + d).rgb + texture(tSrc, vUv - d).rgb
     + texture(tSrc, vUv + vec2(d.x, -d.y)).rgb + texture(tSrc, vUv + vec2(-d.x, d.y)).rgb;
  s /= 16.0;
  outColor = vec4(mix(texture(tBase, vUv).rgb, s, uMix), 1.0);
}
`;

const FINAL_FRAG = /* glsl */ `
${PRECISION}
${HASH}
uniform sampler2D tScene;
uniform sampler2D tBloom;
uniform float uBloom;
uniform float uExposure;
uniform float uVignette;
uniform float uGrain;
uniform float uTime;
uniform float uFade;
uniform float uCA;
uniform float uLookPower;
uniform float uLookSat;
uniform vec2 uRes;
in vec2 vUv;
out vec4 outColor;

const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
  vec3(1.6605, -0.1246, -0.0182), vec3(-0.5876, 1.1329, -0.1006), vec3(-0.0728, -0.0083, 1.1187));
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
  vec3(0.6274, 0.0691, 0.0164), vec3(0.3293, 0.9195, 0.0880), vec3(0.0433, 0.0113, 0.8956));
const mat3 AgXInsetMatrix = mat3(
  vec3(0.856627153315983, 0.137318972929847, 0.11189821299995),
  vec3(0.0951212405381588, 0.761241990602591, 0.0767994186031903),
  vec3(0.0482516061458583, 0.101439036467562, 0.811302368396859));
const mat3 AgXOutsetMatrix = mat3(
  vec3(1.1271005818144368, -0.1413297634984383, -0.14132976349843826),
  vec3(-0.11060664309660323, 1.157823702216272, -0.11060664309660294),
  vec3(-0.016493938717834573, -0.016493938717834257, 1.2519364065950405));
const float AgxMinEv = -12.47393;
const float AgxMaxEv = 4.026069;

vec3 agxContrast(vec3 x) {
  vec3 x2 = x * x;
  vec3 x4 = x2 * x2;
  return 15.5 * x4 * x2 - 40.14 * x4 * x + 31.96 * x4 - 6.868 * x2 * x + 0.4298 * x2 + 0.1191 * x - 0.00232;
}
vec3 agx(vec3 color) {
  color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
  color = AgXInsetMatrix * color;
  color = max(color, 1e-10);
  color = log2(color);
  color = (color - AgxMinEv) / (AgxMaxEv - AgxMinEv);
  color = clamp(color, 0.0, 1.0);
  color = agxContrast(color);
  float l = dot(color, vec3(0.2126, 0.7152, 0.0722));
  color = pow(max(color, 0.0), vec3(uLookPower));
  color = l + uLookSat * (color - l);
  color = AgXOutsetMatrix * color;
  color = pow(max(vec3(0.0), color), vec3(2.2));
  color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
  return clamp(color, 0.0, 1.0);
}
vec3 toSRGB(vec3 c) {
  return mix(c * 12.92, 1.055 * pow(max(c, 0.0), vec3(1.0 / 2.4)) - 0.055, step(0.0031308, c));
}
void main() {
  vec2 c = vUv - 0.5;
  float r2 = dot(c, c);
  vec2 off = c * r2 * uCA;
  vec3 hdr = vec3(texture(tScene, vUv - off).r, texture(tScene, vUv).g, texture(tScene, vUv + off).b);
  vec3 col = hdr + texture(tBloom, vUv).rgb * uBloom;
  col *= uExposure;
  col *= 1.0 - uVignette * smoothstep(0.10, 0.62, r2);
  col = agx(col);
  col = toSRGB(col);
  float n = hash12(gl_FragCoord.xy + fract(uTime * 7.31) * 517.0) - 0.5;
  float lum = dot(col, vec3(0.2126, 0.7152, 0.0722));
  col += n * (uGrain * (1.0 - 0.6 * lum) + 1.5 / 255.0);
  outColor = vec4(max(col, 0.0) * uFade, 1.0);
}
`;

export const QUALITY_PRESETS = {
  low: { label: '低', scale: 0.6, maxDpr: 1, msaa: 0, volScale: 0.4, volSteps: 28, bloomLevels: 5, particles: 0.4, starDetail: 0 },
  medium: { label: '中', scale: 0.8, maxDpr: 1, msaa: 2, volScale: 0.5, volSteps: 40, bloomLevels: 6, particles: 0.7, starDetail: 1 },
  high: { label: '高', scale: 1.0, maxDpr: 1.25, msaa: 4, volScale: 0.5, volSteps: 56, bloomLevels: 6, particles: 1.0, starDetail: 1 },
  ultra: { label: '极致', scale: 1.0, maxDpr: 2, msaa: 4, volScale: 0.75, volSteps: 80, bloomLevels: 7, particles: 1.0, starDetail: 2 },
};
export const QUALITY_ORDER = ['low', 'medium', 'high', 'ultra'];

export class Pipeline {
  constructor(canvas) {
    this.canvas = canvas;
    const renderer = new THREE.WebGLRenderer({
      canvas, antialias: false, alpha: false, depth: false, stencil: false,
      powerPreference: 'high-performance', preserveDrawingBuffer: false,
    });
    this.renderer = renderer;
    renderer.autoClear = false;
    renderer.outputColorSpace = THREE.LinearSRGBColorSpace;
    renderer.toneMapping = THREE.NoToneMapping;
    renderer.setPixelRatio(1);
    renderer.info.autoReset = false;

    this.gl = renderer.getContext();
    this.isWebGL2 = typeof WebGL2RenderingContext !== 'undefined' && this.gl instanceof WebGL2RenderingContext;
    this.floatOK = !!renderer.extensions.get('EXT_color_buffer_float') || !!renderer.extensions.get('EXT_color_buffer_half_float');

    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(40, 1, 0.1, 4000);
    this.camera.position.set(0, 0, 10);

    // 全屏三角形
    const tri = new THREE.BufferGeometry();
    tri.setAttribute('position', new THREE.BufferAttribute(new Float32Array([-1, -1, 0, 3, -1, 0, -1, 3, 0]), 3));
    this.fsMesh = new THREE.Mesh(tri, null);
    this.fsMesh.frustumCulled = false;
    this.fsCam = new THREE.Camera();

    this.camUniforms = {
      uCamRight: { value: new THREE.Vector3(1, 0, 0) },
      uCamUp: { value: new THREE.Vector3(0, 1, 0) },
      uCamFwd: { value: new THREE.Vector3(0, 0, -1) },
      uCamPos: { value: new THREE.Vector3(0, 0, 10) },
      uTanHalfFov: { value: 0.36 },
      uAspect: { value: 1 },
      uPixAngle: { value: 0.001 },
    };

    const u = (v) => ({ value: v });
    this.matCombine = makeMaterial({
      vertex: FULLSCREEN_VERT, fragment: COMBINE_FRAG,
      uniforms: { tScene: u(null), tVol: u(null), uVolTexel: u(new THREE.Vector2()) },
      depthTest: false, depthWrite: false,
    });
    this.matDown = makeMaterial({
      vertex: FULLSCREEN_VERT, fragment: DOWN_FRAG,
      uniforms: { tSrc: u(null), uTexel: u(new THREE.Vector2()), uKaris: u(0) },
      depthTest: false, depthWrite: false,
    });
    this.matUp = makeMaterial({
      vertex: FULLSCREEN_VERT, fragment: UP_FRAG,
      uniforms: { tSrc: u(null), tBase: u(null), uTexel: u(new THREE.Vector2()), uRadius: u(1), uMix: u(0.6) },
      depthTest: false, depthWrite: false,
    });
    this.finalUniforms = {
      tScene: u(null), tBloom: u(null),
      uBloom: u(0.14), uExposure: u(1), uVignette: u(0.34), uGrain: u(0.012), uTime: u(0),
      uFade: u(1), uCA: u(0.005), uLookPower: u(1.12), uLookSat: u(1.18), uRes: u(new THREE.Vector2()),
    };
    this.matFinal = makeMaterial({
      vertex: FULLSCREEN_VERT, fragment: FINAL_FRAG, uniforms: this.finalUniforms,
      depthTest: false, depthWrite: false,
    });

    this.volume = null; // 由外部设置：{ active, render(renderer, target, pipeline) }
    this.qualityName = 'high';
    this.quality = { ...QUALITY_PRESETS.high };
    this.width = 1; this.height = 1;
    this.frame = 0;
    this.targets = null;
    this.onQualityChange = null;
  }

  setQuality(name) {
    if (!QUALITY_PRESETS[name]) return;
    this.qualityName = name;
    this.quality = { ...QUALITY_PRESETS[name] };
    this.resize(this.cssWidth || this.canvas.clientWidth || 1280, this.cssHeight || this.canvas.clientHeight || 720, true);
    if (this.onQualityChange) this.onQualityChange(this.quality, name);
  }

  resize(cssW, cssH, force = false) {
    this.cssWidth = cssW; this.cssHeight = cssH;
    const dpr = Math.min(window.devicePixelRatio || 1, this.quality.maxDpr);
    const w = Math.max(2, Math.round(cssW * dpr * this.quality.scale));
    const h = Math.max(2, Math.round(cssH * dpr * this.quality.scale));
    if (!force && w === this.width && h === this.height) return;
    this.width = w; this.height = h;
    this.renderer.setSize(w, h, false);
    this.camera.aspect = cssW / Math.max(1, cssH);
    this.camera.updateProjectionMatrix();
    this._buildTargets();
  }

  _buildTargets() {
    if (this.targets) {
      for (const t of this.targets.all) t.dispose();
    }
    const { width: w, height: h, quality: q } = this;
    const type = this.floatOK ? THREE.HalfFloatType : THREE.UnsignedByteType;
    const base = { type, format: THREE.RGBAFormat, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, generateMipmaps: false };
    const all = [];
    const mk = (tw, th, opts = {}) => {
      const t = new THREE.WebGLRenderTarget(Math.max(1, tw), Math.max(1, th), { ...base, ...opts });
      all.push(t);
      return t;
    };
    const rtScene = mk(w, h, { depthBuffer: true, samples: q.msaa });
    const vw = Math.round(w * q.volScale), vh = Math.round(h * q.volScale);
    const rtVol = mk(vw, vh);
    const rtComp = mk(w, h);
    const down = [], up = [];
    let bw = w, bh = h;
    for (let i = 0; i < q.bloomLevels; i++) {
      bw = Math.max(2, Math.round(bw / 2)); bh = Math.max(2, Math.round(bh / 2));
      down.push(mk(bw, bh));
      if (i < q.bloomLevels - 1) up.push(mk(bw, bh));
    }
    this.targets = { all, rtScene, rtVol, rtComp, down, up, vw, vh };
  }

  updateCameraUniforms() {
    const cam = this.camera;
    cam.updateMatrixWorld();
    const e = cam.matrixWorld.elements;
    const cu = this.camUniforms;
    cu.uCamRight.value.set(e[0], e[1], e[2]);
    cu.uCamUp.value.set(e[4], e[5], e[6]);
    cu.uCamFwd.value.set(-e[8], -e[9], -e[10]);
    cu.uCamPos.value.set(e[12], e[13], e[14]);
    cu.uTanHalfFov.value = Math.tan((cam.fov * DEG) / 2);
    cu.uAspect.value = cam.aspect;
    cu.uPixAngle.value = (2 * cu.uTanHalfFov.value) / Math.max(1, this.height);
  }

  _blit(material, target) {
    this.fsMesh.material = material;
    this.renderer.setRenderTarget(target);
    this.renderer.render(this.fsMesh, this.fsCam);
  }

  render(time) {
    const r = this.renderer;
    const T = this.targets;
    this.frame++;
    r.info.reset();
    this.updateCameraUniforms();

    // 1) 场景
    r.setRenderTarget(T.rtScene);
    r.setClearColor(0x000000, 1);
    r.clear(true, true, false);
    r.render(this.scene, this.camera);

    // 2) 体积（半分辨率）与合成
    let comp = T.rtScene;
    if (this.volume && this.volume.active) {
      this.volume.render(r, T.rtVol, this);
      const cu = this.matCombine.uniforms;
      cu.tScene.value = T.rtScene.texture;
      cu.tVol.value = T.rtVol.texture;
      cu.uVolTexel.value.set(1 / T.vw, 1 / T.vh);
      this._blit(this.matCombine, T.rtComp);
      comp = T.rtComp;
    }

    // 3) Bloom：逐级降采样 + 逐级升采样
    const n = T.down.length;
    const du = this.matDown.uniforms;
    let src = comp;
    for (let i = 0; i < n; i++) {
      du.tSrc.value = src.texture;
      du.uTexel.value.set(1 / src.width, 1 / src.height);
      du.uKaris.value = i === 0 ? 1 : 0;
      this._blit(this.matDown, T.down[i]);
      src = T.down[i];
    }
    const uu = this.matUp.uniforms;
    let acc = T.down[n - 1];
    for (let i = n - 2; i >= 0; i--) {
      uu.tSrc.value = acc.texture;
      uu.tBase.value = T.down[i].texture;
      uu.uTexel.value.set(1 / acc.width, 1 / acc.height);
      uu.uRadius.value = 1.0;
      uu.uMix.value = 0.62;
      this._blit(this.matUp, T.up[i]);
      acc = T.up[i];
    }

    // 4) 合成输出
    const fu = this.finalUniforms;
    fu.tScene.value = comp.texture;
    fu.tBloom.value = acc.texture;
    fu.uTime.value = time;
    fu.uRes.value.set(this.width, this.height);
    this._blit(this.matFinal, null);
  }
}
