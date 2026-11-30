# Button · DOM 结构契约（button.dom.md）

> 快照对拍基准。React / Vue / Plain 三侧必须产出**完全一致**的标签、class 顺序、层级。

## 通用结构

```html
<!-- 旧写法：单一 variant 类，保持原视觉 -->
<button class="ui-btn {variant} [ui-size-*] [ui-btn--pill] [ui-btn--loading]" type="button" [disabled] [aria-busy="true"] [aria-label="..."]>
  [<span class="ui-icon">{icon}</span>]
  [文本或节点]
</button>

<!-- 新写法：intent 与 appearance 两个独立类 -->
<button class="ui-btn ui-btn--intent-{intent} ui-btn--appearance-{appearance} [ui-size-*] [ui-btn--pill] [ui-btn--loading]" type="button" [disabled] [aria-busy="true"] [aria-label="..."]>
  [<span class="ui-icon">{icon}</span>]
  [文本或节点]
</button>
```

## 基准用例（对齐预览页）

| 场景 | DOM |
|---|---|
| Primary（旧） | `<button class="ui-btn ui-btn--primary" type="button">开始使用</button>` |
| Brand + solid（新） | `<button class="ui-btn ui-btn--intent-brand ui-btn--appearance-solid" type="button">开始使用</button>` |
| Danger 弱强调（新） | `<button class="ui-btn ui-btn--intent-danger ui-btn--appearance-outline" type="button">删除</button>` |
| Danger + solid（新，确认场景） | `<button class="ui-btn ui-btn--intent-danger ui-btn--appearance-solid" type="button">确认删除</button>` |
| Default | `<button class="ui-btn ui-btn--default" type="button">查看组件</button>` |
| Ghost | `<button class="ui-btn ui-btn--ghost" type="button">Tooltip</button>` |
| Outline | `<button class="ui-btn ui-btn--outline" type="button">Outline</button>` |
| Danger | `<button class="ui-btn ui-btn--danger" type="button">Danger</button>` |
| 带图标 | `<button class="ui-btn ui-btn--primary" type="button"><span class="ui-icon">{icon}</span>新建</button>` |
| 尺寸 lg | `<button class="ui-btn ui-btn--primary ui-size-lg" type="button">大</button>` |
| 胶囊 | `<button class="ui-btn ui-btn--primary ui-btn--pill" type="button">胶囊 Primary</button>` |
| loading | `<button class="ui-btn ui-btn--primary ui-btn--loading" type="button" aria-busy="true">加载</button>` |
| disabled | `<button class="ui-btn ui-btn--primary" type="button" disabled>禁用</button>` |

## 约束
1. class 顺序：**基类 `ui-btn` 必首位**；旧写法接 `ui-btn--{variant}`，新写法依次接 `ui-btn--intent-*`、`ui-btn--appearance-*`；修饰类（`ui-size-*` / `ui-btn--pill` / `ui-btn--loading`）追加。
2. **禁止** scoped / 运行时 CSS-in-JS / CSS Modules 自动 hash（§16.5）—— class 必须手写稳定字符串。
3. 颜色零硬编码（除 #fff 文本对比）：primary 背景 `var(--ui-color-brand)`、danger `var(--ui-color-danger)`，全部走 token。
4. 图标节点形状不限（lucide / heroicons / 自有），只要满足 `icon.md` 的 24×24 + currentColor 契约。
