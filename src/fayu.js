import { sides, TAU } from './geometry.js';
import { east } from './architecture.js';
const { PI, sin, cos } = Math;

// Articulated relief repeated in a shallow serpentine S across the screen.
// The nine bodies alternate directions and overlap small curls of cloud.
function relief(g, m, a, x, y, z) {
  const { at, box, oval, tube, sheet, pillar } = g;
  const { roof, bounds } = a;
  at(x, y, z, 0, () => {
    box(m.shale, 0, 2.372, 0, 25, 4.788, 0.866);
    box(m.base, 0, 2.641, 0.47, 23.858, 3.707, 0.193);
    for (const [h, w, d] of [
      [0.257, 0.544, 1.728],
      [0.663, 0.219, 1.314],
      [4.569, 0.334, 1.467],
      [4.867, 0.278, 1.563],
    ])
      box(m.weathered, 0, h, 0, 25.251, w, d);
    roof(12.936, 0.966, 5.018, 0.572, {
      quality: 2,
      lift: 0.461,
      tile: m.glaze,
      trim: m.ridgeGold,
    });
    for (let i = -4; i <= 4; i++) {
      const s = i % 2 ? -1 : 1;
      const tone = i === 0 ? m.lime : m.weathered;
      const center = (t, b = 0) => [
        2.577 * i + s * (0.831 * cos(7.137 * t) + b),
        1.243 + 2.626 * t + 0.2 * sin(12 * t),
        0.667 + 0.091 * sin(PI * t),
      ];
      const curve = (n, fn) => Array.from({ length: n + 1 }, (_, i) => fn(i / n));
      tube(
        tone,
        curve(33, (t) => center(t)),
        curve(33, (t) => 0.055 + 0.153 * t ** 0.374),
        9,
      );
      for (let j = 1; j <= 23; j++) {
        const t = j / 24,
          [x, y, z] = center(t);
        oval(m.stoneRail, x, y, z + 0.142, 0.117, 0.071, 0.062, s * PI * t, 7, 4);
        if (j % 2)
          tube(
            m.edge,
            [
              [x, y, z + 0.144],
              [x + 0.174 * s, y + 0.093, z + 0.213],
              [x + 0.286 * s, y + 0.036, z + 0.23],
            ],
            [0.071, 0.046, 0.018],
            6,
            3,
          );
      }
      const [X, Y, Z] = center(0.95);
      oval(tone, X, Y, Z, 0.325, 0.357, 0.243);
      oval(tone, X - 0.19 * s, Y - 0.102, Z + 0.216, 0.356, 0.191, 0.154);
      for (const l of sides) {
        oval(m.shale, X + l * 0.172, Y + 0.073, Z + 0.244, 0.071, 0.055, 0.048);
        tube(
          m.worn,
          [
            [X + l * 0.141, Y + 0.137, Z],
            [X + l * 0.227, Y + 0.397, Z + 0.091],
            [X + l * 0.372, Y + 0.497, Z + 0.116],
          ],
          [0.075, 0.052, 0.021],
          6,
        );
        for (let j = 0; j < 3; j++) {
          const p = center(0.318 + 0.151 * j),
            q = [p[0] + l * 0.433, p[1] - 0.234, 0.826];
          tube(tone, [p, [p[0] + l * 0.183, p[1] - 0.16, 0.804], q], [0.129, 0.085, 0.063], 6);
          for (let u = -1; u <= 1; u++)
            tube(m.stoneRail, [q, [q[0] + l * 0.241, q[1] + u * 0.117, 0.817]], [0.056, 0.016], 5);
        }
      }
      for (let j = 0; j < 6; j++) {
        const X = i * 2.577 + 1.121 * sin(5 * j),
          Y = 1.052 + j * 0.57;
        tube(
          m.edge,
          curve(15, (t) => [X + 0.153 * cos(10 * t) * t, Y + 0.129 * sin(10 * t) * t, 0.61]),
          0.042,
          5,
        );
      }
    }
  });
  bounds(x, y, z, 12.93, 1.037, 6.56);
  g.flush('九龙壁 · 青石浅浮雕');
}
function coffer(g, m, x, y, z) {
  g.at(x, y, z, 0, () => {
    const { box, pillar, at, tube, oval } = g;
    box(m.blue, 0, 0.091, 0, 5.839, 0.143, 6.177);
    for (let r = 0; r < 4; r++) {
      const h = 0.122 * r;
      pillar(r % 2 ? m.brass : m.jade, 0, -h, 0, 2.726 - 0.622 * r, 2.621 - 0.611 * r, 0.138, 16);
    }
    for (let i = 0; i < 8; i++)
      at(0, 0, 0, (i * PI) / 4, () => {
        const curve = Array.from({ length: 21 }, (_, j) => [
          0.272 * sin(j * 0.527),
          -0.247 - j * 0.021,
          2.481 - j * 0.085,
        ]);
        tube(m.ridgeGold, curve, 0.091, 8);
        oval(m.glaze, 0, -0.639, 0.819, 0.18, 0.16, 0.236);
        for (const s of sides) {
          oval(m.eyes, s * 0.124, -0.748, 0.694, 0.044, 0.032, 0.052);
          tube(
            m.rim,
            [
              [0.137 * s, -0.642, 0.916],
              [0.184 * s, -0.749, 1.143],
              [0.278 * s, -0.69, 1.226],
            ],
            0.043,
            6,
          );
        }
      });
    pillar(m.brass, 0, -0.617, 0, 0.312, 0.51, 0.346, 12);
    oval(m.rim, 0, -0.793, 0, 0.267, 0.211, 0.267);
  });
}
export function fayu(g, m, a, k, p, rng, trees) {
  const { at, box, pillar, panel, sheet, oval, tube, flush } = g;
  const { lamp, rail, bounds } = a,
    { lions, wall, paifang } = k;
  const { group, wing, temple, pavilion, lowRail, urn, walkway, stone, stoneArch } = p;
  const b = 18.34,
    x = 652;
  paifang(x, b, -1748.31, '法雨禪寺', 0, true);
  relief(g, m, a, 631, b, -1757.54);
  for (const s of sides) {
    const X = x + s * 18.791;
    box(m.shale, X, b + 0.12, -1778, 26.56, 0.42, 14.816);
    box(m.river, X, b + 0.326, -1778, 26.23, 0.099, 14.453);
    lowRail(X - 13.225, -1770.47, X + 13.225, -1770.47, b);
    lowRail(X - 13.225, -1785.623, X + 13.225, -1785.623, b);
    lowRail(X + 13.22, -1785.61, X + 13.22, -1770.48, b);
    lowRail(X - 13.22, -1785.61, X - 13.22, -1770.48, b);
    for (let j = 0; j < 104; j++) {
      const X0 = X + (rng() - 0.5) * 24.78,
        Z0 = -1778 + (rng() - 0.5) * 12.181;
      oval(m.leaves[j % 6], X0, b + 0.387, Z0, 0.481, 0.054, 0.423, 0.013, 7, 4);
    }
    pavilion(x + s * 43.72, b, -1767.18, '', 6, 4.16, 1.093);
    for (const j of [0, 1, 2, 3]) {
      const y = [22.89, 30.86, 37.827, 46.47][j],
        z = [-1816, -1863, -1899, -1932][j];
      const X = x + 40.54 * s;
      wing(X, y, z, 15.22, 4.786, 4.477, 0, m.orange, 7, j === 2);
      group(x + 20.33 * s, y, z + 6.46, 1.461, j);
      trees.push([x + 20.33 * s, y, z + 6.46, 1.623 + rng() * 0.29, TAU * rng()]);
      if (j !== 3) wall(x + 57 * s, y, z, 8.286, east, 3.196, m.orange);
      const frontZ = [-1801.611, -1851.461, -1890.471, -1925.648][j];
      p.lowRail(x + 3.657 * s, frontZ, x + 49.33 * s, frontZ, y, 0.948);
      for (let g = 0; g < 4; g++)
        group(x + s * (10.157 + 3.018 * g), y, frontZ - 1.143, 1.018, (j + g) % 6);
      if (j === 2) continue;
      lamp(x + 4.734 * s, y + 3.75, z + 4.017, 1.371);
    }
  }
  temple(652, 22.89, -1816.034, 12.861, 5.42, '天王殿', true, false, true, 5, 5.846);
  lions(652, 22.89, -1805.448);
  temple(652, 30.86, -1863.417, 11.284, 4.644, '玉佛殿', false, false, true, 5, 5.134);
  temple(652, 37.827, -1898.761, 16.842, 6.738, '九龍殿', true, true, true, 7, 7.19);
  coffer(g, m, 652, 43.716, -1898.761);
  for (const s of sides) urn(652 + s * 7.94, 37.827, -1890.983, 0.664);
  temple(652, 46.47, -1931.362, 15.632, 5.378, '大雄寶殿', false, true, true, 5, 6.368);
  stone(681, b, -1742.73, '法雨寺', 2.046, 3.431);
  flush('法雨寺 · 莲池、天王殿及九龙藻井');
  // Xiangyun pilgrim trail and the hilltop ridge.
  stoneArch(584, 67.11, -1991, '海天佛國');
  stone(591.07, 67.11, -1995, '香雲路', 2.376, 4.326);
  pavilion(341, 155.46, -2371, '香雲亭', 6, 4.164, 1.214);
  for (const s of sides) {
    group(341 + s * 11.13, 155.46, -2371, 1.74, 2);
    trees.push([341 + s * 11.13, 155.46, -2371, 1.814, rng() * TAU]);
  }
  p.stoneArch(262, 204.42, -2549, '佛頂名山');
  const h = 250.39;
  temple(331, h, -2810.14, 10.762, 4.385, '慧濟禪寺', false, false, true, 3, 4.67);
  temple(331, h, -2858.61, 16.139, 7.16, '大雄寶殿', true, true, false, 5, 6.391);
  walkway(363.591, h, -2841, 15.709, 2.062, 3.773, 0, true);
  wing(305, h, -2829.54, 19.342, 5.423, 4.892, east, m.orange, 9);
  temple(390.32, h, -2856.221, 11.199, 4.783, '觀音殿', false, false, false, 3, 4.802);
  wing(379.332, h, -2807.18, 21.183, 5.481, 5.114, PI, m.orange, 9);
  urn(338, h, -2827.24, 1.121);
  lions(331, h, -2816.661);
  wall(290.615, h, -2829.42, 41.469, east, 3.161, m.orange);
  wall(307.412, h, -2788.081, 16.792, 0, 3.113, m.orange);
  wall(370.871, h, -2788.081, 33.118, 0, 3.061, m.orange);
  for (const [xt, zt] of [
    [302, -2797],
    [315, -2794],
    [351, -2797],
    [365, -2796],
    [392, -2798],
    [345, -2817],
    [357, -2824],
    [365, -2829],
    [376, -2827],
    [388, -2828],
    [398, -2828],
    [293, -2852],
    [302, -2858],
  ]) {
    group(xt, h, zt, 1.921, 3);
    trees.push([xt, h, zt, 1.847 + 0.746 * rng(), TAU * rng()]);
  }
  pavilion(378, h, -2822, '', 6, 3.144, 1.021);
  for (const s of sides) {
    const X = 331 + s * 12.121;
    group(X, h, -2833.86, 1.884, 2);
    trees.push([X, h, -2833.86, 1.528, rng() * TAU]);
  }
  wall(348.118, h, -2870.917, 57.83, 0, 3.213, m.orange);
  stone(310.817, h, -2804.89, '佛頂山', 2.13, 3.471);
  const t = 291.3;
  stone(480, t, -2583.58, '佛頂山', 2.54, 4.521, PI);
  pavilion(469, t, -2592, '', 6, 4.121, 1.082);
  lowRail(460.751, -2574.78, 500.384, -2574.78, t);
  lowRail(500.384, -2609.31, 500.384, -2574.78, t);
  for (let j = 0; j < 4; j++) group(490 + j * 2.231, t, -2604.681, 1.61, j);
  flush('佛顶山 · 慧济寺与眺台');
}
