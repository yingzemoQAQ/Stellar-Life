// 科学模型自检：node tests/science.test.mjs
import {
  buildTrack, zams, msLifetime, fateOf, finalWDMass, wdRadius, lumFrom, spectralType,
} from '../src/science/stellarModel.js';
import { T_SUN, AGE_UNIVERSE_YR, MASS_MIN, MASS_MAX } from '../src/science/constants.js';

let failed = 0, passed = 0;
const ok = (cond, msg) => { if (cond) passed++; else { failed++; console.error('  ✗ ' + msg); } };
const near = (a, b, rel, msg) => ok(Math.abs(a - b) <= rel * Math.abs(b), `${msg}: got ${a}, expected ≈${b}`);
const section = (t) => console.log('\n■ ' + t);

section('零龄主序');
{
  const z = zams(1);
  near(z.R, 1, 1e-9, '太阳 R'); near(z.L, 1, 1e-9, '太阳 L'); near(z.T, T_SUN, 1e-9, '太阳 T');
  ok(spectralType(5772) === 'G2', `太阳光谱型应为 G2，得到 ${spectralType(5772)}`);
  for (const M of [0.1, 0.5, 2, 10, 100]) {
    const z2 = zams(M);
    near(z2.L, lumFrom(z2.R, z2.T), 1e-9, `ZAMS 斯特藩–玻尔兹曼自洽 M=${M}`);
  }
  // 单调性：质量越大，半径、温度、光度越大
  let prev = zams(0.1);
  for (let M = 0.15; M <= 100; M *= 1.05) {
    const z3 = zams(M);
    ok(z3.R > prev.R && z3.T > prev.T && z3.L > prev.L, `ZAMS 应随质量单调增加 M=${M.toFixed(2)}`);
    prev = z3;
  }
}

section('主序寿命');
near(msLifetime(1) / 1e9, 10, 0.01, '1 M☉ 主序寿命 (Gyr)');
ok(msLifetime(10) > 1.5e7 && msLifetime(10) < 3.5e7, `10 M☉ 主序寿命应在 15–35 Myr，得到 ${msLifetime(10)}`);
ok(msLifetime(0.5) > AGE_UNIVERSE_YR, '0.5 M☉ 主序寿命应超过宇宙年龄');
ok(msLifetime(100) > 1e6 && msLifetime(100) < 5e6, `100 M☉ 主序寿命应在 1–5 Myr，得到 ${msLifetime(100)}`);
{
  let prev = Infinity;
  for (let M = 0.1; M <= 100; M *= 1.05) { const t = msLifetime(M); ok(t < prev, `寿命应随质量递减 M=${M.toFixed(2)}`); prev = t; }
}

section('演化结局与残骸质量');
const FATE_CASES = [
  [0.1, 'wd-he'], [0.3, 'wd-he'], [0.49, 'wd-he'], [0.5, 'wd'], [1, 'wd'], [3, 'wd'], [7.9, 'wd'],
  [8, 'ns'], [10, 'ns'], [20, 'ns'], [24.9, 'ns'], [25, 'bh'], [40, 'bh'], [100, 'bh'],
];
for (const [M, f] of FATE_CASES) ok(fateOf(M) === f, `M=${M} 结局应为 ${f}，得到 ${fateOf(M)}`);
ok(finalWDMass(1) > 0.45 && finalWDMass(1) < 0.6, `1 M☉ 白矮星质量 ~0.5，得到 ${finalWDMass(1)}`);
ok(finalWDMass(7.9) < 1.15, `白矮星质量应低于钱德拉塞卡极限，得到 ${finalWDMass(7.9)}`);
ok(wdRadius(0.5) > 0.011 && wdRadius(0.5) < 0.017, `0.5 M☉ 白矮星半径 ~0.013 R☉，得到 ${wdRadius(0.5)}`);
ok(wdRadius(1.0) < wdRadius(0.5), '白矮星半径应随质量增大而减小');

