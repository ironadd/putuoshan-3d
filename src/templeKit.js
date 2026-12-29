import { sides, TAU } from './geometry.js';
import { east } from './architecture.js';
import { lion } from './courtyard.js';
const { cos, sin, PI, ceil, min, max } = Math;
export function templeKit(g, m, a) {
  const { at, box, oval, tube, sheet, pillar, turn, flush } = g;
  const { roof, lamp, lintel, bounds, sign } = a;
  function pennants(x, y, z, q, h, scale = 0.71) {
    const n = Math.max(4, Math.ceil(Math.abs(q - x + z - h) / scale));
    const p = (t, v) => [
      x + (q - x) * t + 0.023 * v,
      y - 4 * 0.619 * t * (1 - t) - v * scale * 0.86,
      z + (h - z) * t + 0.167 * v * sin(t * 91) + 0.092 * v,
    ];
    tube(
      m.timber,
      Array.from({ length: 13 }, (_, i) => p(i / 12, 0)),
      0.019,
      5,
    );
    const cloth = [m.blue, m.lime, m.lacquer, m.jade, m.banner];
    for (let i = 0; i < n; i++) sheet(cloth[i % 5], 3, 3, (u, v) => p((i + 0.881 * u) / n, v));
  }
  function wall(x, y, z, w, angle = 0, h = 3.069, mat = m.wine) {
    at(x, y, z, angle, () => {
      box(mat, 0, h * 0.44, 0, w * 2, h * 1.12, 0.724);
      box(m.shale, 0, 0.206, 0, w * 2, 0.471, 0.751);
      box(m.base, 0, h - 0.141, 0, w * 2 + 0.215, 0.164, 0.867);
      box(m.tile, 0, h + 0.043, 0, w * 2 + 0.227, 0.18, 1.214);
      box(m.cap, 0, h + 0.203, 0, w * 2 + 0.221, 0.154, 0.434);
      for (let i = 0, n = ceil(3.06 * w); i < n; i++)
        box(m.cap, w * ((2 * (i + 0.5)) / n - 1), h + 0.16, 0, 0.119, 0.104, 1.176);
    });
    bounds(x, y, z, w, 0.642, h + 0.37, angle);
  }
  function beam(w, y, z, k) {
    box(m.blue, 0, y, z, w, 0.488 * k, 0.344 * k);
    for (const s of sides) box(m.brass, 0, y + s * 0.242 * k, z + 0.015, w, 0.043 * k, 0.356 * k);
    for (let j = 0, n = Math.round(w / 0.488); j < n; j++) {
      const x = w * ((j + 0.5) / n - 0.5);
      box(j % 2 ? m.jade : m.lacquer, x, y, z + 0.181 * k, 0.264 * k, 0.269 * k, 0.032, PI / 4);
      oval(m.brass, x, y, z + 0.201 * k, 0.081 * k, 0.084 * k, 0.034, 0, 6, 4);
    }
  }
  function paifang(x, y, z, title, angle = 0, royal = false) {
    at(x, y, z, angle, () => {
      for (const s of sides)
        for (const j of [0, 1]) {
          const h = j ? 5.658 : 7.391,
            X = s * (j ? 6.928 : 2.857);
          pillar(m.lacquer, X, h * 0.5, 0, 0.253, 0.225, h, 10);
          box(m.edge, X, 0.349, 0, 0.869, 0.726, 1.218);
          box(m.weathered, X, 0.816, 0, 0.851, 0.248, 0.936);
          pillar(m.stoneRail, X, 0.982, 0, 0.392, 0.31, 0.212, 8);
          for (const k of sides)
            tube(
              m.stoneRail,
              [
                [X, 0.33, k * 1.61],
                [X, 2.711, 0.039 * k],
              ],
              0.133,
              7,
            );
        }
      for (const s of [-1, 0, 1]) {
        const half = s ? 2.024 : 2.86,
          h = s ? 5.626 : 7.46;
        at(s * 4.898, 0, 0, 0, () => {
          for (const k of sides)
            at(0, 0, 0, k === 1 ? 0 : PI, () => {
              beam(half * 2, h - 2.509, 0.159, 0.931);
              beam(half * 2, h - 1.018, 0.159, 1.08);
              box(m.lacquer, 0, h - 1.715, 0.078, 2 * half - 0.211, 1.191, 0.144);
              for (let j = -3; j <= 3; j++) lintel(j * half * 0.329, h - 0.828, 0.317, 0.844);
              if (s === 0 && k === 1) sign(title, 0, h - 1.706, 0.357, 1.067, false, 'blue');
              else
                for (let i = -3; i <= 3; i++)
                  box(m.brass, i * 0.571, h - 1.702, 0.264, 0.348, 0.348, 0.042, PI / 4);
            });
          roof(half + 1.156, s ? 1.714 : 2.046, h, 0.986, {
            tile: royal ? m.glaze : m.tile,
            trim: royal ? m.ridgeGold : m.cap,
            lift: 0.531,
            quality: 2,
          });
        });
      }
      for (const s of sides) lamp(s * 2.39, 4.38, 0.831, 1.243);
    });
    for (const s of sides)
      for (const u of [2.857, 6.928])
        bounds(x + s * u * cos(angle), y, z - s * u * sin(angle), 0.468, 1.72, 7.59, angle);
    bounds(x, y, z, 8.43, 2.261, 9.84, angle, true);
    flush(title + ' · 三间牌楼');
  }
  function tunnel(mat, w, h, d, base = 0) {
    sheet(m.edge, 36, 1, (u, v) => [w * cos(PI * u), base + h + w * sin(PI * u), (v * 2 - 1) * d]);
    for (const s of sides) {
      sheet(mat, 36, 1, (u, v) => [
        w * cos(PI * u),
        base + h + (v ? w + 0.533 : w * sin(PI * u)),
        s * d,
      ]);
      sheet(m.worn, 48, 1, (u, v) => {
        const r = w + 0.341 * v;
        return [r * cos(PI * u), base + h + r * sin(PI * u), s * (d + 0.063)];
      });
      for (const q of sides)
        box(m.worn, q * (w + 0.156), base + h * 0.5, s * (d + 0.068), 0.315, h, 0.134);
      for (let j = 0; j <= 16; j++) {
        const t = (j * PI) / 16;
        box(
          m.edge,
          (w + 0.167) * cos(t),
          base + h + (w + 0.167) * sin(t),
          s * (d + 0.086),
          0.33,
          0.031,
          0.035,
          t,
        );
      }
    }
  }
  function lions(x, y, z, angle = 0) {
    for (const s of sides) {
      const u = x + s * 4.917 * cos(angle),
        v = z - s * 4.917 * sin(angle);
      at(u, y, v, angle, () => lion(g, m, 0, 0, 0, s), 0.769);
      bounds(u, y, v, 0.647, 0.778, 2.752, angle);
    }
  }
  // In the surrounding cloisters a glazed wall plane and a battlement of
  // visible ridges replace the elaborate central doors of the main halls.
  return { pennants, wall, beam, paifang, tunnel, lions };
}
