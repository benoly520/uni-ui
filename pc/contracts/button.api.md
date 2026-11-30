# Button · API 契约（button.api.md）

> 落地参照：`uni-ui-design-preview.html` 的 `.ui-btn`（§17.8 / §17.23）。React / Vue / Plain 三侧 props 命名与类型必须一致。

## 组件标识
- 根 class：`ui-btn`（必首位）
- 原生元素：`<button>`（保证原生键盘可达、focus、表单语义）

## Props / 属性

| 名称 | 类型 | 默认值 | 对应 class / 属性 | 说明 |
|---|---|---|---|---|
| `intent` | `'brand' \| 'neutral' \| 'danger'` | 由 `variant` 推导 | `ui-btn--intent-*` | 操作意图；danger 是语义锚点，**不随品牌换肤改变含义** |
| `appearance` | `'solid' \| 'outline' \| 'ghost'` | `'solid'`；`danger` 意图默认 `'outline'` | `ui-btn--appearance-*` | 强调级别，与 intent 正交 |
| `variant` | `'primary' \| 'default' \| 'ghost' \| 'outline' \| 'danger'` | `'default'` | `ui-btn--primary` … | 旧语义变体，保留兼容；不传 `intent` / `appearance` 时按旧类名输出 |
| `size` | `'lg' \| 'md' \| 'xs' \| 'sm'` | `'md'` | `ui-size-lg` / 无 / `ui-size-xs` / `ui-size-sm` | 尺寸 Scale（全局修饰，md 默认无类） |
| `pill` | `boolean` | `false` | `ui-btn--pill` | 胶囊形状，**与语义正交**，可叠加任意变体 |
| `loading` | `boolean` | `false` | `ui-btn--loading` + `aria-busy="true"` | 文字透明 + spinner，`pointer-events: none` |
| `disabled` | `boolean` | `false` | 原生 `disabled` | 透明度 0.45、`not-allowed` |
| `type` | `'button' \| 'submit' \| 'reset'` | `'button'` | 原生 `type` | 表单语义（表单内按钮必显式指定） |
| `icon` | 节点（SVG / 图标库） | — | 包入 `.ui-icon` 插槽 | 见 `icon.md` |

## 插槽
- **默认插槽**：文本或任意节点（如 `新建`）。
- **icon 插槽**：`<span class="ui-icon">{icon}</span>`，置于文本前；节点由使用方传入（组件不感知内容，见 `icon.md`）。尺寸随 `--ui-icon-size`，颜色 `currentColor`。

## 事件
- `onClick` / `onclick`：原生 click；`loading` 或 `disabled` 时不触发。

## 语义模型与兼容映射

Button 的语义拆成两个正交维度：**intent（为什么强调）× appearance（强调多强）**。
旧 `variant` 是二者组合的兼容别名：

| 旧 `variant` | 新 `intent` | 新 `appearance` |
|---|---|---|
| `primary` | `brand` | `solid` |
| `default` | `neutral` | `solid` |
| `ghost` | `neutral` | `ghost` |
| `outline` | `neutral` | `outline` |
| `danger` | `danger` | `solid` |

解析规则：

1. `intent` 与 `appearance` 都不传：输出旧的 `ui-btn--{variant}`，视觉与 DOM 完全不变。
2. 只传 `intent`：`appearance` 取 `solid`；`danger` 例外，默认 `outline`（环境中弱强调，避免与红色品牌主按钮混淆）。
3. 只传 `appearance`：`intent` 由 `variant` 推导，例如 `variant="primary" appearance="ghost"` → `brand + ghost`。
4. 两者都传：以新属性为准，`variant` 不再参与外观计算。
5. 确认弹窗等最终破坏性动作请显式使用 `intent="danger" appearance="solid"`。

## 命名纪律
- 旧变体用 `ui-btn--*`；新语义用 `ui-btn--intent-*` + `ui-btn--appearance-*`；形状修饰用 `ui-btn--pill`、尺寸用全局 `ui-size-*`。
- **禁止**派生子 token 承载可覆盖参数（§17.19）。