section('轨迹结构与连续性');
const masses = [0.1, 0.2, 0.49, 0.5, 0.7, 1, 1.5, 2.2, 3, 5, 7.9, 8, 10, 15, 20, 24.9, 25, 30, 40, 60, 100];
for (const M of masses) {
  const tr = buildTrack(M);
  const ids = tr.phases.map(p => p.id).join('→');
  const tag = `M=${M}`;
  ok(tr.phases[0].id === 'cloud' && tr.phases[1].id === 'protostar' && tr.phases[2].id === 'ms', `${tag} 前三阶段应为 云→原恒星→主序: ${ids}`);
  ok(Math.abs(tr.phases[0].s0) < 1e-12 && Math.abs(tr.phases[tr.phases.length - 1].s1 - 1) < 1e-12, `${tag} 时间轴应覆盖 [0,1]`);
  for (let i = 1; i < tr.phases.length; i++) {
    ok(Math.abs(tr.phases[i].s0 - tr.phases[i - 1].s1) < 1e-12, `${tag} 阶段 ${i} 时间轴应首尾相接`);
    ok(tr.phases[i].t0 >= tr.phases[i - 1].t1 - 1e-6 * tr.phases[i].t0, `${tag} 阶段 ${i} 年龄应单调`);
    ok(tr.phases[i].duration > 0, `${tag} 阶段 ${tr.phases[i].id} 时长应为正`);
  }
  const expectLast = { 'wd-he': 'wd', wd: 'wd', ns: 'ns', bh: 'bh' }[tr.fate];
  ok(tr.phases[tr.phases.length - 1].id === expectLast, `${tag} 末阶段应为 ${expectLast}: ${ids}`);
  ok(tr.phases.some(p => p.id === 'ms') && (tr.fate === 'ns' || tr.fate === 'bh' || tr.phases.some(p => p.id === 'giant') || M < 0.5), `${tag} 路径完整: ${ids}`);

  // 逐点扫描
  let prevAge = -1, prevGroup = -1, maxJumpR = 0, maxJumpT = 0;
  const N = 4000;
  for (let i = 0; i <= N; i++) {
    const st = tr.sample(i / N);
    ok(Number.isFinite(st.age) && Number.isFinite(st.M) && Number.isFinite(st.R) && Number.isFinite(st.L), `${tag} s=${(i / N).toFixed(4)} 数值有限`);
    ok(st.age >= prevAge - 1e-9 * Math.max(1, prevAge), `${tag} 年龄应单调 s=${(i / N).toFixed(4)} (${prevAge} → ${st.age})`);
    prevAge = st.age;
    ok(st.M > 0 && st.M <= M * 1.0001, `${tag} 质量应在 (0, M0] 内: ${st.M}`);
    ok(st.R > 0, `${tag} 半径为正`);
    if (st.phase.id === 'bh') ok(st.T === 0 && st.L > 0, `${tag} 黑洞阶段 T=0, L>0`);
    else {
      ok(st.T > 0, `${tag} 温度为正`);
      if (!st.explicitL) near(st.L, lumFrom(st.R, st.T), 1e-9, `${tag} 斯特藩–玻尔兹曼自洽 s=${(i / N).toFixed(4)}`);
    }
    if (st.group === prevGroup) {
      maxJumpR = Math.max(maxJumpR, Math.abs(Math.log(st.R) - Math.log(tr.sample((i - 1) / N).R)));
      maxJumpT = Math.max(maxJumpT, Math.abs(Math.log(st.T + 1) - Math.log(tr.sample((i - 1) / N).T + 1)));
    }
    prevGroup = st.group;
  }
  // 相邻采样（1/4000 时间轴）之间不应出现非物理跳变。
  // 允许的快速变化：超新星激波突破（温度数十倍）、红超巨星→沃尔夫–拉叶星（半径数百倍）。
  ok(maxJumpR < 0.2, `${tag} 连续段内相邻采样 ΔlnR 应平滑，最大 ${maxJumpR.toFixed(3)}`);
  ok(maxJumpT < 0.75, `${tag} 连续段内相邻采样 ΔlnT 应平滑，最大 ${maxJumpT.toFixed(3)}`);
  const hp = tr.hrPath(720);
  ok(hp.length === 721 && hp.every(p => p.ok || Number.isNaN(p.logT)), `${tag} HR 轨迹长度`);
}

