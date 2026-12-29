import { sides, TAU } from './geometry.js';
const { sin, cos, sqrt, max, min, exp, PI, abs, pow, floor } = Math;
// Sculpt in proportional units from the hem to the top of the crown.
// Positive depth faces the courtyard. The standing bronze alone is 18 m.
export const measures = { base: 13, lotus: 2, figure: 18 };
const scale = measures.figure / 470;
const down = (x, y, z) => [x, 507 - y, z];
const sample = (n, fn) => Array.from({ length: n + 1 }, (_, i) => fn(i / n));
const smooth = (x) => x * x * (3 - 2 * x);
function profile(table, y) {
  for (let i = 1; i < table.length; i++) {
    const a = table[i - 1],
      b = table[i];
    if (y <= b[0]) {
      const v = max(0, (y - a[0]) / (b[0] - a[0]));
      return a.slice(1).map((q, j) => q + (b[j + 1] - q) * v);
    }
  }
  return table.at(-1).slice(1);
}
function workshop(g, m) {
  const { oval, tube, sheet } = g;
  const line = (mat, a, r = 1, n = 7, s = 2) =>
    tube(
      mat,
      a.map((p) => down(...p)),
      r,
      n,
      s,
    );
  const ball = (mat, x, y, z, w, h, d, tilt = 0, q = 10) =>
    oval(mat, ...down(x, y, z), w, h, d, tilt, q, max(5, floor(q * 0.76)));
  const surface = (mat, n, k, func) =>
    sheet(mat, n, k, (u, v, i, j) => down(...func(u, 1 - v, i, k - j)));
  function chain(mat, n, fn, size = 1.3) {
    const a = sample(n, fn);
    for (let i = 0; i < a.length; i++) ball(mat, ...a[i], size, size, size, 0, 7);
  }
  return { line, ball, surface, chain };
}
function visage(g, m, w) {
  const { line, ball, surface, chain } = w;
  const shape = [
    [66, 18, 16, 4],
    [78, 28.6, 22, 5],
    [88, 30, 24.1, 6],
    [96, 30.25, 25.3, 6.5],
    [106, 30.23, 25.8, 6.2],
    [113, 29.94, 26.09, 6],
    [120, 29.03, 25.67, 6],
    [127, 27.1, 24.44, 6.72],
    [135, 23.8, 22.65, 7.83],
    [141, 19, 19.491, 9.89],
    [144, 13.86, 15.85, 12.78],
    [146, 7.211, 10.119, 16.511],
    [146.89, 0.11, 1.59, 17.61],
  ];
  const gauss = (x, y, dx, dy) => exp(-((x / dx) ** 2 + (y / dy) ** 2));
  function depth(x, y) {
    const [r, d, b] = profile(shape, y),
      u = abs(x);
    let h = b + d * sqrt(max(0, 1 - (x / r) ** 2));
    h += 2.151 * gauss(u - 15, y - 113, 7.38, 6.23);
    h -= 2.303 * gauss(u - 11, y - 104, 7.431, 4.634);
    h += 2.282 * gauss(u - 11, y - 98, 9.33, 3.62);
    h += 1.22 * gauss(u - 11.7, y - 102.42, 6.74, 2.81);
    h += 3.611 * gauss(u, y - 109, 3.55, 10.47) + 5.668 * gauss(u, y - 115, 3.892, 3.819);
    h +=
      1.869 * gauss(u - 4.629, y - 116.373, 2.408, 2.56) -
      0.977 * gauss(u - 3.397, y - 118.151, 1.477, 1.094);
    h +=
      1.932 * gauss(u, y - 126.39, 9.634, 5.241) +
      0.489 * gauss(u - 2.499, y - 121.414, 1.072, 2.933);
    h -= 1.241 * gauss(u - 8.932, y - 125.711, 1.837, 2.191);
    h += 2.198 * gauss(u, y - 138.36, 9.623, 4.266) - 1.137 * gauss(u, y - 132.397, 6.421, 1.681);
    return h;
  }
  surface(m.skin, 136, 98, (u, v) => {
    const y = 66 + 80.89 * v,
      [r, d, b] = profile(shape, y),
      a = TAU * u - PI,
      x = r * sin(a);
    return [x, y, cos(a) > 0 ? depth(x, y) : b + d * cos(a)];
  });
  for (const s of sides) {
    const curve = (from, to, fn, Z = 0.122) =>
      sample(18, (t) => {
        const x = s * (from + (to - from) * t),
          y = fn(t);
        return [x, y, depth(x, y) + Z];
      });
    line(
      m.eyes,
      curve(3.37, 23.219, (t) => 98.37 - 4.43 * sin(PI * t) - 1.77 * t),
      sample(18, (t) => 0.056 + 1.297 * max(0, sin(PI * t)) ** 0.656 * (1 - 0.252 * t)),
      7,
      1,
    );
    line(
      m.rim,
      curve(3.449, 22.41, (t) => 98.861 - 4.333 * sin(PI * t) - 1.73 * t),
      0.333,
      6,
      1,
    );
    // The eyelid folds over a narrow, curved glimpse of the eye.
    const lid = (t) => 104.537 + 1.08 * sin(PI * t) - 1.707 * t;
    surface(m.eyes, 24, 4, (u, v) => {
      const x = s * (4.761 + 15.21 * u),
        y = lid(u) + 0.937 * v * sin(u * PI);
      return [x, y, depth(x, y) + 0.432];
    });
    line(
      m.patina,
      curve(4.437, 20.879, (t) => lid(t) - 0.182, 0.338),
      0.433,
      7,
      1,
    );
    line(
      m.rim,
      curve(4.621, 20.031, (t) => lid(t) - 1.272, 0.38),
      sample(18, (t) => 0.19 + 0.639 * sin(PI * t)),
      7,
      1,
    );
    line(
      m.icon,
      curve(4.61, 20.514, (t) => lid(t) + 2.186 * sin(PI * t) + 0.223, 0.091),
      0.543,
      8,
      1,
    );
    line(
      m.eyes,
      curve(1.81, 5.326, (t) => 118.373 - 0.759 * sin(PI * t) + 0.284 * t, 0.239),
      0.403,
      6,
      1,
    );
    ball(m.icon, s * 28.662, 117.28, 6.426, 4.532, 13.729, 3.826, s * 0.118, 14);
    line(
      m.icon,
      [
        [s * 29, 109, 7],
        [s * 30.213, 113, 9],
        [s * 28.412, 124, 9],
        [s * 26.957, 135, 10.361],
        [s * 27.641, 143.875, 10.39],
      ],
      [3.37, 3.54, 2.971, 2.037, 2.346],
      8,
      4,
    );
    ball(m.rim, s * 27.339, 144.114, 10.773, 2.871, 4.773, 2.637, -s * 0.269);
  }
  // A slightly lifted mouth, separated lip planes and beaded forehead.
  const mouth = (x) => 126.863 - 1.148 * (x / 8.399) ** 2 + 0.247 * cos(x * 0.767);
  for (const s of sides)
    surface(s > 0 ? m.icon : m.patina, 32, 6, (u, v) => {
      const x = 16.798 * (u - 0.5),
        q = sin(u * PI),
        y = mouth(x) + s * v * q * (s > 0 ? 2.711 : 1.981 + 0.511 * sin(abs(x) * 0.901));
      return [x, y, depth(x, y) + q * (0.712 + 1.413 * sin(v * PI))];
    });
  line(
    m.eyes,
    sample(24, (t) => {
      const x = 16.873 * (t - 0.5),
        y = mouth(x);
      return [x, y, depth(x, y) + sin(PI * t) * 1.077];
    }),
    0.311,
    6,
    1,
  );
  ball(m.rim, 0, 91.633, depth(0, 91.633) + 0.876, 1.861, 1.84, 1.213);
  // Folded hood, with the edge falling behind both shoulders.
  const veil = [
    [37, 8, 8, 1],
    [38, 13.24, 11.73, 0],
    [41, 17.103, 16.336, 0],
    [52, 23.863, 21.723, -1],
    [65, 30.737, 27.68, -3],
    [79, 37.38, 30.98, -4],
    [88, 40.121, 35.771, -5],
    [109, 36.511, 33.783, -6],
    [138, 35.72, 28, -5],
    [154, 40.41, 34, -3],
    [179, 50.716, 36, 0],
    [208, 55.428, 44, 0],
  ];
  surface(m.veil, 88, 72, (u, v) => {
    const y = 37 + 171 * v,
      [r, d, b] = profile(veil, y);
    const gap = 1.033 * smooth(min(1, max(0, (y - 48) / 38)));
    const a = gap + u * (TAU - 2 * gap),
      c = 1 + (0.019 * cos(a * 17) + 0.029 * sin(a * 8)) * v;
    return [r * sin(a) * c, y, b + d * cos(a) * c];
  });
  ball(m.veil, 0, 48, 0, 16.227, 10.832, 14.877, 0, 18);
  for (const s of sides) {
    line(
      m.icon,
      [
        [s * 11, 41, 9],
        [s * 19, 54, 17],
        [s * 30.922, 72, 21],
        [s * 36.261, 84, 18],
        [s * 34.12, 106, 16],
        [s * 32.56, 131, 13],
        [s * 36.196, 154, 18],
        [s * 47, 176, 17],
        [s * 49, 201, 26],
      ],
      [1.619, 2.207, 2.264, 2.466, 3.108, 3.661, 4.331, 5.261, 5.481],
      10,
      4,
    );
    line(
      m.rim,
      [
        [s * 17, 52, 17],
        [s * 35, 81, 20],
        [s * 34, 111, 18],
        [s * 35.11, 146, 18],
        [s * 47, 175, 18],
      ],
      1.001,
      7,
      4,
    );
  }
  const arc = (t) => {
    const a = (t - 0.5) * 2.891;
    return [30.41 * sin(a), 77.43 + 12.626 * (1 - cos(a)), 32.17 * cos(a) + 5.23];
  };
  line(m.rim, sample(45, arc), 2.222, 8, 1);
  chain(
    m.icon,
    20,
    (t) => {
      const [x, y, z] = arc(t);
      return [x, y - 1.642, z + 1.47];
    },
    1.977,
  );
  for (let j = -4; j <= 4; j++) {
    const a = j * 0.296,
      X = 29.712 * sin(a),
      Z = 30.212 * cos(a) + 4.24;
    const b = 73.017 + 9.025 * (1 - cos(a));
    ball(m.patina, X, b - 3.871, Z, 5.362, 6.992, 2.134, -a * 0.59);
    const rim = sample(23, (t) => [
      X + 4.569 * sin(t * TAU),
      b - 3.681 - 6.669 * cos(t * TAU),
      Z + 1.41,
    ]);
    line(m.rim, rim, 0.974, 6, 1);
    ball(m.icon, X, b - 3.612, Z + 2.431, 2.484, 3.552, 1.841);
  }
  // Small Amitabha in the central cartouche.
  ball(m.patina, 0, 60.17, 33.616, 10.217, 13.309, 2.287);
  line(
    m.rim,
    sample(28, (t) => [9.621 * sin(t * TAU), 60.169 - 13.112 * cos(t * TAU), 35.348]),
    0.927,
    7,
    1,
  );
  ball(m.icon, 0, 56.346, 37.17, 2.88, 3.11, 2.43);
  ball(m.icon, 0, 62.613, 37.113, 4.021, 3.781, 2.402);
  ball(m.rim, 0, 65.712, 37.34, 6.731, 1.83, 2.669);
  for (let i = 0; i < 3; i++)
    line(
      m.patina,
      sample(32, (t) => [17.47 * sin(t * TAU), 145.73 + i * 6, 16.81 * cos(t * TAU) + 7.97]),
      0.916,
      6,
      1,
    );
}

