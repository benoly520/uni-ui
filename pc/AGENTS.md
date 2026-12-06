# uni-ui · PC 组件库协作指南（AGENTS.md）

> 适用范围：`uni-ui/pc/` 全目录。本文件是「如何新增/修改一个组件」的可执行清单，
> 设计依据见 `跨框架组件库架构方案讨论.md`（尤其 §14–§17）与各组件 `contracts/*.md`。

## 1. 架构底线（先看，避免返工）

- **单 npm 包 + 三入口**：`uni-ui/react`、`uni-ui/vue`、`uni-ui/plain`，样式入口 `uni-ui/theme.css`。
  三端各自独立实现视图，不试图用 Web Component 或 codegen 把视图统一；一致性靠**契约 + 产物对拍**。
- **契约先行**：每个组件必须有 `contracts/<name>.api.md` / `.behavior.md` / `.dom.md`。
  先写契约 → 再写三端实现 → 最后补测试与展示页。改行为必须先改契约。
- **DOM 产物统一**：三端产出相同的标签、class、层级和关键 ARIA。**三禁**：
  禁 `<style scoped>`、禁运行时 CSS-in-JS、禁 CSS Modules 自动 hash；class 全部手写稳定字符串（`ui-xxx`）。
- **组件零样式**：组件文件不写 CSS；视觉只来自 `theme.css`。
  - 新增组件样式只允许**追加**到根 `theme.css`，并**同步到 `src/theme.css`**（两份必须逐字节一致，`cmp -s` 校验）。
  - 颜色零硬编码：一律走 `--ui-*` token；尺寸用 rem（跟随根字号缩放），边框/圆角/阴影偏移保留 px。
  - `prefers-reduced-motion: reduce` 下禁用非必要动效与自动播放（SSR / 无 `matchMedia` 需安全降级）。
- **一个 API 语义，三端映射**：props 名与默认值一致；事件差异仅允许 React/Plain `onXxx` ↔ Vue `@xxx` / `update:xxx`。
- **不内置图标库**：图标走 `icon` 插槽；仅允许少量「状态驱动」的内联 SVG（见 `contracts/icon.md`）。

## 2. 新增组件的标准流程

以新增 `<Name>` 为例（参考已完成的 `Carousel`：三端实现 + 三份契约 + 展示页 + 测试）。

1. **写契约**（先做，不要跳）
   - `contracts/<name>.api.md`：组件标识、props 表（类型/默认值/三端映射）、插槽、事件、受控/非受控规则。
   - `contracts/<name>.behavior.md`：交互状态表、状态机、键盘/ARIA、副作用回收策略、框架差异表。
   - `contracts/<name>.dom.md`：完整 HTML 结构、子元素顺序、属性要点、样式约束（作为快照基准）。
   - 同步更新 `contracts/README.md` 的样板进度。

2. **抽共享逻辑到 `src/utils/<name>.ts`**（仅纯函数，不 import 任何框架）
   - 归一化、clamp、键盘解析、格式化等纯逻辑放这里，三端共用，避免行为漂移。
   - 函数上方写 JSDoc（中文），保持 2 空格缩进、单引号、行尾分号、单行 ≤100 字符。

3. **三端实现**
   - React：`src/react/<Name>.tsx`，具名导出 `<Name>` 与 `<Name>Props`。
   - Vue：`src/vue/<Name>.vue`，`<script setup lang="ts">`，默认导出；需递归时拆 `<Name>Node.vue`。
   - Plain：`src/plain/<Name>.tsx`，具名导出；视图用 plain 的 TSX 编译为直接 DOM。
   - 三端共用根 class 与 DOM 顺序，以 `contracts/<name>.dom.md` 为准。

4. **入口导出**
   - `src/react/index.ts`、`src/plain/index.ts`：`export { Name, type NameProps } from './Name';`
   - `src/vue/index.ts`：`export { default as Name } from './Name.vue';` + 从 `../utils/<name>` 导出的类型别名。
   - 类型对外名称三端尽量一致（如 Vue 的 `CarouselProps = CarouselOptions`）。

5. **主题样式**
   - 在 `theme.css` **追加** `.ui-<name>__*` class，再复制到 `src/theme.css`。
   - 只消费已有 token；确需新 token 时先更新 `contracts/token.md`，并在亮/暗主题各定义一份。
   - 组件级玻璃旋钮写法：`--ui-<comp>-glass-*` 回退到独立别名 `--ui-glass-*-default`，
     **禁止**写 `var(--ui-glass-opacity, var(--ui-glass-opacity))`（同名自引用循环会让背景透明）。

6. **展示页注册**（`playground/`，四个文件必须同步，key 用组件导出名）
   - `playground/src/registry.ts`：`docs` 加 `ComponentDoc`（含 API 速查表），`categories` 加菜单项。
     左侧「组件总数 / 分类数量」由 `categories` 自动派生，无需手填。
   - `playground/src/react-demos.tsx`：每个用例 `{ title, desc, code, Comp }`。
   - `playground/src/vue-demos.ts`：仅 `{ code, Comp }`，标题/说明复用 React 用例；静态用例用 `S()` 助手。
   - `playground/src/plain-demos.tsx`：结构与 React 用例一一对应，plain TSX 写法（见文件头注释）。
   - 演示数据尽量内联（data URI / 常量），避免外链导致离线预览失败；三端数据必须相同。

7. **测试**
   - `test/contracts.ts` 的 `fixtures` 加一条，让三端共享契约测试自动覆盖基础渲染。
   - 复杂组件另写 `test/<name>.test.ts`：用 `describe.each([['react', ...], ['vue', ...], ['plain', ...]])`
     对三端跑同一组断言（渲染、事件回调、受控、键盘、边界、空态）。
   - 挂载/事件统一用 `test/helpers.ts` 的 `mount` / `fire` / `interact`，不要各框架手写渲染器。

