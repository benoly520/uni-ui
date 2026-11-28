# uni-ui-h5 组件契约（contracts/）

> 本目录是 H5 移动端组件库的唯一事实来源，独立于仓库内其他端（pc / weapp / tui）。
> 契约只描述 H5 自身的 API、行为与 DOM，不复用、也不对齐其他端的组件契约。

## 定位

- H5 是独立产品：React / Vue / Plain 三套视图实现 + 一套无框架 Vanilla 控制器，
  共享本目录的契约与 `theme.css` token。
- 一致性靠 **契约 + DOM 快照对拍** 保证：四端产物标签、class、层级必须逐字一致。
- 设计基线是移动端：触控优先、375 设计稿（1x CSS px）、默认 px 产物 + 可选 rem 产物。

## 每个组件的契约文件

| 文件 | 内容 | 回答的问题 |
|---|---|---|
| `<name>.api.md` | Props / 插槽 / 事件 / 导出 | 组件怎么传参 |
| `<name>.behavior.md` | 交互、状态机、键盘与 ARIA | 组件怎么动、怎么被访问 |
| `<name>.dom.md` | 标签 + class + 层级（快照基准） | 产物长什么样 |

公共契约：

| 文件 | 内容 |
|---|---|
| `token.md` | 设计 token、px/rem 产物与宿主适配规则、暗色主题 |
| `icon.md` | 图标插槽契约（`.h5-btn__icon`）与内置状态图标边界 |

## 硬纪律

1. **class 稳定**：禁用 scoped CSS、运行时 CSS-in-JS、CSS Modules 自动 hash；组件 class 必须手写。
2. **颜色零硬编码**：组件样式只引用 `--h5-*` token（白 / 黑文本对比除外）。
3. **默认 1x px**：源码基于 375 设计稿写 1x CSS px；构建默认输出 px，另可选输出 rem；
   750 设计稿贡献组件时先 ÷2；1px 发丝线保留 px。
4. **四端同构**：React / Vue / Plain / Vanilla 的 props / options 命名、默认值、class 顺序、
   DOM 层级一致。
5. **宿主适配不侵入**：库不自动设置根字号；默认用 `theme.css`，标准 flexible 可选用
   `theme.rem.css`，特殊方案覆盖 `--h5-scale` 或由宿主自行转换。
6. **先改契约再改实现**：行为或 DOM 变更必须先更新本目录，再同步四端实现。

## 当前进度

- [x] `button.{api,behavior,dom}.md`
- [x] `button.vanilla.md`
- [x] `token.md`
- [x] `icon.md`
