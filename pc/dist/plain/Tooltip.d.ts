import type { Renderable } from './_shared';
export type TooltipVariant = 'invert' | 'surface';
export type TooltipPlacement = 'top' | 'bottom' | 'left' | 'right';
export interface TooltipProps {
    /** 玻璃材质开关：false 时根节点输出 data-glass="off"，由 theme.css 回退为不透明实心面；默认 true 保持既有磨砂观感 */
    glass?: boolean;
    /** 气泡内容（文本或任意节点） */
    content: Renderable;
    /** surface=跟随主题表面 + 毛玻璃（默认）；invert=反转色（浅色黑泡 / 暗色白泡） */
    variant?: TooltipVariant;
    /** 气泡方位 */
    placement?: TooltipPlacement;
    /** 受控显示 */
    open?: boolean;
    /** 非受控初始显示 */
    defaultOpen?: boolean;
    /** 显隐变化回调 */
    onOpenChange?: (open: boolean) => void;
    /** 显示延迟（ms） */
    delay?: number;
    /** 禁用提示 */
    disabled?: boolean;
    /** 气泡 id（默认自动生成，用于 aria-describedby） */
    id?: string;
    className?: string;
    style?: string | Record<string, string>;
    /** 触发元素（建议可聚焦节点，如 button） */
    /** lazy subtree：运行时是 thunk，显式调用 props.children() */
    children?: any;
}
/**
 * Tooltip · 悬浮提示（浮层导航组）
 * 默认 surface 跟随主题表面（毛玻璃，可被全站 data-glass="off" 回退为实心面）；
 * variant="invert" 可切回反转色（macOS 浮层惯例）。hover / focus 显示；Esc 关闭并归还焦点。
 * ARIA：气泡 role=tooltip + id；触发元素 aria-describedby 指向该 id。
 * 焦点跟随改用 ref 注入 focusin/focusout（新框架无 onFocusIn/Out），并回收监听。
 */
export declare function Tooltip(props: TooltipProps): JSX.Element;