function robes(g, m, w) {
  const { surface, line, ball, chain } = w;
  const shape = [
    [129, 16, 14, 6],
    [146, 18, 18, 6],
    [153, 19, 17, 7],
    [158, 32, 24, 4],
    [170, 42, 28, 4],
    [190, 50, 32, 4],
    [210, 51, 32, 2],
    [238, 49, 31, 2],
    [269, 47, 35, 3],
    [310, 49, 34, 0],
    [343, 49, 35, 1],
    [375, 51, 37, 1],
    [412, 49, 36, 1],
    [451, 51, 37, 0],
    [484, 56, 43, 0],
    [508, 67, 54, 0],
  ];
  const contour = (x, y) => {
    const [r, d, b] = profile(shape, y);
    return b + d * sqrt(max(0, 1 - (x / r) ** 2));
  };
  surface(m.skin, 144, 125, (u, v) => {
    const y = 129 + 379 * v,
      [r, d, b] = profile(shape, y),
      a = (u - 0.5) * TAU;
    const q =
      0.03 * sin(a * 12 + v * 3.2) +
      0.025 * cos(25 * a + 2.55 * cos(v * 7)) +
      0.012 * cos(39 * a - v * 4);
    const c = 1 + q * min(1, max(0, (y - 197) / 66)) * (y < 375 ? 0.72 : 1.27);
    return [r * sin(a) * c, y, b + d * cos(a) * c];
  });
  // Alternating raised seams and shaded folds of the inner garment.
  const swag =
    (radius, start, end, extra = 1.93, power = 0.7) =>
    (t) => {
      const a = (t - 0.5) * PI,
        x = radius * sin(a),
        y = start + (end - start) * max(0, cos(a)) ** power;
      return [x, y, contour(x, y) + extra];
    };
  for (const [r, a, b, e, p] of [
    [37, 175, 205, 1.4, 1],
    [39, 179, 211, 1.83, 1],
    [39, 186, 222, 2.1],
    [39, 193, 234, 2.4],
    [39, 209, 245, 2.4],
    [43, 218, 253, 2.42],
    [39, 222, 269, 2.37],
    [39, 256, 277, 2.39, 1.37],
    [42, 273, 317, 1.53],
    [44, 287, 332, 2.13],
    [42, 303, 351, 1.27],
    [40, 301, 361, 3.67],
    [42, 306, 369, 2.67],
    [45, 307, 382, 3.73],
    [45, 315, 390, 2.66],
    [41, 324, 405, 2.93],
    [36, 325, 417, 2.16],
    [15, 382, 489, 1.84, 0.4],
    [20, 382, 496, 2.14, 0.4],
    [23, 380, 502, 1.71, 0.5],
  ]) {
    line(m.patina, sample(36, swag(r, a, b + 2, e - 1.3, p)), 1.44, 6, 1);
    line(m.icon, sample(36, swag(r, a, b, e, p)), b < 263 ? 2.01 : 2.411, 8, 1);
  }
  const pendant = (x, y, r, z = 0) => {
    const d = contour(x, y) + 4 + z;
    ball(m.patina, x, y, d, r, r, 0.62 * r);
    for (let i = 0; i < 6; i++) {
      const a = (i * PI) / 3;
      ball(
        m.rim,
        x + 0.72 * r * cos(a),
        y + 0.72 * r * sin(a),
        d + 0.43 * r,
        0.38 * r,
        0.49 * r,
        0.31 * r,
        a - 1.57,
        7,
      );
    }
    ball(m.icon, x, y, d + 0.741 * r, r * 0.452, r * 0.537, r * 0.397);
  };
  chain(m.rim, 24, swag(34, 157, 167, 2.46, 1), 1.65);
  line(m.icon, sample(28, swag(33, 159, 172, 2.1, 1)), 1.52);
  chain(m.icon, 17, swag(25, 163, 181, 4.43, 1), 1.92);
  chain(m.rim, 32, swag(36, 264, 292, 2.21), 1.27);
  chain(m.icon, 38, swag(41, 354, 419, 3.237), 1.79);
  for (const [y, r] of [
    [178, 6.81],
    [202, 2.4],
    [298, 3.9],
    [310, 5.38],
    [326, 3.66],
    [346, 2.51],
    [375, 3.26],
    [389, 3.69],
    [402, 4.17],
    [418, 3.98],
  ])
    pendant(0, y, r, 2.37);
  for (const [y, n] of [
    [183, 7],
    [289, 25],
    [368, 18],
  ])
    chain(m.rim, n, (t) => [0, y + n * 2.447 * t, contour(0, y + n * 2.447 * t) + 6.79], 1.43);
  for (const s of sides) {
    for (const a of [21, 31]) {
      const x = s * a;
      chain(m.rim, 4, (t) => [x, 166 + t * 9, contour(x, 170) + 2.97], 1.174);
      pendant(x, 179, 2.13);
    }
    pendant(s * 10, 308, 2.68);
    chain(
      m.icon,
      38,
      (t) => [
        s * (42 - 19 * sin(t * PI * 0.93)),
        236 + t * 84,
        contour(42 - 19 * sin(t * PI * 0.93), 236 + t * 84) + 5.41,
      ],
      1.21,
    );
    // The outer robe wraps around the shoulders and hangs freely at the sides.
    const sleeve = [
      [154, 32, 4, 11, 0],
      [164, 41, 15, 29, -1],
      [180, 47, 23, 36, -1],
      [199, 53, 24, 43, 3],
      [227, 60, 25, 46, 5],
      [243, 65, 25, 41, 7],
      [258, 67, 30, 34, 6],
      [273, 64, 25, 32, 4],
      [310, 61, 19, 27, -3],
      [352, 57, 17, 24, -6],
      [398, 56, 14, 19, -7],
      [428, 53, 10, 13, -7],
      [445, 50, 3, 6, -8],
    ];
    surface(m.veil, 64, 93, (u, v) => {
      const y = 154 + 291 * v,
        [x, r, d, b] = profile(sleeve, y),
        a = u * TAU;
      const f = 1 + 0.051 * cos(a * 9 + s * 6 * v) + 0.028 * sin(15 * a + sin(v * 21));
      return [x * s + r * sin(a) * f, y, b + d * cos(a) * f];
    });
    for (let i = 0; i < 4; i++) {
      const X = s * (39 + i * 2.77),
        z = 29 + i * 1.71;
      line(
        i % 2 ? m.icon : m.rim,
        [
          [s * (31 + i), 145, 14],
          [X, 169, 21],
          [X + 3 * s, 200, z],
          [X - 2 * s, 239, z + 3],
          [X, 266, z + 3],
          [X + 1 * s, 321, 21],
          [s * 58, 363, 11],
          [s * 58, 406, 1],
        ],
        [1.54, 2.06, 3.8, 3.55, 2.54, 2.18, 3.17, 1.2],
        9,
        4,
      );
    }
    const y0 = s < 0 ? 210 : 235;
    const edge = (u, v) => {
      const y = y0 + (s < 0 ? 154 : 124) * v + u * u * (s < 0 ? -7 : 18) * v;
      const x =
        (s < 0 ? 58 : 62) +
        6 * sin(PI * v) +
        8 * v * u +
        (u - 0.5) * (s < 0 ? 27 : 41) * (1 - 0.547 * v);
      return [
        s * x,
        y,
        (s < 0 ? 71 : 80) - 37 * v + 5 * sin(PI * v) + 3 * cos(u * 14 + v * 2.3) - 13 * u ** 4,
      ];
    };
    surface(m.icon, 28, 35, (u, v) => edge(s > 0 ? u : 1 - u, v));
    surface(m.veil, 28, 35, (u, v) => {
      const [x, y, z] = edge(s < 0 ? u : 1 - u, v);
      return [x, y, z - 21 * sin(u * PI)];
    });
    for (const i of [0, 1])
      line(
        m.icon,
        sample(29, (t) => edge(i, t)),
        2.23,
        8,
        1,
      );
    line(
      m.rim,
      sample(20, (t) => edge(t, 1)),
      1.37,
      7,
      1,
    );
    for (let i = 1; i < 6; i++)
      line(
        i % 2 ? m.veil : m.icon,
        sample(26, (t) => edge(i / 6, t)),
        i % 2 ? 1.26 : 1.886,
        8,
        1,
      );
    line(
      m.icon,
      sample(18, (t) => edge(t, 0)),
      3.94,
      9,
      2,
    );
    const stream = (u, v) => [
      s * (72 + 3 * sin(11 * v) + (u - 0.5) * (12 + 6 * cos(v * 6))),
      267 + 241 * v,
      14 + 19 * cos(v * 5.87) + 3 * sin(u * 9 + v * 3),
    ];
    surface(m.veil, 18, 35, (u, v) => stream(s > 0 ? u : 1 - u, v));
    for (const i of [0, 1])
      line(
        m.rim,
        sample(36, (t) => stream(i, t)),
        1.34,
        7,
        1,
      );
  }
}
function hands(g, m, w) {
  const { ball, line, chain } = w;
  line(
    m.icon,
    [
      [-75, 249, 10],
      [-69, 237, 40],
      [-59, 218, 58],
      [-55, 201, 69],
    ],
    [16, 16, 11, 9.38],
    16,
    5,
  );
  ball(m.skin, -52.17, 188.3, 70, 13.57, 18.57, 7.14, -0.195, 21);
  ball(m.skin, -47.69, 192, 73, 8, 10.68, 5.13, -0.721, 14);
  for (let j = 0; j < 4; j++) {
    const x = -62.05 + j * 6.365,
      y = [157, 151, 148, 150][j],
      r = [2.61, 2.84, 3.04, 3.13][j],
      t = j - 1;
    const points = [
      [x, 180, 70],
      [x - 0.986, 171, 72],
      [x + t * 0.952, y + 9.1, 74],
      [x + t * 1.378, y + 4, 76],
      [x + t * 1.682, y, 77.56],
    ];
    line(m.skin, points, [r * 1.219, r * 1.088, r, r * 0.955, r * 0.734], 10, 3);
    ball(m.skin, ...points[4], r * 0.73, r * 0.83, r * 0.739);
  }
  line(
    m.skin,
    [
      [-45, 193, 73],
      [-39, 184, 74],
      [-36.5, 177, 77],
      [-33.81, 172.63, 79],
    ],
    [6.21, 4.81, 3.77, 2.96],
    12,
    4,
  );
  ball(m.skin, -33.69, 172.63, 79, 2.96, 3.11, 2.86);
  line(
    m.patina,
    [
      [-59, 181, 76],
      [-52, 184, 77.86],
      [-46, 190, 78.86],
      [-51, 198, 77.29],
    ],
    0.494,
    6,
    4,
  );
  for (const y of [206, 211])
    chain(
      m.rim,
      23,
      (t) => [-55 + 12.16 * sin(TAU * t), y + 1.48 * sin(TAU * t), 67 + 11.11 * cos(TAU * t)],
      1.879,
    );
  line(
    m.icon,
    [
      [66, 251, 18],
      [58, 249, 42],
      [44, 247, 60],
      [31, 247, 68],
    ],
    [17, 15, 11.2, 9.41],
    16,
    4,
  );
  ball(m.skin, 18, 247.9, 69, 21, 8.426, 12.46, -0.068, 18);
  for (let j = 0; j < 4; j++) {
    const x = -(18 - abs(j - 1) * 2),
      z = 60 + j * 5.44,
      y = 234.1 + j * 1.678;
    line(
      m.skin,
      [
        [17, 248.44 + j, z],
        [1, 246 + j * 1.21, z + 1],
        [x + 5, y + 5.38, z + 2],
        [x, y, z + 3],
      ],
      [3.741, 3.88, 3.09, 2.45],
      10,
      4,
    );
    ball(m.skin, x, y, z + 3, 2.43, 2.51, 2.417);
  }
  line(
    m.skin,
    [
      [33, 246.29, 74],
      [21, 239, 78],
      [13, 235, 79],
      [6.62, 234.7, 79],
    ],
    [5.21, 4.27, 3.72, 2.916],
    10,
    4,
  );
  ball(m.skin, 6.62, 234.7, 79, 2.878, 2.791, 2.88);
  for (const x of [37, 41])
    line(
      m.rim,
      sample(30, (t) => [x, 247 + 10.77 * sin(t * TAU), 67 + 13 * cos(t * TAU)]),
      1.393,
    );
  // Eight spokes and pierced wheel.
  ball(m.rim, 0, 224, 68, 4.77, 4.77, 2.71, 0, 12);
  ball(m.patina, 0, 224, 70, 2.54, 2.54, 1.35);
  for (const r of [14.07, 17.2])
    line(
      m.rim,
      sample(57, (t) => [r * sin(t * TAU), 224 + r * cos(t * TAU), 68]),
      1.411,
      8,
      1,
    );
  for (let j = 0; j < 8; j++) {
    const a = (PI * j) / 4,
      X = sin(a),
      Y = cos(a);
    line(
      m.icon,
      [
        [0, 224, 68],
        [X * 8, 224 + Y * 8, 68],
        [X * 12, 224 + Y * 12, 68],
        [X * 18, 224 + Y * 18, 68],
      ],
      [2.61, 1.131, 2.09, 1.18],
      8,
    );
    ball(m.rim, X * 18, 224 + Y * 18, 68, 1.71, 1.71, 1.52);
  }
}

