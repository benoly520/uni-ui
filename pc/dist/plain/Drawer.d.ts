import type { Renderable } from './_shared';
export type DrawerSide = 'right' | 'left' | 'bottom';
/** @deprecated 旧命名，等价于 DrawerSide（保留以兼容已发布的类型引用） */
export type DrawerPlacement = DrawerSide;
export interface DrawerProps {
    /** 玻璃材质开关：false 时根节点输出 data-glass="off"，由 theme.css 回退为不透明实心面；默认 true 保持既有磨砂观感 */
    glass?: boolean;
    open?: boolean;
    defaultOpen?: boolean;
    onOpenChange?: (open: boolean) => void;
    /** 滑出方向：right（默认）/ left / bottom */
    side?: DrawerSide;
    /** @deprecated 旧命名，等价于 side */
    placement?: DrawerSide;
    title?: Renderable;
    /** 副标题（位于标题下方 .ui-label） */
    subtitle?: Renderable;
    /** 是否显示右上角关闭按钮 */
    showClose?: boolean;
    /** lazy subtree：运行时是 thunk，显式调用 props.children() */
    children?: any;
    closeOnOverlay?: boolean;
    closeOnEsc?: boolean;
    ariaLabel?: string;
    className?: string;
    style?: string | Record<string, string>;
    id?: string;
}
/**
 * Drawer · 抽屉（浮层）
 * 侧边/上下滑出；受控/非受控；点击遮罩 / Esc 关闭；Tab 焦点循环；关闭时置 inert。
 * DOM 结构与 React / Vue 端逐字对齐（.ui-drawer-overlay > aside.ui-drawer > header/.body）。
 */
export declare function Drawer(props: DrawerProps): JSX.Element;
