// +X east, +Z south, Y above mean sea level, metres. The local origin
// lies by Puji Temple. Only the surrounding relief comes from GLO-30.
const { hypot, min, max, ceil, floor, abs } = Math;
export const marks = {
  ferry: [-570, 4.62, 1273],
  pier: [-570, 4.62, 1214],
  welcome: [-836, 9.21, 1002],
  arch: [-914, 14.22, 761],
  town: [-622, 15.71, 524],
  road: [-260, 19.177, 281],
  tablet: [0, 14.17, 151],
  pond: [0, 14.17, 98],
  gate: [0, 14.17, 43],
  pagoda: [91, 14.17, 43],
  beach: [282, 8.12, 23],
  sand: [306, 4.19, -103],
  cliff: [425, 18.26, -419],
  long: [462, 5.441, -663],
  bay: [547, 4.627, -1046],
  cape: [618, 6.761, -1474],
  fayu: [652, 18.34, -1751],
  south: [652, 22.89, -1818],
  spring: [652, 30.86, -1862],
  dragon: [652, 37.827, -1899],
  courtyard: [652, 46.47, -1932],
  clouds: [584, 67.11, -1991],
  path: [471, 105.81, -2142],
  rest: [341, 155.46, -2371],
  zheng: [262, 204.42, -2549],
  summit: [331, 250.39, -2816],
  huiji: [381, 250.39, -2841],
  isle: [462, 245.81, -2748],
  peak: [480, 291.3, -2592],
  kings: [0, 17.24, 14],
  yuan: [0, 20.331, -23],
  rear: [26, 20.331, -65],
  stone: [-169, 29.392, 43],
  heart: [-416, 88.53, 57],
  turtle: [-718, 101.89, 108],
  rock: [-991, 66.93, 171],
  old: [-1104, 41.667, 297],
  west: [-941, 9.541, 513],
  pavilion: [299, 10.337, 284],
  bamboo: [561, 18.124, 534],
  buchu: [671, 19.37, 587],
  tide: [681, 19.37, 629],
  lane: [524, 14.19, 777],
  pathSea: [651, 27.46, 986],
  southgate: [731, 39.35, 1124],
  courts: [730, 46.121, 1206],
  courte: [730, 46.121, 1274],
  guanyin: [695, 46.121, 1274],
};
const lanes = [];
export const main = [],
  branch = [],
  palace = [],
  climb = [];
