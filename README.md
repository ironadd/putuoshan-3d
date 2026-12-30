# 普陀山 · Mount Putuo

**[在线游览 · Live tour ↗](https://ironadd.github.io/putuoshan-3d/)**　·　[模型下载 · Blender + GLB](https://github.com/ironadd/putuoshan-3d/releases/latest/download/putuoshan-3d-models.zip)　·　[山河入境 · Explore China in 3D](https://ironadd.github.io/)

从客轮栈桥穿过普济寺，循香云路登佛顶山，再近看南海观音。<br>
[Inspect the crown of the Guanyin statue](https://ironadd.github.io/putuoshan-3d/#crown) from close range. For a wider view, follow the island trail from the ferry pier past Puji Temple and up Foding Mountain.

[![南海观音的手势、法轮与璎珞](docs/preview.jpg)](https://ironadd.github.io/putuoshan-3d/)

[发布记录](https://github.com/ironadd/putuoshan-3d/releases)

从客轮栈桥登岸，沿石道穿过入三摩地坊，在海印池中桥看荷叶和飞檐。到普济寺山门可拐入院落，也可继续向东去看多宝塔。沿沙滩北行到法雨寺，再循香云路登佛顶山。南线经紫竹林与潮音洞到达龙湾岗，可以换到[宝冠近景](https://ironadd.github.io/putuoshan-3d/#crown)观察南海观音的眉眼与冠饰。

## 游览与路线

- 观景时鼠标或单指拖动旋转，滚轮或双指缩放。点击底栏地名切换景点，也可用左右方向键切换，H 隐藏界面。
- 步行时使用屏幕箭头或 W / S 前后移动，A / D 小幅横移，Shift 加速，拖动环顾，Esc 回到观景。可自动行走、拖动高程剖面或点选地名跳转。展开路线图能看到当前位置，暂停后复制地址可从当前里程继续。
- 切换日出、晴昼、晚霞或月夜，调整云量和山地积雪。合成海风、脚步声默认关闭。推荐使用支持 WebGL 2 的桌面或手机浏览器。

共 27 个取景点、9 条可衔接的游线。下表里程沿模型中脚下的三维折线计算，重叠路段会在不同路线中分别计入。

| 路线入口 | 主要停靠点 | 约长 |
| --- | --- | ---: |
| [全岛纵贯](https://ironadd.github.io/putuoshan-3d/#ferry/walk/1/0) | 客运码头、普济寺门前、双沙、法雨寺、慧济寺、佛顶山 | 6.08 km |
| [普济寺](https://ironadd.github.io/putuoshan-3d/#gate/walk/2/0) | 山门、天王殿、大圆通殿前、东廊 | 131 m |
| [东南海岸](https://ironadd.github.io/putuoshan-3d/#sand/walk/3/0) | 百步沙、紫竹林、不肯去观音院、潮音洞、南海观音 | 1.74 km |
| [西天石景](https://ironadd.github.io/putuoshan-3d/#heart/walk/4/0) | 普济寺门前、心字石、二龟听法、磐陀石、观音古洞、入三摩地 | 1.83 km |
| [西天环线](https://ironadd.github.io/putuoshan-3d/#rock/walk/5/0) | 游西天石景后经石板街和海印池回到普济寺 | 3.15 km |
| [滨海长路](https://ironadd.github.io/putuoshan-3d/#pool/walk/6/0) | 普济寺门前、多宝塔、百步沙、朝阳阁、千步沙、法雨寺 | 2.14 km |
| [香云路](https://ironadd.github.io/putuoshan-3d/#fayu/walk/7/0) | 法雨寺、九龙殿、香云亭、慧济寺、佛顶山 | 1.90 km |
| [上岸礼佛](https://ironadd.github.io/putuoshan-3d/#ferry/walk/8/0) | 从码头经海印池、百步沙往南海观音 | 4.07 km |
| [观音道场](https://ironadd.github.io/putuoshan-3d/#guanyin/walk/9/0) | 从南海观音沿东岸北行至慧济寺 | 5.11 km |

## 地形与造像

本项目由 AI 辅助编程、建模。建筑、石刻、佛像、舟船、植物与材质通过代码生成。网页和导出程序共用主要几何、机位和路线坐标。海面以同一高程基准构建，近岸有干沙、湿滩、浅水和浪沫，潮音洞附近切出一条通海的岩缝。

- `src/guanyin.js` 以 13 米石台、2 米莲座与 18 米立像构成约 33 米的南海观音。面部用连续曲面塑造，眼睑、唇线、耳垂、宝冠化佛、两手、法轮、璎珞和衣褶分别建模。
- `src/puji.js` 构建海印池三桥、湖心亭、横向院落和两层台基、三层塔身的多宝塔。`src/fayu.js` 处理法雨寺逐级展开的前庭、九龙壁与殿内藻井，香云路在模型中分四段，共 1088 级。
- `src/path.js` 中的坐标以普济寺附近 **29.987778° N、122.382472° E** 为水平原点，X 向东、Z 向南、Y 表示米制高程。公开 Copernicus DEM GLO-30 采样为 1537 × 1537 格点，每格 24 米，总边长 36.864 公里。局部沿路径和平台调整地形，细分网格不会增加实测精度。
- GLB 包含边长 10.24 公里的中央地形、海面、部分近景林木、相机与嵌入材质。Blender 脚本会从同一份高程文件补齐远岛。网页以立像全景开场，Blender 默认相机为「法轮与璎珞」。浏览器的动态云层、实时光照和互动按钮留在网页中。导出的海面和浪纹是固定几何。
- 为连续漫游而调整了沿途距离、建筑朝向、台基、门洞和海岸细节。梵宇内部、雕塑细纹、客运码头、石刻与周边聚落作了取舍。山门和殿内通行属于虚拟游线，不能据此判断实地开放情况。仅供游览和学习，不能用于导航、测绘、边界认定或文物修缮。

## 实景与资料参考

- [文化和旅游部公共服务页面](https://sjfw.mct.gov.cn/site/dataservice/culdetails?curId=10&id=34880)、[《普陀山志》多宝塔条目](<https://zjjcmspublic.oss-cn-hangzhou-zwynet-d01-a.internet.cloud.zj.gov.cn/jcms_files/jcms1/web2476/site/attach/0/3zyz-1-1/%E6%99%AE%E9%99%80%E5%B1%B1%E5%BF%97.pdf#page=94>)和[《舟山市志》古建与石景](<https://zjjcmspublic.oss-cn-hangzhou-zwynet-d01-a.internet.cloud.zj.gov.cn/jcms_files/jcms1/web2476/site/attach/0/1-2jzzh-2/%E8%88%9F%E5%B1%B1%E5%B8%82%E5%BF%97%281989%E2%80%942005%EF%BC%89%E4%B8%AD%E5%8D%B7.pdf#page=237>)用于景点关系、塔身层次和西天石景的尺度参考。[《佛教名山》普陀山篇](https://szzy.7lue.cn/read/5bf92a74f4f404511692a8c0db81333d/Text-chapter8.xhtml)用于香云路台阶数。
- [南海观音资料](https://www.fjdh.cn/ffzt/fjhy/ahsy2012/11/103458194186.html)、[正面照片](<https://commons.wikimedia.org/wiki/File%3A%E5%8D%97%E6%B5%B7%E8%A7%82%E9%9F%B3%E5%83%8F.jpg>)、[手势与衣褶](<https://commons.wikimedia.org/wiki/File%3A20090606_Putuoshan_8786.jpg>)、[石台与洞门](<https://commons.wikimedia.org/wiki/File%3A%E6%99%AE%E9%99%80%E5%B1%B1._%E5%8D%97%E6%B5%B7%E8%A7%82%E9%9F%B3%E5%A4%A7%E4%BD%9B_-_panoramio.jpg>)用于造像的比例和细节对照。
- [法雨寺殿宇](https://commons.wikimedia.org/wiki/File:A_hall_in_Fayu_Temple_on_Putuo_Shan_island_in_China.JPG)、[法雨寺前庭](https://commons.wikimedia.org/wiki/File:Courtyard_of_Fayu_Temple_on_Putuo_Shan_island_in_China.JPG)、[海印池与多宝塔游记](https://gs.ctrip.com/html5/you/travels/16/4027507.html)用于建筑和游线对照。参考图和第三方模型未嵌入项目。
- [普济寺](<https://zh.wikipedia.org/wiki/普济寺_(普陀山)>)、[法雨寺](https://mapcarta.com/N4519392715)、[慧济寺](https://mapcarta.com/W659119458)、[南海观音](https://mapcarta.com/zh/N774375920)用于位置核对。

## 本地运行与导出

建议使用 Node.js 22 和具备中文字体的桌面环境。

```sh
npm ci
npm run dev
npm test
npm run build
npm run export
npm run check:export
blender -b --factory-startup -P tools/blender_scene.py -- --glb exports/putuoshan-3d.glb
```

生产网页输出到 `dist/`，模型、Blender 工程和主图输出到 `exports/`。Blender 命令可附加 `--samples 8 --width 960 --preview-only` 预览。测试检查高程、立像尺寸和香云路级数、路径衔接、路线净空、人体周围几何、横竖屏转场、树根贴地和网格属性。导出校验另行检查 GLB 内嵌图像、相机、顶点数据和山体接缝。

已附派生高程和程序纹理。如需重新生成，依次执行以下命令，首个脚本需要联网下载公开 DEM 瓦片。

```sh
python -m pip install numpy Pillow scipy
python tools/terrain.py
python tools/shade.py
python tools/stone.py
```

## 许可

原创代码、模型和自制纹理采用 [MIT](LICENSE)。Three.js 见[随附许可](public/THREE-LICENSE.txt)。高程及模型中的派生地形另按 [Copernicus DEM 许可与来源说明](public/DATA.txt)分发，请保留以下声明。

produced using Copernicus WorldDEM-30 © DLR e.V. 2010-2014 and © Airbus Defence and Space GmbH 2014-2018 provided under COPERNICUS by the European Union and ESA; all rights reserved.

The organisations in charge of the Copernicus programme by law or by delegation do not incur any liability for any use of the Copernicus WorldDEM-30.

## 下一站 · Where to next?

<table>
<tr>
<td align="center" width="33%"><a href="https://ironadd.github.io/wutaishan-3d/"><img width="235" src="https://raw.githubusercontent.com/ironadd/ironadd.github.io/main/assets/wutaishan.webp" alt="五台山 · Mount Wutai"><br><strong>五台山</strong><br><sub>Mount Wutai</sub></a><br><a href="https://github.com/ironadd/wutaishan-3d">源码 · Code</a></td>
<td align="center" width="33%"><a href="https://ironadd.github.io/jiuhuashan-3d/"><img width="235" src="https://raw.githubusercontent.com/ironadd/ironadd.github.io/main/assets/jiuhuashan.webp" alt="九华山 · Mount Jiuhua"><br><strong>九华山</strong><br><sub>Mount Jiuhua</sub></a><br><a href="https://github.com/ironadd/jiuhuashan-3d">源码 · Code</a></td>
<td align="center" width="33%"><a href="https://ironadd.github.io/emeishan-3d/"><img width="235" src="https://raw.githubusercontent.com/ironadd/ironadd.github.io/main/assets/emeishan.webp" alt="峨眉山 · Mount Emei"><br><strong>峨眉山</strong><br><sub>Mount Emei</sub></a><br><a href="https://github.com/ironadd/emeishan-3d">源码 · Code</a></td>
</tr>
</table>

**[山河入境 · 数字中国 3D 山河](https://ironadd.github.io/)**　·　[查找游线 · Find a route](https://ironadd.github.io/#routes)　·　[系列索引 · All 35 projects](https://github.com/ironadd/ironadd.github.io)

---

**[访问统计说明 · Privacy](https://ironadd.github.io/privacy.html)**　官方演示页只按日期和项目汇总浏览次数，不设置统计 Cookie。自行部署的副本不会上报。

The official demo counts page views by day and project. No analytics cookies. Self-hosted copies do not report.
