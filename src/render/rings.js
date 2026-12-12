// 行星轨道参考环：与恒星使用同一压缩尺度 rVis()，因此"恒星吞没行星"的相对关系是自洽的
import * as THREE from 'three';
import { PLANET_ORBITS, AU_RSUN } from '../science/constants.js';
import { rVis } from './visual.js';
import { makeMaterial } from './pipeline.js';
import { TAU, smoothstep } from '../core/math.js';

const VERT = /* glsl */ `
precision highp float;
in vec4 aRing;
uniform mat4 viewMatrix;
uniform mat4 projectionMatrix;
uniform float uWidth;
uniform float uVis[8];
out float vSide;
out float vVis;
void main() {
  float r = aRing.x + aRing.z * uWidth;
  vec3 p = vec3(cos(aRing.y) * r, 0.0, sin(aRing.y) * r);
  vSide = aRing.z;
  vVis = uVis[int(aRing.w + 0.5)];
  gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
}
`;
const FRAG = /* glsl */ `
precision highp float;
uniform vec3 uColor;
uniform float uOpacity;
in float vSide;
in float vVis;
out vec4 outColor;
void main() {
  float a = clamp(1.0 - vSide * vSide, 0.0, 1.0);
  outColor = vec4(uColor * (pow(a, 0.8) * uOpacity * vVis), 1.0);
}
`;

export class OrbitRings {
  constructor() {
    const SEG = 360;
    const data = [];
    const idx = [];
    this.orbits = PLANET_ORBITS.map((o) => ({ ...o, radius: rVis(o.au * AU_RSUN) }));
    this.orbits.forEach((o, k) => {
      const base = data.length / 4;
      for (let i = 0; i <= SEG; i++) {
        const a = (i / SEG) * TAU;
        data.push(o.radius, a, -1, k, o.radius, a, 1, k);
        if (i < SEG) {
          const p = base + i * 2;
          idx.push(p, p + 1, p + 2, p + 1, p + 3, p + 2);
        }
      }
    });
    const g = new THREE.BufferGeometry();
    g.setAttribute('aRing', new THREE.BufferAttribute(new Float32Array(data), 4));
    g.setIndex(idx);
    this.uniforms = { uWidth: { value: 0.02 }, uOpacity: { value: 0 }, uColor: { value: new THREE.Vector3(0.62, 0.74, 1.0) }, uVis: { value: new Array(this.orbits.length).fill(0) } };
    this.mesh = new THREE.Mesh(g, makeMaterial({
      vertex: VERT, fragment: FRAG, uniforms: this.uniforms,
      transparent: true, blending: THREE.CustomBlending, blendEquation: THREE.AddEquation,
      blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor, depthWrite: false, depthTest: true, side: THREE.DoubleSide,
    }));
    this.mesh.renderOrder = 1;
    this.mesh.frustumCulled = false;
    this._p = new THREE.Vector3();
    this.anchors = this.orbits.map((o) => ({ name: o.name, au: o.au, radius: o.radius, x: 0, y: 0, alpha: 0 }));
  }

  /**
   * @returns 标签锚点（屏幕像素坐标与透明度）
   */
  update(v, camera, width, height, tanHalfFov, safeBottom = 150) {
    const dist = camera.position.length();
    const worldPerPx = (2 * dist * tanHalfFov) / Math.max(1, height);
    this.uniforms.uWidth.value = worldPerPx * 1.15;
    this.uniforms.uOpacity.value = (v.rings * 0.30) / v.exposure;
    this.mesh.visible = v.rings > 0.003;
    // 只有当轨道半径落在画面内（且相机在环外）时才显示，避免近处环带糊满画面
    const halfHWorld = dist * tanHalfFov;
    for (let i = 0; i < this.orbits.length; i++) {
      const ratio = this.orbits[i].radius / halfHWorld;
      this.uniforms.uVis.value[i] = 1 - smoothstep(1.15, 1.75, ratio);
    }
    const az = Math.atan2(camera.position.x, camera.position.z);
    const sx = Math.sin(az), cz = Math.cos(az);
    const starR = v.star.visible ? v.star.radius : 0;
    const halfH = height / 2;
    for (const a of this.anchors) {
      let alpha = 0;
      if (v.rings > 0.003 && a.radius > starR * 1.06) {
        this._p.set(sx * a.radius, 0, cz * a.radius).project(camera);
        const x = (this._p.x * 0.5 + 0.5) * width;
        const y = (-this._p.y * 0.5 + 0.5) * height;
        const starPx = (starR / (dist * tanHalfFov)) * halfH;
        const dy = Math.abs(y - height / 2);
        const inside = this._p.z < 1 && x > 60 && x < width - 60 && y > 70 && y < height - safeBottom;
        const fit = (a.radius / (dist * tanHalfFov)) * halfH < height * 0.47;
        if (inside && fit && dy > starPx + 16) alpha = Math.min(1, (a.radius / starR - 1.06) * 4);
        a.x = x; a.y = y;
      }
      a.alpha += (alpha - a.alpha) * 0.15;
    }
    return this.anchors;
  }
}
