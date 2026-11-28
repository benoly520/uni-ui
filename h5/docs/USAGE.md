# uni-ui-h5 使用指南

`uni-ui-h5` 是面向 **移动 Web** 的独立组件库，同时支持 **React 18** / **Vue 3** / **Plain**，
并提供无框架 **Vanilla** 入口。源码与默认产物使用 **375 设计稿、1x CSS px**，不依赖宿主根字号；
另提供可选 rem 产物。组件本身零样式，视觉来自主题文件的 `--h5-*` token。

---

## 1. 安装

```bash
# React 项目
npm i uni-ui-h5 react react-dom

# Vue 项目
npm i uni-ui-h5 vue

# Plain 项目（另需 plain 运行时与编译器）
npm i uni-ui-h5 plain

# Vanilla（无框架）
npm i uni-ui-h5
```

`react` / `react-dom` / `vue` / `plain` 均为**可选 peer 依赖**，按所选端安装；Vanilla 不需要额外依赖。

## 2. 引入组件

### React

```tsx
import 'uni-ui-h5/theme.css';
import { Button } from 'uni-ui-h5/react';

export function Actions() {
  return (
    <>
      <Button onClick={() => console.log('保存')}>保存</Button>
      <Button variant="secondary">取消</Button>
    </>
  );
}
```

### Vue

```vue
<script setup lang="ts">
import 'uni-ui-h5/theme.css';
import { Button } from 'uni-ui-h5/vue';
</script>

<template>
  <Button @click="console.log('保存')">保存</Button>
  <Button variant="secondary">取消</Button>
</template>
```

### Plain

```tsx
import 'uni-ui-h5/theme.css';
import { Button } from 'uni-ui-h5/plain';

export function Actions() {
  return (
    <div class="actions">
      <Button onClick={() => console.log('保存')}>保存</Button>
      <Button variant="secondary">取消</Button>
    </div>
  );
}
```

Plain 的 `.tsx` 需由 `plain/vite` 插件编译为直接 DOM；写法见 `playground/src/plain-demos.tsx`。

### Vanilla

```ts
import 'uni-ui-h5/theme.css';
import { createButton } from 'uni-ui-h5/vanilla';

const save = createButton({
  children: '保存',
  onClick: () => console.log('保存'),
});

document.querySelector('#actions')!.append(save.el);

// 异步提交
save.update({ loading: true });
```

`createButton` 只创建节点，不自动挂载；`update` 合并选项并重新渲染；`destroy` 移除监听并从 DOM
移除节点。完整生命周期与选项见 [`contracts/button.vanilla.md`](../contracts/button.vanilla.md)。

> **关键约束**：必须 `import 'uni-ui-h5/theme.css'` 一次（标准 flexible 可改用
> `uni-ui-h5/theme.rem.css`）。组件文件不携带任何样式（无 scoped / 无运行时 CSS-in-JS），
> 所有视觉来自共享主题文件。

## 3. 尺寸适配

### 3.1 默认 px，rem 可选

源码与默认产物使用 **375 设计稿、1x CSS px**。库不接管宿主根字号和转换规则：

| 产物 | 单位 | 基准 | 定位 |
|---|---|---|---|
| `uni-ui-h5/theme.css` | 1x CSS px | 375 设计稿 | 默认、通用 |
| `uni-ui-h5/theme.rem.css` | rem | `rootValue: 37.5` | 可选，标准 flexible |

- 1px 发丝线在两种产物中都保留 px；媒体查询内的 px 不转换。
- `theme.css` 可以交给宿主按 `rootValue: 37.5` 转 rem；`theme.rem.css` 已是 rem，
  宿主不得再次转换。
- 750 设计稿交付时，贡献组件先 ÷2；若宿主业务按 750 / 75 书写，不能把库样式直接按 75 转，
  需对 `uni-ui-h5` 单独按 375 处理，或改用 `theme.rem.css`。
- 标准 flexible（`html font-size = 视口 / 10`）可直接使用 `theme.rem.css`。
- 宿主根字号不是 `视口 / 10` 时，覆盖 `--h5-scale`（期望根字号 / 实际根字号）做整体补偿。

宿主方案对照：

