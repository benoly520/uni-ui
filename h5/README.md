# uni-ui-h5

移动 Web 组件库，单包支持 **React 18** / **Vue 3** / **Plain**，并提供无框架 **Vanilla** 入口。设计基线为 375px 设计稿：
触控优先、系统字体、紧凑圆角。源码与默认产物使用 **1x CSS px**，不依赖宿主根字号；
另提供可选的 rem 产物，供标准 flexible 项目使用。

本文所有命令均以 `h5/` 为起始目录。工程独立维护，不引用其他端的源码、样式、契约或配置。
本地开发依赖同级仓库 `plain-framework`，位置为相对于 `h5/` 的 `../../plain-framework`。

## 特性

- **单包四端**：`uni-ui-h5/react`、`uni-ui-h5/vue`、`uni-ui-h5/plain`、`uni-ui-h5/vanilla` 四个子路径；React / Vue / Plain 均为 peer 依赖，Vanilla 零依赖。
- **无框架入口**：`createButton` 使用原生 DOM API，适合 CMS、SSR 页面、微前端与老项目。
- **默认 1x px**：`theme.css` 使用 375 基准 CSS px，不要求宿主使用 flexible 或特定根字号。
- **可选 rem**：`theme.rem.css` 使用 `rootValue: 37.5`，只服务标准 flexible 项目。
- **可缩放**：所有尺寸 token 走 `--h5-scale`，宿主可整体缩放或对齐自身根字号。
- **零组件样式**：组件文件不写 scoped / 运行时 CSS，视觉全部来自主题文件的 `--h5-*` token。
- **契约先行**：每个组件配套 `contracts/<name>.{api,behavior,dom}.md`，四端实现以契约为唯一事实来源。
- **移动端默认**：默认高度 44px 触控区、`type="button"` 防误提交、`:active` 触控反馈、暗色 token。

## 快速开始

```ts
// React
import 'uni-ui-h5/theme.css'; // 默认：1x CSS px
import { Button } from 'uni-ui-h5/react';

// Vue
import 'uni-ui-h5/theme.css';
import { Button } from 'uni-ui-h5/vue';

// Plain
import 'uni-ui-h5/theme.css';
import { Button } from 'uni-ui-h5/plain';

// Vanilla
import 'uni-ui-h5/theme.css';
import { createButton } from 'uni-ui-h5/vanilla';

const save = createButton({ children: '保存' });
document.body.append(save.el);

// 标准 flexible 宿主可改用可选 rem 产物：
// import 'uni-ui-h5/theme.rem.css';
// import { setupRem } from 'uni-ui-h5/flexible';
// setupRem(); // 已接入 flexible 的项目不要重复调用
```

`react` / `react-dom` / `vue` / `plain` 均为可选 peer 依赖，按所选端安装；Vanilla 不需要额外依赖。

## 宿主适配

- **默认 px**：直接 `import 'uni-ui-h5/theme.css'`。固定尺寸项目无需任何配置。
- **宿主自行 px→rem**：使用 `theme.css`，`rootValue: 37.5`，并在 PostCSS 中放行
  `uni-ui-h5`。750/75 的业务项目需对库单独按 375 基准处理，不能直接套 75。
- **标准 flexible**：改用 `theme.rem.css`，并要求 `html font-size = 视口 / 10`；
  如果宿主还没有根字号方案，可调用 `setupRem()`。
- **避免双重转换**：`theme.rem.css` 已是 rem，宿主不要再对其执行 px→rem/vw；
  `theme.css` 可以交给宿主转换。
- 库不会自动修改根字号；特殊根字号可用 `--h5-scale` 或直接覆盖 token。
- 更多对照见 [`contracts/token.md`](./contracts/token.md)。

## 文档

- 使用指南：[`docs/USAGE.md`](./docs/USAGE.md)
- 组件契约：[`contracts/`](./contracts/README.md)
- 设计 token：[`contracts/token.md`](./contracts/token.md)

## 本地预览（Playground）

四端并排展示同一组 Button 用例，从库源码真实消费路径运行。Playground 作为宿主，
使用 PostCSS 按 375 / 37.5 将库的 px 转为 rem，并演示根字号适配：

```bash
cd playground
pnpm install
pnpm dev        # http://localhost:5181
```

## 构建

```bash
pnpm install
pnpm run build              # 单文件 bundle：dist/react.js、dist/vue.js、dist/plain.js、dist/vanilla.js、dist/flexible.js
pnpm run build:modules      # 可选：按组件拆分，支持 uni-ui-h5/react/Button 等子路径直引
pnpm run typecheck          # React / Vue / Vanilla 类型检查
pnpm run typecheck:plain    # Plain 类型检查
pnpm run build && pnpm test # 构建后运行 test/ 下的 Plain + Vanilla 行为测试
```

`dist/theme.css`（1x px）与 `dist/theme.rem.css`（rem）由 `scripts/build-theme.mjs` 生成。

## 约定

- 组件文件不写任何 scoped / 运行时 CSS；视觉复用 `theme.css` 已有 class 与 token。
- 源码 CSS 基于 375 设计稿写 1x px；750 设计稿贡献组件时先 ÷2；1px 发丝线保留 px。
- 默认产物为 px，rem 为可选派生；宿主负责选择适配方案。
- React / Vue / Plain / Vanilla 产出完全一致的标签、class、层级；DOM 一致是四端铁律。
- 修改组件行为或 DOM 前，先更新 `contracts/`，再同步四端实现。
- 构建工具：Vite 5 + Rollup；Plain 视图由 `plain/vite` 编译为直接 DOM；Vanilla 是原生 DOM 控制器。
