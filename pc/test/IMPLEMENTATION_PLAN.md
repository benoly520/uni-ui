# PC 组件库三端测试实施计划

## 目标与边界

覆盖 `src/react`、`src/vue`、`src/plain` 的公开组件，以用户可观察的 DOM、属性和交互为准。
测试直接消费源码，避免 dist 陈旧导致误报。不得用快照或文件存在代替行为断言。
本计划不包含 H5，不修改既有业务 API；发现实现缺陷时单独记录，不削弱断言。

## 组件矩阵

三端共有 32 个组件：

Accordion、Avatar、Badge、Breadcrumb、Button、ContextMenu、DataTable、DatePicker、Dialog、
Drawer、Empty、Form、Input、Message、NumberInput、Pagination、Popover、Progress、Search、
Segmented、Select、Skeleton、Slider、Stat、Steps、Switch、Tabs、Tag、Toast、Tooltip、Tree、
VirtualTable。

Vue 额外导出 TreeNode，共 97 个端与组件组合。
另需验证 toast、showMessage、React/Vue 图表主题辅助 API。

## 实施步骤与验收

1. [x] 基础设施：独立 Vitest 配置、jsdom、源码转换、三端挂载与清理；统一 `pnpm test`。
2. [x] 全组件基线：97 个公开组件组合已有结构/内容断言及统一卸载。
3. [x] 首批核心交互：按钮、开关、选择、分页、折叠、标签页、树展开、滑块和表单。
4. [ ] 深入状态与边界：已覆盖部分受控更新、禁用、上下界、空数据；完整专项仍待补齐。
5. [x] 保留旧 Node 测试，新增源码版 Plain 节点身份、焦点、选区和 defaultValue 回归。
6. [x] 辅助 API：通知创建/自动关闭/计时器重置，主题 token 更新与观察器释放。
7. [x] 运行当前全套测试与源码类型检查，记录实际结果及未覆盖项。

## 分组行为标准

| 分组 | 必测行为 |
| --- | --- |
| 展示 | 文本、数据映射、空态、计数截断、进度与状态属性 |
| 基础交互 | 点击回调、禁用阻止操作、展开与切换 |
| 表单 | 输入事件、受控更新、默认值、边界及提交 |
| 浮层 | 开关、关闭回调、遮罩/键盘行为、通知清理 |
| 数据 | 列与行、分页、树展开/勾选、虚拟列表窗口 |

## 测试约束

- 三端采用共享行为规格，各自适配真实 API，不强行统一 props。
- 测试完成后卸载宿主，恢复计时器和模拟，避免污染后续用例。
- jsdom 不承担真实布局、CSS 视觉效果或真实拖拽验证；这些需后续浏览器测试。
- 不承诺未测量的覆盖率；全组件基础覆盖不等于全部分支覆盖。

## 实施记录

初始状态：React/Vue 无测试；Plain 有 4 项 Node 原生输入回归，依赖 dist。

### 当前运行结果

- `pnpm test`：13 个测试文件、394 项普通测试全部通过，无 `it.fails` 或跳过项。
- React：130 项；Vue：131 项；Plain：133 项。
- 之前 5 项预期失败已修复并移除标记；第三轮另复现并修复 3 个问题。
- 第三轮新增 30 项：空区间 3 项、输入/搜索 15 项、浮层关闭 12 项。
- `pnpm run typecheck`、`pnpm run typecheck:plain`：均通过；这两个命令检查源码，
  不代表新增测试文件经过独立 TypeScript 类型检查。
- IDE 对新增测试与配置未报告错误或警告。
- 第三轮按用户要求同步修复组件：Plain VirtualTable、DatePicker、Search；
  Vue DatePicker、Tree。未修改依赖清单、锁文件或框架源码，也未新增依赖。

### 文件组织与执行

在 `pc` 目录执行 `pnpm test`；单端可执行 `pnpm test test/react`、
`pnpm test test/vue`、`pnpm test test/plain`。

