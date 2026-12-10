# uni-ui 使用指南（Playground + 使用说明）

`uni-ui` 是同时支持 **React 18** / **Vue 3** / **Plain** 三端的 PC 端 Web 组件库，设计语言为 macOS 风格实心面（仅蒙板层保留毛玻璃）、紧凑密度、七色品牌色、rem 单位（默认亮色，可切暗色）。本指南说明如何安装、引入、主题化，以及如何运行内置的**三端 Playground**（React / Vue / Plain 逐端渲染同一用例）。

---

## 1. 安装

```bash
# React 项目
npm i uni-ui react react-dom

# Vue 项目
npm i uni-ui vue

# Plain 项目（另需 plain 运行时）
npm i uni-ui plain
```

`react` / `react-dom` / `vue` / `plain` 均为 **peer 依赖**，按所选端安装。库本身**零运行时样式**，视觉全部来自一份共享设计系统。

## 2. 引入组件

### React

```tsx
import { Button, Tree, DatePicker, toast } from 'uni-ui/react';
import 'uni-ui/theme.css'; // 必须：一次性引入设计系统（组件零样式）

export function Toolbar() {
  return (
    <div>
      <Button variant="primary" onClick={() => toast('已保存')}>保存</Button>
      <DatePicker range defaultValue={['2026-01-01', '2026-01-31']} />
    </div>
  );
}
```

### Vue

```vue
<script setup lang="ts">
import { Button, Tree, DatePicker, toast } from 'uni-ui/vue';
import 'uni-ui/theme.css';
</script>

<template>
  <div>
    <Button variant="primary" @click="toast('已保存')">保存</Button>
    <DatePicker range :default-value="['2026-01-01', '2026-01-31']" />
  </div>
</template>
```

> **关键约束**：必须 `import 'uni-ui/theme.css'` 一次。组件文件不携带任何样式（无 scoped / 无运行时 CSS-in-JS），所有视觉来自该共享样式表。

Plain 端同构：`import { Button } from 'uni-ui/plain'`，配合 `plain/vite` 插件编译 JSX，写法见 `playground/src/plain-demos.tsx`。

## 3. 主题、暗色与换肤

所有颜色走 CSS 变量（`--ui-*`），应用侧覆盖变量即可换肤，无需改组件。默认是**亮色**（`:root` 为暖近白 + Mac 系统蓝）；切暗色只需在宿主根元素加属性，语义表面会同步换成深色：

```html
<html data-theme="dark">
```

```css
:root {
  --ui-color-brand: #0a84ff;      /* 品牌主色：换肤唯一入口 */
  --ui-bg: #f5f5f7;               /* 页面背景 */
  --ui-bg-elevated: #ffffff;      /* 抬升面（卡片 / 浮层） */
}
```

`--ui-color-brand-hover` 与 `--ui-color-brand-soft` 由 `--ui-color-brand` 通过 `color-mix`
自动派生，只覆盖品牌主色即可，不需要再手工同步 hover / 选中底色。

### 3.3 市场域与涨跌色

涨跌色是**独立的语义色** `--ui-color-up` / `--ui-color-down`，与 `danger` / `success` 刻意分开（中国「红=涨」不是 danger）。默认 `cn` 红涨绿跌；国际市场在宿主根元素加属性即可整体翻转为绿涨红跌：

```html
<html data-mkt="intl">
```

这是**应用级配置**，请由使用方在根元素上设定，不提供运行时切换控件。下表列出受影响的组件：

| 消费方 | 表现 |
|---|---|
| Stat | 指标值 / delta 的涨跌着色与三角箭头 |
| VirtualTable | `col.trend` 指定的单元格着色 |
| Tag / Search 联想标签 | `type="up" / "down"` 的标签色 |
| 图表（`useChartTheme`） | `theme.up` / `theme.down` 随 `data-mkt` 自动重算 |

暗色主题下涨跌色会自动取提亮值，无需额外配置。

### 3.1 字体（需自行加载）

库**零字体依赖**：`theme.css` 不含任何 `@font-face`，只定义三条字体栈 token：

| token | 默认栈 | 用途 |
|---|---|---|
| `--ui-font-display` | `"Cabinet Grotesk", -apple-system, ...` | 标题 / 展示字 |
| `--ui-font-body` | `"Satoshi", -apple-system, "PingFang SC", ...` | 正文与控件 |
| `--ui-font-mono` | `"JetBrains Mono", ui-monospace, ...` | 数值与代码 |

