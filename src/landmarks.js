import { workshop } from './geometry.js';
import { finishes } from './finishes.js';
import { pines } from './pines.js';
import { main, branch, palace, climb, loop, marks, trace, walkwayHeight, offset } from './path.js';
import { architecture } from './architecture.js';
import { buildRoad, vegetation } from './stoneWay.js';
import { templeKit } from './templeKit.js';
import { island } from './island.js';
import { coast } from './coast.js';
import { guanyin } from './guanyin.js';
import { puji } from './puji.js';
import { fayu } from './fayu.js';
import { southern } from './southern.js';

function routes() {
  const labels = {
    ferry: '普陀山客运码头',
    pier: '栈桥北',
    welcome: '山门',
    arch: '入三摩地',
    town: '石板街',
    road: '山麓',
    tablet: '御碑亭',
    pond: '海印池湖心亭',
    gate: '普济寺山门',
    pagoda: '多宝塔',
    beach: '百步沙',
    sand: '沙岸',
    cliff: '朝阳阁',
    long: '千步沙南',
    bay: '海滨步道',
    cape: '千步沙北',
    fayu: '法雨寺',
    south: '天王殿',
    spring: '玉佛殿',
    dragon: '九龙殿',
    courtyard: '大雄宝殿',
    clouds: '香云路口',
    path: '山腰',
    rest: '香云亭',
    zheng: '石坊',
    summit: '佛顶山慧济寺',
    huiji: '慧济寺东廊',
    isle: '山脊',
    peak: '佛顶山之巅',
    kings: '天王殿',
    yuan: '大圆通殿前',
    rear: '东廊',
    stone: '西天路口',
    heart: '心字石',
    turtle: '二龟听法',
    rock: '磐陀石',
    old: '观音古洞',
    west: '西海岸',
    pavilion: '观海亭',
    bamboo: '紫竹林',
    buchu: '不肯去观音院',
    tide: '潮音洞',
    lane: '南天门方向',
    pathSea: '龙湾岗',
    southgate: '石牌坊',
    courts: '莲花道',
    courte: '观音广场',
    guanyin: '南海观音',
  };
  function trail(name, lanes) {
    const first = Object.keys(marks).find((k) =>
      marks[k].every((n, i) => Math.abs(n - offset(lanes[0].data[0])[i]) < 0.01),
    );
    const stops = [[labels[first], marks[first]]];
    for (const lane of lanes) {
      const end = offset(lane.data.at(-1));
      const code = Object.keys(marks).find((k) =>
        marks[k].every((n, i) => Math.abs(n - end[i]) < 0.01),
      );
      stops.push([labels[code], lane === lanes.at(-1) ? 1 : end]);
    }
    return { name, stops, start: stops[0][0], end: stops.at(-1)[0], walk: trace(lanes) };
  }

  const reverse = (lanes) =>
    lanes
      .slice()
      .reverse()
      .map((l) => ({ ...l, data: l.data.slice().reverse() }));
  return [
    trail('全岛纵贯 · 码头至佛顶山', [...main, ...loop]),
    trail('普济寺 · 山门至东廊', palace),
    trail('东南海岸 · 百步沙至南海观音', branch),
    trail('西天石景 · 山门经磐陀石至入三摩地', climb),
    trail('西天环线 · 普济寺经古洞折返', [...climb, ...main.slice(3, 8)]),
    trail('滨海长路 · 普济寺至法雨寺', main.slice(8, 16)),
    trail('香云路 · 法雨寺至佛顶山', [...main.slice(16), ...loop]),
    trail('上岸礼佛 · 码头至南海观音', [...main.slice(0, 10), ...branch]),
    trail('观音道场 · 南海观音经双沙至慧济寺', [...reverse(branch), ...main.slice(10)]),
  ];
}
function cameras() {
  const views = [];
  const v = (id, name, desc, eye, target, trail = 0) =>
    views.push({ id, name, desc, eye, target, trail });
  v(
    'guanyin',
    '南海观音',
    '龙湾岗上，观音立像面向海天。三层台座上是莲花和铜像，总高约三十三米。',
    [722.71, 58.71, 1262.117],
    [672, 61.131, 1274],
    2,
  );
  v(
    'wheel',
    '法轮与璎珞',
    '近看掌中的八辐法轮与璎珞，右手向外，衣褶从肩头垂下。',
    [685.742, 74.193, 1272.161],
    [672, 73.913, 1274],
    2,
  );
  v(
    'crown',
    '宝冠',
    '从侧前方看宝冠中心的化佛、眉间白毫和垂下的眼睑。',
    [679.186, 76.991, 1276.38],
    [672.87, 76.629, 1274],
    2,
  );
  v(
    'lotus',
    '莲花洋',
    '从海面上方回望龙湾岗，南海观音、经幢和石栏立在临海的山岗。',
    [789, 120, 1429],
    [683, 48, 1258],
    2,
  );
  v(
    'ferry',
    '客运码头',
    '栈桥连着码头，沿山门向岛心前进。',
    [-599.8, 19.6, 1332],
    [-566, 5.66, 1279],
    0,
  );
  v(
    'arch',
    '入三摩地',
    '沿海防石道穿过石坊，东面通普济寺，西面通古洞。',
    [-909.72, 16.43, 776.75],
    [-914, 18.237, 761],
    0,
  );
  v(
    'pool',
    '海印池',
    '三座石桥横过海印池。沿中桥穿过湖心亭，正对普济寺。',
    [44, 36.247, 154.86],
    [4, 17.89, 69.5],
    0,
  );
  v(
    'puji',
    '普济寺',
    '山门、天王殿、大圆通殿和藏经楼沿中轴逐进升高。两侧回廊连通院落。',
    [-94.131, 106.67, 111.86],
    [0, 21.83, -13.15],
    1,
  );
  v(
    'gate',
    '普济寺山门',
    '从中桥北侧走向普济寺。右转可去多宝塔。',
    [2.162, 16.329, 52.362],
    [0, 17.869, 35.391],
    1,
  );
  v(
    'court',
    '大圆通殿',
    '大殿重檐之下有格扇和朱柱。沿右边的回廊可到后院。',
    [8.093, 27.438, -13.773],
    [0, 26.584, -42.23],
    1,
  );
  v(
    'tower',
    '多宝塔',
    '两层台基上有三层方塔。上三层的每面各有一座壶门佛龛。',
    [104.77, 22.98, 36.39],
    [91, 23.4, 55],
    5,
  );
  v(
    'sand',
    '百步沙',
    '沙滩沿小湾展开，朝阳阁在北侧岬角。',
    [324, 14.86, 6.35],
    [355, 3.381, -61.134],
    5,
  );
  v(
    'cape',
    '朝阳阁',
    '从两片沙滩之间的岩岸看朝阳阁，远方是东海。',
    [415.78, 22.447, -413.13],
    [433.68, 22.759, -414.66],
    5,
  );
  v(
    'beach',
    '千步沙',
    '沿着弧形的沙岸行进，至北端山脚转往法雨寺。',
    [601.34, 36.72, -976],
    [616, 2.44, -1116],
    5,
  );
  v(
    'fayu',
    '法雨寺',
    '从山门牌楼望向层层升高的寺院。莲池西南有一面九龙壁。',
    [655.57, 25.471, -1732.74],
    [652, 25.167, -1755.218],
    6,
  );
  v(
    'wall',
    '九龙壁',
    '近看青石墙上九条游龙，墙顶覆琉璃瓦。',
    [635.473, 21.151, -1743.86],
    [631, 20.979, -1757.54],
    6,
  );
  v(
    'dragon',
    '九龙殿',
    '经过玉佛殿，重檐和琉璃瓦下是九龙殿。中间留有通道，可仰看藻井。',
    [656.137, 48.373, -1875.871],
    [652, 44.553, -1898.76],
    6,
  );
  v(
    'cloud',
    '香云路',
    '石阶从法雨寺后山通往佛顶山。香云亭在上山途中。',
    [346.147, 158.71, -2356.37],
    [341, 159.61, -2371],
    6,
  );
  v(
    'huiji',
    '慧济寺',
    '山顶寺院顺山脊横向展开，穿过大雄宝殿前的回廊可继续去峰顶。',
    [362, 290.238, -2774],
    [341, 255.91, -2829],
    6,
  );
  v(
    'peak',
    '佛顶山',
    '到达普陀山高处，南面两条岸线隔着山脊相望。',
    [488.379, 298.861, -2609.348],
    [478, 292.84, -2580.733],
    6,
  );
  v(
    'heart',
    '心字石',
    '西天石景从一大块倾斜的花岗岩开始，心字刻在坡面上。',
    [-411.862, 97.16, 59.49],
    [-416, 91.313, 49.12],
    3,
  );
  v(
    'rock',
    '磐陀石',
    '两块花岗岩相叠，上石仅有很小的接触面。',
    [-983.9, 75.62, 177.747],
    [-992, 75.906, 158.631],
    3,
  );
  v(
    'cave',
    '观音古洞',
    '经过磐陀石后下行，古洞寺院背靠花岗岩石壁。',
    [-1091.98, 47.166, 304.27],
    [-1116, 45.217, 294.9],
    4,
  );
  v(
    'bamboo',
    '紫竹林',
    '离开百步沙沿南边山道走来，院前有一片竹林。',
    [571.99, 20.986, 540.27],
    [561, 22.153, 519.373],
    2,
  );
  v(
    'temple',
    '不肯去观音院',
    '临海的黄墙围住白墙黛瓦的小院。南面的石岸有一条深缝。',
    [664.65, 21.67, 586.281],
    [670, 22.39, 566.412],
    2,
  );
  v(
    'tide',
    '潮音洞',
    '从近海回望潮音洞，海水沿岩缝涌向寺院下方。',
    [763, 34.861, 638.73],
    [690, 16.529, 618.39],
    2,
  );
  v(
    'island',
    '海天佛国',
    '在岛屿东南面上空回望，南海观音在近处，百步沙、千步沙与佛顶山沿海岸向北延伸。',
    [1481, 765, 2281],
    [31, 53, -326],
    0,
  );
  return views;
}
export function buildLandmarks({ scene, height, random, season }) {
  const g = workshop(scene),
    m = finishes(),
    trails = routes();
  const site = {
    trails,
    walk: trails[0].walk,
    views: cameras(),
    obstacles: [],
    airObstacles: [],
    walkwayHeight,
  };
  const a = architecture(g, m, site, random),
    k = templeKit(g, m, a),
    p = island(g, m, a, k, random, []);
  site.steps = buildRoad(g, m, random);
  const trees = vegetation(g, m, random, height);
  p.prepare();
  coast(g, m, a, height, random);
  guanyin(g, m, a, k);
  puji(g, m, a, k, p, random, trees);
  fayu(g, m, a, k, p, random, trees);
  southern(g, m, a, k, p, random, trees, height);
  g.flush('普陀山');
  const update = pines(scene, g, m, random, season, trees);
  m.light.emissive.setHex(0xe88620);
  site.update = (seconds, camera, mode) => {
    update();
    m.light.emissiveIntensity = mode === 'night' ? 3.27 + 0.126 * Math.sin(seconds * 4.11) : 0.359;
    m.glass.emissive.setHex(mode === 'night' ? 0xc45517 : 0);
    m.glass.emissiveIntensity = 0.58;
  };
  return site;
}
