# 抽卡特效案例库 · gacha-card-fx-demos

面向**一番赏 / PLUS 赏 / 盲盒开赏**的前端特效合集。按**大分类 → 小分类**整理，每个小分类都有可点开的纯前端 Demo，并附截图说明。

- 仓库：https://github.com/1043397214/gacha-card-fx-demos  
- 在线首页（开启 GitHub Pages 后）：https://1043397214.github.io/gacha-card-fx-demos/

## 怎么看

```bash
npx serve .
# 浏览器打开提示的本地地址，进入 index.html
```

或直接打开各 Demo 的 `index.html`（部分模块脚本需本地静态服务器）。

---

## 分类总览

| 大分类 | 小分类 | 效果说明 | Demo | 截图 |
|---|---|---|---|---|
| **一、开包类** | 卡包抖动待开 | 开赏前蓄力抖动，点击爆开 | [pack-shake](./demos/01-pack-opening/pack-shake/) | ![](./docs/screenshots/01-pack-shake.png) |
| **一、开包类** | 撕包爆开 | 撕箔 → 火花 → 卡包消失 | [tear-burst](./demos/01-pack-opening/tear-burst/) | ![](./docs/screenshots/01-tear-burst.png) |
| **二、翻牌类** | CSS 3D 翻牌 | `perspective` + `rotateY` 双面翻 | [css-3d-flip](./demos/02-card-flip/css-3d-flip/) | ![](./docs/screenshots/02-css-3d-flip.png) |
| **二、翻牌类** | 顺序翻牌 | 多抽逐张揭开，稀有度控制停顿 | [sequential-flip](./demos/02-card-flip/sequential-flip/) | ![](./docs/screenshots/02-sequential-flip.png) |
| **三、稀有度演出** | 档位光边对照 | C/B/A/Last → 四档光边 | [grade-glow](./demos/03-rarity-show/grade-glow/) | ![](./docs/screenshots/03-grade-glow.png) |
| **三、稀有度演出** | 终赏金光震屏 | Last 专属射线/震屏/大字 | [legend-burst](./demos/03-rarity-show/legend-burst/) | ![](./docs/screenshots/03-legend-burst.png) |
| **四、发牌瀑布** | 瀑布发牌 | 中心甩出到扇形落点 | [cascade-deal](./demos/04-deal-waterfall/cascade-deal/) | ![](./docs/screenshots/04-cascade-deal.png) |
| **五、完整流程** | 开包→瀑布→翻牌→稀有度 | 一条龙 + 跳过（推荐接入） | [open-flip-reveal](./demos/05-full-flow/open-flip-reveal/) | ![](./docs/screenshots/05-open-flip-reveal.png) |

---

## 大分类说明

### 一、开包类 Pack Opening
支付成功、开奖接口返回瞬间的第一幕。先给「拆包」仪式感，再进入发牌。

### 二、翻牌类 Card Flip
结果揭晓核心交互。单抽用 3D 翻面；多抽用顺序翻，高稀有度多停一会儿。

### 三、稀有度演出 Rarity Show
把业务档位（C/B/A/Last）映射到视觉层级。普通卡轻描淡写，终赏才上金光震屏。

### 四、发牌瀑布 Deal / Waterfall
开包后把多张卡从中心甩到落点，避免「结果列表突然出现」。

### 五、完整流程 Full Flow
串起以上四段，最接近线上抽赏结果页。带「跳过」以免十连过长。

---

## 档位映射建议（一番赏）

| 业务档位 | 演出等级 | 视觉 |
|---|---|---|
| C / D | common | 浅灰光边 |
| B | rare | 蓝色光边 |
| A | epic | 紫色光边 |
| Last / SP / 隐藏 | legend | 金色光边 + 震屏 |

---

## 目录结构

```
gacha-card-fx-demos/
├── index.html                 # 分类画廊首页
├── README.md
├── assets/                    # 共享样式与卡片数据
├── docs/screenshots/          # 效果截图
└── demos/
    ├── 01-pack-opening/
    ├── 02-card-flip/
    ├── 03-rarity-show/
    ├── 04-deal-waterfall/
    └── 05-full-flow/
```

## 技术说明

- 纯 HTML / CSS / 原生 ES Module，无构建、无框架依赖  
- 动画以 CSS `@keyframes` + 少量 JS 编排时间轴  
- 卡片图使用 Unsplash 公网直链，仅作演示  

## License

MIT
