// 超新星：激波壳层、抛射物粒子、闪光辉光
import * as THREE from 'three';
import { PRECISION, HASH, BLACKBODY } from './glsl.js';
import { makeMaterial } from './pipeline.js';
import { mulberry32, TAU } from '../core/math.js';

const ADDITIVE = {
  transparent: true,
  blending: THREE.CustomBlending, blendEquation: THREE.AddEquation,
  blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor,
  depthWrite: false,
};

const SHOCK_VERT = /* glsl */ `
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

const SHOCK_FRAG = /* glsl */ `
${PRECISION}
uniform sampler3D uNoise;
uniform vec3 cameraPosition;
uniform float uTime;
uniform float uBright;
uniform float uAge;
in vec3 vObj;
in vec3 vN;
in vec3 vW;
out vec4 outColor;
void main() {
  vec3 V = normalize(cameraPosition - vW);
  float f = clamp(1.0 - abs(dot(normalize(vN), V)), 0.0, 1.0);
  float limb = pow(f, 3.2);
  vec3 p = normalize(vObj);
  float n1 = texture(uNoise, p * 0.9 + vec3(0.0, uTime * 0.01, 0.0)).r;
  float n2 = texture(uNoise, p * 2.3 + vec3(uTime * 0.015, 0.3, 0.0)).b;
  float n3 = texture(uNoise, p * 5.5 + vec3(0.6, 0.0, uTime * 0.02)).g;
  float fil = pow(1.0 - abs(2.0 * n2 - 1.0), 2.5);
  float tex = (0.25 + 1.4 * fil) * (0.5 + 0.9 * n3) * (0.5 + n1);
  vec3 hot = vec3(0.75, 0.85, 1.0) * 2.2;
  vec3 warm = mix(vec3(1.0, 0.42, 0.26), vec3(0.30, 0.85, 0.75), smoothstep(0.55, 0.9, n1));
  vec3 col = mix(hot, warm, smoothstep(0.0, 0.55, uAge));
  outColor = vec4(col * (limb * tex * uBright * (0.25 + 0.75 * smoothstep(0.0, 0.1, uAge))), 1.0);
}
`;

const EJ_VERT = /* glsl */ `
precision highp float;
precision highp sampler3D;
in vec4 aSeed;
in vec4 aSeed2;
uniform mat4 modelMatrix;
uniform mat4 viewMatrix;
uniform mat4 projectionMatrix;
uniform sampler3D uNoise;
uniform float uTime;
uniform float uAge;
uniform float uRadius;
uniform float uSize;
uniform float uPixelScale;
out float vAlpha;
out float vHeat;
out float vSeed;
void main() {
  vec3 dir = normalize(aSeed.xyz);
  float sp = 0.30 + 0.70 * aSeed.w;
  float n = texture(uNoise, dir * 0.9 + 0.37).r;
  float n2 = texture(uNoise, dir * 2.4 + 0.11).g;
  sp *= 0.72 + 0.56 * n;
  float grow = 1.0 - exp(-uAge * 3.2);
  float r = uRadius * (0.06 + 0.94 * sp * grow) * (0.9 + 0.2 * n2);
  vec3 pos = dir * r;
  vec4 mv = viewMatrix * modelMatrix * vec4(pos, 1.0);
  gl_Position = projectionMatrix * mv;
  gl_PointSize = clamp(uSize * (0.4 + 1.6 * aSeed2.x) * uPixelScale / max(-mv.z, 0.01), 1.0, 48.0);
  vAlpha = smoothstep(0.0, 0.05, uAge) * (1.0 - smoothstep(0.7, 3.4, uAge)) * (0.35 + 0.65 * n2);
  vHeat = clamp(1.25 - uAge * (0.5 + 0.6 * aSeed2.y) - sp * 0.15, 0.0, 1.0);
  vSeed = aSeed2.z;
}
`;

const EJ_FRAG = /* glsl */ `
${PRECISION}
${BLACKBODY}
uniform float uIntensity;
in float vAlpha;
in float vHeat;
in float vSeed;
out vec4 outColor;
void main() {
  vec2 c = gl_PointCoord - 0.5;
  float d = dot(c, c) * 4.0;
  float a = exp(-d * 4.0) * (1.0 - smoothstep(0.7, 1.0, d));
  float T = mix(2400.0 + 2600.0 * vSeed, 30000.0, clamp(vHeat, 0.0, 1.0) * clamp(vHeat, 0.0, 1.0));
  outColor = vec4(bb(T) * (a * vAlpha * uIntensity * (0.5 + 1.5 * vHeat)), 1.0);
}
`;

const FLASH_VERT = /* glsl */ `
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