section('极端与非法输入');
{
  for (const bad of [NaN, -5, 0, Infinity, -Infinity, 'abc', null, undefined]) {
    const tr = buildTrack(bad);
    ok(Number.isFinite(tr.M0) && tr.M0 >= MASS_MIN && tr.M0 <= MASS_MAX, `非法输入 ${String(bad)} 应被钳制，得到 ${tr.M0}`);
    const st = tr.sample(0.5);
    ok(Number.isFinite(st.R) && Number.isFinite(st.T) && Number.isFinite(st.L), `非法输入 ${String(bad)} 采样有限`);
  }
  for (const s of [-1, 0, 0.5, 1, 2, NaN]) {
    const st = buildTrack(1).sample(s);
    ok(Number.isFinite(st.age) && st.R > 0, `s=${s} 采样应有效`);
  }
  ok(buildTrack(1e9).M0 === MASS_MAX && buildTrack(1e-9).M0 === MASS_MIN, '超范围质量应钳制到 [0.1, 100]');
}

section('关键物理量抽查');
{
  const sun = buildTrack(1);
  const ms0 = sun.sample(sun.phases[2].s0);
  near(ms0.T, 5772, 1e-6, '太阳 ZAMS 温度');
  const msEnd = sun.sample(sun.phases[2].s1 - 1e-6);
  ok(msEnd.R > 1.3 && msEnd.R < 1.7 && msEnd.L > 1.4 && msEnd.L < 2.4, `太阳 TAMS: R=${msEnd.R.toFixed(2)} L=${msEnd.L.toFixed(2)}`);
  const tip = sun.sample(sun.phases[3].s0 + 0.46 * (sun.phases[3].s1 - sun.phases[3].s0));
  ok(tip.R > 100 && tip.R < 200 && tip.T > 3000 && tip.T < 3600, `太阳 RGB 顶: R=${tip.R.toFixed(0)} T=${tip.T.toFixed(0)}`);
  const wdEnd = sun.sample(1);
  ok(wdEnd.R < 0.02 && wdEnd.T < 8000 && wdEnd.L < 1e-2, `太阳 100 亿年冷却后: R=${wdEnd.R.toFixed(4)} T=${wdEnd.T.toFixed(0)} L=${wdEnd.L.toExponential(2)}`);

  const m10 = buildTrack(10);
  const rsg = m10.sample(m10.phases[3].s0 + 0.5 * (m10.phases[3].s1 - m10.phases[3].s0));
  ok(rsg.R > 300 && rsg.R < 1000 && rsg.T > 3400 && rsg.T < 3900, `10 M☉ 红超巨星: R=${rsg.R.toFixed(0)} T=${rsg.T.toFixed(0)} L=${rsg.L.toExponential(2)}`);

  const m40 = buildTrack(40);
  ok(m40.phases.some(p => p.id === 'wr'), '40 M☉ 应经过沃尔夫–拉叶星阶段');
  const wr = m40.sample(m40.phases.find(p => p.id === 'wr').s0 + 0.5 * (m40.phases.find(p => p.id === 'wr').s1 - m40.phases.find(p => p.id === 'wr').s0));
  ok(wr.T > 40000 && wr.R < 15, `40 M☉ WR: T=${wr.T.toFixed(0)} R=${wr.R.toFixed(1)}`);
  ok(m40.remnantMass > 4 && m40.remnantMass < 20, `40 M☉ 黑洞质量: ${m40.remnantMass.toFixed(1)}`);
}

section('演化路线总表');
console.log('  M0     光谱型  主序寿命      结局        残骸质量   路径');
for (const M of [0.1, 0.3, 0.6, 1, 2, 5, 8, 10, 20, 25, 40, 100]) {
  const tr = buildTrack(M);
  const life = tr.tMS;
  const lifeStr = life > 1e12 ? `${(life / 1e12).toFixed(1)} Tyr` : life > 1e9 ? `${(life / 1e9).toFixed(2)} Gyr` : `${(life / 1e6).toFixed(1)} Myr`;
  console.log(`  ${String(M).padEnd(6)} ${tr.spectral.padEnd(6)} ${lifeStr.padEnd(12)} ${tr.fateName.padEnd(8)} ${tr.remnantMass.toFixed(2).padEnd(8)} ${tr.phases.map(p => p.name).join(' → ')}`);
}

console.log(`\n${failed === 0 ? '✓ 全部通过' : '✗ 存在失败'} — 通过 ${passed} 项，失败 ${failed} 项`);
process.exit(failed === 0 ? 0 : 1);
