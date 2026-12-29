import { sides, TAU } from './geometry.js';
import { beaches, easternShore, noise, smooth } from './height.js';
import { levelAt } from './terrain.js';
import { crag } from './stoneWay.js';
const { sin, cos, min, max, abs, PI } = Math;

// Shared geometric surface. A long swell and a short cross-sea have
// independent phases. The coastal crests follow the two sandy coves.
function chop(x, z) {
  return (
    0.237 +
    0.035 * sin(0.176 * z + 0.154 * x + 0.72 * sin(x * 0.331)) +
    0.033 * cos(0.537 * z - 0.328 * x) +
    0.041 * noise(x * 0.091, z * 0.117)
  );
}
function water(g, m, rng, height) {
  const { sheet, tube, flush } = g;
  // The inner patch is polygonal so lit crests also work in generic glTF viewers.
  sheet(m.water, 84, 84, (u, v) => [54000 * (u - 0.5), 0.113, 54000 * (0.5 - v)], 1610, 863);
  sheet(
    m.water,
    258,
    353,
    (u, v) => {
      const x = 4340 * u - 1800,
        z = 1950 - 5800 * v;
      return [x, chop(0.13 * x, 0.16 * z), z];
    },
    327,
    316,
  );
  flush('莲花洋 · 外海');
  for (const b of beaches) {
    const start = b[0][0] + 31,
      end = b.at(-1)[0] - 31;
    const Z = (v) => start + (end - start) * v;
    const reach = (z) => min(1, max(0, min(z - start, end - z) / 32));
    const shore = (z, u, wet = false) => {
      const extent = reach(z);
      const x = easternShore(z) + extent * (wet ? -8 + u * 15 : -39 + u * 36);
      const y = levelAt(x, z, height);
      return [x, y + extent * (wet ? 0.164 : 0.079) - 0.43 * (1 - extent), z];
    };
    const rows = Math.ceil((end - start) * 0.78);
    sheet(m.sand, 20, rows, (u, v) => shore(Z(1 - v), u), 13, rows * 0.344);
    sheet(m.wet, 9, rows, (u, v) => shore(Z(1 - v), u, true), 8, rows * 0.345);
    sheet(
      m.brine,
      15,
      rows,
      (u, v) => {
        const z = Z(1 - v);
        const x =
          easternShore(z) - 2 + u * (24.39 + 6.13 * sin(z * 0.031) + 3.611 * sin(z * 0.372));
        return [x, 0.151 + (chop(x, z) + 0.11 - 0.151) * reach(z) * (1 - u ** 3), z];
      },
      6.329,
      rows * 0.187,
    );
    for (let i = 0; i < rows * 0.411; i++) {
      const mid = start + 19 + rng() * (end - start - 38),
        l = 8.13 + 19.441 * rng() ** 2,
        offset = 0.87 + rng() ** 1.97 * 21;
      const depth = 0.162 + rng() * 0.491,
        swell = rng() * 1.251;
      sheet(i % 3 ? m.surf : m.foam, 3, 18, (u, v) => {
        const z = mid + (v - 0.5) * l,
          r = sin(v * PI);
        const x =
          easternShore(z) +
          offset +
          0.106 * sin(0.481 * z) +
          swell * sin(v * 3.21) +
          r * u * depth * (1 + 0.308 * sin(z * 3.14));
        return [x, chop(x, z) + 0.124 + r * 0.049 * sin(u * PI) + r * 0.064 - 0.078 * (1 - r), z];
      });
    }
    flush(b === beaches[0] ? '百步沙 · 潮痕' : '千步沙 · 海沫与细沙');
  }
  // Short broken wavelets catch the light around the cape.
  for (let i = 0; i < 1762; i++) {
    const z = rng() * 4140 - 2344,
      x = 335 + rng() * 987;
    const l = 0.921 + rng() ** 2 * 16.3,
      t = rng() * 1.066;
    if (height(x, z) > -0.34) continue;
    sheet(i % 8 ? m.brine : m.surf, 1, 6, (u, v) => {
      const q = x + l * (v - 0.5);
      const h = z + (q - x) * (0.627 - t) + sin(q * 0.7) * 0.593 + u * 0.362 * sin(v * PI);
      return [q, 0.284 + 0.044 * sin(q * 0.2), h];
    });
  }
  flush('风浪 · 海面碎光');
}
function boats(g, m, a) {
  const { at, box, pillar, turn, oval, tube, sheet, flush } = g;
  // Local X is fore and aft. The widening side strakes meet at the bow.
  function ferry(x, z, q, s) {
    at(
      x,
      0,
      z,
      q,
      () => {
        const breadth = (v) => 3.918 * (1 - 0.87 * v ** 6 - 0.112 * (1 - v) ** 3);
        for (const sign of sides) {
          for (const [mat, y, h, k] of [
            [m.lacquer, -1, 0.99, 0.87],
            [m.blue, -0.01, 1.743, 0.91],
            [m.lime, 1.733, 0.581, 1.001],
            [m.iron, 2.314, 0.132, 1.012],
          ]) {
            sheet(
              mat,
              31,
              3,
              (u, v) => {
                const w = sign > 0 ? u : 1 - u;
                return [
                  (w - 0.5) * 34 + y * 0.239 + v * h * 0.239,
                  y + h * v + 0.612 * w ** 8,
                  sign * breadth(w) * (k + 0.047 * v),
                ];
              },
              6,
              0.64,
            );
          }
          for (let i = 0; i < 27; i++) {
            const u = (i + 0.21) / 27;
            pillar(
              m.lime,
              (u - 0.5) * 34 + 0.521,
              2.922 + 0.572 * u ** 8,
              sign * breadth(u),
              0.033,
              0.033,
              1.11,
              5,
            );
          }
          for (let j = 0; j < 3; j++)
            tube(
              m.stoneRail,
              Array.from({ length: 32 }, (_, i) => [
                (i / 31 - 0.5) * 34 + 0.514,
                2.751 + j * 0.331 + 0.583 * (i / 31) ** 8,
                sign * breadth(i / 31),
              ]),
              0.045,
              5,
            );
          for (let i = -12; i <= 9; i += 4)
            oval(m.iron, i, 1.52, 3.91 * sign, 0.621, 0.641, 0.212, 0.23, 10, 7);
        }
        sheet(
          m.lime,
          32,
          1,
          (u, v) => [(u - 0.5) * 34 + 0.56, 2.39 + 0.611 * u ** 8, (1 - v * 2) * breadth(u) * 1.05],
          8,
          4,
        );
        box(m.lime, -16.68, 1.26, 0, 0.32, 2.28, 6.617);
        for (let i = 0; i < 2; i++) {
          const y = 2.29 + i * 2.546,
            w = i ? 16 : 24.71,
            d = i ? 5.23 : 6.397;
          box(m.lime, -1, y + 1.279, 0, w, 2.538, d);
          for (const s of sides) {
            box(m.blue, -1, y + 1.366, s * d * 0.5, w + 0.04, 1.434, 0.077);
            for (let j = -5, n = i ? 7 : 11; j < n - 5; j++) {
              const X = -1 + w * ((j + 5.5) / n - 0.5);
              box(m.glass, X, y + 1.378, s * (d * 0.5 + 0.053), w / n - 0.135, 1.19, 0.091);
              box(m.lime, X + w / (2 * n), y + 1.357, s * (d * 0.5 + 0.063), 0.081, 1.306, 0.09);
            }
            box(m.glass, -1 + s * w * 0.5, y + 1.348, 0, 0.178, 1.31, d - 0.3);
            box(m.light, -0.3 + w * 0.46, y + 2.21, s * 0.441 * d, 0.362, 0.201, 0.141);
          }
          box(m.lime, -1, y + 2.448, 0, w + 0.461, 0.161, d + 0.467);
          box(m.blue, -1, y + 0.099, 0, w + 0.071, 0.149, d + 0.152);
        }
        box(m.blue, -2, 8.014, 0, 2.73, 0.893, 3.3);
        for (const s of sides) pillar(m.lime, -0.221, 8.351, s, 0.423, 0.516, 1.519, 8);
        pillar(m.stoneRail, 3.51, 9.713, 0, 0.118, 0.082, 5.22, 8);
        box(m.iron, 3.51, 10.186, 0, 0.14, 0.16, 2.12);
        tube(
          m.iron,
          [
            [3.51, 12.13, 0],
            [-4.77, 8.14, 0],
          ],
          0.031,
          5,
        );
        for (let j = 0; j < 2; j++)
          sheet(m.foam, 22, 1, (u, v) => [
            -15 - 28.2 * u,
            0.352 + 0.061 * sin(15 * u),
            (j ? 1 : -1) * (3.949 + u * 6.02 + v * 1.777 * sin(u * PI) + 0.33 * sin(u * 13)),
          ]);
      },
      s,
    );
  }
  ferry(-566, 1304.269, 0.081, 1.05);
  ferry(-668, 1286, 1.192, 0.935);
  ferry(329, 1345, -0.246, 0.929);
  ferry(1211, 532, 0.262, 1.146);
  ferry(1796, -1783, -0.769, 0.843);
  flush('近海客船 · 驾驶台、舷窗与护栏');
  const h = 4.62;
  for (const x of [-601.2, -538.8]) a.rail([x, h, 1222], [x, h, 1286], 4.021, 0.891);
  for (const s of sides) {
    a.rail([-570 + s * 6, h, 1285.7], [-570 + s * 31, h, 1285.7], 3.136);
    for (let i = 0; i < 6; i++) {
      pillar(m.iron, -570 + s * (3.7 + i * 4.988), 4.912, 1286.301, 0.167, 0.16, 0.616);
      pillar(m.iron, -570 + s * (3.7 + i * 4.988), 5.21, 1286.301, 0.24, 0.226, 0.13);
    }
  }
  for (let i = 0; i <= 15; i++) {
    const x = -600 + i * 4;
    box(m.edge, x, 1.417, 1286.906, 3.997, 6.319, 0.512);
    box(i % 2 ? m.banner : m.iron, x, 4.487, 1287.081, 3.992, 0.217, 0.651);
  }
  box(m.base, -570, 4.494, 1293.63, 6.791, 0.274, 14.35);
  for (const x of [-573.305, -566.695])
    a.rail([x, 4.62, 1286.491], [x, 4.62, 1300.33], 1.89, 0.813, true);
  flush('客运码头 · 栈桥');
}
export function coast(g, m, a, height, rng) {
  water(g, m, rng, height);
  boats(g, m, a);
  for (const [X, Z, H, L] of [
    [728, 606, 39, 129],
    [422, -404, 38, 188],
    [724, 1331, 31, 176],
    [880, 1289, 27, 109],
    [632, 1438, 14, 126],
    [584, 703, 21, 63],
    [712, -1559, 17, 82],
    [913, -1649, 24, 96],
  ]) {
    for (let i = 0; i < 153; i++) {
      const x = X + H * rng(),
        z = Z + (rng() - 0.5) * L,
        y = levelAt(x, z, height);
      if (y > 14) continue;
      const w = 1.142 + rng() ** 2 * 5.971;
      crag(
        g,
        m,
        rng,
        x,
        y - 1.128,
        z,
        w,
        2.36 + w * rng() * 0.747,
        w * 0.79,
        [m.rock, m.edge, m.base, m.rust][Math.floor(4 * rng())],
        9,
        4,
      );
    }
    g.flush('山海之间 · 海蚀岩岸');
  }
}
