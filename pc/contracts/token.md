# 设计 Token 契约（token.md）

> 所有视觉变量单一真理源。命名统一 `--ui-` 前缀；颜色零硬编码（§16.5 / §17.8）。

## 分组

| 组 | 代表 token | 说明 |
|---|---|---|
| 品牌色 | `--ui-color-brand` / `-hover` / `-soft` | 七色光谱可覆盖，**唯一换肤入口**；hover / soft 由 brand 用 `color-mix` 派生 |
| 语义色 | `--ui-color-danger` / `-success` / `-warning` / `-info` | warning / info 已抽离（§17.29），不硬编码 |
| 涨跌色 | `--ui-color-up` / `-down` | **独立于** danger / success（中国红涨非 danger） |
| 语义表面 | `--ui-bg` / `-elevated` / `-text` / `-text-muted` / `-border` | 亮 / 暗双主题 |
| 蒙板层磨砂 | `--ui-glass-tint` / `-blur` / `-saturate` / `-opacity` + `*-(default)` 别名 | 扩展点：组件默认实心面，仅蒙板层保留模糊；惰性求值防自引用（§17.19 / §17.20） |
| 间距 | `--ui-space-1..7` | 4px 网格 |
| 圆角 | `--ui-radius-sm/md/lg/pill` | 小圆角利落 |
| 阴影 | `--ui-shadow-1..3` | 带环境色 |
| 动效 | `--ui-ease` / `-dur-fast` / `-dur-base` | 缓动 + 时长 |
| 字体 | `--ui-font-display/body/mono` | |
| 字阶 | `--ui-fs-xs..3xl` | 模块化 |
| 尺寸 Scale | `--ui-control-h-*` / `-fs-control-*` / `-pad-x-*` / `-icon-size-*` + `.ui-size-*` | 4 档大 / 中 / 微 / 小 |

## 主题覆盖（零 JS）
- 暗色：`[data-theme="dark"]` 覆盖语义表面组。
- 品牌换肤：仅改 `--ui-color-brand` 即可，`-hover` / `-soft` 自动派生，全站跟随。
- 危险语义固定使用 `--ui-color-danger`，不随品牌色推导；危险按钮焦点圈同样使用 danger 色。
- 涨跌约定：`[data-mkt="cn"]` 红涨绿跌（默认）；`[data-mkt="intl"]` 绿涨红跌。

## 蒙板层磨砂开关（data-glass="off"）

- 材质策略：组件默认实心面；仅 Dialog / Drawer 的蒙板层保留 `blur(6px)`，用于模态弹出时收拢视觉焦点。
- 触发方式：组件 `glass={false}`（仅此时根节点输出 `data-glass="off"`）、全站 `<html data-glass="off">`、或任意祖先元素加该属性（逃生舱，对子树生效）。
- 关闭语义：遮罩层 `backdrop-filter: none`，保留半透明黑（压暗背景是遮罩语义，不属材质）。
- 为什么不用「opacity 压到 100%」：那样只是视觉上看不见模糊，`backdrop-filter` 的合成层开销仍在，等于假关闭。
- 规则全部落在 theme.css §4.1，用属性选择器（特异性高于默认规则），未标注 `data-glass` 时不产生任何样式影响。

## 纪律
- 组件 CSS 不得出现裸色值（white / black 文本对比除外），一律引用 `--ui-*`。
- 玻璃 token 是扩展点：组件默认不消费，如需恢复某组件玻璃用「组件级 `--ui-{comp}-glass-*` → 回退 `--ui-glass-*-default`」链，禁派生中间 token（§17.19）。
