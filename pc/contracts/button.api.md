# Button · API 契约（button.api.md）

> 落地参照：`uni-ui-design-preview.html` 的 `.ui-btn`（§17.8 / §17.23）。React / Vue / Plain 三侧 props 命名与类型必须一致。

## 组件标识
- 根 class：`ui-btn`（必首位）
- 原生元素：`<button>`（保证原生键盘可达、focus、表单语义）

## Props / 属性

| 名称 | 类型 | 默认值 | 对应 class / 属性 | 说明 |
|---|---|---|---|---|
| `variant` | `ButtonVariant` | `'secondary'` | `ui-btn--*` | **单轴**：颜色与强调级别合并为一个枚举，参照 shadcn / Primer |
| `intent` | `'brand' \| 'neutral' \| 'danger'` | — | — | **已废弃**，仅作旧代码别名，归一到 `variant` |
| `appearance` | `'solid' \| 'outline' \| 'ghost'` | — | — | **已废弃**，仅作旧代码别名，归一到 `variant` |
| `size` | `'lg' \| 'md' \| 'xs' \| 'sm'` | `'md'` | `ui-size-lg` / 无 / `ui-size-xs` / `ui-size-sm` | 尺寸 Scale（全局修饰，md 默认无类） |
| `pill` | `boolean` | `false` | `ui-btn--pill` | 胶囊形状，**与语义正交**，可叠加任意变体 |
| `loading` | `boolean` | `false` | `ui-btn--loading` + `aria-busy="true"` | 文字透明 + spinner，`pointer-events: none` |
| `disabled` | `boolean` | `false` | 原生 `disabled` | 透明度 0.45、`not-allowed` |
| `type` | `'button' \| 'submit' \| 'reset'` | `'button'` | 原生 `type` | 表单语义（表单内按钮必显式指定） |
| `icon` | 节点（SVG / 图标库） | — | 包入 `.ui-icon` 插槽 | 见 `icon.md` |

## 单轴 variant 词表

| variant | 视觉 | 用途 |
|---|---|---|
| `primary` | 品牌色实心 + 白字 | 页面唯一主操作 |
| `secondary` | 中性实心（表面色 + 边框） | 默认，次操作；承接旧 `default` |
| `outline` | 透明底 + 中性边框，hover 染品牌 soft | 弱强调操作 |
| `ghost` | 透明底 + 中性文字，hover 染品牌 soft | 轻量操作 |
| `destructive` | 危险色实心 + 白字 | 破坏性操作；承接旧 `danger` |
| `subtle` | 品牌 soft 底 + 品牌文字 | 品牌语境下的低强调操作 |

危险操作统一为实心 `destructive`，不再有「危险但弱强调」的独立变体；需要弱强调时用
`outline` / `ghost` 并通过破坏性文案、图标、二次确认提供冗余编码（见
`docs/品牌色与危险色语义冲突分析.md`）。

## 兼容映射（旧 API → 新 variant）

`intent` / `appearance` 与旧 `variant` 值仍在类型层保留，但组件内部归一后**只输出一个
`ui-btn--{variant}` 类**，不再输出 `ui-btn--intent-*` / `ui-btn--appearance-*`。

旧 `variant` 别名：

| 旧 variant | 新 variant |
|---|---|
| `primary` | `primary` |
| `default` | `secondary` |
| `ghost` | `ghost` |
| `outline` | `outline` |
| `danger` | `destructive` |

旧 `intent` × `appearance` 别名（`intent` 缺省时由 `variant` 推导，`appearance` 缺省为 `solid`）：

| intent \ appearance | `solid` | `outline` | `ghost` |
|---|---|---|---|
| `brand` | `primary` | `outline` | `ghost` |
| `neutral` | `secondary` | `outline` | `ghost` |
| `danger` | `destructive` | `outline` | `ghost` |

解析规则（三端一致，由 `src/utils/button.ts` 的纯函数统一实现）：

1. 不传 `intent` / `appearance`：直接归一 `variant`，新值透传、旧值走别名表。
2. 只传 `intent`：`appearance` 视为 `solid`。
3. 只传 `appearance`：`intent` 从 `variant` 推导。
4. 两者都传：按上表映射，`variant` 不参与外观计算。

单轴收敛必然舍弃旧的「危险描边色」「品牌幽灵色」等细粒度组合；这些视觉差异由文案、
图标、位置等冗余通道承担，不再由 class 组合表达。

## 插槽
- **默认插槽**：文本或任意节点（如 `新建`）。
- **icon 插槽**：`<span class="ui-icon">{icon}</span>`，置于文本前；节点由使用方传入（组件不感知内容，见 `icon.md`）。尺寸随 `--ui-icon-size`，颜色 `currentColor`。

## 事件
- `onClick` / `onclick`：原生 click；`loading` 或 `disabled` 时不触发。

## 命名纪律
- 语义只有一条轴：`ui-btn--{variant}`；形状修饰用 `ui-btn--pill`、尺寸用全局 `ui-size-*`。
- **禁止**派生子 token 承载可覆盖参数（§17.19）。
- `intent` / `appearance` 仅作迁移期兼容，新代码与文档一律使用 `variant`。
