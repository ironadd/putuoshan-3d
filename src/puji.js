import { sides, TAU } from './geometry.js';
import { east } from './architecture.js';
const { PI, sin, cos, hypot, sqrt, max, min, abs } = Math;
function silhouette(g, m) {
  const { oval, tube, turn } = g;
  oval(m.worn, 0, 1.236, 0.026, 0.331, 0.384, 0.287);
  oval(m.edge, 0, 1.451, -0.046, 0.35, 0.228, 0.244);
  oval(m.base, 0, 1.694, -0.035, 0.186, 0.176, 0.145);
  oval(m.weathered, 0, 0.72, 0, 0.521, 0.482, 0.345);
  oval(m.stoneRail, 0, 0.439, 0.018, 0.759, 0.237, 0.49);
  for (const s of sides) {
    oval(m.edge, s * 0.328, 1.164, 0.012, 0.076, 0.166, 0.056);
    tube(
      m.worn,
      [
        [s * 0.317, 1.027, 0.051],
        [s * 0.492, 0.789, 0.034],
        [s * 0.472, 0.551, 0.155],
        [s * 0.122, 0.531, 0.367],
      ],
      [0.154, 0.11, 0.134, 0.071],
      8,
      3,
    );
    tube(
      m.rock,
      [
        [s * 0.069, 1.274, 0.306],
        [s * 0.197, 1.288, 0.223],
      ],
      0.019,
      5,
    );
    tube(
      m.rock,
      [
        [s * 0.241, 0.961, 0.217],
        [s * 0.119, 0.747, 0.362],
        [s * 0.038, 0.642, 0.374],
      ],
      0.047,
      6,
      3,
    );
  }
  turn(
    m.edge,
    [
      [0.773, 0.061],
      [0.721, 0.163],
      [0.847, 0.276],
      [0.923, 0.296],
    ],
    12,
  );
}
function pagoda(g, m, a) {
  const { at, box, turn, pillar, oval, tube, flush } = g;
  // Two platforms and three square storeys with recessed shrines, avoiding
  // the projecting tile eaves of a timber pagoda.
  const x = 91,
    y = 14.17,
    z = 55;
  at(x, y, z, 0, () => {
    let b = 0;
    for (let j = 0; j < 5; j++) {
      const w = [5.184, 3.86, 2.669, 2.221, 1.872][j],
        h = [1.389, 2.098, 3.681, 3.267, 3.017][j];
      box(m.base, 0, b + h * 0.5, 0, 2 * w, h, 2 * w);
      for (const [dy, u, H, mat] of [
        [0, 0.36, 0.27, m.weathered],
        [0.262, 0.204, 0.231, m.rock],
        [h - 0.733, 0.18, 0.156, m.weathered],
        [h - 0.49, 0.37, 0.314, m.rock],
        [h - 0.184, 0.649, 0.222, m.stoneRail],
      ])
        box(mat, 0, b + dy, 0, 2 * (w + u), H, 2 * (w + u));
      for (let i = 0; i < 4; i++)
        at(0, b, 0, i * east, () => {
          if (j >= 2) {
            const r = h * 0.269;
            oval(m.shale, 0, h * 0.526, w, r * 1.034, r * 1.18, 0.115);
            box(m.shale, 0, h * 0.376, w, r * 2, 0.893, 0.147);
            for (const s of sides) {
              box(m.rock, r * s, h * 0.471, w, 0.281, h * 0.437, 0.229);
              box(m.edge, s * (w - 0.189), h * 0.496, w, 0.359, h * 0.877, 0.243);
              for (const l of [0.218, 0.56, 0.766])
                box(m.worn, s * (w - 0.189), h * l, w, 0.396, 0.113, 0.296);
            }
            tube(
              m.weathered,
              Array.from({ length: 17 }, (_, i) => [
                r * cos((i * PI) / 16),
                h * 0.541 + r * sin((i * PI) / 16),
                w + 0.081,
              ]),
              0.138,
              8,
            );
            at(0, 0.499, w + 0.137, 0, () => silhouette(g, m), j === 2 ? 1 : 0.846);
          }
          const W = w + 0.464;
          const count = j === 0 ? 7 : j === 1 ? 5 : 3;
          for (let t = 0; t <= count; t++) {
            const X = W * ((2 * t) / count - 1);
            box(m.worn, X, h + 0.392, W, 0.202, 1.027, 0.193);
            oval(m.edge, X, h + 0.978, W, 0.141, 0.177, 0.147, 0, 7, 4);
            if (t === count) continue;
            const U = X + W / count;
            box(m.weathered, U, h + 0.189, W, (W * 2) / count - 0.137, 0.461, 0.147);
            box(m.rock, U, h + 0.462, W, (W * 2) / count - 0.04, 0.136, 0.207);
            box(m.worn, U, h + 0.763, W, (W * 2) / count, 0.132, 0.144);
            box(m.base, U, h + 0.21, W + 0.066, (W * 1.311) / count, 0.267, 0.032);
            oval(m.worn, U, h + 0.221, W + 0.121, 0.23, 0.124, 0.061, 0, 8, 4);
          }
          if (j === 0)
            for (let q = -2; q <= 2; q++) {
              const X = q * W * 0.471;
              oval(m.rock, X, h - 0.47, w + 0.567, 0.25, 0.238, 0.342);
              for (const s of sides)
                oval(m.worn, X + s * 0.124, h - 0.387, w + 0.734, 0.091, 0.086, 0.125);
              oval(m.shale, X, h - 0.543, w + 0.913, 0.12, 0.067, 0.052);
            }
        });
      b += h;
    }
    turn(
      m.rock,
      [
        [2.311, b],
        [1.622, b + 0.337],
        [1.076, b + 0.757],
        [0.819, b + 1.097],
        [0.718, b + 1.348],
      ],
      8,
    );
    at(0, b + 0.711, 0, 0, () =>
      turn(
        m.worn,
        [
          [1.098, 0],
          [0.987, 0.443],
          [0.59, 0.627],
          [0.912, 0.946],
          [0.854, 1.227],
          [0.467, 1.693],
          [0.549, 1.861],
          [0.246, 2.444],
          [0.328, 2.731],
          [0.077, 18 - b - 0.711],
        ],
        16,
      ),
    );
  });
  a.bounds(x, y, z, 5.987, 5.986, 18.14);
  flush('多宝塔 · 二台三身与石龛');
}
function lotus(g, m, rng) {
  const { sheet, tube, oval } = g;
  for (let i = 0; i < 1044; i++) {
    const z = 65 + rng() * 64,
      x = rng() * 215 - 107.5;
    if (abs(x) < 8.426 || abs(abs(x) - 66) < 3.661) continue;
    const y = 12.919 + rng() ** 3 * 0.233;
    const w = 0.164 + rng() ** 2 * 0.693;
    const A = TAU * rng();
    const col = m.leaves[Math.floor(rng() * 6)];
    sheet(col, 9, 2, (u, v) => {
      const a = A + u * TAU * 0.963,
        r = w * (0.011 + v);
      return [x + sin(a) * r, y + r * (0.186 + 0.096 * sin(a * 4)), z + cos(a) * r];
    });
    if (i % 14) continue;
    tube(
      m.shrub,
      [
        [x, 12.863, z],
        [x + 0.082, y + 0.631, z],
      ],
      0.021,
      5,
    );
    for (let j = 0; j < 7; j++) {
      const a = A + (j * TAU) / 7;
      oval(
        j % 2 ? m.lime : m.petals,
        x + 0.082 + 0.076 * sin(a),
        y + 0.603,
        z + 0.076 * cos(a),
        0.062,
        0.132,
        0.056,
        0.441 * sin(a),
        7,
        4,
      );
    }
  }
}
export function puji(g, m, a, k, p, rng, trees) {
  const { at, box, oval, tube, sheet, pillar, turn, flush } = g;
  const { rail, bounds, lamp } = a,
    { wall, lions } = k;
  const { temple, pavilion, group, urn, wing, walkway, lowRail } = p;
  const y = 14.17;
  box(m.river, 0, 12.661, 97, 226, 0.462, 66.048);
  for (const s of sides) {
    box(m.edge, s * 114, 12.197, 97, 4.319, 3.827, 66.558);
    lowRail(s * 112.619, 64, s * 112.619, 130, y);
    for (const z of [63.833, 130.172]) {
      lowRail(s * 3, z, s * 63.811, z, y);
      lowRail(s * 68.43, z, s * 112.6, z, y);
    }
  }
  for (const j of [-1, 0, 1]) {
    const X = 66 * j,
      W = j ? 1.984 : 2.811;
    box(m.edge, X, 13.957, 97, W * 2, 0.412, 66.41);
    sheet(m.paving[0], 1, 1, (u, v) => [X + W * (2 * u - 1), 14.17, 130.062 - 66.123 * v], 2, 27);
    for (let i = 0; i <= 12; i++) box(m.weathered, X, 12.09, 64 + i * 5.5, W * 2.06, 3.712, 0.791);
    for (const s of sides) {
      const x = X + s * W;
      if (j) lowRail(x, 64, x, 130, y);
      else
        for (const [l, r] of [
          [64, 93.14],
          [102.89, 130],
        ])
          rail([x, y, l], [x, y, r], 2.756, 1.026);
    }
  }
  lotus(g, m, rng);
  flush('海印池 · 双堤、三桥、荷叶');
  pavilion(0, y, 98, '湖心亭', 8, 4.887, 1.185);
  // Stone tablet stands to one side of the through route.
  pavilion(12.128, y, 151, '御碑亭', 4, 5.232, 1.266);
  p.stone(12.128, y, 151, '御碑', 1.768, 3.527);
  k.lions(0, y, 139.329);
  for (const s of sides) {
    for (let j = 0; j < 6; j++) {
      const x = s * (21.8 + j * 16.971);
      if (j === 3) continue;
      trees.push(
        [x, y, 58.1, 1.31 + 0.253 * rng(), rng() * TAU],
        [x, y, 137.73, 1.34 + 0.373 * rng(), rng() * TAU],
      );
      group(x, y, 58.1, 1.861, j);
      group(x, y, 137.73, 1.811, j);
    }
    wing(s * 46, y, 53.06, 19.073, 3.832, 4.14, PI, m.orange, 11);
    wing(s * 55, y, 174.11, 29.612, 4.468, 4.73, PI, m.orange, 13);
    if (s < 0) temple(-90, y, 53.11, 8.345, 5.437, '', false, true, false, 3, 5.381);
  }
  flush('海印池 · 池畔古樟与值房');
  pagoda(g, m, a);
  temple(0, y, 35.39, 15.62, 3.751, '普濟禪寺', true, false, true, 5, 5.432);
  lions(0, y, 46.93);
  temple(0, 17.24, 11.281, 13.177, 4.912, '天王殿', true, false, true, 5, 6.017);
  const v = 20.331;
  temple(0, v, -45.553, 19.607, 9.421, '大圓通殿', true, true, false, 7, 7.914);
  temple(0, v, -87.14, 17.061, 7.41, '藏經樓', false, true, false, 5, 5.417);
  for (const s of sides) {
    wall(s * 60.243, v, -58.19, 45.41, east, 3.471, m.orange);
    wing(s * 36.187, v, -90.728, 14, 5.198, 5.164);
    wing(s * 47.483, v, -39.096, 20.198, 5.162, 4.844, -s * east, m.orange, 9);
    wing(s * 34.771, 17.24, 10.911, 9.637, 5.843, 4.42, -s * east);
    walkway(s * 26, v, -46.43, 15.717, 2.56, 3.78, -s * east, true);
    for (const z of [-19.174, -70.911]) lamp(s * 23.719, v + 3.711, z, 1.68);
    group(s * 17.147, v, -29.53, 2.312, 2);
    trees.push([s * 17.147, v, -29.53, 1.697, rng() * TAU]);
    group(s * 38.917, v, -72.481, 1.936, 4);
    group(s * 17.131, 17.24, 18.851, 1.472, 1);
  }
  wall(0, v, -103, 60.243, 0, 3.873, m.orange);
  urn(0, v, -29.811, 1.272);
  urn(-7.287, 17.24, 19.329, 0.867);
  flush('普济寺 · 两廊及后院');
}