function petals(g, m) {
  const { turn, at, sheet, tube } = g;
  turn(
    m.icon,
    [
      [0.001, 13],
      [3.43, 13],
      [3.92, 13.42],
      [4, 13.93],
      [3.941, 14.491],
      [3.39, 14.81],
      [2.82, 15.06],
      [0.001, 15.087],
    ],
    96,
  );
  // The front lip and the second, staggered, tier follow different splines.
  for (let j = 0; j < 2; j++)
    for (let i = 0, n = j ? 22 : 21; i < n; i++) {
      at(0, j ? 0.63 : 0, 0, ((i + 0.5 * j) * TAU) / n, () => {
        const r = j ? 2.681 : 3.182;
        const shape = (u, v) => {
          const a = u * 2 - 1,
            span = 0.352 + 0.347 * sin(PI * 0.73 * v),
            h = (1.346 + 0.303 * max(0, 1 - a * a) ** 0.461) * v;
          return [
            a * span,
            13.023 + h,
            r +
              0.025 +
              0.956 * v +
              0.342 * sin(v * PI) +
              0.175 * (1 - a * a) * v +
              0.178 * sin(PI * v) * (1 - a * a),
          ];
        };
        sheet(m.icon, 14, 12, shape);
        sheet(m.veil, 14, 8, (u, v) => {
          const [x, y, z] = shape(u, 1 - v);
          return [x, y - 0.037 * sin(PI * v), z - (0.486 + 0.6 * v) * sin(PI * v)];
        });
        sheet(m.icon, 14, 4, (u, v) => {
          const [x, y, z] = shape(u, 1);
          return [x * (1 - 0.177 * v), y - 0.36 * v, z - v * 1.34];
        });
        tube(
          m.rim,
          sample(25, (t) => shape(t, 1)),
          0.053,
          6,
        );
        for (const s of [0, 1])
          tube(
            m.patina,
            sample(12, (t) => shape(s, t)),
            0.037,
            6,
          );
      });
    }
}
function marble(g, m, a, k) {
  const { at, box, panel, pillar, turn } = g;
  function cornice(w, d, h, height) {
    box(m.lime, 0, h - height / 2, 0, 2 * w, height, 2 * d);
    for (const [delta, rise, depth, mat] of [
      [0.083, 0.091, 0.149, m.lime],
      [0.022, 0.229, 0.124, m.worn],
      [0.152, 0.344, 0.131, m.stoneRail],
      [0.057, 0.487, 0.16, m.worn],
      [0.044, height - 0.23, 0.256, m.worn],
    ])
      box(mat, 0, h - rise, 0, 2 * (w + delta), depth, 2 * (d + delta));
    for (const s of sides) {
      for (let j = 1; j * 1.03 < height - 0.391; j++)
        box(m.worn, 0, h - 0.19 - 1.03 * j, s * d, 2 * w, 0.023, 0.013);
      for (let i = -5; i <= 5; i++)
        box(m.worn, (w * i) / 5, h - height / 2, s * d, 0.023, height, 0.017);
    }
  }
  box(m.edge, 0, 2.921, -1.57, 42.19, 7.13, 24.21);
  for (const s of sides) {
    box(m.lime, s * 15.323, 3.11, 0, 11.87, 7.11, 26.38);
    box(m.worn, s * 15.323, 0.294, 0, 11.987, 0.626, 26.67);
    box(m.lime, s * 3.417, 3.263, 0, 1.879, 6.547, 26.369);
  }
  // Three vaulted door surrounds, timber within reveals.
  for (const s of [-1, 0, 1]) {
    const w = s ? 2.247 : 2.49,
      h = s ? 3.311 : 3.662,
      d = h + w + 0.533;
    at(s * 6.621, 0, 11.93, 0, () => {
      k.tunnel(m.lime, w, h, 1.257);
      if (d < 6.77) box(m.lime, 0, (d + 6.743) / 2, 0, 2 * w, 6.786 - d, 2.51);
      box(m.altar, 0, 3.274, -1.181, w * 2 + 0.089, 6.668, 0.27);
      for (let j = -4; j <= 4; j++) {
        box(m.timber, (j * w) / 4, 1.771, -0.987, 0.151, 3.597, 0.151);
        for (let r = 0; r < 4; r++)
          g.oval(m.brass, (j * w) / 4, 0.561 + r * 0.874, -0.883, 0.049, 0.049, 0.037);
      }
      for (let j = 1; j < 6; j++) box(m.frame, 0, 3.37 + 0.337 * j, -0.974, 2 * w, 0.127, 0.169);
    });
  }
  box(m.stoneRail, 0, 6.745, 0, 42.659, 0.391, 27.491);
  cornice(10.009, 8.141, 11.308, 4.388);
  for (const [i, l] of [...'南海觀音'].entries())
    panel(m.lettering(l, 'inscription'), (1.5 - i) * 3.934, 8.915, 8.169, 3.131, 3.142);
  for (const s of sides) {
    a.rail([-9.918, 11.32, s * 8], [9.918, 11.32, s * 8], 1.991, 1.078);
    a.rail([s * 9.918, 11.32, -8], [s * 9.918, 11.32, 8], 1.887, 1.078);
    a.rail([s * 21.168, 6.943, -13.41], [s * 21.168, 6.943, 13.349], 2.409);
    // Paired crossways stone stairs.
    for (let i = 0, n = 27; i < n; i++) {
      const h = 4.378 * (1 - i / n);
      box(m.worn, s * (9.919 + i * 0.369), 6.941 + h * 0.5, 3.609, 0.379, h, 6.779);
      box(m.stoneRail, s * (9.928 + i * 0.369), 6.954 + h, 3.609, 0.408, 0.068, 6.823);
    }
    for (const d of [0.358, 6.814]) a.rail([s * 19.82, 6.945, d], [s * 9.891, 11.321, d], 1.946);
    for (let i = 0, n = 42; i < n; i++) {
      const h = 6.94 * (1 - i / n),
        x = s * (8.7 + 0.269 * i);
      box(m.worn, x, h / 2, 15.103, 0.273, h, 3.761);
      box(m.stoneRail, x, h, 15.103, 0.285, 0.069, 3.827);
    }
    for (const d of [13.321, 16.854]) a.rail([s * 19.998, 0.03, d], [s * 8.59, 6.941, d], 1.838);
  }
  a.rail([-8.58, 6.943, 13.505], [8.58, 6.943, 13.505], 2.211);
  a.rail([-21.16, 6.943, -13.471], [21.16, 6.943, -13.471]);
  turn(
    m.base,
    [
      [6, 11.254],
      [6, 11.51],
      [5.871, 11.63],
      [5.189, 11.93],
      [4.681, 12.08],
      [4.294, 12.519],
      [4.156, 12.916],
      [4.159, 12.957],
      [3.815, 13.109],
    ],
    16,
    PI / 16,
  );
  pillar(m.rock, 0, 12.386, 0, 4.532, 4.241, 0.44, 16);
  pillar(m.shadow, 0, 12.671, 0, 4.365, 4.317, 0.195, 16);
  pillar(m.rock, 0, 12.86, 0, 4.21, 4.29, 0.204, 16);
  pillar(m.patina, 0, 13.021, 0, 4.098, 3.93, 0.192, 48);
  pillar(m.icon, 0, 13.099, 0, 3.94, 3.72, 0.121, 48);
  for (let i = 0; i < 32; i++) {
    const A = (TAU * (i + 0.5)) / 32;
    g.at(0, 0, 0, A, () => box(m.worn, 0, 12.406, 4.341, 0.418, 0.48, 0.237));
  }
}
export function guanyin(g, m, a, k) {
  const x = 672,
    z = 1274,
    y = 46.121,
    facing = PI / 2;
  g.at(x, y, z, facing, () => {
    marble(g, m, a, k);
    g.flush('南海观音 · 大愿台与三拱洞门');
    petals(g, m);
    g.at(
      0,
      15,
      0,
      0,
      () => {
        const w = workshop(g, m);
        robes(g, m, w);
        visage(g, m, w);
        hands(g, m, w);
      },
      scale,
    );
    g.flush('南海观音 · 莲座、披帛、璎珞与手中法轮');
  });
  a.bounds(x, y, z, 21.341, 16.973, 13, facing);
  a.bounds(x, y, z, 4.313, 4.313, 33, facing, true);
}
