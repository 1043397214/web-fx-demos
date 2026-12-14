# Web 特效案例库 · web-fx-demos

通用前端特效合集，按 **领域 → 大分类 → 小分类** 组织。  
**不只抽卡**：已含抽卡开赏、庆祝撒花、Motion；支付/加载/转场/引导继续扩展。

- 仓库：https://github.com/1043397214/web-fx-demos  
- 在线：https://1043397214.github.io/web-fx-demos/  
- 分类约定：[docs/TAXONOMY.md](./docs/TAXONOMY.md)  
- 参考：[Motion](https://motion.dev/) · [canvas-confetti](https://www.kirilv.com/canvas-confetti/)

## 怎么看

```bash
npx serve .
# 打开首页 index.html，按领域浏览
```

---

## 领域总览

| 领域 | 说明 | 状态 |
|---|---|---|
| **抽卡开赏** `gacha-card` | 一番赏 / PLUS / 盲盒开赏 | 已有案例 |
| **庆祝 / 撒花** `celebrate` | canvas-confetti 中心撒花 / 双侧礼炮 | 已有案例 |
| **Motion 动画** `motion-fx` | 弹簧跟随、错落入场 | 已有案例 |
| **支付 / 成功反馈** `pay-feedback` | 支付成功、到账、完成印章 | 规划中 |
| **加载 / 进度** `loading` | 骨架屏、环形进度、等待条 | 规划中 |
| **转场 / 切换** `transition` | 页面切入、Tab、弹层 | 规划中 |
| **引导 / 气泡** `guide` | 新手高亮、气泡、手势 | 规划中 |

---

## 领域 · 抽卡开赏（已实现）

| 大分类 | 小分类 | 效果说明 | Demo | 截图 |
|---|---|---|---|---|
| 开包类 | 卡包抖动待开 | 开赏前蓄力抖动，点击爆开 | [pack-shake](./demos/gacha-card/01-pack-opening/pack-shake/) | ![](./docs/screenshots/gacha-card/01-pack-shake.png) |
| 开包类 | 撕包爆开 | 撕箔 → 火花 → 卡包消失 | [tear-burst](./demos/gacha-card/01-pack-opening/tear-burst/) | ![](./docs/screenshots/gacha-card/01-tear-burst.png) |
| 翻牌类 | CSS 3D 翻牌 | `perspective` + `rotateY` 双面翻 | [css-3d-flip](./demos/gacha-card/02-card-flip/css-3d-flip/) | ![](./docs/screenshots/gacha-card/02-css-3d-flip.png) |
| 翻牌类 | 顺序翻牌 | 多抽逐张揭开，稀有度控制停顿 | [sequential-flip](./demos/gacha-card/02-card-flip/sequential-flip/) | ![](./docs/screenshots/gacha-card/02-sequential-flip.png) |
| 稀有度演出 | 档位光边对照 | C/B/A/Last → 四档光边 | [grade-glow](./demos/gacha-card/03-rarity-show/grade-glow/) | ![](./docs/screenshots/gacha-card/03-grade-glow.png) |
| 稀有度演出 | 终赏金光震屏 | Last 专属射线/震屏/大字 | [legend-burst](./demos/gacha-card/03-rarity-show/legend-burst/) | ![](./docs/screenshots/gacha-card/03-legend-burst.png) |
| 发牌瀑布 | 瀑布发牌 | 中心甩出到扇形落点 | [cascade-deal](./demos/gacha-card/04-deal-waterfall/cascade-deal/) | ![](./docs/screenshots/gacha-card/04-cascade-deal.png) |
| 完整流程 | 开包→瀑布→翻牌→稀有度 | 一条龙 + 跳过（推荐接入） | [open-flip-reveal](./demos/gacha-card/05-full-flow/open-flip-reveal/) | ![](./docs/screenshots/gacha-card/05-open-flip-reveal.png) |

### 档位映射（一番赏）

| 业务档位 | 演出等级 | 视觉 |
|---|---|---|
| C / D | common | 浅灰光边 |
| B | rare | 蓝色光边 |
| A | epic | 紫色光边 |
| Last / SP / 隐藏 | legend | 金色光边 + 震屏 |

---

## 领域 · 庆祝 / 撒花（对齐 [官方示例](https://www.kirilv.com/canvas-confetti/)）

| 小分类 | Demo |
|---|---|
| Basic Cannon | [basic-burst](./demos/celebrate/01-confetti/basic-burst/) |
| Random Direction | [random-direction](./demos/celebrate/01-confetti/random-direction/) |
| Realistic Look | [realistic-look](./demos/celebrate/01-confetti/realistic-look/) |
| Fireworks | [fireworks](./demos/celebrate/01-confetti/fireworks/) |
| Stars | [stars](./demos/celebrate/01-confetti/stars/) |
| Snow | [snow](./demos/celebrate/01-confetti/snow/) |
| School Pride | [school-pride](./demos/celebrate/01-confetti/school-pride/) |
| Side Cannons | [side-cannons](./demos/celebrate/01-confetti/side-cannons/) |
| Emoji | [emoji](./demos/celebrate/01-confetti/emoji/) |
| Custom Shapes | [custom-shapes](./demos/celebrate/01-confetti/custom-shapes/) |

---

## 领域 · Motion 动画（对照 [motion.dev/examples](https://motion.dev/examples)）

| 大分类 | 小分类 | Demo |
|---|---|---|
| 弹簧 | 指针跟随 | [pointer-follow](./demos/motion-fx/01-spring/pointer-follow/) |
| 进场 | 错落入场 | [stagger-in](./demos/motion-fx/02-entrance/stagger-in/) |
| 手势 | 按压缩放 | [tap-scale](./demos/motion-fx/03-gestures/tap-scale/) |
| 手势 | 拖拽回弹 | [drag-card](./demos/motion-fx/03-gestures/drag-card/) |
| UI | 手风琴 | [accordion](./demos/motion-fx/04-ui/accordion/) |
| UI | 弹性轮播 | [carousel](./demos/motion-fx/04-ui/carousel/) |
| UI | 数字滚动 | [number-ticker](./demos/motion-fx/04-ui/number-ticker/) |

---

## 目录结构

```
web-fx-demos/
├── index.html
├── README.md
├── assets/                      # 可跨领域复用的样式/工具
├── docs/
│   ├── TAXONOMY.md              # 三级分类约定
│   └── screenshots/<domain>/
└── demos/
    └── <domain>/                # 领域
        └── <nn-category>/       # 大分类
            └── <subcategory>/   # 小分类 Demo
                └── index.html
```

## 技术说明

- 纯 HTML / CSS / 原生 ES Module，无构建  
- 动画以 CSS `@keyframes` + 少量 JS 时间轴  
- 演示图用公网直链，仅作效果示意  

## License

MIT