- `vitest.config.ts`：测试专用源码转换配置，不依赖组件库 dist。
- `test/contracts.ts`：32 个公共组件的共享基线和基础状态更新。
- `test/interactions.ts`：选择、分页、折叠、树、键盘等交互。
- `test/feedback.ts`：表单校验、浮层无障碍状态、通知组件显隐。
- `test/helpers.ts`、`test/setup.ts`：三端挂载、事件、清理及 DOM 环境适配。
- `test/notifications.ts`、`test/theme.ts`：命令式通知和主题辅助 API。
- `test/{react,vue,plain}`：各端入口及独立专项。
- 原 `plain-input.test.mjs` 原样保留，仍属 Node 历史测试，不在 Vitest 收集范围；
  新增 `input-regression.test.ts` 覆盖其关键源码级行为。

### 第二轮补齐记录

新增 `data-contract.ts`、`date-contract.ts`、`select-contract.ts`，通过各端
`advanced.test.ts` 执行，共新增 66 项。

- DataTable：百分比数值排序、稳定排序、非排序列、原数组不变、复选框冒泡隔离、
  全选/取消和受控回灌。
- Tree：父节点勾选不级联、不触发展开、叶子点击、零计数和受控初始化。
- Tabs：方向键首尾循环、Home/End、焦点、ARIA/面板关联和受控回灌。
- VirtualTable：显式模拟视口尺寸，验证滚动窗口行数、行内容、偏移和占位高度。
- DatePicker：单日选择、跨年翻月、补位日期禁用、反向区间、仅选满提交、
  高亮范围、清除及受控初值。
- Select：多选/取消、禁用选项、受控回灌、Escape 与外部点击关闭。

### 已修复缺陷与第三轮回归

| 编号 | 端/组件 | 修复方式 |
| --- | --- | --- |
| VT-1 | Plain VirtualTable | 使用绝对行索引 key，修复等长窗口滚动时复用旧行内容 |
| DP-1 | Vue DatePicker | 初始化优先读取受控 value |
| DP-2 | Plain DatePicker | 范围清除统一回调 null |
| TREE-1/2 | Vue Tree | 集合 watcher 立即同步，初始受控勾选及空展开集合生效 |
| DP-3 | Plain DatePicker | 空区间月份和草稿初始化不再访问 null[0] |
| SEARCH-1 | Plain Search | 选择时先 change(label)，再 select(option)，与其他端一致 |
| SEARCH-2 | Plain Search | 实例级外部点击关闭，ref 卸载清理监听 |

已移除全部 `it.fails`，原 5 项缺陷均由普通测试实际通过。

新增 `input-contract.ts`：原生 setter 输入、搜索代码过滤、键盘确认、事件顺序、
受控回灌、数字草稿失焦提交、千分位与精度显示、上下界步进、下拉搜索过滤。
`feedback.ts` 新增：Dialog/Drawer 遮罩精确命中、关闭禁用、Escape、
受控关闭需父级回灌、关闭后键盘不重复回调与 inert 状态。


### 第四轮：浮层焦点（验证完成）

- `feedback.ts` 新增 18 项：两类浮层 × 三端 × 焦点首尾循环/恢复、空面板聚焦、快速关闭不抢焦点。
- 三端 Dialog/Drawer 增加面板 tabindex=-1，空内容回退到面板焦点。
- Vue 两类浮层取消关闭/卸载前未执行的 RAF，并检查最新开态和节点连接。
- Plain 两类浮层过滤禁用输入，并在连接后的 ref 中建立焦点 effect；
  避免 ref 直接读取 open 导致外层插入 effect 订阅状态、更新时重建面板。
- RAF 测试适配同时模拟 cancelAnimationFrame，未将正确取消的回调误判为缺陷。
- 三端组件专项各 66 项通过；全量 292 项通过。
- Plain 两处 tabindex 改为数字表达式 `{-1}`，两项源码类型检查均通过。
- IDE 本轮涉及文件无错误/警告。

