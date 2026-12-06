# Carousel · DOM 结构契约（carousel.dom.md）

> 三端 DOM 快照对拍基准。React / Vue / Plain 产出的标签、class、层级、属性必须一致
> （Plain 的 `hidden` / `disabled` 通过 `boolAttr()` 输出空串，与另两端序列化结果一致）。

## 通用结构（2 张图、当前第 0 张）

```html
<div class="ui-carousel" role="region" aria-roledescription="轮播图"
     aria-label="图片轮播" tabindex="0">
  <div class="ui-carousel-viewport" aria-live="polite">
    <div class="ui-carousel-slide" role="group" aria-roledescription="幻灯片"
         aria-label="1 / 2">
      <img class="ui-carousel-image" src="..." alt="" />
    </div>
    <div class="ui-carousel-slide" hidden="" role="group" aria-roledescription="幻灯片"
         aria-label="2 / 2">
      <img class="ui-carousel-image" src="..." alt="" />
    </div>
  </div>
  <button type="button" class="ui-carousel-prev" aria-label="上一张" disabled="">‹</button>
  <button type="button" class="ui-carousel-next" aria-label="下一张">›</button>
  <div class="ui-carousel-dots" role="group" aria-label="选择图片">
    <button type="button" class="ui-carousel-dot" aria-label="第 1 张"
            aria-current="true"></button>
    <button type="button" class="ui-carousel-dot" aria-label="第 2 张"
            aria-current="false"></button>
  </div>
</div>
```

> 上例为 `loop=false`、`index=0` 的边界态：`prev` 禁用；`loop=true` 时两个箭头均不禁用。
> `title` 非空时 `img` 透传 `title` 属性，否则不输出。

## 空数据态

```html
<div class="ui-carousel" role="region" aria-roledescription="轮播图"
     aria-label="图片轮播" tabindex="0">
  <div class="ui-carousel-viewport" aria-live="polite">
    <div class="ui-carousel-empty">暂无图片</div>
  </div>
  <button type="button" class="ui-carousel-prev" aria-label="上一张" disabled="">‹</button>
  <button type="button" class="ui-carousel-next" aria-label="下一张" disabled="">›</button>
  <div class="ui-carousel-dots" role="group" aria-label="选择图片"></div>
</div>
```

## 子元素顺序（硬约束）

1. 根 `ui-carousel` → `ui-carousel-viewport` → `ui-carousel-slide`* / `ui-carousel-empty`。
2. viewport 之后依次是 `ui-carousel-prev`、`ui-carousel-next`、`ui-carousel-dots`。
3. 圆点数量与 `items.length` 一致；空数据时 `ui-carousel-dots` 为空（CSS `:empty` 隐藏）。

## 属性要点

- 根：`role="region"`、`aria-roledescription="轮播图"`、`aria-label`、`tabindex="0"`；
  React / Plain 附加 `className` / `id` / `style` 时按各自框架语义输出，不改变上述属性顺序。
- 幻灯片：`hidden` 只出现在非当前项；`aria-label` 格式固定为 `${i + 1} / ${items.length}`。
- 圆点：`aria-label="第 ${i + 1} 张"`，当前项 `aria-current="true"`，其余 `"false"`（字符串，非布尔）。
- 箭头：文本字形固定为 `‹`（上一张）/ `›`（下一张），`type="button"` 防止表单误提交。

## 样式契约

- 所有视觉来自根 `theme.css`（`src/theme.css` 为其同步副本），组件文件**零样式**。
- 尺寸用 rem（随根字号缩放），圆角 / 边框保持 px；颜色一律走 `--ui-*` token：
  `--ui-bg-elevated`、`--ui-text`、`--ui-text-muted`、`--ui-border`、`--ui-color-brand`、`--ui-radius-*`。
- 三禁：无 scoped、无运行时 CSS-in-JS、无 CSS Modules 自动 hash；class 全手写稳定。
