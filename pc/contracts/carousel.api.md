# Carousel · API 契约（carousel.api.md）

> 三端实现：`src/react/Carousel.tsx` / `src/vue/Carousel.vue` / `src/plain/Carousel.tsx`；
> 共享逻辑与类型：`src/utils/carousel.ts`。三端 props 名、类型与默认值必须一致。

## 组件标识

- 根 class：`ui-carousel`（必首位，稳定手写）
- 结构：`ui-carousel-viewport` → `ui-carousel-slide` / `ui-carousel-image` / `ui-carousel-empty`
- 控件：`ui-carousel-prev` / `ui-carousel-next` / `ui-carousel-dots` / `ui-carousel-dot`

## Props / 属性

| 名称 | 类型 | 默认值 | React / Plain | Vue | 说明 |
|---|---|---|---|---|---|
| `items` | `CarouselItem[]` | 必填 | props | props | 图片列表，空数组渲染空态 |
| `index` | `number` | — | props | props | 受控索引；越界按 clamp 收敛用于展示 |
| `defaultIndex` | `number` | `0` | props | props | 非受控初始索引 |
| `loop` | `boolean` | `true` | props | props | 到边界后是否循环；`false` 时边界按钮禁用 |
| `autoplay` | `boolean` | `false` | props | props | 是否自动播放；悬停 / 聚焦 / 减少动态偏好时暂停 |
| `interval` | `number` | `3000` | props | props | 自动播放间隔（ms），非正数回退 3000 |
| `ariaLabel` | `string` | `'图片轮播'` | props | props | 根节点 `aria-label` |
| `onChange` | `(index: number) => void` | — | `onChange` | `change` 事件 | 索引变更请求，受控模式不自行改值 |
| `update:index` | `number` | — | — | `update:index` 事件 | Vue 受控模式便捷回写（配合 `v-model:index`） |
| `className` | `string` | — | props | — | 附加根 class（Plain 同 React） |
| `style` | `CSSProperties` / `string \| Record<string, string>` | — | props | — | 内联样式；Plain 接受对象或字符串 |
| `id` | `string` | — | props | — | 根节点 id |

> Vue 侧对外类型名为 `CarouselProps`，即共享的 `CarouselOptions` 别名；React / Plain 的
> `CarouselProps` 在其上追加 `onChange` / `className` / `style` / `id`。
> `CarouselItem` 三端同名导出：`{ src: string; alt?: string; title?: string }`。

## 插槽

- 无显式插槽；图片由 `items` 数据驱动（`img` 的 `alt` 默认空串，避免装饰图被读屏重复播报）。
- 不内置图标：左右箭头使用文本字形 `‹` / `›`，不引入图标库运行时（契约见 `icon.md`）。

## 事件

| 事件 | 参数 | 触发时机 |
|---|---|---|
| `onChange` / `change` | `index: number` | 点击箭头 / 圆点、键盘导航或自动播放请求切换，且目标索引与当前不同 |
| `update:index`（Vue） | `index: number` | 同上，供 `v-model:index` 使用 |

## 受控 / 非受控

- `index !== undefined` → 受控：展示值来自 `index`，组件只发事件、不改内部值。
- 非受控 → 内部 `inner` 自管，初值 `defaultIndex ?? 0`，交互直接更新并回调。
- 回调在 `index` 受控时同样触发，方便父层做日志或联动。
