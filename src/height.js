import { areas, near, far } from './path.js';
export const extent = 18432;
export const clamp = (x, lo = 0, hi = 1) => Math.min(hi, Math.max(lo, x));
export function smooth(a, b, x) {
  const t = clamp((x - a) / (b - a));
  return t * t * (3 - 2 * t);
}
export function seedRandom(seed) {
  return () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  };
}
const random = seedRandom(17177),
  table = Float32Array.from({ length: 65536 }, () => random() * 2 - 1);
export function noise(x, z) {
  const i = Math.floor(x),
    j = Math.floor(z),
    i1 = (i + 1) & 255,
    i0 = i & 255,
    j0 = (j & 255) << 8,
    j1 = ((j + 1) & 255) << 8;
  let a = x - i,
    b = z - j;
  a = a * a * (3 - 2 * a);
  b = b * b * (3 - 2 * b);
  return (
    ((1 - a) * table[j0 + i0] + a * table[j0 + i1]) * (1 - b) +
    ((1 - a) * table[j1 + i0] + a * table[j1 + i1]) * b
  );
}
export function createHeight(buffer) {
  const data = new Int16Array(buffer),
    size = 1537;
  if (data.length !== size * size) throw Error('高程文件不完整');
  function raw(x, z) {
    const a = clamp(x / 24 + 768, 0, 1535.99999),
      b = clamp(z / 24 + 768, 0, 1535.99999);
    const i = a | 0,
      j = b | 0,
      p = j * size + i,
      u = a - i,
      v = b - j;
    return (
      0.25 *
      ((data[p] * (1 - u) + data[p + 1] * u) * (1 - v) +
        (data[p + size] * (1 - u) + data[p + size + 1] * u) * v)
    );
  }
  function height(x, z) {
    let h = raw(x, z);
    if (x > -698 && x < -433 && z > 1286 && z < 1422) h += (-2.053 - h) * smooth(1286, 1292, z);
    const d = Math.max(Math.abs(x), Math.abs(z));
    const mix = 1 - smooth(4730, 5119, d);
    if (d >= 5120) return h;
    const detail =
      noise(x * 0.026, z * 0.028) * 2.11 +
      noise(x * 0.071, z * 0.077) * 1.011 +
      noise(x * 0.189, z * 0.214) * 0.492;
    h += mix * (detail * smooth(0.52, 15, h) - 2.53 * (1 - smooth(0, 3.554, h)));
    if (x < -1387 || x > 1514 || z < -3328 || z > 1652) return h;
    const f = far(x, z, true);
    if (f && h > -0.31) {
      const target = f.y - 1.367 - 0.076 * f.d + detail * 0.862;
      h += (target - h) * (1 - smooth(11, 81, f.d)) * 0.729;
    }
    for (const a of areas) {
      const gap = Math.max(0, a[0] - x, x - a[2], a[1] - z, z - a[3]);
      if (gap < a[5]) h += (a[4] - 0.782 - h) * (1 - smooth(0.629, a[5], gap));
    }
    const p = near(x, z);
    if (p)
      h +=
        (p.y - 0.823 - Math.min(0.39, p.d * 0.073) - h) * (1 - smooth(p.width + 2.37, 12.82, p.d));
    const coast = x > 207 && x < 954 ? easternShore(z) : null;
    if (coast !== null) {
      const dx = coast - x;
      const u = (1 - smooth(25, 74, dx)) * smooth(-45, -15, dx);
      const v =
        z < -300
          ? smooth(-1711, -1658, z) * (1 - smooth(-552, -483, z))
          : smooth(-229, -183, z) * (1 - smooth(294, 342, z));
      h += (0.086 * dx + 0.061 * detail - h) * u * v;
    }
    if (p && p.d < p.width + 2.8) h = Math.min(h, p.y - 0.846);
    for (const r of areas) {
      if (x > r[0] - 1.1 && x < r[2] + 1.1 && z > r[1] - 1.1 && z < r[3] + 1.1)
        h = Math.min(h, r[4] - 0.604);
    }
    if (x > 699 && x < 765 && z > 618 && z < 638) {
      const cut = smooth(699, 706, x) * (1 - smooth(2, 9, Math.abs(z - 628.4)));
      h += (-2.71 - h) * cut;
    }
    if (x > -113 && x < 113 && z > 64 && z < 130) h = Math.min(h, 10.372);
    return h;
  }
  return { height, raw };
}
// Sea and shore share a vertical datum. Zero-elevation DSM water pixels
// become a shallow floor below the continuous geometric sea surface.
export const beaches = [
  [
    [-229, 331],
    [-189, 319],
    [-91, 343],
    [18, 354],
    [130, 387],
    [237, 369],
    [342, 407],
  ],
  [
    [-1711, 855],
    [-1632, 758],
    [-1536, 691],
    [-1440, 677],
    [-1344, 679],
    [-1248, 651],
    [-1152, 633],
    [-1056, 610],
    [-960, 585],
    [-864, 565],
    [-768, 541],
    [-672, 523],
    [-576, 496],
    [-483, 548],
  ],
];
export function easternShore(z) {
  const l = beaches.find((p) => z >= p[0][0] && z <= p.at(-1)[0]);
  if (!l) return null;
  for (let i = 1; i < l.length; i++) {
    const a = l[i - 1],
      b = l[i];
    if (z <= b[0]) {
      const t = (z - a[0]) / (b[0] - a[0]);
      return a[1] + (b[1] - a[1]) * t + 1.112 * Math.sin(z * 0.086) + 0.526 * Math.sin(z * 0.251);
    }
  }
  return null;
}
