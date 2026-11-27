# uni-ui-h5

移动 Web 组件库，单包支持 **React 18** / **Vue 3** / **Plain** 三端。设计基线为 750px 设计稿：
触控优先、系统字体、紧凑圆角；源码使用 2 倍 px，构建输出 rem 与 1x CSS px 两份样式，
以适配不同尺寸配置的移动端项目。

本文所有命令均以 `h5/` 为起始目录。工程独立维护，不引用其他端的源码、样式、契约或配置。
本地开发依赖同级仓库 `plain-framework`，位置为相对于 `h5/` 的 `../../plain-framework`。

## 特性

- **单包三端**：`uni-ui-h5/react`、`uni-ui-h5/vue`、`uni-ui-h5/plain` 三个子路径；React / Vue / Plain 均为 peer 依赖。
- **双产物适配**：`theme.css`（rem，标准 flexible）+ `theme.px.css`（1x CSS px，自定义适配）；库不自动设置根字号。
- **可缩放**：所有尺寸 token 走 `--h5-scale`，宿主可整体缩放或对齐自身根字号。
- **零组件样式**：组件文件不写 scoped / 运行时 CSS，视觉全部来自主题文件的 `--h5-*` token。
- **契约先行**：每个组件配套 `contracts/<name>.{api,behavior,dom}.md`，三端实现以契约为唯一事实来源。
- **移动端默认**：默认高度 44px 触控区、`type="button"` 防误提交、`:active` 触控反馈、暗色 token。

## 快速开始

```ts
// React
import 'uni-ui-h5/theme.css'; // 标准 flexible：html font-size = 视口 / 10
import { Button } from 'uni-ui-h5/react';
import { setupRem } from 'uni-ui-h5/flexible';

setupRem(); // 可选；已接入 flexible 的项目不要重复调用

// Vue
import 'uni-ui-h5/theme.css';
import { Button } from 'uni-ui-h5/vue';

// Plain
import 'uni-ui-h5/theme.css';
import { Button } from 'uni-ui-h5/plain';

// 自定义 rem / vw / 固定尺寸方案改用 1x px 产物：
// import 'uni-ui-h5/theme.px.css';
```

`react` / `react-dom` / `vue` / `plain` 均为 peer 依赖，按所选端安装。

## 宿主适配

- **标准 flexible**（`html font-size = 视口 / 10`）：直接用 `theme.css`。375/37.5 与 750/75
  两套项目在运行时根字号相同，均可正常工作。
- **自定义根字号 / vw / 固定尺寸**：改用 `theme.px.css`（375 基准的 1x CSS px），交给宿主
  已有转换链路；若宿主按 750 基准转换，需对该文件单独按 375 配置。也可保留 `theme.css`
  并覆盖 `--h5-scale` 做整体补偿。
- **避免双重转换**：`theme.css` 已是 rem，宿主不要再对其执行 px→rem/vw；`theme.px.css` 可以。
- 库不会自动修改根字号；`setupRem()` 仅作为可选工具。

## 文档

- 使用指南：[`docs/USAGE.md`](./docs/USAGE.md)
- 组件契约：[`contracts/`](./contracts/README.md)
- 设计 token：[`contracts/token.md`](./contracts/token.md)

## 本地预览（Playground）

三端并排展示同一组 Button 用例，从库源码真实消费路径运行，并演示 rem 根字号适配：

```bash
cd playground
pnpm install
pnpm dev        # http://localhost:5181
```

## 构建

```bash
pnpm install
pnpm run build              # 单文件 bundle：dist/react.js、dist/vue.js、dist/plain.js、dist/flexible.js
pnpm run build:modules      # 可选：按组件拆分，支持 uni-ui-h5/react/Button 等子路径直引
pnpm run typecheck          # React / Vue 类型检查
pnpm run typecheck:plain    # Plain 类型检查
pnpm run build && pnpm test # 构建后运行 test/ 下的 Plain 行为测试
```

`dist/theme.css`（rem）与 `dist/theme.px.css`（1x CSS px）由 `scripts/build-theme.mjs` 生成。

## 约定

- 组件文件不写任何 scoped / 运行时 CSS；视觉复用 `theme.css` 已有 class 与 token。
- 源码 CSS 基于 750 设计稿写 2 倍 px；1px 发丝线保留 px；构建产出 rem 与 1x px 两份。
- React / Vue / Plain 产出完全一致的标签、class、层级；DOM 一致是三端铁律。
- 修改组件行为或 DOM 前，先更新 `contracts/`，再同步三端实现。
- 构建工具：Vite 5 + Rollup；Plain 视图由 `plain/vite` 编译为直接 DOM。
