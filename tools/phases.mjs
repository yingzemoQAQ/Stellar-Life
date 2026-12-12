// 打印不同初始质量下各演化阶段的时间轴区间（s ∈ [0,1]）与关键物理量
import { buildTrack } from '../src/science/stellarModel.js';
const masses = process.argv.slice(2).map(Number);
for (const M of masses.length ? masses : [0.3, 1, 8, 20, 60, 100]) {
  const t = buildTrack(M);
  console.log(`M=${M} fate=${t.fate} tMS=${t.tMS.toExponential(2)} endAge=${t.endAge.toExponential(2)}`);
  for (const p of t.phases) {
    const mid = t.sample((p.s0 + p.s1) / 2);
    console.log(`  ${p.id.padEnd(9)} s=[${p.s0.toFixed(4)}, ${p.s1.toFixed(4)}]  M=${mid.M.toFixed(3)} R=${mid.R.toExponential(2)} T=${mid.T.toFixed(0)} L=${mid.L.toExponential(2)}`);
  }
}