### 第五轮：Popover / Tooltip 状态与计时器

- 新增 24 项：非受控默认开态、显示延迟与关闭取消、受控请求/回灌、卸载取消通知。
- `helpers.ts` 增加幂等 unmount，支持实例级卸载验证。
- Vue 两类组件设置 open 默认 undefined，修复省略属性时被误判为受控关闭。
- 三端两类组件均补充卸载计时器清理；Vue 回调在卸载后虽不再触发父监听，
  仍显式清理任务，避免无效工作残留。
- Plain Popover 不再将空触发器场景的面板当作触发器，ARIA effect 改在 ref 内建立，
  修复开关时面板意外被移除的问题。
- 组件专项：三端各 74 项，共 222 项通过。IDE 涉及文件无错误/警告。
- 当轮全量验证转入后台；第七轮全量 334 项及两项类型检查已确认通过。

### 第六轮：ContextMenu 交互与监听

- 新增 12 项：初始受控打开的外部/Escape 关闭、内部 mousedown 隔离、
  卸载后不响应、右键防默认/坐标、目标监听释放、选择回调顺序与分隔项。
- 修复 Plain 无 target 时未注册文档关闭监听。
- 修复 Vue 初始打开未注册文档监听。
- 真实右键测试复现 Vue 定位 watcher 无条件赋值自身依赖造成最大递归更新；
  已增加坐标变化判断后才回写。
- 第七轮已确认：三端组件专项各 78 项通过，Vue 递归修复通过全量验证。
- 当轮全量请求转入后台；第七轮全量 334 项及两项类型检查已确认通过。
- IDE 本轮涉及文件无错误/警告。

### 第七轮：VirtualTable 数据与生命周期

- 新增 6 项：同长度数据替换、缩短/清空防越界、resize 重算、buffer/rowHeight 更新、卸载监听清理。
- Plain 首次复现同长度 rows 更新仍显示旧内容、buffer 更新不重算；通过连接后的 effect
  读取最新 rows，并让窗口行按当前长度兜底。
- Vue 首次复现未监听 resize、未监听 buffer；补充 resize 生命周期和参数 watcher。
- React 相关行为本轮直接通过。
- `pnpm test advanced`：90 项通过；随后 `pnpm test`：13 个测试文件、334 项全部通过。
- `pnpm run typecheck`、`pnpm run typecheck:plain` 均通过；IDE 无错误/警告。

### 第八轮：DatePicker 受控与外部关闭

- 新增 12 项：今天按钮提交、外部 mousedown 关闭、受控点击不回灌、null 更新清空。
- 三端将 undefined 与 null 区分：null 是合法的受控空值。
- React/Vue 触发器文案由父级提交值派生，不再把内部选择草稿直接作为受控显示。
- Plain 补充实例级外部 mousedown 监听与卸载清理。
- 专项 102 项、全量 346 项通过，两项源码类型检查通过。
- 无效日期、受控区间完整草稿/重开、今天/清除的受控高亮尚需进一步覆盖。

### 第九轮：Select 搜索与焦点清理

- 新增 9 项：搜索首尾空白/大小写、清空恢复选项、多实例过滤隔离、Escape 焦点恢复和卸载监听回收。
- 三端均复现搜索框 Escape 关闭后焦点仍停留在隐藏输入框；按行为契约恢复至触发器。
- Plain 搜索增加 trim，与其他两端一致；Escape 限定自身实例，避免全局监听抢夺其他实例焦点。
- 未强制关闭时清空查询：现有契约未要求该行为，仅验证用户清空搜索后恢复选项。
- 全量 355 项及两项源码类型检查通过。

### 第十轮：Tree / Select 动态受控更新

- 新增 9 项：树动态展开/勾选、空集合回灌、下拉同键选项替换的标签/禁用/回调、动态关闭搜索。
- Select 动态属性三端均直接通过。
- Vue/Plain Tree 复现受控 change 回调未回灌时，原生 checkbox 自行改变显示；
  change 处理后根据当前集合恢复原生 checked，父级更新仍由属性绑定驱动。
