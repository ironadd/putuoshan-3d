import { sides, TAU } from './geometry.js';
import { east } from './architecture.js';
import { areas } from './path.js';
import { crag } from './stoneWay.js';
const { sin, cos, PI, ceil, abs, max, min, pow, sqrt, hypot } = Math;

export function island(g, m, a, k, rng, trees) {
  const { at, box, panel, turn, pillar, sheet, oval, tube, flush } = g;
  const { bounds, sign, lintel, roof, hall, lamp, rail, censer } = a;
  const { wall, lions, paifang } = k;
  function lowRail(x0, z0, x1, z1, y, h = 0.89) {
    const d = Math.hypot(x1 - x0, z1 - z0),
      n = ceil(d / 2.961),
      r = Math.atan2(x0 - x1, z1 - z0);
    at(x0, y, z0, -r, () => {
      for (let i = 0; i <= n; i++) {
        const t = (d * i) / n;
        box(m.stoneRail, 0, h * 0.481, t, 0.213, h, 0.218);
        box(m.edge, 0, h, t, 0.287, 0.091, 0.262);
        if (i < n) {
          box(m.weathered, 0, h * 0.473, t + (d / n) * 0.5, 0.133, h * 0.682, d / n - 0.091);
          box(m.stoneRail, 0, h * 0.765, t + (d / n) * 0.5, 0.206, 0.111, d / n);
        }
      }
    });
  }
  function pavilion(x, y, z, name = '', sides = 6, d = 3.554, q = 1) {
    at(
      x,
      y,
      z,
      0,
      () => {
        pillar(m.edge, 0, -0.188, 0, d + 0.32, d + 0.38, 0.362, sides);
        for (let j = 0; j < sides; j++)
          at(0, 0, 0, (TAU * j) / sides + PI / sides, () => {
            pillar(m.lacquer, 0, 1.789, d - 0.272, 0.149, 0.132, 3.451, 8);
            lintel(0, 3.139, d - 0.271, 0.792);
            box(m.frame, 0, 3.427, d - 0.272, 0.41, 0.317, 0.411);
          });
        for (let layer = 0; layer < 2; layer++) {
          const H = 3.49 + 1.214 * layer;
          const W = d * (1 - layer * 0.231) + 0.63;
          const top = layer ? 2.279 : 1.316;
          for (let j = 0; j < sides; j++)
            at(0, 0, 0, (TAU * j) / sides, () => {
              const p = (u, v) => [
                (u * 2 - 1) * W * sin(PI / sides) * (1 - v),
                H + top * v ** 1.7 + 0.681 * (2 * u - 1) ** 6 * (1 - v),
                W * cos(PI / sides) * (1 - v),
              ];
              sheet(m.tile, 10, 7, p, 4, 3);
              for (let i = 0; i < 23; i++)
                tube(
                  m.cap,
                  [p(i / 23, 0), p(i / 23, 0.41), p(i / 23, 0.75), p(i / 23, 1)],
                  0.059,
                  5,
                );
              tube(m.shale, [p(0, 0), p(0, 0.33), p(0, 0.762), p(0, 1)], 0.143, 6);
            });
          if (!layer) pillar(m.lacquer, 0, 4.343, 0, d * 0.57, d * 0.57, 1.041, sides);
        }
        turn(
          m.brass,
          [
            [0.402, 6.83],
            [0.223, 7.32],
            [0.338, 7.597],
            [0.011, 8.242],
          ],
          10,
        );
        if (name) sign(name, 0, 3.102, d - 0.221, 0.649);
      },
      q,
    );
    bounds(x, y, z, d * q, d * q, 8.41 * q, 0, true);
    for (let i = 0; i < sides; i++) {
      const A = ((2 * i + 1) * PI) / sides;
      bounds(
        x + (d - 0.272) * q * sin(A),
        y,
        z + (d - 0.272) * q * cos(A),
        0.179 * q,
        0.179 * q,
        3.441 * q,
      );
    }
  }

  function temple(
    x,
    y,
    z,
    w,
    d,
    name,
    glaze = false,
    upper = false,
    pass = false,
    bays = 5,
    h = 5.62,
    angle = 0,
    light = false,
  ) {
    hall({
      x,
      y,
      z,
      w,
      d,
      h,
      name,
      a: angle,
      pass,
      upper,
      quality: 2,
      bays,
      bright: glaze,
      tile: glaze ? m.glaze : m.tile,
      trim: glaze ? m.ridgeGold : m.cap,
      plaster: light,
    });
  }
  function wing(x, y, z, w, d, h, angle = 0, colour = m.orange, bays = 7, gold = false) {
    bounds(x, y, z, w + 0.733, d + 1.021, h + d * 0.553 + 1, angle);
    at(x, y, z, angle, () => {
      box(m.shale, 0, 0.13, 0, 2 * w + 0.221, 0.54, 2 * d + 0.476);
      box(colour, 0, h * 0.496, -0.38, 2 * w, h, 2 * d - 0.414);
      for (let j = 0; j < bays; j++) {
        const W = (2 * w) / bays,
          X = (j + 0.5) * W - w;
        box(m.lacquer, X - W * 0.5, h * 0.49, d, 0.214, h, 0.212);
        box(m.timber, X, h * 0.497, d - 0.534, W * 0.814, h * 0.718, 0.127);
        box(m.glass, X, h * 0.599, d - 0.431, W * 0.741, h * 0.409, 0.075);
        for (let l = -3; l <= 3; l++)
          box(m.frame, X + l * 0.097 * W, h * 0.599, d - 0.373, 0.052, h * 0.423, 0.063);
        for (const s of sides)
          box(m.frame, X, h * (0.614 + 0.104 * s), d - 0.341, 0.756 * W, 0.072, 0.063);
        if (j % 3 === 1) lamp(X, h - 0.819, d + 0.123, 0.867);
      }
      box(m.lacquer, w, h * 0.49, d, 0.214, h, 0.212);
      for (const s of sides) {
        box(m.frame, 0, h - 0.157, s * d, 2 * w + 0.651, 0.296, 0.287);
        box(m.brass, 0, h - 0.282, s * (d + 0.017), 2 * w + 0.672, 0.043, 0.291);
      }
      roof(w + 0.886, d + 1.118, h, d * 0.524 + 0.346, {
        quality: 0,
        lift: 0.564,
        tile: gold ? m.glaze : m.tile,
        trim: gold ? m.ridgeGold : m.cap,
      });
    });
  }
  function urn(x, y, z, q) {
    censer(x, y, z, q);
    bounds(x, y, z, 1.1 * q, 1.1 * q, 3.46 * q);
  }
  function group(x, y, z, q, seed = 0) {
    const k = seed * 1.917 + x * 0.147;
    pillar(m.weathered, x, y + 0.146, z, q * 0.341, q * 0.466, 0.348, 12);
    pillar(m.edge, x, y + 0.312, z, q * 0.479, q * 0.493, 0.076, 12);
    pillar(m.moss, x, y + 0.328, z, q * 0.407, q * 0.451, 0.06, 12);
    for (let i = 0; i < 13; i++) {
      const A = k + i * 2.4,
        R = 0.34 + 0.504 * sin(i * 0.38 + 0.149),
        W = q * (0.33 + 0.137 * cos(A));
      const X = sin(A),
        Z = cos(A);
      const H = q * (0.54 + 0.226 * cos(A) + (0.29 * i) / 13);
      const L = q * (0.313 + 0.513 * R);
      tube(
        m.sap,
        [
          [x, y + 0.312, z],
          [x + X * L * 0.242, y + 0.331 + H * 0.38, z + Z * L * 0.242],
          [x + X * L * 0.639, y + 0.348 + H * 0.649, z + Z * L * 0.639],
        ],
        [0.029, 0.022, 0.007],
        5,
      );
      sheet(m.brush, 4, 3, (u, v) => {
        const r = 0.156 * L + v * L + (u - 0.5) ** 2 * 0.184;
        const dx = 2.417 * W * (u - 0.5);
        return [
          x + X * r + Z * dx,
          y + 0.307 + H * (v + 0.189 * sin(v * PI)) - 0.297 * dx * dx,
          z + Z * r - X * dx,
        ];
      });
    }
  }
  function walkway(x, y, z, w, d, h, angle = 0, glaze = false) {
    const n = ceil((2 * w) / 3.742);
    at(x, y, z, angle, () => {
      for (const s of sides) {
        box(m.lacquer, 0, h - 0.122, s * d, w * 2 + 0.217, 0.332, 0.32);
        box(m.brass, 0, h - 0.23, s * d, w * 2 + 0.217, 0.058, 0.344);
        for (let j = 0; j <= n; j++) {
          const X = ((j * 2) / n - 1) * w;
          pillar(m.lacquer, X, h * 0.51, s * d, 0.153, 0.134, h, 8);
          pillar(m.stoneRail, X, 0.14, s * d, 0.227, 0.241, 0.291, 8);
          box(m.timber, X, h - 0.393, s * d, 0.86, 0.184, 0.43);
          if (!s || s < 0 || j === n || j % 2) continue;
          lamp(X + w / n, h - 0.761, d + 0.19, 0.89);
        }
      }
      roof(w + 0.311, d + 0.86, h, 1.446, {
        quality: 1,
        lift: 0.37,
        tile: glaze ? m.glaze : m.tile,
        trim: glaze ? m.ridgeGold : m.cap,
      });
    });
    bounds(x, y, z, w + 0.43, d + 0.88, h + 2.16, angle, true);
    for (const s of sides)
      for (let j = 0; j <= n; j++) {
        const X = ((2 * j) / n - 1) * w;
        bounds(
          x + X * cos(angle) + s * d * sin(angle),
          y,
          z - X * sin(angle) + s * d * cos(angle),
          0.167,
          0.167,
          h,
        );
      }
  }
  function stoneArch(x, y, z, title, angle = 0) {
    at(x, y, z, angle, () => {
      for (const s of sides)
        for (let j = 0; j < 2; j++) {
          const X = s * (j ? 6.674 : 2.661),
            h = j ? 5.552 : 7.74;
          box(m.base, X, 0.256, 0, 1.273, 0.541, 1.87);
          box(m.rock, X, 1.021, 0, 0.987, 1.439, 1.174);
          box(m.weathered, X, h * 0.493, 0, 0.593, h, 0.592);
          for (const q of sides) {
            box(m.worn, X, 1.227, 0.931 * q, 0.547, 1.449, 0.48);
            tube(
              m.weathered,
              [
                [X, 0.311, q * 1.533],
                [X, 1.108, q * 1.361],
                [X, 2.427, q * 0.216],
              ],
              [0.221, 0.212, 0.146],
              6,
              4,
            );
          }
          pillar(m.stoneRail, X, h, 0.0, 0.421, 0.497, 0.258, 8);
          oval(m.weathered, X, h + 0.348, 0, 0.321, 0.34, 0.316);
        }
      for (const s of [-1, 0, 1]) {
        const X = s * 4.676,
          W = s ? 4.01 : 5.39,
          Y = s ? 4.859 : 6.549;
        box(m.rock, X, Y, 0, W, 1.271, 0.53);
        for (const y of [Y - 0.731, Y + 0.724]) box(m.weathered, X, y, 0, W + 0.73, 0.284, 0.839);
        for (const p of sides)
          for (let i = 0; i < 3; i++)
            box(
              m.stoneRail,
              X + p * (W * 0.5 - 0.316 * i),
              Y - 1.341 + 0.146 * i,
              0,
              1.019 - i * 0.129,
              0.352,
              0.482,
            );
        if (!s) sign(title, 0, Y, 0.291, 1.123, false, 'stone');
      }
    });
    bounds(x, y, z, 7.61, 1.759, 8.221, angle, true);
    for (const s of sides)
      for (const d of [2.661, 6.674])
        bounds(x + s * d * cos(angle), y, z - s * d * sin(angle), 0.653, 1.691, 7.821, angle);
    flush(title + ' · 石坊');
  }
  function stone(x, y, z, title, w = 2.1, h = 3.119, angle = 0) {
    at(x, y, z, angle, () => {
      crag(g, m, rng, 0, 0.021, 0, w, h * 1.546, w * 0.58, m.rock, 14, 8);
      box(m.weathered, 0, h * 0.51, w * 0.46, w * 1.264, h * 0.947, 0.236);
      panel(
        m.lettering(title, 'rock', title.length >= 3),
        0,
        h * 0.556,
        w * 0.46 + 0.138,
        title.length >= 3 ? w * 0.54 : w * 1.171,
        h * 0.839,
      );
    });
    bounds(x, y, z, 1.26 * w, 0.732 * w, h * 1.189, angle);
  }
  function prepare() {
    for (const r of areas) a.pavement(r, r[4] === 4.62 ? 7.6 : 4.6);
    flush('层台 · 石板与基础');
  }
  return { wing, temple, group, urn, walkway, pavilion, lowRail, stone, stoneArch, prepare };
}
