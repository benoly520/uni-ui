# 设计 Token 契约（token.md）

> 所有视觉变量的单一来源，命名统一 `--h5-` 前缀。组件样式只读 token，不写裸色值。

## 尺寸与适配规则

H5 源码与默认产物使用 **375 设计稿、1x CSS px**。组件库不接管宿主的根字号和转换规则：

| 产物 | 单位 | 基准 | 定位 |
|---|---|---|---|
| `dist/theme.css` | 1x CSS px | 375 设计稿 | 默认、通用 |
| `dist/theme.rem.css` | rem | `rootValue: 37.5` | 可选，标准 flexible 项目 |

关键约束：

| 项 | 规则 |
|---|---|
| 设计稿宽度 | 375px（1x CSS px） |
| 750 设计稿交付 | 贡献组件时先 ÷2，写入库的 1x px |
| rem 换算 | 37.5px = 1rem = 视口 / 10 @375 视口 |
| 根字号 | 库不自动设置；`setupRem()` 为可选工具 |
| 发丝线 | 1px 始终保留 px，不参与转换 |
| 媒体查询 | 内部 px 不转换（`mediaQuery: false`） |
| 双转换 | `theme.rem.css` 已是 rem，宿主不得再次转换 |
| 整体缩放 | `--h5-scale`（默认 `1`），宿主可覆盖为数字 |

### 为什么默认 px

- CSS px 不依赖宿主根字号、PostCSS 或 flexible 方案，是最大公约数。
- 2x px 只是 750 设计稿的书写镜像，不是运行时要求；CSS px 已与设备像素比解耦。
- 宿主可按自己的方案决定：固定 px、pxtorem、vw，或用库的可选 rem 产物。
- `theme.rem.css` 只服务已经统一采用 `html font-size = 视口 / 10` 的项目。

### 宿主方案对照

| 宿主方案 | 使用产物 | 配置要求 |
|---|---|---|
| 固定 px / 不做转换 | `theme.css` | 直接使用 |
| pxtorem `rootValue: 37.5`（375 设计稿） | `theme.css` | 放行 `uni-ui-h5`，与业务一起转 |
| pxtorem `rootValue: 75`（750 设计稿） | `theme.css` 或 `theme.rem.css` | 不能把库按 75 转；库单独按 37.5 处理，或用 rem 产物并排除转换 |
| 标准 flexible（根字号 = 视口 / 10） | `theme.rem.css` | 不要再对 rem 产物做 px→rem |
| vw `viewportWidth: 375` | `theme.css` | 放行 `uni-ui-h5` |
| vw `viewportWidth: 750` | `theme.rem.css` | 或对库单独按 375 配置 |
| 非标准根字号 | `theme.css` | 覆盖 `--h5-scale = 期望根字号 / 实际根字号` |

个别尺寸需要调整时，直接覆盖对应的 `--h5-*` token，无需重新构建。

### 运行时根字号（可选）

```ts
import { setupRem } from 'uni-ui-h5/flexible';
setupRem(); // 默认 375 / 37.5，最终根字号 = min(视口宽, 750) / 10
```

宿主若已接入 `amfe-flexible` / `lib-flexible` 等方案，请勿重复调用 `setupRem()`。

## Token 分组

尺寸类 token 均使用 `calc(1x px * var(--h5-scale))`，便于宿主整体缩放。

| 组 | Token | 1x CSS px | 750 设计稿对应值 |
|---|---|---|---|
| 整体缩放 | `--h5-scale` | `1` | — |
| 圆角 | `--h5-radius-sm` / `-md` / `-pill` | 6 / 10 / 999 | 12 / 20 / 1998 |
| 字体 | `--h5-font-size-sm` / `-md` / `-lg` | 14 / 16 / 17 | 28 / 32 / 34 |
| 按钮高度 | `--h5-btn-height-sm` / `-md` / `-lg` | 36 / 44 / 50 | 72 / 88 / 100 |
| 按钮内边距 | `--h5-btn-pad-sm` / `-md` / `-lg` | 12 / 20 / 24 | 24 / 40 / 48 |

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