| 宿主方案 | 使用产物 | 注意 |
|---|---|---|
| 固定 px / 不做转换 | `theme.css` | 直接使用 |
| pxtorem `rootValue: 37.5`（375 设计稿） | `theme.css` | PostCSS 需放行 `uni-ui-h5` |
| pxtorem `rootValue: 75`（750 设计稿） | `theme.css` 或 `theme.rem.css` | 库不能直接套 75；单独按 375 处理或用 rem 产物 |
| 标准 flexible（根字号 = 视口 / 10） | `theme.rem.css` | 不要再做 px→rem |
| vw `viewportWidth: 375` | `theme.css` | 放行 `uni-ui-h5` |
| vw `viewportWidth: 750` | `theme.rem.css` | 或对库单独按 375 配置 |
| 非标准根字号 | `theme.css` | 覆盖 `--h5-scale` |

> 很多项目的 PostCSS 默认 `exclude: /node_modules/`，这会导致库的 px 不参与转换。
> 需要显式放行 `uni-ui-h5`，否则业务在缩放、组件不缩放。

配置见 `postcss.config.mjs`，构建见 `scripts/build-theme.mjs`。

### 3.2 运行期：根字号（可选）

```ts
import { setupRem } from 'uni-ui-h5/flexible';

const cleanup = setupRem(); // 根字号 = min(视口宽, maxWidth) / 375 * 37.5 = 视口宽 / 10
```

可选参数：

| 参数 | 默认值 | 说明 |
|---|---|---|
| `designWidth` | `375` | 设计稿宽度 |
| `rootValue` | `37.5` | 设计稿对应的根字号 |
| `maxWidth` | `750` | 最大适配宽度（CSS px），超过后不再放大 |

`setupRem()` 会监听 `resize` / `orientationchange` / `pageshow`，返回函数用于清理监听。
SSR 环境调用会直接返回空函数，不会访问 DOM。
**已接入 `amfe-flexible` / `lib-flexible` 等方案的项目不要再调用**，避免重复设置根字号。

## 4. 主题与暗色

所有颜色走 CSS 变量（`--h5-*`），应用侧覆盖变量即可换肤，无需改组件：

```css
:root {
  --h5-color-brand: #0a84ff;
  --h5-color-brand-active: #0060df;
  --h5-color-brand-soft: rgba(10, 132, 255, 0.12);
}
```

暗色主题只需在根元素加属性：

```html
<html data-theme="dark">
```

`theme.css` 的 `[data-theme="dark"]` 仅覆盖语义颜色 token，组件结构不变。
完整 token 列表见 [`contracts/token.md`](../contracts/token.md)。

尺寸同样可覆盖，适合对齐宿主已有的根字号或视觉规范：

```css
:root {
  /* 整体缩放：期望根字号 / 实际根字号 */
  --h5-scale: 1.08;
  /* 或定向覆盖某个尺寸 token */
  --h5-btn-height-md: calc(48px * var(--h5-scale));
}
```

## 5. Button

当前已实现 Button，支持：

- `variant`：`primary`（默认）/ `secondary` / `outline` / `ghost` / `danger`
- `size`：`large` / `medium`（默认）/ `small`
- `block` 通栏、`round` 胶囊、`loading` 加载态、`disabled` 禁用
- `icon` 图标节点、`type` 表单语义、`click` 事件（禁用 / 加载时不触发）
- Vanilla：`createButton(options)`，返回 `{ el, update, destroy }`，零框架依赖

完整 API、行为与 DOM 契约见：

- [`contracts/button.api.md`](../contracts/button.api.md)
- [`contracts/button.vanilla.md`](../contracts/button.vanilla.md)
- [`contracts/button.behavior.md`](../contracts/button.behavior.md)
- [`contracts/button.dom.md`](../contracts/button.dom.md)

## 6. Playground

四端并排展示同一组 Button 用例。Playground 作为宿主，通过 PostCSS 按 375 / 37.5
将库的 px 转为 rem，并演示根字号随视口变化：

```bash
cd playground
pnpm install
pnpm dev        # http://localhost:5181
```

Playground 通过 alias 直接消费 `src/` 源码与 `theme.css`，无需先构建库。

## 7. 构建与测试

```bash
pnpm install
pnpm run typecheck          # React / Vue / Vanilla
pnpm run typecheck:plain    # Plain
pnpm run build              # 单文件产物
pnpm run build:modules      # 按组件拆分产物
pnpm run build && pnpm test # Plain + Vanilla Button 行为测试
```

测试位于 `test/plain/` 与 `test/vanilla/`，使用 Node 原生 test runner + jsdom，
直接消费 `dist/plain.js` / `dist/vanilla.js`。