8. **验证（全部通过才算完成）**
   ```bash
   cd /home/corazon/projects/private/uni-ui/pc
   pnpm run typecheck           # React + Vue 类型
   pnpm run typecheck:plain     # Plain 类型
   pnpm test                    # Vitest：三端共享契约 + 组件行为
   pnpm run build               # 默认单文件产物
   pnpm run build:modules       # 按组件产物 + 子路径
   pnpm --dir playground build  # 展示页构建
   cmp -s theme.css src/theme.css && echo 'theme synced'
   ```
   需要人工目测时：`pnpm --dir playground dev` → `http://localhost:5180/#/components`。

## 3. 三端各框架的坑（写实现前必读）

### React
- 受控值（`index` / `value` / `checked`）只读，交互只发回调；内部 state 仅用于非受控模式。
- `useEffect` / `useLayoutEffect` 必须在 cleanup 中清除定时器、事件监听、`ResizeObserver`。
- 根容器上处理焦点时用 `onFocus` / `onBlur` + `relatedTarget` 判断，避免子元素切换误判聚焦离开。
- 避免把 `onClick` 等 inline 函数放进 effect 依赖导致定时器反复重建（必要时用 ref 稳定引用）。

### Vue
- `withDefaults(defineProps<T>(), {...})` 中 prop 名用 **camelCase**（尤其 `ariaLabel`），
  消费者仍传 `aria-label`；kebab 声明会让模板里的 camelCase 访问器失效（Volar 报错），历史 bug 已多次踩中。
- `content` 这类 prop 不要与同名具名插槽共存：本仓库用 `defineSlots` 显式声明插槽并程序化渲染，
  不用 `<slot>` 元素自动推断。
- `watchEffect` 的副作用清理必须用其 `cleanup` 回调，不要把 `clearInterval` 留在组件卸载之外。
- 模板里 `hidden` / `disabled` 用原生布尔属性；`aria-current` 输出字符串 `'true' / 'false'`，与另端一致。

### Plain（最容易踩坑）
- **不解构 props**（`PLAIN_E1105`）：动态 props 是真 getter，直接读 `props.x`；
  带默认值写成 thunk：`const variant = () => props.variant ?? 'default'`。
- **不快照 props**（`PLAIN_E1107 / E1112`）：不要把 `props.x` 存进组件体变量；
  在 JSX / effect / 事件回调里直接读；`children` 是 lazy thunk，需显式 `props.children()`。
- **禁 JSX 属性展开**（`PLAIN_E1008`）：透传属性逐个显式列出；`on*` 回调读出来就是函数，直接调用。
- 布尔 HTML 属性分两类：`hidden` 用 `_shared.ts` 的 `boolAttr()` → `'' | undefined`；
  `disabled` / `checked` / `readonly` 等**反射型布尔属性必须传原生 boolean**
  （编译器直接赋 `el.disabled = value`，传 `''` 会是 false，属性根本不出现）。
- 定时器/文档级监听用 `effect` + `onCleanup`，不要依赖 effect 返回值。
- 内联样式用对象或字符串，**不传函数**（函数会被直接写进 DOM）。
- 列表渲染可 `{props.items.map(...)}`，但不要在内建元素属性上传 getter。

## 4. 常见错误速查

| 症状 | 根因 | 处理 |
|---|---|---|
| `vue-tsc` 报 `string 不可赋给 (props)=>{}` | `separator?: unknown` + kebab prop 推断异常 | prop 显式 `string`，`aria-label` 改 `ariaLabel` |
| Vue 插槽内容不显示 | prop 与插槽同名 / 未 `defineSlots` | 去掉同名 prop，显式声明并渲染具名插槽 |
| Plain DOM 多出 `true` / 缺属性 | 直接传布尔给 HTML 属性 | 用 `boolAttr()` |
| 三端 DOM 对拍不过 | 某端多包一层 wrapper、class 顺序不同 | 以 `*.dom.md` 为唯一基准逐项对齐 |
| 主题变量在实例上覆盖无效 | 派生 token 在继承时已固化 | 在使用处直接写完整 `var(...)` 表达式 |
| 暗色/亮色切换后颜色不改 | 新增硬编码色值 | 改走 `--ui-*` 语义 token |
| 构建通过但消费者 404 | `exports` 子路径与实际产物名不匹配 | Vue 深引依赖 Vite 5 + Rollup 的 `*.vue.js` 命名；勿随意升级 Rolldown |
| 展示页切换组件后事件重复触发 | 卸载时未清理实例 | 在 `showcase.ts` 的 `select()` 中 unmount React/Vue、清空 Plain 容器 |

## 5. 已完成的样板：Carousel（新增组件请照抄这条链路）

- 契约：`contracts/carousel.{api,behavior,dom}.md`
- 共享纯函数：`src/utils/carousel.ts`（`carouselIndex` / `carouselInterval` / `carouselKey` / `carouselReducedMotion`）
- 三端：`src/react/Carousel.tsx`、`src/vue/Carousel.vue`、`src/plain/Carousel.tsx`
- 入口：三份 `index.ts` 已导出；样式：`theme.css` 与 `src/theme.css` 的 `.ui-carousel*`
- 展示页：registry 的 `docs` + `categories`「展示 Display」，`react-demos` / `vue-demos` / `plain-demos` 各 2 个用例
- 测试：`test/contracts.ts` 的 fixture + `test/carousel.test.ts`（三端同断言）

新增组件时把上面每一项中的 `Carousel` 替换为新组件名，即为最小完整交付。
