import type { Renderable } from './_shared';
export interface PopoverProps {
    /** 玻璃材质开关：false 时根节点输出 data-glass="off"，由 theme.css 回退为不透明实心面；默认 true 保持既有磨砂观感 */
    glass?: boolean;
    /** 面板内容（可含可交互元素，如按钮） */
    content: Renderable;
    /** 受控显示 */
    open?: boolean;
    /** 非受控初始显示 */
    defaultOpen?: boolean;
    /** 显隐回调 */
    onOpenChange?: (open: boolean) => void;
    /** 面板无障碍标签 */
    ariaLabel?: string;
    /** 面板 id（默认自动生成，用于 aria-controls） */
    id?: string;
    className?: string;
    style?: string | Record<string, string>;
    /** 触发元素 */
    /** lazy subtree：运行时是 thunk，显式调用 props.children() */
    children?: any;
}
/**
 * Popover · 可交互悬浮资料卡（浮层导航组）
 * hover / focus 弹出；点击触发元素亦可切换；面板内按钮可点。
 * 外部点击 / Esc 关闭；受控 / 非受控双模式。
 * 焦点跟随改用 ref 注入 focusin/focusout（新框架无 onFocusIn/Out），并回收监听。
 */
export declare function Popover(props: PopoverProps): JSX.Element;
