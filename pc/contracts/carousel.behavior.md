# Carousel · 行为契约（carousel.behavior.md）

> 三端必须一致的交互、状态机与可访问性；共享判定函数位于 `src/utils/carousel.ts`。

## 交互状态

| 状态 | 表现 | 触发 |
|---|---|---|
| 当前幻灯片 | 仅当前项不带 `hidden`，其余 `hidden` | 索引变化 |
| 上一张 / 下一张 | 请求 `current ∓ 1`；`loop=false` 边界按钮 `disabled` | 点击箭头、键盘 ←/→ |
| 圆点选择 | 目标项 `aria-current="true"`，其余 `"false"` | 点击圆点 |
| 自动播放 | 每 `interval` ms 前进一张 | `autoplay=true` 且未暂停 |
| 暂停 | 清除计时器，不丢弃当前索引 | 悬停、焦点在组件内、系统偏好减少动态 |
| 空数据 | viewport 内显示 `ui-carousel-empty`（"暂无图片"），箭头禁用、圆点为空 | `items.length === 0` |

## 状态机

```
next(i) = loop ? ((i % n) + n) % n : clamp(i, 0, n - 1)
select(i):
  target = loop 归一化后的 i
  if n === 0 或 target === current → 不动作、不回调
  if 非受控 → inner = target
  emit onChange(target) / Vue 另发 update:index
```

- `current` 展示值由 `carouselIndex(index ?? inner, n)` 得出，越界索引**始终 clamp** 到 `[0, n-1]`，
  保证受控值异常时也不会渲染不存在的幻灯片；交互切换才按 `loop` 归一化。
- `interval` 非正数或 `NaN` → 回退 3000ms，避免忙循环。
- 计时器副作用在三端都必须回收：React `useEffect` cleanup、Vue `watchEffect` cleanup、Plain `onCleanup`。

## 键盘 / a11y

- 根节点 `role="region"` + `aria-roledescription="轮播图"` + `aria-label`（默认"图片轮播"）+ `tabindex="0"`。
- 焦点在根节点内时：`←` 上一张、`→` 下一张、`Home` 首张、`End` 末张；组合键（Alt/Ctrl/Meta）不接管；命中后 `preventDefault()` 阻止页面滚动。
- 焦点离开根节点（含子元素外部）才解除暂停，避免内部按钮切换时误恢复播放。
- 每张幻灯片 `role="group"` + `aria-roledescription="幻灯片"` + `aria-label="序号 / 总数"`；非当前项 `hidden`。
- 圆点组 `role="group"` + `aria-label="选择图片"`；当前圆点 `aria-current="true"`。
- `aria-live`：自动播放进行中（未悬停 / 未聚焦）为 `off`，否则 `polite`，避免反复朗读切换。
- `prefers-reduced-motion: reduce` 时不启动自动播放（SSR / 无 `matchMedia` 环境安全降级）。

## 受控 / 非受控

见 `carousel.api.md`；三端行为一致，受控值永不由组件内部修改。

## 框架差异（仅 API 映射，行为一致）

| 项 | React | Vue | Plain |
|---|---|---|---|
| 内部状态 | `useState` | `ref` + `computed` | `signal` + 派生函数 |
| 副作用回收 | `useEffect` cleanup | `watchEffect` cleanup | `effect` + `onCleanup` |
| 焦点事件 | 根 `onFocus` / `onBlur`（React 冒泡语义） | `@focusin` / `@focusout` | 根 + 所有按钮 `onFocus` / `onBlur`（Plain 原生非冒泡，共用处理器） |
| 布尔属性 | 原生 `hidden` / `disabled` | 原生 `:hidden` / `:disabled` | `hidden` 用 `boolAttr()`；`disabled` 传原生 boolean（反射型属性） |
