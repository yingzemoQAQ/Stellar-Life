// 数值与时间格式化（中文科普读法）
const SUP = { '-': '⁻', '+': '', '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹' };
export const sup = (n) => String(n).split('').map((c) => (c in SUP ? SUP[c] : c)).join('');

const YEAR_S = 31557600;

/** 有效数字 n 位的紧凑写法；极大 / 极小值用 ×10ⁿ */
export function sig(x, n = 3) {
  if (!Number.isFinite(x)) return '—';
  const ax = Math.abs(x);
  if (ax === 0) return '0';
  if (ax >= 1e5 || ax < 1e-3) {
    const e = Math.floor(Math.log10(ax));
    const m = x / Math.pow(10, e);
    return `${trimZeros(m.toFixed(Math.max(0, n - 1)))}×10${sup(e)}`;
  }
  const s = x.toPrecision(n);
  if (s.includes('e')) return Number(x).toLocaleString('en-US', { maximumSignificantDigits: n });
  return trimZeros(s);
}

function trimZeros(s) {
  if (!s.includes('.')) return s;
  return s.replace(/\.?0+$/, '');
}

/** 带千分位的整数（温度等） */
export function int(x) {
  if (!Number.isFinite(x)) return '—';
  return Math.round(x).toLocaleString('en-US');
}

/** 时间跨度：秒 → 天 → 年 → 万年 → 亿年 */
export function formatSpan(yr) {
  if (!Number.isFinite(yr)) return '—';
  if (yr < 0) yr = 0;
  if (yr >= 1e8) return `${sig(yr / 1e8, 3)} 亿年`;
  if (yr >= 1e4) return `${sig(yr / 1e4, 3)} 万年`;
  if (yr >= 1) return `${sig(yr, 3)} 年`;
  const d = yr * 365.25;
  if (d >= 1) return `${sig(d, 3)} 天`;
  const s = yr * YEAR_S;
  if (s >= 1) return `${sig(s, 3)} 秒`;
  return '< 1 秒';
}

/** 恒星年龄：零点为云核开始坍缩，负值（尚未开始）显示为 0 */
export const formatAge = (yr) => formatSpan(Math.max(0, yr));

export function formatMass(M) {
  if (!Number.isFinite(M)) return '—';
  if (M >= 10) return M.toFixed(1);
  if (M >= 1) return M.toFixed(2);
  return M.toFixed(2);
}

export function formatLum(L) {
  if (!Number.isFinite(L)) return '—';
  if (L >= 1e5 || (L > 0 && L < 1e-3)) return sig(L, 3);
  return sig(L, 3);
}

export function formatLog(x) {
  if (!Number.isFinite(x)) return '—';
  return (x >= 0 ? '+' : '−') + Math.abs(x).toFixed(2);
}
