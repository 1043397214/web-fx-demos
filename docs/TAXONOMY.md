# 分类约定（领域 → 大分类 → 小分类）

本仓库是**通用 Web 特效案例库**，不限于抽卡。统一用三级目录，方便以后加支付、加载、转场等。

## 三级结构

```
领域 Domain          业务场景 / 用途族（抽卡、支付、加载…）
 └─ 大分类 Category   同一领域下的效果类型（开包、翻牌…）
     └─ 小分类 Demo   可运行的一个具体案例
```

### 目录落盘

```
demos/
  <domain>/
    <nn-category>/
      <subcategory>/
        index.html
docs/
  screenshots/
    <domain>/
      <shot>.png
```

示例（已实现）：

```
demos/gacha-card/01-pack-opening/tear-burst/index.html
docs/screenshots/gacha-card/01-tear-burst.png
```

## 已规划领域

| 领域 ID | 中文名 | 状态 |
|---|---|---|
| `gacha-card` | 抽卡开赏 | 已有案例 |
| `celebrate` | 庆祝 / 撒花 | 已有案例（canvas-confetti） |
| `motion-fx` | Motion 动画 | 已有案例（Motion CDN） |
| `pay-feedback` | 支付 / 成功反馈 | 规划中 |
| `loading` | 加载 / 进度 | 规划中 |
| `transition` | 转场 / 切换 | 规划中 |
| `guide` | 引导 / 气泡 | 规划中 |

新领域：先在上表登记，再在 `demos/` 下建同名目录，并在首页加导航 pill。

## 新增一个小分类的检查清单

1. 选好领域 / 大分类（没有就新建大分类文件夹）
2. 写可单页运行的 `index.html`（尽量纯 CSS/JS，无构建）
3. 截一张代表性效果图到 `docs/screenshots/<domain>/`
4. 更新 `index.html` 画廊卡片
5. 更新根目录 `README.md` 总表

## 命名建议

- 领域：英文短横线，`gacha-card`、`pay-feedback`
- 大分类：带序号便于排序，`01-pack-opening`
- 小分类：语义化英文，`tear-burst`、`css-3d-flip`
- 页面文案始终写清三级中文名，方便截图进文档