应用侧不加载这些字体时，渲染会**静默回落**到系统 sans：macOS 上尚可，Windows / 内网机器上观感会明显偏离设计调性（这是「零依赖」的代价，故必须显式决策）。Playground 的做法是 CDN 引入：

```html
<!-- Fontshare：展示字 Cabinet Grotesk + 正文 Satoshi -->
<link rel="preconnect" href="https://api.fontshare.com" crossorigin />
<link
  href="https://api.fontshare.com/v2/css?f[]=satoshi@400,500,700,900&f[]=cabinet-grotesk@700,800&display=swap"
  rel="stylesheet"
/>
<!-- Google Fonts：等宽 JetBrains Mono -->
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link
  href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500&display=swap"
  rel="stylesheet"
/>
```

生产环境建议**自托管**（字体属视觉资产，且部分网络下 CDN 不可达）；不想引入外部字体时，直接覆盖 token 即可，组件无需改动：

```css
:root {
  --ui-font-display: -apple-system, "PingFang SC", "Microsoft YaHei", sans-serif;
  --ui-font-body: -apple-system, "PingFang SC", "Microsoft YaHei", sans-serif;
  --ui-font-mono: ui-monospace, "SF Mono", Consolas, monospace;
}
```

### 3.2 蒙板层磨砂开关（glass）

组件默认使用**实心面**，保证数据密集场景的可读性与性能；仅 Dialog / Drawer 的**蒙板层**保留 `blur(6px)`，用于模态弹出时收拢视觉焦点。

`glass` 属性默认 `true`——不输出任何 DOM 属性；传 `false` 时组件根节点输出 `data-glass="off"`，`theme.css` §4.1 会真移除蒙板层的 `backdrop-filter`（不是把透明度压到 100% 那种「视觉看不见但合成层还在」的假关闭）。

```tsx
<Dialog glass={false} open={open}>…</Dialog>       // React / Plain
```

```vue
<Dialog :glass="false" :open="open">…</Dialog>    <!-- Vue -->
```

三种粒度：

| 粒度 | 写法 | 说明 |
|---|---|---|
| 单组件 | `glass={false}` | 只关闭该组件蒙板层的模糊 |
| 全站 | `<html data-glass="off">` | 一次关闭全站蒙板层模糊（命令式 `toast()` / `showMessage()` 同样生效） |
| 局部子树 | 任意祖先元素加 `data-glass="off"` | 脱离组件 API 的逃生舱，样式层即可控制 |

命令式 API 也可单独指定：`toast('已保存', { glass: false })`、`showMessage('已更新', 'success', 2600, false)`。

`--ui-glass-*` 系列 token 保留为扩展点：组件默认不消费，如需为某组件恢复玻璃效果，可用组件级旋钮（`--ui-dialog-glass-opacity` 等）自行覆盖。

### 3.4 语义与外观（Button）

Button 采用单轴 `variant`，把颜色与强调级别合并为一个枚举，三端（React / Vue / Plain）命名一致：

- `primary`：品牌色实心，页面唯一主操作；
- `secondary`：中性实心，默认值；
- `outline` / `ghost`：描边 / 轻量操作；
- `subtle`：品牌 soft 底的低强调操作；
- `destructive`：危险色实心，破坏性操作。

```tsx
<Button variant="primary">保存</Button>
<Button variant="secondary">取消</Button>
<Button variant="destructive">删除</Button>
```

危险操作统一为实心 `destructive`，不再区分「弱强调危险」。需要降低权重时改用
`outline` / `ghost`，并配合破坏性文案、图标与二次确认提供冗余编码。

旧 `variant="default"` / `"danger"` 与 `intent` / `appearance` 属性仍可用，但统一归一到
单个 `variant` 类（例如 `variant="danger"` → `ui-btn--destructive`），不再输出
`ui-btn--intent-*` / `ui-btn--appearance-*` 组合类。完整映射见
[`contracts/button.api.md`](../contracts/button.api.md)。

## 4. 按需引入（可选）

默认发布为单文件 ESM bundle（`uni-ui/react`、`uni-ui/vue`、`uni-ui/plain`），由使用方打包器 tree-shaking 按需。

若需按组件直引（更彻底 tree-shaking），发布方可用 `pnpm run build:modules` 产出按组件拆分的文件，使用方即可：

