// 相机：自由环绕（拖拽旋转 / 滚轮缩放 / 双指捏合）+ 自动运镜导演
import * as THREE from 'three';
import { clamp, damp, smoothstep, DEG } from '../core/math.js';

export class CameraRig {
  constructor(camera, dom) {
    this.camera = camera;
    this.dom = dom;
    this.dirAz = 0.75;
    this.dirEl = 0.3;
    this.userAz = 0;
    this.userEl = 0;
    this.zoom = 1;
    this.auto = true;
    this.idle = 99;
    this.logDist = Math.log(40);
    this.shiftY = 0.07;
    this.shiftTarget = 0.07;
    this.boost = 0;
    this.tanHalf = Math.tan((camera.fov * DEG) / 2);
    this.time = 0;
    this.pointers = new Map();
    this.pinchDist = 0;
    this.onUserInput = null;
    this._target = new THREE.Vector3();
    this._up = new THREE.Vector3();
    this._bind();
  }

  _bind() {
    const el = this.dom;
    el.addEventListener('pointerdown', (e) => {
      if (e.button !== undefined && e.button !== 0 && e.pointerType === 'mouse') return;
      el.setPointerCapture?.(e.pointerId);
      this.pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (this.pointers.size === 2) {
        const [a, b] = [...this.pointers.values()];
        this.pinchDist = Math.hypot(a.x - b.x, a.y - b.y);
      }
      this._touch();
    });
    el.addEventListener('pointermove', (e) => {
      const p = this.pointers.get(e.pointerId);
      if (!p) return;
      const dx = e.clientX - p.x, dy = e.clientY - p.y;
      p.x = e.clientX; p.y = e.clientY;
      if (this.pointers.size === 1) {
        const k = 0.0052;
        this.userAz -= dx * k;
        this.userEl = clamp(this.userEl + dy * k, -1.45, 1.45);
      } else if (this.pointers.size === 2) {
        const [a, b] = [...this.pointers.values()];
        const d = Math.hypot(a.x - b.x, a.y - b.y);
        if (this.pinchDist > 0 && d > 0) this.zoom = clamp(this.zoom * (this.pinchDist / d), 0.05, 14);
        this.pinchDist = d;
      }
      this._touch();
    });
    const end = (e) => {
      this.pointers.delete(e.pointerId);
      this.pinchDist = 0;
    };
    el.addEventListener('pointerup', end);
    el.addEventListener('pointercancel', end);
    el.addEventListener('wheel', (e) => {
      e.preventDefault();
      const dy = e.deltaMode === 1 ? e.deltaY * 32 : e.deltaY;
      this.zoom = clamp(this.zoom * Math.exp(dy * 0.0011), 0.05, 14);
      this._touch();
    }, { passive: false });
    el.addEventListener('dblclick', () => this.resetView());
  }

  _touch() {
    this.idle = 0;
    if (this.onUserInput) this.onUserInput();
  }

  resetView() {
    this.userAz = 0; this.userEl = 0; this.zoom = 1; this.idle = 99;
  }

  /** 跳转后加快推拉，避免慢吞吞地穿越尺度 */
  kick() { this.boost = 1.6; }

  setAuto(on) { this.auto = !!on; }

  update(dt, frame) {
    this.time += dt;
    this.idle += dt;
    this.boost = Math.max(0, this.boost - dt);
    const cam = this.camera;
    this.tanHalf = Math.tan((cam.fov * DEG) / 2);

    const engage = this.auto ? smoothstep(3.5, 6.5, this.idle) : 0;
    this.dirAz += frame.azRate * dt * engage;
    this.dirEl += (frame.el * DEG - this.dirEl) * (1 - Math.exp(-1.1 * dt)) * engage;

    const az = this.dirAz + this.userAz;
    const el = clamp(this.dirEl + this.userEl, -1.48, 1.48);
    const breathe = 1 + 0.03 * Math.sin(this.time * 0.19);
    const distT = (frame.radius * 2) / (frame.fill * this.tanHalf) * breathe;
    const rate = this.boost > 0 ? 4.6 : 2.6;
    this.logDist = damp(this.logDist, Math.log(distT), rate, dt);
    const dist = Math.exp(this.logDist) * this.zoom;

    const ce = Math.cos(el);
    cam.position.set(Math.sin(az) * ce * dist, Math.sin(el) * dist, Math.cos(az) * ce * dist);
    cam.up.set(0, 1, 0);
    cam.lookAt(0, 0, 0);
    cam.updateMatrixWorld();
    this._up.setFromMatrixColumn(cam.matrixWorld, 1);
    this.shiftY = damp(this.shiftY, this.shiftTarget, 3, dt);
    const k = this.shiftY * dist * this.tanHalf;
    cam.position.addScaledVector(this._up, -k);
    this._target.set(0, 0, 0).addScaledVector(this._up, -k);
    cam.lookAt(this._target);
    cam.near = Math.max(0.01, dist * 0.02);
    cam.far = Math.max(4000, dist * 60);
    cam.updateProjectionMatrix();
    cam.updateMatrixWorld();
    this.distance = dist;
  }
}
