import type { Renderable } from './_shared';
export interface ToastProps {
    /** 玻璃材质开关：false 时根节点输出 data-glass="off"，由 theme.css 回退为不透明实心面；默认 true 保持既有磨砂观感 */
    glass?: boolean;
    /** 可见性；命令式/受控都用 show 切换入场/退场动画 */
    show?: boolean;
    /** 轻提示正文 */
    content?: Renderable;
    /** 前置图标插槽（24×24 + currentColor），如 ✓ Avatar */
    icon?: Renderable;
    /** 直接传复杂节点（图标 + 文本混排），覆盖 content */
    /** lazy subtree：运行时是 thunk，显式调用 props.children() */
    children?: any;
    className?: string;
    style?: string | Record<string, string>;
    id?: string;
}
/**
 * Toast · 轻提示（反馈组）
 * 根 ui-toast + ui-glass 毛玻璃；role=status aria-live=polite。
 * icon 包入 .ui-icon；content 为文本/节点，children 可覆盖。
 * 命令式入口见 toast.ts（挂 body）。
 */
export declare function Toast(props: ToastProps): JSX.Element;
