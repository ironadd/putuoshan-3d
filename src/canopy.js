import * as T from 'three';
// Each trunk carries a number of curved, overlapping sprays with separate
// attachment points. Geometry and leaf masks are shared by both renderers.
let leaves;
function leafMask() {
  if (leaves) return leaves;
  const image = document.createElement('canvas');
  const n = 384;
  image.width = image.height = n;
  const ctx = image.getContext('2d');
  let seed = 319987;
  const rnd = () => {
    seed = (Math.imul(1664525, seed) + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  const { sin, cos, PI } = Math;
  function spray(x, y, length, angle, stage) {
    const X = x + sin(angle) * length,
      Y = y - cos(angle) * length;
    ctx.beginPath();
    ctx.lineWidth = stage * 1.372 + 0.72;
    ctx.strokeStyle = '#888476';
    ctx.lineCap = 'round';
    ctx.moveTo(x, y);
    ctx.lineTo(X, Y);
    ctx.stroke();
    if (stage > 0) {
      for (let j = -1; j <= 1; j++)
        spray(
          X,
          Y,
          length * (0.61 + 0.188 * rnd()),
          angle + j * 0.668 + 0.48 * (rnd() - 0.5),
          stage - 1,
        );
    } else {
      for (let j = 0; j < 21; j++) {
        const A = 2 * PI * rnd(),
          R = 20 * rnd(),
          g = 111 + Math.round(62 * rnd() + 74 * (1 - Y / n));
        ctx.fillStyle = 'rgb(' + g + ',' + (g + 7) + ',' + (g - 6) + ')';
        ctx.beginPath();
        ctx.ellipse(
          X + sin(A) * R,
          Y + cos(A) * R,
          2.922 + 3.967 * rnd(),
          2.111 + 1.082 * rnd(),
          A + 0.7,
          0,
          PI * 2,
        );
        ctx.fill();
      }
    }
  }
  for (let i = 0; i < 13; i++)
    spray(192, 374, 79 + 31 * rnd(), (i - 6) * 0.155 + 0.048 * (rnd() - 0.5), 4);
  ctx.beginPath();
  ctx.fillStyle = '#b39c79';
  ctx.arc(192, 192, 6, 0, 2 * PI);
  ctx.fill();
  // Leave a fringe of fine leaves instead of cutting the outer shoots at the tile seam.
  const mask = ctx.getImageData(0, 0, n, n);
  for (let y = 0; y < n; y++)
    for (let x = 0; x < n; x++) {
      const u = (x - n * 0.5) / (n * 0.5),
        v = (y - n * 0.49) / (n * 0.5);
      const edge =
        Math.hypot(u, v * 0.91) +
        0.066 * sin(y * 0.255 + x * 0.199) +
        0.043 * cos(y * 0.079 - x * 0.103);
      const fringe = (1.011 - edge) * 4.778;
      if (fringe < 1 && rnd() > fringe) mask.data[(x + y * n) * 4 + 3] = 0;
    }
  ctx.putImageData(mask, 0, 0);
  leaves = new T.CanvasTexture(image);
  leaves.colorSpace = T.SRGBColorSpace;
  leaves.anisotropy = 4;
  return leaves;
}
export function canopy(seed, conifer = false, detail = false) {
  const pos = [],
    color = [],
    uv = [],
    ids = [];
  const { PI, sin, cos } = Math;
  const rnd = () => {
    seed = (Math.imul(1664525, seed) + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  function point(x, y, z, u, v, b, bark = false) {
    pos.push(x, y, z);
    uv.push(u, v);
    if (bark) color.push(b * 0.72, b * 0.47, b * 0.241);
    else color.push(b * 0.896, b, b * 0.879);
    return pos.length / 3 - 1;
  }
  const sway = (rnd() - 0.5) * 0.146,
    sides = detail ? 6 : 4;
  for (let i = 0, n = detail ? 3 : 1; i <= n; i++) {
    const t = i / n,
      y = t - 0.085,
      r = 0.0233 - 0.0183 * t;
    for (let j = 0; j < sides; j++) {
      const a = (j * PI * 2) / sides;
      const b = point(sway * t + r * sin(a), y, r * cos(a), 0.5, 0.5, 0.62, true);
      if (!i) continue;
      const c = i * sides + ((j + 1) % sides);
      ids.push(b - sides, c - sides, b, c - sides, c, b);
    }
  }
  const count = detail ? 24 : conifer ? 11 : 10,
    cols = detail ? 3 : 2;
  for (let j = 0; j < count; j++) {
    const t = (j + 0.5) / count,
      A = 2.401 * j + rnd() * 0.841;
    const X = cos(A),
      Z = sin(A),
      y0 = 0.162 + t * 0.599;
    const span = (conifer ? 0.521 - 0.258 * t : 0.493 - 0.177 * t) * (0.89 + 0.273 * rnd());
    const width = span * (1.126 + 0.413 * rnd()),
      dh = 0.174 + 0.074 * t + rnd() * 0.142;
    const base = pos.length / 3;
    for (let k = 0; k <= 2; k++) {
      const v = k * 0.5;
      for (let i = 0; i <= cols; i++) {
        const u = i / cols,
          w = u - 0.5;
        const r = span * (v - 0.037 - 0.751 * v * w * w) * (0.881 + rnd() * 0.236),
          d = w * width * (0.196 + 0.818 * sin(v * 2.247)) * (0.811 + 0.248 * rnd());
        const y = y0 + dh * v + 0.094 * sin(v * PI) - 0.297 * v * w * w + rnd() * 0.061;
        const b = point(
          sway * y0 + X * r + Z * d,
          y,
          Z * r - X * d,
          u,
          v,
          0.41 + 0.521 * v + 0.47 * t + 0.196 * rnd(),
        );
        if (!k || !i) continue;
        const n = cols + 1;
        ids.push(b - n - 1, b, b - n, b - n - 1, b - 1, b);
      }
    }
    if (detail) {
      const b = point(sway * y0, y0 - 0.014, 0, 0.5, 0.5, 0.51, true);
      point(sway * y0, y0 + 0.018, 0, 0.5, 0.5, 0.52, true);
      point(
        sway * y0 + X * span * 0.586,
        y0 + dh * 0.644 + 0.045,
        Z * span * 0.586,
        0.5,
        0.5,
        0.516,
        true,
      );
      ids.push(b, b + 1, b + 2);
    }
  }
  const g = new T.BufferGeometry();
  g.setAttribute('position', new T.Float32BufferAttribute(pos, 3));
  g.setAttribute('color', new T.Float32BufferAttribute(color, 3));
  g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2));
  g.setIndex(ids);
  g.computeVertexNormals();
  const n = g.attributes.normal;
  for (let i = 0; i < n.count; i++) {
    let v = new T.Vector3().fromBufferAttribute(n, i);
    if (v.y < 0) v.negate();
    v.y += 0.722;
    v.normalize();
    n.setXYZ(i, v.x, v.y, v.z);
  }
  return g;
}
export function mountainFir(seed) {
  return canopy(seed, seed % 3 === 0, true);
}
export function crownMaterial() {
  return new T.MeshStandardMaterial({
    name: '海岛林冠 · 层生侧枝',
    side: T.DoubleSide,
    vertexColors: true,
    emissive: 0x1b2b16,
    emissiveIntensity: 0.761,
    map: leafMask(),
    alphaTest: 0.419,
    roughness: 0.932,
  });
}
