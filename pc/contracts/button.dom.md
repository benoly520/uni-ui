# Button · DOM 结构契约（button.dom.md）

> 快照对拍基准。React / Vue / Plain 三侧必须产出**完全一致**的标签、class 顺序、层级。

## 通用结构

```html
<button class="ui-btn ui-btn--{variant} [ui-size-*] [ui-btn--pill] [ui-btn--loading]" type="button" [disabled] [aria-busy="true"] [aria-label="..."]>
  [<span class="ui-icon">{icon}</span>]
  [文本或节点]
</button>
```

无论调用方传入新 `variant` 还是旧 `intent` / `appearance`，最终 DOM 都只有一个 `ui-btn--{variant}` 类（见 `button.api.md` 兼容映射）。

## 基准用例（对齐预览页）

| 场景 | DOM |
|---|---|
| Secondary（默认） | `<button class="ui-btn ui-btn--secondary" type="button">默认</button>` |
| Primary（品牌实心） | `<button class="ui-btn ui-btn--primary" type="button">开始使用</button>` |
| Outline | `<button class="ui-btn ui-btn--outline" type="button">描边</button>` |
| Ghost | `<button class="ui-btn ui-btn--ghost" type="button">Tooltip</button>` |
| Destructive（危险实心） | `<button class="ui-btn ui-btn--destructive" type="button">删除</button>` |
| Subtle（品牌低强调） | `<button class="ui-btn ui-btn--subtle" type="button">次要</button>` |
| 旧 `variant="danger"` | `<button class="ui-btn ui-btn--destructive" type="button">危险</button>` |
| 旧 `intent="brand" appearance="solid"` | `<button class="ui-btn ui-btn--primary" type="button">保存</button>` |
| 旧 `intent="danger"` | `<button class="ui-btn ui-btn--destructive" type="button">删除</button>` |
| 带图标 | `<button class="ui-btn ui-btn--primary" type="button"><span class="ui-icon">{icon}</span>新建</button>` |
| 尺寸 lg | `<button class="ui-btn ui-btn--primary ui-size-lg" type="button">大</button>` |
| 胶囊 | `<button class="ui-btn ui-btn--primary ui-btn--pill" type="button">胶囊 Primary</button>` |
| loading | `<button class="ui-btn ui-btn--primary ui-btn--loading" type="button" aria-busy="true">加载</button>` |
| disabled | `<button class="ui-btn ui-btn--primary" type="button" disabled>禁用</button>` |

## 约束
1. class 顺序：**基类 `ui-btn` 必首位**；接 `ui-btn--{variant}`；修饰类（`ui-size-*` / `ui-btn--pill` / `ui-btn--loading`）追加。
2. **禁止** scoped / 运行时 CSS-in-JS / CSS Modules 自动 hash（§16.5）—— class 必须手写稳定字符串。
3. 颜色零硬编码（除 #fff 文本对比）：primary 背景 `var(--ui-color-brand)`、destructive `var(--ui-color-danger)`，全部走 token。
4. 图标节点形状不限（lucide / heroicons / 自有），只要满足 `icon.md` 的 24×24 + currentColor 契约。
