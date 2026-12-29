import { easternShore } from './height.js';
import { canopy, crownMaterial, mountainFir } from './canopy.js';
import { main, branch, climb, loop, areas, near, offset, areaAt } from './path.js';
import * as T from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

import { levelAt } from './terrain.js';
import { seedRandom, noise } from './height.js';

// Branches are drawn once onto transparent cards. No photographic cutouts.
function needles(pine, random) {
  const image = document.createElement('canvas');
  image.width = 512;
  image.height = 768;
  const ctx = image.getContext('2d');
  ctx.translate(256, 768);
  ctx.scale(pine ? 0.85 : 0.471, pine ? 0.97 : 0.87);
  ctx.translate(-256, -768);
  function line(x, y, X, Y, width, c) {
    ctx.strokeStyle = c;
    ctx.lineWidth = width;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(X, Y);
    ctx.stroke();
  }
  function tuft(x, y, r, light) {
    ctx.fillStyle = light ? '#f0f2c7' : '#aaaf98';
    ctx.beginPath();
    for (let q = 0; q < 13; q++) {
      const a = (6.283 * q) / 13,
        v = (0.55 + 0.65 * random()) * r;
      ctx.lineTo(x + v * Math.cos(a), y + v * 0.76 * Math.sin(a));
    }
    ctx.closePath();
    ctx.fill();
  }
  line(256, 768, 256, 60, 8, '#595349');
  if (pine) {
    for (let j = 0; j < 83; j++) {
      const sign = j % 2 ? 1 : -1,
        y = 640 - 7.42 * j,
        width = (0.42 + 0.56 * random()) * (18 + y * 0.356);
      const end = y + width * (random() * 0.23 - 0.075);
      line(256, y, 256 + sign * width, end, 3, '#635c4f');
      for (let b = 0; b < 26; b++) {
        const p = b / 26,
          x = 256 + p * width * sign,
          Y = y + p * (end - y);
        const run = sign * (0.9 - p * 0.38) * width * 0.35 * random();
        const rise = (random() - 0.73) * width * 0.32 - 8;
        line(x, Y, x + run, Y + rise, 2, '#989884');
        for (let k = 0; k < 7; k++)
          tuft(
            x + (run * k) / 7,
            Y + (rise * k) / 7,
            (3 + random() * 8) * (0.48 + y / 960),
            b > 14,
          );
      }
    }
  } else {
    function branch(x, y, angle, len, r) {
      const X = x + Math.sin(angle) * len,
        Y = y - Math.cos(angle) * len;
      line(x, y, X, Y, r * 1.18, '#605749');
      if (r <= 1) {
        for (let q = 0; q < 13; q++)
          tuft(
            X + (random() - 0.5) * 54,
            Y + (random() - 0.5) * 40,
            5 + random() * 10,
            Y < 410 && q > 9,
          );
        return;
      }
      for (let k = -1; k < 2; k++)
        branch(
          X,
          Y,
          angle + k * 0.53 + random() * 0.48 - 0.24,
          len * (0.55 + 0.26 * random()),
          r - 1,
        );
    }
    for (let i = 0; i < 7; i++)
      branch(256, 630 - i * 31, (random() - 0.5) * 1.75, 101 + random() * 26, 5);
  }
  const tex = new T.CanvasTexture(image);
  tex.colorSpace = T.SRGBColorSpace;
  return tex;
}

