# Button · Vanilla API 契约（button.vanilla.md）

> 适用入口：`uni-ui-h5/vanilla`。无框架、无运行时依赖；DOM / class / 行为与
> `button.dom.md`、`button.behavior.md` 完全一致。

## 定位

- 使用原生 DOM API 创建和更新按钮，不依赖 React / Vue / Plain。
- light DOM + 原生 `<button>`；不使用 Shadow DOM / Web Component。
- 样式仍由 `uni-ui-h5/theme.css` 提供；模块本身不携带 CSS。

## API

```ts
import { createButton } from 'uni-ui-h5/vanilla';

const button = createButton({ children: '保存' });
document.querySelector('#actions')?.append(button.el);

button.update({ loading: true });
button.destroy();
```

### createButton(options?)

返回 `ButtonController`：

| 成员 | 类型 | 说明 |
|---|---|---|
| `el` | `HTMLButtonElement` | 根节点；由调用方决定何时挂载 |
| `update` | `(next: Partial<ButtonOptions>) => void` | 合并选项并重新渲染；`undefined` 表示清除该选项 |
| `destroy` | `() => void` | 移除 click 监听并从 DOM 移除 `el`；幂等 |

### ButtonOptions

| 名称 | 类型 | 默认值 | 对应 class / 属性 | 说明 |
|---|---|---|---|---|
| `variant` | `'primary' \| 'secondary' \| 'outline' \| 'ghost' \| 'danger'` | `'primary'` | `h5-btn--{variant}` | 语义变体 |
| `size` | `'large' \| 'medium' \| 'small'` | `'medium'` | `h5-btn--large` / 无 / `h5-btn--small` | medium 不输出尺寸类 |
| `block` | `boolean` | `false` | `h5-btn--block` | 通栏 |
| `round` | `boolean` | `false` | `h5-btn--round` | 胶囊形状 |
| `loading` | `boolean` | `false` | `h5-btn--loading` + `aria-busy="true"` + 原生 `disabled` | 展示 spinner，禁用点击 |
| `disabled` | `boolean` | `false` | 原生 `disabled` | 原生禁用 |
| `type` | `'button' \| 'submit' \| 'reset'` | `'button'` | 原生 `type` | 表单语义 |
| `icon` | `string \| number \| Node` | — | 包入 `.h5-btn__icon` | 置于文本前；loading 时被 spinner 替换 |
| `children` | `string \| number \| Node \| Array<...>` | — | 按钮内容 | 文本、节点或数组 |
| `onClick` | `(event: MouseEvent) => void` | — | 原生 click | disabled / loading 时不触发 |
| `className` | `string` | — | 追加到根 class 末尾 | 自定义 class |
| `id` | `string` | — | 原生 `id` | 可选 |

- 未列出的原生属性可直接在 `el` 上设置（如 `aria-label`）；`update` 只会同步
  `class` / `id` / `type` / `disabled` / `aria-busy` 和内部内容。
- 纯图标按钮（无文本）必须由使用方设置 `aria-label`。

## 生命周期

- 模块导入不访问 `document`，可在 SSR 构建中安全导入。
- `createButton` 必须在浏览器 DOM 环境调用；SSR 请先输出静态按钮 HTML，客户端再替换。
- `createButton` 只创建节点，不自动挂载；调用方 `append(button.el)`。
- `update` 会重建按钮内部内容（icon / children）；不要在 `el` 上手动维护子节点。
- `destroy` 后 `update` 为空操作；再次 `destroy` 安全。

## 事件

- 使用原生 `click` 监听；`disabled` / `loading` 时回调不触发。
- `onClick` 收到原生 `MouseEvent`；`update({ onClick })` 后立即生效。

## DOM / 行为

- 与 `button.dom.md` 完全一致：class 顺序、spinner、icon 包裹、`aria-busy`、原生 `disabled`。
- 与 `button.behavior.md` 完全一致：active / focus-visible / loading / disabled / 表单语义。

## 示例：图标

```ts
const icon = document.createElement('span');
icon.textContent = '＋';

const button = createButton({ icon, children: '新建' });
document.body.append(button.el);
```