const FLASH_FRAG = /* glsl */ `
${PRECISION}
uniform float uFlash;
uniform vec3 uColor;
in vec2 vLocal;
out vec4 outColor;
void main() {
  float r = length(vLocal);
  float g = exp(-r * r * 16.0) * 1.0 + exp(-r * 4.2) * 0.14;
  g *= 1.0 - smoothstep(0.75, 1.0, r);
  outColor = vec4(uColor * (g * uFlash), 1.0);
}
`;

export class Supernova {
  constructor({ noiseTex, bbTex, particles = 1 }) {
    this.group = new THREE.Group();
    const u = (v) => ({ value: v });
    this.shockU = { uNoise: u(noiseTex), uTime: u(0), uBright: u(0), uAge: u(0) };
    this.shock = new THREE.Mesh(
      new THREE.SphereGeometry(1, 96, 64),
      makeMaterial({ vertex: SHOCK_VERT, fragment: SHOCK_FRAG, uniforms: this.shockU, ...ADDITIVE, side: THREE.DoubleSide, depthTest: true }),
    );
    this.shock.renderOrder = 5;
    this.shock.frustumCulled = false;
    this.group.add(this.shock);

    const N = Math.round(16000 * particles);
    const s1 = new Float32Array(N * 4), s2 = new Float32Array(N * 4);
    const pr = mulberry32(31337);
    for (let i = 0; i < N; i++) {
      const z = pr() * 2 - 1, a = pr() * TAU, r = Math.sqrt(1 - z * z);
      s1[i * 4] = r * Math.cos(a); s1[i * 4 + 1] = z; s1[i * 4 + 2] = r * Math.sin(a); s1[i * 4 + 3] = pr();
      s2[i * 4] = pr(); s2[i * 4 + 1] = pr(); s2[i * 4 + 2] = pr(); s2[i * 4 + 3] = pr();
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(N * 3), 3));
    g.setAttribute('aSeed', new THREE.BufferAttribute(s1, 4));
    g.setAttribute('aSeed2', new THREE.BufferAttribute(s2, 4));
    this.ejU = {
      uBB: u(bbTex), uNoise: u(noiseTex), uTime: u(0), uAge: u(0), uRadius: u(1), uSize: u(0.02),
      uPixelScale: u(1000), uIntensity: u(0),
    };
    this.ejecta = new THREE.Points(g, makeMaterial({ vertex: EJ_VERT, fragment: EJ_FRAG, uniforms: this.ejU, ...ADDITIVE, depthTest: true }));
    this.ejecta.renderOrder = 6;
    this.ejecta.frustumCulled = false;
    this.group.add(this.ejecta);

    this.flashU = { uFlash: u(0), uSize: u(10), uColor: u(new THREE.Vector3(0.85, 0.92, 1.0)) };
    this.flash = new THREE.Mesh(
      new THREE.PlaneGeometry(2, 2),
      makeMaterial({ vertex: FLASH_VERT, fragment: FLASH_FRAG, uniforms: this.flashU, ...ADDITIVE, depthTest: false }),
    );
    this.flash.renderOrder = 7;
    this.flash.frustumCulled = false;
    this.group.add(this.flash);
  }

  update(time, v, pixelScale) {
    const sh = v.shock, ej = v.ejecta;
    this.shock.visible = sh.visible && sh.bright > 0.001;
    if (this.shock.visible) {
      this.shock.scale.setScalar(sh.radius);
      this.shockU.uTime.value = time;
      this.shockU.uBright.value = sh.bright;
      this.shockU.uAge.value = ej.age;
    }
    this.ejecta.visible = ej.visible && ej.intensity > 0.001;
    if (this.ejecta.visible) {
      const eu = this.ejU;
      eu.uTime.value = time;
      eu.uAge.value = ej.age;
      eu.uRadius.value = ej.radius;
      eu.uSize.value = ej.radius * 0.004;
      eu.uPixelScale.value = pixelScale;
      eu.uIntensity.value = ej.intensity * 0.5;
    }
    this.flash.visible = v.flashBright > 0.002;
    if (this.flash.visible) {
      this.flashU.uFlash.value = v.flashBright;
      this.flashU.uSize.value = Math.max(v.frame.radius * 1.25, 3);
    }
  }
}