```ts
import { Button } from 'uni-ui/react/Button';      // React 按组件直引
import Tree from 'uni-ui/vue/Tree.vue';            // Vue 按组件直引（SFC）
import { Button } from 'uni-ui/plain/Button';      // Plain 按组件直引
```

（详见主架构文档 §17.33 / §17.35。）

## 5. 命令式辅助

浮层反馈类提供命令式 API（无需在 JSX 里声明节点）：

```ts
import { toast, showMessage } from 'uni-ui/react'; // 或 uni-ui/vue、uni-ui/plain

toast('操作成功', { duration: 2400 });                 // 轻提示，duration=0 常驻
toast('已保存', { glass: false });                     // 关闭该条提示对应蒙板层的模糊
showMessage('数据已更新', 'success');                  // 顶部通知，type: info|success|warning|error
showMessage('已更新', 'success', 2600, false);         // 第 4 个参数：glass=false 关闭蒙板层模糊
```

## 6. 运行 Playground（三端对比）

仓库内置 `playground/` —— 一个 Vite 应用：顶栏在「首页 / 组件」间路由，组件页左侧导航切换组件，主区用 **React / Vue / Plain 三个框架页签**逐端渲染同一用例（附可复制的示例代码与 API 速查表），用于验证三端 DOM 一致性。

```bash
cd playground
pnpm install
pnpm dev        # 开发模式，热更新，默认 http://localhost:5180
# 或
pnpm build && pnpm preview   # 生产构建预览
```

Playground 通过 Vite alias 直接消费库**源码**（`uni-ui/react` → `src/react/index.ts`、`uni-ui/vue` → `src/vue/index.ts`、`uni-ui/plain` → `src/plain/index.ts`、`uni-ui/theme.css` → `theme.css`），因此改组件源码即时热更，且演示的就是真实的消费路径。

### 目录结构

```
playground/
  index.html
  vite.config.ts        # alias：uni-ui/react|vue|plain|theme.css → 库源码；react/vue/plain 强制单实例
  src/
    main.ts             # 外壳：顶栏导航 + hash 路由（首页 / 组件）
    home.ts             # 首页叙事区块
    showcase.ts         # 组件页：侧边导航 + 三端页签 + 代码块 + API 表
    controls.ts         # 顶栏全局控件（主题 / 品牌色）
    registry.ts         # 组件清单（分类 + 元数据 + API 速查）
    react-demos.tsx     # 各组件的 React 演示（key = 导出名）
    vue-demos.ts        # 各组件的 Vue 演示（h() 渲染函数，key = 导出名）
    plain-demos.tsx     # 各组件的 Plain 演示（key = 导出名）
    playground.css      # 仅外壳布局样式（pg- 前缀，不与 ui-* 冲突）
```

> 本文件位于仓库根的 `docs/`，不在 playground 内。

### 新增一个组件演示

1. `src/react-demos.tsx` 增加一个 key 为组件名的用例；
2. `src/vue-demos.ts` 与 `src/plain-demos.tsx` 补同 key 的用例（用例标题与 code 串三端对齐）；
3. `src/registry.ts` 里加一条组件元数据（`id` / `label` / `category` / `summary` / `api`）。

key 必须与组件导出名一致（如 `Button`），三端共用同一 key。

## 7. 契约文档

每个组件有一套契约文档（`contracts/<name>.{api,behavior,dom}.md`），是组件实现的**唯一事实来源**：

- `*.api.md`：props / events / 命令式 API 与类型
- `*.behavior.md`：交互行为与可访问性（焦点、键盘、ARIA）
- `*.dom.md`：实际产出的 DOM 结构与 class（DOM 快照基准）

排障或二开组件时，先读契约，再读 `src/react/<Name>.tsx` / `src/vue/<Name>.vue` / `src/plain/<Name>.tsx`。

## 8. 设计铁律（给二开者）

- **三禁**：禁 scoped 样式、禁运行时 CSS-in-JS、禁 CSS Modules 自动 hash（class 手写稳定字符串）。
- **组件零样式**：组件文件不写 CSS；视觉只来自根 `theme.css` 的 class。新增组件时只允许在
  `theme.css` **追加**样式，并同步到 `src/theme.css`（两份内容必须逐字节一致）；改已有样式前先确认契约。
- **三端 DOM 一致**：React / Vue / Plain 产出完全一致的标签、class、层级。
- **零字体依赖**：`theme.css` 不含 `@font-face`，展示字体由应用侧加载（见 §3.1），缺失时回落系统字体。
