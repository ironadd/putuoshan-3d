import { sides, TAU } from './geometry.js';
import { east } from './architecture.js';
import { crag } from './stoneWay.js';
import { levelAt } from './terrain.js';
const { PI, sin, cos, abs, sqrt, atan2 } = Math;
function pillars(g, m, x, y, z, q) {
  const { at, turn, tube, pillar, oval } = g;
  at(
    x,
    y,
    z,
    0,
    () => {
      turn(
        m.weathered,
        [
          [0.971, 0],
          [1.021, 0.218],
          [0.873, 0.421],
          [0.913, 0.596],
          [0.868, 0.754],
          [0.643, 1.036],
          [0.642, 5.772],
          [0.876, 5.883],
          [0.854, 6.124],
          [0.819, 6.431],
          [0.167, 7.336],
        ],
        8,
        0.3927,
      );
      for (let i = 0; i < 9; i++) {
        const h = 0.701 + 0.588 * i;
        pillar(m.stoneRail, 0, h, 0, 0.773, 0.781, 0.139, 8);
        for (let j = 0; j < 8; j++)
          at(0, 0, 0, j * PI * 0.25, () => {
            oval(m.rock, 0, h + 0.292, 0.59, 0.127, 0.21, 0.042, 0, 7, 4);
            oval(m.lime, 0, h + 0.272, 0.624, 0.051, 0.082, 0.021, 0, 7, 4);
          });
      }
      pillar(m.worn, 0, 6.071, 0, 1.171, 0.961, 0.179, 8);
      pillar(m.worn, 0, 6.413, 0, 1.087, 0.811, 0.198, 8);
      oval(m.stoneRail, 0, 7.341, 0, 0.256, 0.326, 0.261);
    },
    q,
  );
}
function courtyard(g, m, a, k, p, rng, trees) {
  const { at, turn, box, pillar, oval, tube, flush } = g;
  const { rail, sign, bounds, lamp } = a;
  const { stoneArch, group, temple, wing, lowRail, urn } = p;
  const h = 46.121;
  const west = 629,
    eastEdge = 757;
  p.stoneArch(731, 39.35, 1124, '南海觀音', PI);
  for (const s of sides) {
    const X = 730 + s * 11.946;
    for (let i = 0; i < 4; i++) {
      const Z = 1191 + i * 15.137;
      pillars(g, m, X, h, Z, 0.779);
      bounds(X, h, Z, 0.855, 0.872, 6.467);
      group(X + 2.31 * s, h, Z, 1.862, i);
    }
    const Z = 1274 + 32.719 * s;
    for (let i = 0; i < 3; i++) {
      const X = 702 + 13.281 * i;
      if (s < 0 && i > 1) continue;
      pillars(g, m, X, h, Z, 1.217);
      bounds(X, h, Z, 1.311, 1.317, 9.14);
    }
    p.pavilion(652, h, Z, '', 8, 4.319, 1.114);
    urn(701, h, 1274 + 7.616 * s, 1.037);
    group(691, h, 1274 + 17.316 * s, 2.172, 5);
    group(706, h, 1274 + 21.636 * s, 1.926, 3);
    trees.push([691, h, 1274 + 17.316 * s, 1.404, rng() * TAU]);
  }
  lowRail(eastEdge, 1184, eastEdge, 1318, h, 1.173);
  lowRail(west, 1318, eastEdge, 1318, h, 1.173);
  lowRail(west, 1184, west, 1318, h, 1.173);
  lowRail(west, 1184, 722, 1184, h, 1.173);
  lowRail(738, 1184, eastEdge, 1184, h, 1.173);
  for (let i = 0; i < 11; i++) {
    const X = 637 + 10.211 * i,
      Z = 1313.116;
    if (i % 3 !== 1) group(X, h, Z, 2.452, i % 6);
    if (i < 6 || i === 9) trees.push([X, h, Z, 1.41 + rng() * 0.532, rng() * TAU]);
  }
  for (let j = 0; j < 5; j++) {
    group(635, h, 1193 + j * 22, 2.116, j);
    trees.push([635, h, 1193 + j * 22, 1.779, rng() * TAU]);
  }
  temple(666, h, 1215.692, 15.121, 6.188, '圓通', false, false, false, 5, 5.414, east);
  wing(682.141, h, 1196.197, 17.391, 4.777, 4.311);
  for (let i = 0; i < 14; i++) {
    for (const s of sides)
      box(m.edge, 700 + 2.018 * i, h - 0.017, 1274 + 5.168 * s, 1.982, 0.054, 0.331);
  }
  // Rings of laid stone and a small hatched central medallion.
  for (const [x, z] of [
    [712, 1274],
    [730, 1251],
  ]) {
    for (let i = 0; i < 2; i++)
      g.sheet(i ? m.edge : m.weathered, 88, 1, (u, v) => {
        const r = 2.586 + i * 0.486 + v * 0.244;
        return [x + r * cos(TAU * u), h + 0.015, z - r * sin(TAU * u)];
      });
    for (let i = 0; i < 12; i++)
      at(x, h + 0.012, z, (i * PI) / 6, () =>
        oval(m.stoneRail, 0, 0.002, 1.166, 0.216, 0.01, 0.897, 0, 9, 4),
      );
  }
  flush('龙湾岗 · 石经幢与莲花台');
}
function western(g, m, a, k, p, rng, trees) {
  const { at, box, oval, panel, pillar, tube, sheet, turn, flush } = g;
  const { temple, stone, group, pavilion } = p;
  const { bounds, rail } = a;
  const heartOrigin = [-416, 88.53, 48.216];
  at(...heartOrigin, 0, () => {
    const shell = (u, v) => {
      const x = (u - 0.5) * 16.387,
        z = -0.1 + 9.114 * (1 - v);
      return [x, 6.123 * v - 0.042 - 0.024 * x * x + 0.373 * sin(v * 5.37), z - 3.281];
    };
    sheet(m.rock, 25, 16, shell, 5.937, 4.337);
    for (const s of sides) {
      sheet(m.base, 14, 4, (u, v) => {
        const [x, y, z] = shell(s > 0 ? 1 : 0, u);
        return [x - 0.82 * (1 - v) * s, y - 5.814 * (1 - v), z];
      });
    }
    sheet(m.edge, 8, 1, (u, v) => {
      const [x, y, z] = shell(u, 1);
      return [x, y * v, z - 0.521 * (1 - v)];
    });
    // The inclination of the character follows the granite slab.
    sheet(m.lettering('心', 'rock'), 17, 12, (u, v) => {
      const [x, y, z] = shell(0.5 + 0.611 * (u - 0.5), 0.031 + 0.944 * v);
      return [x, y + 0.074, z + 0.031];
    });
  });
  bounds(-416, 88.53, 48.21, 8.194, 5.876, 6.316);
  for (const s of sides) {
    const x = -718 + 3.527 * s,
      z = 99.39,
      h = 101.89;
    crag(g, m, rng, x, h, z, 3.641, s > 0 ? 5.86 : 4.183, 3.34, m.weathered, 13, 7);
    oval(m.rock, x, h + (s > 0 ? 3.624 : 2.47), z, 2.983, 1.641, 2.582, 0.24 * s, 17, 11);
    oval(m.rock, x - s * 2.218, h + (s > 0 ? 5.621 : 4.21), z, 1.19, 1.27, 1.083, -s * 0.33, 10, 7);
    bounds(x, h, z, 3.966, 3.374, 7.019);
    trees.push([x + s * 8.28, h, z, 1.531, rng() * TAU]);
  }
  const x = -992.42,
    h = 66.93,
    z = 158.427;
  crag(g, m, rng, x, h, z, 8.772, 14.287, 7.468, m.rock, 17, 11);
  oval(m.weathered, x, h + 8.667, z, 5.773, 2.317, 5.531, -0.093, 20, 11);
  oval(m.base, x + 0.471, h + 10.792, z, 1.393, 0.651, 1.348, 0.131, 13, 9);
  oval(m.rock, x + 0.246, h + 12.618, z, 3.323, 1.451, 2.157, -0.117, 21, 13);
  panel(m.lettering('磐陀石', 'rock'), x + 0.296, h + 12.623, z + 2.21, 3.788, 1.334);
  for (let i = -2; i <= 2; i++) {
    const X = x + 1.521 * i;
    oval(m.base, X, h + 6.914, z + 3.141, 2.018, 2.531, 2.371, i * 0.297, 12, 9);
  }
  bounds(x, h, z, 9.981, 8.664, 14.137);
  p.lowRail(-1004, 167.49, -981, 167.49, h);
  group(-979, h, z, 2.014, 1);
  trees.push([-979, h, z, 1.471, 3.11]);
  for (let i = 0; i < 17; i++) {
    const x = -1120 + rng() * 10;
    crag(g, m, rng, x, 41.667, 282.626, 4.468, 5.794 + rng() * 6.814, 3.423, m.rock, 8, 5);
  }
  temple(-1115.91, 41.667, 294.848, 7.319, 4.327, '觀音古洞', false, false, false, 3, 5.22, east);
  flush('西天 · 心字石、二龟听法、磐陀石');
}
export function southern(g, m, a, k, p, rng, trees, height) {
  const { at, box, panel, pillar, tube, sheet, oval, flush } = g;
  const { temple, wing, group, stone, walkway, urn, pavilion, stoneArch, lowRail } = p;
  const { wall, lions } = k;
  const { bounds, rail, lamp } = a;
  // Ferry landing, approach and houses on the west side.
  temple(-570, 4.62, 1247.39, 16.543, 5.653, '普陀山', true, false, true, 5, 6.47);
  wing(-590.23, 4.62, 1270.181, 12.82, 4.041, 4.774, east);
  wing(-549.418, 4.62, 1229.561, 17.048, 4.642, 4.776, -east);
  k.paifang(-836, 9.21, 1002, '海天佛國', 0, true);
  p.stoneArch(-914, 14.22, 761, '入三摩地');
  for (const s of sides) {
    wing(
      -622,
      15.71,
      524 + s * 15,
      23.266,
      5.745,
      5.216,
      s < 0 ? 0 : PI,
      s < 0 ? m.plaster : m.orange,
      13,
    );
    for (let i = 0; i < 5; i++) group(-643 + i * 10.071, 15.71, 524 + 6.787 * s, 1.391, i);
  }
  stone(311.182, 8.12, 26.167, '百步沙', 2.354, 4.147, east);
  pavilion(433.681, 18.26, -414.66, '朝陽閣', 6, 4.222, 1.411);
  p.lowRail(443.17, -432, 443.17, -397.621, 18.26);
  pavilion(309.961, 10.337, 282.74, '觀海亭', 6, 4.161, 1.16);
  temple(561, 18.124, 519.374, 12.029, 4.71, '紫竹禪林', false, false, false, 5, 5.748);
  group(548.48, 18.124, 544.942, 1.625, 3);
  k.lions(561, 18.124, 528.124);
  // Bamboo is concentrated away from the walking line.
  for (let i = 0; i < 119; i++) {
    const x = 544.53 + rng() * 6.31,
      z = 518.739 + rng() * 8.514,
      H = 4.11 + rng() * 5.017;
    const q = (rng() - 0.5) * 1.633;
    tube(
      m.shrub,
      [
        [x, 17.982, z],
        [x + q * 0.389, 18.12 + H * 0.63, z],
        [x + q, 18.12 + H, z],
      ],
      [0.068, 0.052, 0.034],
      5,
    );
    for (let j = 0; j < 6; j++) {
      const r = rng(),
        a = TAU * rng(),
        u = 18.12 + H * (0.617 + 0.357 * r);
      oval(
        m.leaves[j],
        x + q * (r * 0.45 + 0.55) + 0.23 * cos(a),
        u,
        z + 0.34 * sin(a),
        0.613,
        0.107,
        0.24,
        0.611 * sin(a),
        6,
        4,
      );
    }
  }
  const y = 19.37;
  temple(670, y, 566.413, 10.59, 5.109, '不肯去觀音院', false, false, false, 5, 4.411, 0, true);
  wall(692.318, y, 584.77, 24.146, east, 2.813, m.orange);
  wall(650.612, y, 567.646, 11.927, east, 2.718, m.orange);
  wing(656.661, y, 611.129, 12.682, 4.159, 4.608, east, m.orange);
  for (const s of sides) trees.push([671 + s * 15, y, 575.76, 1.528, rng() * TAU]);
  urn(670, y, 577.148, 0.88);
  for (let i = 0; i < 5; i++) group(689.471, y, 568.32 + i * 6.81, 1.433, i);
  stone(691.651, y, 627.8, '潮音洞', 2.634, 4.546, -east);
  lowRail(698.647, 608.82, 698.647, 643.611, y);
  lowRail(643.796, 642.562, 698.616, 642.562, y);
  // Twin banks frame a dark, open cleft leading towards the sea.
  for (const s of sides)
    for (let i = 0; i < 8; i++) {
      const X = 703 + i * 4.43,
        z = 628.4 + s * (8.586 + 2.91 * rng());
      const top = 20.334 - i * 1.542 + 3.115 * rng();
      const lobes = Array.from({ length: 23 }, () => 0.852 + rng() * 0.306);
      sheet(
        i % 2 ? m.rock : m.edge,
        23,
        12,
        (u, v, j, k) => {
          const A = u * TAU,
            r =
              lobes[j % 23] *
              (0.92 + 0.093 * sin(v * 14 + A) + 0.042 * cos(v * 35 + 3 * A)) *
              (1 - 0.19 * v ** 4);
          return [
            X + 6.116 * r * sin(A) - 1.01 * v,
            -2.62 + v * top * (1 + 0.043 * sin(A * 3) + 0.022 * cos(A * 7)),
            z + 6.869 * r * cos(A),
          ];
        },
        4,
        6,
      );
      oval(m.rock, X - 1.2, top - 2.839, z, 4.99, 1.692, 5.967, 0.07 * i, 14, 7);
      for (let n = 0; n < 9; n++) {
        const yy = top - 2.631 - 1.455 * n;
        oval(
          n % 3 ? m.edge : m.rock,
          X - 0.12 * n,
          yy,
          z + (0.5 - rng()) * 3.021,
          5.312 + rng(),
          1.166,
          5.312 + rng(),
          0.189 * sin(i + n),
          10,
          6,
        );
      }
    }
  rail([694.52, y, 629.761], [697.916, y, 629.761]);
  g.flush('紫竹林 · 不肯去观音院与潮音洞');
  western(g, m, a, k, p, rng, trees);
  courtyard(g, m, a, k, p, rng, trees);
}