const dot = (a, b, t) => a + (b - a) * t;
const blend = (a, b, t) => [dot(a[0], b[0], t), dot(a[1], b[1], t)];
const len = (a, b) => hypot(a[0] - b[0], a[1] - b[1]);
const xz = ([x, y, z]) => [x, z];
function curve(nodes) {
  const path = [nodes[0]];
  for (let i = 1; i < nodes.length - 1; i++) {
    const a = nodes[i - 1],
      b = nodes[i],
      c = nodes[i + 1];
    const r = min(45, len(a, b) * 0.36, len(b, c) * 0.36);
    const p = blend(b, a, r / len(b, a)),
      q = blend(b, c, r / len(b, c));
    for (let j = 0, n = ceil(1.6 * r); j <= n; j++) {
      const t = j / n;
      path.push(blend(blend(p, b, t), blend(b, q, t), t));
    }
  }
  path.push(nodes.at(-1));
  const distances = [0];
  for (let i = 1; i < path.length; i++)
    distances.push(distances[i - 1] + len(path[i - 1], path[i]));
  return {
    length: distances.at(-1),
    at(d) {
      let lo = 0,
        hi = path.length - 1;
      while (hi - lo > 1) {
        const i = (lo + hi) >> 1;
        if (distances[i] < d) lo = i;
        else hi = i;
      }
      return blend(path[lo], path[hi], (d - distances[lo]) / (distances[hi] - distances[lo]));
    },
  };
}
export function offset(p, d = 0, h = 0) {
  return [p.x + p.nz * d, p.y + h, p.z - p.nx * d];
}
function stage(
  route,
  name,
  a,
  b,
  nodes,
  steps = 0,
  width = 2.21,
  flatIn = 0,
  flatOut = 0,
  railing = true,
) {
  const start = typeof a === 'string' ? marks[a] : a,
    end = typeof b === 'string' ? marks[b] : b;
  const { length, at } = curve([xz(start), ...nodes, xz(end)]);
  const count = steps || ceil(length / 1.93);
  const climb = length - flatIn - flatOut;
  const data = [];
  function sample(d, y) {
    const [x, z] = at(d),
      [ax, az] = at(max(0, d - 0.31)),
      [bx, bz] = at(min(length, d + 0.31));
    const dl = hypot(bx - ax, bz - az);
    data.push({ x, y, z, nx: (bx - ax) / dl, nz: (bz - az) / dl, d });
  }
  for (let i = 0, n = ceil(flatIn / 2); i < n; i++) sample((i * flatIn) / n, start[1]);
  for (let i = 0; i <= count; i++)
    sample(flatIn + (climb * i) / count, dot(start[1], end[1], i / count));
  for (let i = 1, n = ceil(flatOut / 2); i <= n; i++)
    sample(length - flatOut + (i * flatOut) / n, end[1]);
  const lane = { name, data, width, steps, length, railing };
  lanes.push(lane);
  route.push(lane);
  return lane;
}
export const loop = [];
function chain(route, first, segments) {
  for (const [name, end, steps, entry, exit, bends, width = 1.921, railing = true] of segments) {
    stage(route, name, first, end, bends, steps, width, entry, exit, railing);
    first = end;
  }
}
chain(main, 'ferry', [
  ['客运码头', 'pier', 0, 0, 0, [], 4.153, false],
  [
    '山门',
    'welcome',
    0,
    31,
    30,
    [
      [-736, 1184],
      [-807, 1131],
      [-836, 1084],
    ],
    3.918,
    false,
  ],
  [
    '入三摩地',
    'arch',
    28,
    35,
    36,
    [
      [-836, 932],
      [-914, 866],
    ],
    2.941,
    false,
  ],
  [
    '海防石道',
    'town',
    0,
    26,
    34,
    [
      [-914, 652],
      [-832, 584],
      [-768, 604],
      [-660, 524],
    ],
    2.779,
    false,
  ],
  [
    '山麓',
    'road',
    0,
    28,
    7,
    [
      [-497, 524],
      [-391, 422],
      [-360, 334],
    ],
    2.477,
    false,
  ],
  [
    '御碑亭',
    'tablet',
    0,
    6,
    135,
    [
      [-180, 253],
      [-74, 151],
    ],
    2.75,
    false,
  ],
  ['海印池', 'pond', 0, 0, 0, [], 2.816, false],
  ['湖心亭', 'gate', 0, 0, 0, [], 2.816, false],
  ['多宝塔', 'pagoda', 0, 0, 0, [], 2.472, false],
  [
    '百步沙',
    'beach',
    0,
    41,
    16,
    [
      [144, 43],
      [220, 23],
    ],
    2.23,
    false,
  ],
  ['沙岸', 'sand', 0, 18, 8, [[311, -24]], 2.283, false],
  [
    '朝阳阁',
    'cliff',
    83,
    13,
    21,
    [
      [309, -165],
      [347, -271],
      [421, -323],
    ],
    2.117,
  ],
  [
    '千步沙',
    'long',
    75,
    24,
    12,
    [
      [467, -457],
      [442, -577],
    ],
    2.199,
  ],
  ['海滨步道', 'bay', 0, 12, 12, [[511, -844]], 2.226, false],
  ['听潮', 'cape', 0, 12, 8, [[591, -1252]], 2.334, false],
  [
    '法雨寺',
    'fayu',
    67,
    24,
    26,
    [
      [634, -1593],
      [652, -1662],
    ],
    2.457,
  ],
  ['莲池', 'south', 26, 39, 17, [], 2.256, false],
  ['天王殿', 'spring', 46, 12, 11, [], 2.246, false],
  ['九龙殿', 'dragon', 41, 13, 9, [], 2.231, false],
  ['大雄宝殿', 'courtyard', 50, 8, 7, [], 2.219, false],
  [
    '香云路口',
    'clouds',
    118,
    64,
    11,
    [
      [652, -1943],
      [594, -1943],
      [584, -1961],
    ],
    2.122,
  ],
  [
    '古道',
    'path',
    233,
    11,
    7,
    [
      [560, -2054],
      [487, -2073],
      [517, -2117],
    ],
    1.857,
  ],
  [
    '香云亭',
    'rest',
    285,
    7,
    21,
    [
      [445, -2179],
      [371, -2192],
      [398, -2247],
      [332, -2289],
      [381, -2324],
      [341, -2336],
    ],
    1.955,
  ],
  [
    '石坊',
    'zheng',
    288,
    16,
    8,
    [
      [341, -2433],
      [276, -2444],
      [303, -2503],
      [262, -2524],
    ],
    1.951,
  ],
  [
    '佛顶山',
    'summit',
    282,
    8,
    33,
    [
      [254, -2631],
      [306, -2664],
      [289, -2742],
      [331, -2776],
    ],
    1.913,
  ],
  ['慧济寺', 'huiji', 0, 0, 0, [[331, -2841]], 2.172, false],
]);
chain(palace, 'gate', [
  ['普济寺', 'kings', 18, 9, 9, [], 2.24, false],
  ['圆通宝殿', 'yuan', 18, 15, 11, [], 2.197, false],
  ['东廊', 'rear', 0, 0, 0, [[26, -23]], 2.114, false],
]);
chain(branch, 'beach', [
  [
    '观海亭',
    'pavilion',
    0,
    32,
    23,
    [
      [277, 147],
      [258, 226],
    ],
    2.25,
    false,
  ],
  [
    '紫竹林',
    'bamboo',
    46,
    26,
    23,
    [
      [325, 336],
      [357, 446],
      [480, 518],
    ],
    2.216,
  ],
  [
    '不肯去观音院',
    'buchu',
    0,
    30,
    32,
    [
      [626, 534],
      [646, 587],
    ],
    2.12,
    false,
  ],
  ['潮音洞', 'tide', 0, 0, 0, [[681, 596]], 2.26, false],
  [
    '南天门',
    'lane',
    0,
    39,
    7,
    [
      [613, 629],
      [573, 686],
    ],
    2.158,
  ],
  [
    '龙湾岗',
    'pathSea',
    76,
    9,
    5,
    [
      [507, 829],
      [542, 894],
      [651, 940],
    ],
    2.121,
  ],
  [
    '观音道场',
    'southgate',
    68,
    6,
    23,
    [
      [651, 1036],
      [731, 1081],
    ],
    2.361,
  ],
  ['莲花道', 'courts', 39, 26, 25, [], 2.853, false],
  ['观音广场', 'courte', 0, 0, 0, [], 3.177, false],
  ['南海观音', 'guanyin', 0, 0, 0, [], 3.41, false],
]);
chain(climb, 'gate', [
  ['西天门', 'stone', 89, 118, 11, [[-111, 43]], 2.174],
  [
    '心字石',
    'heart',
    347,
    14,
    24,
    [
      [-243, 45],
      [-279, 85],
      [-334, 57],
    ],
    1.982,
  ],
  [
    '二龟听法',
    'turtle',
    76,
    21,
    18,
    [
      [-510, 57],
      [-599, 89],
      [-681, 108],
    ],
    2.094,
  ],
  [
    '磐陀石',
    'rock',
    203,
    19,
    23,
    [
      [-817, 138],
      [-876, 111],
      [-953, 171],
    ],
    2.023,
  ],
  [
    '观音古洞',
    'old',
    148,
    25,
    14,
    [
      [-1046, 171],
      [-1061, 214],
      [-1104, 256],
    ],
    1.956,
  ],
  [
    '西海岸',
    'west',
    189,
    15,
    8,
    [
      [-1104, 361],
      [-1055, 407],
      [-972, 411],
    ],
    2.047,
  ],
  [
    '山口',
    'arch',
    27,
    11,
    55,
    [
      [-976, 588],
      [-959, 696],
      [-922, 733],
    ],
    2.116,
    false,
  ],
]);
chain(loop, 'huiji', [
  [
    '云路',
    'isle',
    0,
    32,
    5,
    [
      [398, -2841],
      [428, -2815],
      [462, -2794],
    ],
    2.127,
  ],
  [
    '佛顶山峰顶',
    'peak',
    259,
    5,
    19,
    [
      [525, -2721],
      [497, -2681],
      [537, -2630],
      [480, -2616],
    ],
    1.861,
  ],
]);
export const areas = [
  [-602, 1184, -538, 1287, 4.62, 16],
  [-862, 971, -811, 1030, 9.21, 17],
  [-944, 732, -876, 789, 14.22, 17],
  [-652, 495, -594, 549, 15.71, 18],
  [-117, 130, 117, 182, 14.17, 17],
  [-117, 34, 117, 64, 14.17, 17],
  [-49, -1, 49, 23, 17.24, 14],
  [-61, -104, 61, -12, 20.331, 21],
  [256, 1, 319, 54, 8.12, 16],
  [404, -441, 445, -396, 18.26, 19],
  [579, -1789, 724, -1728, 18.34, 26],
  [588, -1830, 716, -1801, 22.89, 17],
  [590, -1875, 714, -1851, 30.86, 17],
  [591, -1907, 713, -1890, 37.827, 21],
  [597, -1952, 714, -1925, 46.47, 21],
  [321, -2386, 359, -2352, 155.46, 13],
  [287, -2873, 406, -2785, 250.39, 33],
  [460, -2610, 501, -2574, 291.3, 23],
  [271, 262, 321, 306, 10.337, 17],
  [536, 513, 589, 555, 18.124, 17],
  [646, 552, 700, 644, 19.37, 19],
  [700, 1104, 766, 1147, 39.35, 24],
  [626, 1182, 759, 1320, 46.121, 26],
  [-430, 41, -400, 73, 88.53, 17],
  [-734, 94, -702, 123, 101.89, 16],
  [-1014, 146, -970, 200, 66.93, 22],
  [-1124, 281, -1085, 311, 41.667, 14],
];
const range = (x, z, r) => max(0, r[0] - x, x - r[2], r[1] - z, z - r[3]);
export function areaAt(x, z, extra = 0) {
  for (const r of areas) if (range(x, z, r) <= extra) return r;
  return null;
}
// Build two local spatial indexes. Ground vertices outside the path region
// need no expensive closest-point search. The detailed index uses a maximum
// chord length of two metres and includes both end points at every junction.
function index(span, reach, targetLength) {
  const cells = new Map(),
    id = (x, z) => x + 4096 * z;
  for (const lane of lanes) {
    const l = lane.data;
    for (let i = 0, j; i < l.length - 1; i = j) {
      j = i + 1;
      while (j < l.length - 1 && l[j + 1].d - l[i].d < targetLength) j++;
      const a = l[i],
        b = l[j],
        n = ceil((b.d - a.d) / targetLength);
      for (let k = 0; k < n; k++) {
        const x = dot(a.x, b.x, k / n),
          y = dot(a.y, b.y, k / n),
          z = dot(a.z, b.z, k / n);
        const dx = (b.x - a.x) / n,
          dz = (b.z - a.z) / n,
          dy = (b.y - a.y) / n,
          inv = 1 / (dx * dx + dz * dz);
        const link = { x, y, z, dx, dy, dz, inv, width: lane.width };
        for (
          let v = floor((min(z, z + dz) - reach) / span);
          v <= floor((max(z, z + dz) + reach) / span);
          v++
        )
          for (
            let u = floor((min(x, x + dx) - reach) / span);
            u <= floor((max(x, x + dx) + reach) / span);
            u++
          ) {
            const key = id(u, v);
            if (!cells.has(key)) cells.set(key, []);
            cells.get(key).push(link);
          }
      }
    }
  }
  return function find(x, z, average = false) {
    const list = cells.get(id(floor(x / span), floor(z / span)));
    if (!list) return null;
    let best = reach * reach,
      h,
      w,
      sum = 0,
      weights = 0;
    for (let i = 0; i < list.length; i++) {
      const a = list[i],
        rx = x - a.x,
        rz = z - a.z,
        t = min(1, max(0, (rx * a.dx + rz * a.dz) * a.inv));
      const d = (rx - t * a.dx) ** 2 + (rz - t * a.dz) ** 2;
      if (average && d < reach * reach) {
        const k = (1 - d / (reach * reach)) / (d + 320);
        const share = k * k;
        sum += (a.y + a.dy * t) * share;
        weights += share;
      }
      if (d < best) {
        best = d;
        h = a.y + a.dy * t;
        w = a.width;
      }
    }
    return h === undefined
      ? null
      : { y: average ? sum / weights : h, width: w, d: Math.sqrt(best) };
  };
}
export const near = index(12, 14, 1.91);
export const far = index(60, 162, 16);
export function detailed(x, z, r) {
  if (x < -1250 - r || x > 940 + r || z < -3150 - r || z > 1510 + r) return false;
  if (areaAt(x, z, r + 9)) return true;
  const p = far(x, z);
  return !!p && p.d < r + 14;
}
export function walkwayHeight(x, z) {
  const p = near(x, z);
  if (p && p.d < p.width + 0.15) return p.y;
  const c = areaAt(x, z);
  return c ? c[4] : null;
}
export function trace(path) {
  const result = [];
  for (const lane of path) {
    for (let i = result.length ? 1 : 0; i < lane.data.length; i++) {
      const p = lane.data[i];
      if (lane.steps && i % 2 && i > 1 && i < lane.data.length - 2) continue;
      result.push(offset(p));
    }
  }
  return result;
}
