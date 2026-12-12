// 程序化深空背景：多层恒星 + 银河尘埃带（与黑洞透镜着色器共用同一套函数）
import * as THREE from 'three';
import { FULLSCREEN_VERT, PRECISION, HASH, BLACKBODY, VIEW_RAY, SKY } from './glsl.js';
import { makeMaterial } from './pipeline.js';

export function fullscreenTriangle() {
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(new Float32Array([-1, -1, 0, 3, -1, 0, -1, 3, 0]), 3));
  return g;
}

export function skyUniforms(noiseTex, bbTex) {
  const N = new THREE.Vector3(0.62, 0.60, -0.50).normalize();
  const v = new THREE.Vector3(0.9, -0.2, 0.5);
  const C = v.sub(N.clone().multiplyScalar(v.dot(N))).normalize();
  return {
    uNoise: { value: noiseTex },
    uBB: { value: bbTex },
    uGalN: { value: N },
    uGalC: { value: C },
    uSkyGain: { value: 1 },
  };
}

export function createSky({ noiseTex, bbTex, camUniforms }) {
  const uniforms = { ...camUniforms, ...skyUniforms(noiseTex, bbTex) };
  const material = makeMaterial({
    vertex: FULLSCREEN_VERT,
    fragment: /* glsl */ `
${PRECISION}
${HASH}
${BLACKBODY}
${VIEW_RAY}
${SKY}
in vec2 vUv;
out vec4 outColor;
void main() {
  outColor = vec4(sky(viewRay(vUv * 2.0 - 1.0)), 1.0);
}`,
    uniforms,
    depthTest: false,
    depthWrite: false,
  });
  const mesh = new THREE.Mesh(fullscreenTriangle(), material);
  mesh.frustumCulled = false;
  mesh.renderOrder = -100;
  return { mesh, uniforms };
}