function prototype(pine) {
  const planes = [];
  for (let i = 0; i < 3; i++) {
    const geo = new T.PlaneGeometry(pine ? 0.82 : 1.25, 1)
      .translate(0, 0.5, 0)
      .rotateY((i * 2 * Math.PI) / 3);
    for (let j = 0; j < 4; j++) geo.attributes.normal.setXYZ(j, 0, 0.98, 0.16);
    planes.push(geo);
  }
  return mergeGeometries(planes);
}
export function addFlora(scene, height) {
  const random = seedRandom(248132),
    matrix = new T.Matrix4(),
    v = new T.Vector3();
  const pine = new T.MeshLambertMaterial({
    map: needles(true, random),
    side: T.DoubleSide,
    alphaTest: 0.42,
  });
  const fir = new T.MeshLambertMaterial({
    map: needles(false, random),
    side: T.DoubleSide,
    alphaTest: 0.43,
  });
  // Two-sided foliage is lit by the canopy normal on both faces.
  for (const material of [pine, fir])
    material.onBeforeCompile = (shader) => {
      shader.fragmentShader = shader.fragmentShader.replace(
        '#include <normal_fragment_begin>',
        '#include <normal_fragment_begin>\n normal=normalize(mat3(viewMatrix)*vec3(.12,1.,.16));',
      );
    };
  const shapes = [
    prototype(true),
    prototype(false),
    canopy(2616, true),
    canopy(33799, false),
    mountainFir(3181),
    mountainFir(7142),
  ];
  const rock = crownMaterial();
  const detail = crownMaterial();
  detail.name = '海岛松林 · 枝梢';
  detail.side = T.DoubleSide;
  const materials = [pine, fir, rock, rock, detail, detail];
  const piles = new Map();
  const add = (type, x, y, z, w, h, d, color) => {
    const key = [type, Math.floor(x / 600), Math.floor(z / 600)].join('.');
    if (!piles.has(key)) piles.set(key, { type, items: [] });
    matrix.makeRotationY(6.283 * random());
    if (type > 1) matrix.multiply(new T.Matrix4().makeRotationX(0.092 * Math.sin(x + z)));
    matrix.scale(v.set(w, h, d));
    matrix.setPosition(x, y, z);
    piles.get(key).items.push([matrix.clone(), color]);
  };

  const scatter = seedRandom(5971);

  function plant(x, z, h, broad = false) {
    if (areaAt(x, z, 4.6) || (x > -119 && x < 119 && z > 56 && z < 144)) return;
    if (Math.max(Math.abs(x), Math.abs(z)) > 4350) return;
    const local = near(x, z);
    if (local && local.d < local.width + Math.max(2.8, h * (broad ? 0.65 : 0.41))) return;
    const y = levelAt(x, z, height);
    if (
      y < 3.71 ||
      (x > (easternShore(z) ?? 9999) - 35 && x < 950) ||
      Math.abs(height(x + 2, z) - height(x - 2, z)) > 13
    )
      return;
    const hue = 0.205 + 0.079 * random(),
      sat = 0.158 + 0.29 * random(),
      light = 0.27 + 0.16 * random();
    const c = new T.Color().setHSL(hue, sat, light, T.SRGBColorSpace);
    const hero =
      Math.hypot(x - 687, z - 1256) < 168 ||
      Math.hypot(x, z) < 80 ||
      Math.hypot(x - 652, z + 1852) < 63 ||
      Math.hypot(x - 344, z + 2821) < 65 ||
      Math.hypot(x - 684, z - 576) < 75;
    const front =
      (hero && (Math.hypot(x, z) < 61 || scatter() < 0.273)) ||
      (areaAt(x, z, 24) && scatter() < 0.135) ||
      (local && local.d < 11 && scatter() < 0.134);
    const solid = front || (local && local.d < 22) || areaAt(x, z, 48);
    const width = h * (0.721 + 0.235 * random());
    const type = front ? (scatter() > 0.5 ? 4 : 5) : (broad ? 1 : 0) + (solid ? 2 : 0);
    h *= front ? 0.782 : 0.701;
    add(
      type,
      x,
      y - (solid ? 0.065 : 0.162) * h,
      z,
      width * (front ? 1.045 : 0.88),
      h,
      width * (front ? 1.04 : 0.87),
      c,
    );
  }
  for (let i = 0; i < 49000; i++) {
    const angle = random() * 6.283,
      r = 83 + random() ** 1.25 * 2848;
    plant(
      Math.cos(angle) * r - 61,
      Math.sin(angle) * r - 587,
      5.91 + 11.62 * random(),
      random() < 0.46,
    );
  }
  // Plant both sides of the winding road on real rendered triangles.
  for (const lane of main.concat(branch, climb, loop)) {
    for (let j = 0; j < lane.length * 0.926; j++) {
      const p = lane.data[Math.floor(lane.data.length * random())];
      const [x, , z] = offset(p, (j % 2 ? -1 : 1) * (5.5 + random() ** 2 * 67));
      plant(x, z, 4.9 + 10.84 * random(), random() < 0.39);
    }
  }
  for (const [x0, z0, x1, z1] of areas) {
    for (let i = 0; i < 176; i++) {
      const x = x0 - 52 + random() * (x1 - x0 + 104),
        z = z0 - 52 + random() * (z1 - z0 + 104);
      plant(x, z, 5 + 12 * random(), random() < 0.36);
    }
  }
  for (const [x0, z0, w, d, n] of [
    [-230, -283, 470, 453, 1797],
    [471, -2053, 366, 373, 1587],
    [165, -3001, 395, 321, 1028],
    [474, 1070, 386, 361, 1991],
    [499, 469, 242, 210, 828],
  ]) {
    for (let i = 0; i < n; i++)
      plant(x0 + w * random(), z0 + d * random(), 6.12 + random() * 10.431, random() > 0.57);
  }
  // The upper hills, especially between paths, read as a continuous belt of
  // subtropical woods. Reserve crossed crowns for the distant tree line only.
  const groves = seedRandom(791846);
  for (let i = 0; i < 62710; i++) {
    const x = -1524 + groves() * 2583,
      z = groves() * 4925 - 3281;
    if (areaAt(x, z, 41) || Math.hypot(x, z) < 160) continue;
    const path = near(x, z);
    if (path) continue;
    const h = height(x, z);
    if (h < 8.43 || x > (easternShore(z) ?? 2111) - 49) continue;
    if (Math.abs(height(x + 3, z) - height(x - 3, z)) > 8) continue;
    const H = 5.48 + groves() * 7.047,
      W = H * (0.951 + groves() * 0.314);
    const color = new T.Color().setHSL(
      0.219 + 0.089 * groves(),
      0.247 + 0.198 * groves(),
      0.313 + 0.129 * groves(),
      T.SRGBColorSpace,
    );
    add(1, x, levelAt(x, z, height) - 0.112 * H, z, W, H, W, color);
  }
  for (const [key, { type, items }] of piles) {
    const mesh = new T.InstancedMesh(shapes[type], materials[type], items.length);
    mesh.name = (type > 3 ? '山林近景 ' : '坡地 ') + key;
    mesh.userData.flora = true;
    mesh.userData.crown = type > 1;
    mesh.userData.conifer = type === 0 || type === 2;
    items.forEach(([mat, c], i) => {
      mesh.setMatrixAt(i, mat);
      mesh.setColorAt(i, c);
    });
    mesh.computeBoundingSphere();
    mesh.receiveShadow = true;
    mesh.castShadow = true;
    scene.add(mesh);
  }
  return (winter) => {
    const tone = winter ? 0.64 : 0;
    for (const m of materials) m.color.setScalar(1 + tone);
  };
}
