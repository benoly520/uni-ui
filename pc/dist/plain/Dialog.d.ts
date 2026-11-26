import type { Renderable } from './_shared';
export interface DialogProps {
    /** 玻璃材质开关：false 时根节点输出 data-glass="off"，由 theme.css 回退为不透明实心面；默认 true 保持既有磨砂观感 */
    glass?: boolean;
    open?: boolean;
    defaultOpen?: boolean;
    onOpenChange?: (open: boolean) => void;
    title?: Renderable;
    /** lazy subtree：运行时是 thunk，显式调用 props.children() */
    children?: any;
    footer?: Renderable;
    closeOnOverlay?: boolean;
    closeOnEsc?: boolean;
    ariaLabel?: string;
    className?: string;
    style?: string | Record<string, string>;
    id?: string;
}
/**
 * Dialog · 对话框（浮层）
 * 遮罩 + 毛玻璃面板；受控/非受控；点击遮罩 / Esc 关闭；Tab 焦点循环；打开时聚焦首个可聚焦项。
 * 焦点逻辑改用 ref 抓取遮罩 + effect，消除旧实现在文档上长期挂监听的泄漏。
 */
export declare function Dialog(props: DialogProps): JSX.Element;