- 全量 364 项、两项源码类型检查通过。

### 第十一轮：DataTable 受控排序与自定义单元格

- 新增 6 项：受控排序请求不自行回灌、方向更新、空 sortKey 恢复原序、排序后的 render 行/索引、替换数据及清空。
- 三端本轮直接通过，未修改组件实现；自定义单元格本轮使用文本返回值，VNode/复杂交互仍待覆盖。
- 专项 126 项、全量 370 项通过；两项源码类型检查通过。

### 第十二轮：DataTable 受控原生复选框

- 新增 6 项：三端行框/全选框直接点击、父级重复拒绝、选中回灌、取消请求和清空回灌。
- Vue/Plain 复现原生 checkbox 自行切换但选中集合未更新；change 后按最新集合恢复 checked。
- React 本轮直接通过。全量 376 项及两项源码类型检查通过。
- 父级在回调中立即接受请求的集成路径尚未单独覆盖，本轮验证的是通知后拒绝与后续属性回灌。

### 第十三轮：Tree / DataTable 回调立即回灌

- 新增 9 项：三端树勾选、表格行框和全选，在回调内立即提交父级属性，连续选中与取消。
- helpers 增加 setProps 同步提交入口，由 fire/interact 刷新；原 update 保留等待刷新语义。
- 三端专项各 47 项、共 141 项通过，无需修改组件实现；新增测试与 helpers 的 IDE 检查无错误/警告。
- 当轮全量执行转入后台；第十四轮全量 388 项及两项源码类型检查已确认通过。
- 第十二轮标记的立即回灌缺口现已补齐。

### 第十四轮：Tree 同键节点替换

- 新增 3 项：同键节点更新标签与计数、子节点替换及勾选事件、父节点变为叶子、清空数据。
- 三端均直接通过，未修改组件实现。
- 全量 388 项通过（含第十三轮 helpers 变更），两项源码类型检查通过。

### 第十五轮：ContextMenu 边缘定位与多实例

- 新增 6 项：右下角避让、关闭重开使用新坐标、内部操作仅关闭外部实例、卸载一个实例不影响另一个关闭。
- 三端均直接通过，未修改实现；定位测试模拟菜单尺寸，不替代真实浏览器布局测试。
- 组件专项 240 项、全量 394 项及两项源码类型检查通过。

### 第十六轮：Select 动态多选与搜索

- 新增 6 项：多选选项增删与标签、动态禁用、最新回调对象、受控回灌、空集合、搜索期间替换数据。
- 三端专项各 50 项、共 150 项通过，未修改组件实现。
- 全量 400 项与两项源码类型检查已请求执行，但转入后台，未取得最终结果；当前确认全量通过仍为 394 项。
- 不假定删除选项必须自动清理受控值，测试由父级显式更新 value。

### 下一阶段尚未完成的深入专项

当前已完成所有公开组件的基础覆盖，但不是所有行为或分支的完整覆盖。

- DatePicker：无效日期、受控区间草稿与重开、今天/清除后的受控高亮。
- Search/Input/NumberInput：输入清除、非法数字、前后缀解析及 Enter 提交组合。
- Select：关闭重开查询策略、移除已选项后的值保留策略需契约确认。
- ContextMenu：动态目标替换、反复开合与真实浏览器边界。
- Popover/Tooltip：真实触发器 ARIA、焦点转移、Escape、外部关闭及动态禁用。
- DataTable：复杂节点单元格；Tabs：滚动箭头与多实例。
- VirtualTable：真实布局、复杂 resize 场景与浏览器滚动验证。
- 三端全部组件属性排列、插槽/children、SSR 及类型契约尚未逐项测试。
- 未生成代码覆盖率报告，未执行浏览器交互/视觉测试。

上述缺口应继续作为后续实施任务，不能因测试运行器显示通过而标记为完成。

