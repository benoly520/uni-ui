# 设计 Token 契约（token.md）

> 所有视觉变量的单一来源，命名统一 `--h5-` 前缀。组件样式只读 token，不写裸色值。

## 尺寸与适配规则

H5 源码基于 **750 设计稿、2 倍 px** 编写，构建输出两份样式，解决宿主项目适配方案不一致的问题：

| 产物 | 单位 | 基准 | 适用场景 |
|---|---|---|---|
| `dist/theme.css` | rem | `rootValue: 75` | 标准 flexible：`html font-size = 视口宽度 / 10` |
| `dist/theme.px.css` | 1x CSS px | 源码 px ÷ 2 | 宿主自定义 rem/vw/固定尺寸，或自带 px 转换流程 |

关键约束：

| 项 | 规则 |
|---|---|
| 设计稿宽度 | 750px（2 倍图） |
| 1x 基准 | 375px；1 个 1x CSS px = 2 个源码设计 px |
| rem 换算 | 75 设计 px = 1rem = 37.5 CSS px @375 视口 |
| 根字号 | 库不自动设置；`setupRem()` 为可选工具 |
| 发丝线 | 1px 始终保留 px，不参与转换 |
| 媒体查询 | 内部 px 不转换（`mediaQuery: false`） |
| 双转换 | `theme.css` 已是 rem，宿主不得再次 px→rem；`theme.px.css` 可交给宿主转换 |
| 整体缩放 | `--h5-scale`（默认 `1`），宿主可覆盖为数字 |

### 为什么 375 与 750 项目都能用 rem 产物

两套常见方案在 375 视口下的实际根字号都是 `37.5px`：

- 375 设计稿 + `rootValue: 37.5` → 根字号 = 视口 / 10
- 750 设计稿 + `rootValue: 75` → 根字号 = 视口 / 10

库的 `theme.css` 已按 75 换算为 rem，因此只要宿主根字号是 `视口/10`，无论设计稿是 375 还是 750，
组件渲染尺寸都正确。

### 宿主方案对照

`theme.px.css` 是 **375 基准的 1x CSS px**；转换时若宿主使用 750 基准，务必对该文件单独按
375 / `rootValue: 37.5` / `viewportWidth: 375` 配置，否则会被再缩小一半。

| 宿主方案 | 使用产物 | 注意 |
|---|---|---|
| 标准 flexible：根字号 = 视口 / 10（375/37.5 或 750/75） | `theme.css` | 不要再执行 px→rem |
| pxtorem `rootValue: 37.5`（375 设计稿） | `theme.px.css` | 可按 375 基准包含库样式 |
| pxtorem `rootValue: 75`（750 设计稿） | `theme.css` | 不要用 px 产物，避免二次减半 |
| vw，`viewportWidth: 375` | `theme.px.css` | 可按 375 基准包含库样式 |
| vw，`viewportWidth: 750` 且无根字号 | `theme.px.css` + 单独按 375 配置 | 或改用 `theme.css` 并设置视口/10 根字号 |
| 固定 px / 不做转换 | `theme.px.css` | 直接使用 1x 尺寸 |
| 非标准根字号 | `theme.css` + `--h5-scale`，或 px 产物自定义转换 | `--h5-scale = 期望根字号 / 实际根字号` |

个别尺寸需要调整时，直接覆盖对应的 `--h5-*` token，无需重新构建。

### 运行时根字号（可选）

```ts
import { setupRem } from 'uni-ui-h5/flexible';
setupRem(); // 默认 750 / 75，最终根字号 = min(视口宽, 750) / 10
```

宿主若已接入 `amfe-flexible` / `lib-flexible` 等方案，请勿重复调用 `setupRem()`。

## Token 分组

尺寸类 token 均使用 `calc(设计px * var(--h5-scale))`，便于宿主整体缩放。

| 组 | Token | 设计值（2x px） | 渲染值（1x CSS px） |
|---|---|---|---|
| 整体缩放 | `--h5-scale` | `1` | — |
| 圆角 | `--h5-radius-sm` / `-md` / `-pill` | 12 / 20 / 1998 | 6 / 10 / 999 |
| 字体 | `--h5-font-size-sm` / `-md` / `-lg` | 28 / 32 / 34 | 14 / 16 / 17 |
| 按钮高度 | `--h5-btn-height-sm` / `-md` / `-lg` | 72 / 88 / 100 | 36 / 44 / 50 |
| 按钮内边距 | `--h5-btn-pad-sm` / `-md` / `-lg` | 24 / 40 / 48 | 12 / 20 / 24 |

颜色与动效：

| 组 | Token | 说明 |
|---|---|---|
| 品牌色 | `--h5-color-brand` / `-active` / `-soft` | 主色及其按下态、柔光背景 |
| 语义色 | `--h5-color-danger` / `-active` / `--h5-color-success` | 危险、成功 |
| 前景色 | `--h5-color-on-brand` | 品牌底上的文字色 |
| 文本与表面 | `--h5-color-text` / `-text-soft` / `-surface` | 主文本、次要文本、表面 |
| 填充 | `--h5-color-fill` / `-fill-active` | 次级按钮与按下态 |
| 描边 | `--h5-color-border` / `-border-active` | 描边按钮 |
| 字体栈 | `--h5-font-family` | 系统字体栈 |
| 动效 | `--h5-ease` / `--h5-dur-fast` | 缓动与过渡时长 |

## 主题覆盖

- 暗色：`[data-theme="dark"]` 仅覆盖语义颜色 token，组件结构不变。
- 换肤：覆盖 `--h5-color-brand` 及其 `-active` / `-soft`，即可整体切换品牌色。
- 缩放：覆盖 `--h5-scale`，所有尺寸 token 同比缩放。

## 纪律

- 组件样式不得出现裸色值（白 / 黑文本对比除外）。
- 尺寸 token 必须包在 `calc(... * var(--h5-scale))` 中，保证整体缩放有效。
- 新增 token 必须同步更新本文件，并在对应组件契约中引用。
- token 只在 H5 内部生效，不与其他端共享。
