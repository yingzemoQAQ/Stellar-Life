// 物理常数与单位换算（IAU 2015 / CODATA 2018）
export const T_SUN = 5772;                 // K, 太阳有效温度
export const R_SUN_KM = 695700;            // km
export const AU_KM = 149597870.7;          // km
export const AU_RSUN = AU_KM / R_SUN_KM;   // 1 AU ≈ 215.03 R☉
export const PC_AU = 206264.8;             // 1 pc = 206265 AU
export const M_SUN_KG = 1.98847e30;        // kg
export const L_SUN_W = 3.828e26;           // W
export const G_SI = 6.6743e-11;
export const C_SI = 299792458;
export const SIGMA_SB = 5.670374419e-8;
export const AGE_UNIVERSE_YR = 13.8e9;     // 宇宙年龄（Planck 2018）
export const YEAR_S = 3.15576e7;
export const RS_KM_PER_MSUN = 2.95325;     // 史瓦西半径 km / M☉
export const NS_RADIUS_KM = 10;

// 太阳系行星轨道半长轴（AU），用于尺度参照环
export const PLANET_ORBITS = [
  { key: 'mercury', name: '水星', au: 0.387 },
  { key: 'venus', name: '金星', au: 0.723 },
  { key: 'earth', name: '地球', au: 1.0 },
  { key: 'mars', name: '火星', au: 1.524 },
  { key: 'jupiter', name: '木星', au: 5.203 },
  { key: 'saturn', name: '土星', au: 9.537 },
  { key: 'uranus', name: '天王星', au: 19.19 },
  { key: 'neptune', name: '海王星', au: 30.07 },
];

export const MASS_MIN = 0.1;
export const MASS_MAX = 100;
