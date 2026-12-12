// 赫罗图（Canvas 2D）：零龄主序、当前恒星演化轨迹（按阶段着色）、实时位置标记；可叠加多条对比轨迹
import { zams } from '../science/stellarModel.js';

const LOG_T_HOT = 4.65, LOG_T_COOL = 3.25;   // 横轴：左热右冷
const LOG_L_MIN = -5.2, LOG_L_MAX = 6.6;
const SUP = { '-': '⁻', '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹' };
const sup = (n) => String(n).split('').map((c) => (c in SUP ? SUP[c] : c)).join('');

export const COMPARE_COLORS = ['#8fb4ff', '#ffb673', '#7fe0c4', '#ff8fa8'];

let zamsCache = null;
function zamsLine() {
  if (!zamsCache) {
    zamsCache = [];
    for (let i = 0; i <= 80; i++) {
      const M = 0.1 * Math.pow(1000, i / 80);
      const z = zams(M);
      zamsCache.push({ M, logT: Math.log10(z.T), logL: Math.log10(z.L) });
    }
  }
  return zamsCache;
}

export class HRDiagram {
  constructor(canvas, { compact = false } = {}) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.compact = compact;
    this.tracks = [];
    this.cursor = null;
    this.dirty = true;
    this._w = 0; this._h = 0; this._dpr = 1;
    this.margin = compact ? { l: 40, r: 14, t: 14, b: 30 } : { l: 34, r: 10, t: 12, b: 24 };
  }

  /** @param list [{ track, color?, active }] */
  setTracks(list) {
    this.tracks = list.map((t) => ({ ...t, path: t.path || t.track.hrPath(t.active ? 720 : 360) }));
    this.dirty = true;
  }

  setCursor(s, st) {
    if (!this.cursor || Math.abs(this.cursor.s - s) > 0.0004 || this.cursor.st.phase !== st.phase) {
      this.cursor = { s, st };
      this.dirty = true;
    }
  }

  resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = this.canvas.clientWidth, h = this.canvas.clientHeight;
    if (!w || !h) return false;
    if (w === this._w && h === this._h && dpr === this._dpr) return false;
    this._w = w; this._h = h; this._dpr = dpr;
    this.canvas.width = Math.round(w * dpr);
    this.canvas.height = Math.round(h * dpr);
    this.dirty = true;
    return true;
  }

  X(logT) { const m = this.margin; return m.l + ((LOG_T_HOT - logT) / (LOG_T_HOT - LOG_T_COOL)) * (this._w - m.l - m.r); }
  Y(logL) { const m = this.margin; return this._h - m.b - ((logL - LOG_L_MIN) / (LOG_L_MAX - LOG_L_MIN)) * (this._h - m.t - m.b); }

  /** 点击位置 → 当前轨迹上最近的点（用于跳转）；没有命中返回 null */
  pick(cssX, cssY, maxPx = 16) {
    const tr = this.tracks.find((t) => t.active);
    if (!tr) return null;
    const m = this.margin;
    const x0 = m.l, x1 = this._w - m.r, y0 = m.t, y1 = this._h - m.b;
    let best = null, bd = maxPx * maxPx;
    for (const p of tr.path) {
      if (!p.ok) continue;
      const px = this.X(p.logT), py = this.Y(p.logL);
      if (px < x0 || px > x1 || py < y0 || py > y1) continue;
      const dx = px - cssX, dy = py - cssY;
      const d = dx * dx + dy * dy;
      if (d < bd) { bd = d; best = p; }
    }
    return best;
  }

  draw(force = false) {
    const sized = this.resize();
    if (!sized && !this.dirty && !force) return;
    if (!this._w || !this._h) return;
    this.dirty = false;
    const g = this.ctx, w = this._w, h = this._h, m = this.margin;
    g.setTransform(this._dpr, 0, 0, this._dpr, 0, 0);
    g.clearRect(0, 0, w, h);
    const x0 = m.l, x1 = w - m.r, y0 = m.t, y1 = h - m.b;
    const mono = getComputedStyle(document.documentElement).getPropertyValue('--mono') || 'monospace';

    // 网格
    g.lineWidth = 1;
    g.font = `10px ${mono}`;
    g.textBaseline = 'middle';
    for (let l = -5; l <= 6; l++) {
      const y = Math.round(this.Y(l)) + 0.5;
      if (y < y0 || y > y1) continue;
      g.strokeStyle = l === 0 ? 'rgba(255,255,255,0.16)' : 'rgba(255,255,255,0.06)';
      g.beginPath(); g.moveTo(x0, y); g.lineTo(x1, y); g.stroke();
      if (l % 2 === 0) {
        g.fillStyle = 'rgba(238,242,248,0.42)';
        g.textAlign = 'right';
        g.fillText(l === 0 ? '1' : `10${sup(l)}`, x0 - 6, y);
      }
    }
    for (let l = 3; l <= 4; l += 0.5) {
      const x = Math.round(this.X(l)) + 0.5;
      g.strokeStyle = 'rgba(255,255,255,0.06)';
      g.beginPath(); g.moveTo(x, y0); g.lineTo(x, y1); g.stroke();
      g.fillStyle = 'rgba(238,242,248,0.42)';
      g.textAlign = 'center';
      g.fillText(`10${sup(l)}`, x, y1 + 11);
    }
    g.fillStyle = 'rgba(238,242,248,0.40)';
    g.textAlign = 'left';
    g.fillText('L / L☉', x0 - 28, y0 - 4);
    g.textAlign = 'right';
    g.fillText('T / K   ← 热', x1, y1 + 22);

    // 零龄主序
    const z = zamsLine();
    g.strokeStyle = 'rgba(255,255,255,0.20)';
    g.lineWidth = 1;
    g.beginPath();
    z.forEach((p, i) => { const x = this.X(p.logT), y = this.Y(p.logL); if (i) g.lineTo(x, y); else g.moveTo(x, y); });
    g.stroke();
    g.fillStyle = 'rgba(238,242,248,0.34)';
    g.textAlign = 'left';
    for (const M of [1, 10, 100]) {
      const p = z.find((q) => q.M >= M);
      g.fillText(`${M}`, this.X(p.logT) + 5, this.Y(p.logL) + 7);
    }
    g.fillText('零龄主序', this.X(z[0].logT) - 4, this.Y(z[0].logL) - 9);

    g.lineJoin = 'round';
    g.lineCap = 'round';
    const cur = this.cursor ? this.cursor.s : 0;
    const multi = this.tracks.length > 1;
    // 轨迹裁剪到绘图区（超新星峰值光度、中子星温度远超坐标范围）
    g.save();
    g.beginPath(); g.rect(x0, y0, x1 - x0, y1 - y0); g.clip();
    // 对比轨迹（单色；图例见右侧表格的色点）
    for (const t of this.tracks) {
      if (t.active) continue;
      g.globalAlpha = 0.85;
      g.lineWidth = 1.3;
      this._strokePath(g, t.path, 0, 1, t.color || COMPARE_COLORS[0]);
      g.globalAlpha = 1;
    }
    // 当前轨迹：未来段暗、已走过段亮（对比模式下同样用单色）
    const act = this.tracks.find((t) => t.active);
    if (act) {
      const col = multi ? act.color : null;
      g.lineWidth = 1.1;
      g.globalAlpha = 0.38;
      this._strokePath(g, act.path, 0, 1, col);
      g.globalAlpha = 1;
      g.lineWidth = 1.9;
      this._strokePath(g, act.path, 0, cur, col);
    }
    g.restore();
    // 当前位置（超出坐标范围时贴在边缘并减淡）
    const st = this.cursor && this.cursor.st;
    if (st && st.T >= 1000 && st.L > 0) {
      const cx = this.X(st.logT), cy = this.Y(st.logL);
      const inside = cx >= x0 && cx <= x1 && cy >= y0 && cy <= y1;
      const x = Math.min(x1, Math.max(x0, cx)), y = Math.min(y1, Math.max(y0, cy));
      const acc = getComputedStyle(document.documentElement).getPropertyValue('--accent').trim() || '#ffd9a0';
      g.globalAlpha = inside ? 1 : 0.5;
      if (inside) {
        const rg = g.createRadialGradient(x, y, 0, x, y, 16);
        rg.addColorStop(0, acc + 'aa');
        rg.addColorStop(1, acc + '00');
        g.fillStyle = rg;
        g.beginPath(); g.arc(x, y, 16, 0, Math.PI * 2); g.fill();
      }
      g.fillStyle = '#fff';
      g.beginPath(); g.arc(x, y, 3.2, 0, Math.PI * 2); g.fill();
      g.strokeStyle = acc;
      g.lineWidth = 1.4;
      g.beginPath(); g.arc(x, y, 6.2, 0, Math.PI * 2); g.stroke();
      g.globalAlpha = 1;
    }
  }

  _strokePath(g, path, s0, s1, color) {
    if (s1 <= s0) return;
    for (const run of this._runs(path)) {
      const pts = run.pts;
      if (pts[pts.length - 1].s < s0 || pts[0].s > s1) continue;
      g.strokeStyle = color || this._phaseColor(run.phase);
      g.beginPath();
      let started = false;
      for (let i = 0; i < pts.length; i++) {
        const p = pts[i];
        if (p.s < s0) continue;
        if (p.s > s1) {
          const q = pts[i - 1];
          if (q && started) {
            const k = (s1 - q.s) / (p.s - q.s);
            g.lineTo(this.X(q.logT + (p.logT - q.logT) * k), this.Y(q.logL + (p.logL - q.logL) * k));
          }
          break;
        }
        const x = this.X(p.logT), y = this.Y(p.logL);
        if (started) g.lineTo(x, y);
        else { g.moveTo(x, y); started = true; }
      }
      if (started) g.stroke();
    }
  }

  // 把轨迹切成"同阶段且连续"的折线段（不连续处与无温度处断开）
  _runs(path) {
    if (path._runs) return path._runs;
    const runs = [];
    let cur = null;
    for (const p of path) {
      if (!p.ok) { cur = null; continue; }
      if (!cur || p.snap || p.phase !== cur.phase) { cur = { phase: p.phase, pts: [] }; runs.push(cur); }
      cur.pts.push(p);
    }
    path._runs = runs;
    return runs;
  }

  _phaseColor(phaseIndex) {
    const tr = this.tracks.find((t) => t.active);
    const ph = tr && tr.track.phases[phaseIndex];
    return ph ? ph.meta.color : '#ffffff';
  }
}
