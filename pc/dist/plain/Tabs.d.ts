import type { Renderable } from './_shared';
export interface TabItem {
    /** 唯一键，受控/非受控状态都以它为标识 */
    key: string;
    /** 标签文本/节点 */
    label: Renderable;
    /** 面板内容 */
    content: Renderable;
}
export interface TabsProps {
    /** 玻璃材质开关：false 时根节点输出 data-glass="off"，由 theme.css 回退为不透明实心面；默认 true 保持既有磨砂观感 */
    glass?: boolean;
    /** 标签与面板数据 */
    items: TabItem[];
    /** 受控选中 key */
    value?: string;
    /** 非受控初始选中（缺省取首项） */
    defaultValue?: string;
    /** 选中变化回调 */
    onChange?: (key: string) => void;
    /** tablist 无障碍标签 */
    ariaLabel?: string;
    className?: string;
    style?: string | Record<string, string>;
    id?: string;
}
/**
 * Tabs · 标签切换（浮层导航组）
 * 标签过多横向滚动：左右箭头 is-visible + scrollBy；scroll 实时刷新。
 * role=tablist/tab/tabpanel、aria-selected、roving tabindex、方向键切换。
 * 受控/非受控双模式。
 */
export declare function Tabs(props: TabsProps): JSX.Element;
