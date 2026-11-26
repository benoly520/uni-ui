import React, { type CSSProperties, type ReactNode } from 'react';
export type TooltipVariant = 'invert' | 'surface';
export type TooltipPlacement = 'top' | 'bottom' | 'left' | 'right';
export interface TooltipProps {
    /** 玻璃材质开关：false 时根节点输出 data-glass="off"，由 theme.css 回退为不透明实心面；默认 true 保持既有磨砂观感 */
    glass?: boolean;
    /** 气泡内容（文本或任意节点） */
    content: ReactNode;
    /** surface=跟随主题表面 + 毛玻璃（默认）；invert=反转色（macOS 浮层惯例） */
    variant?: TooltipVariant;
    /** 气泡方位（仅 top 已有 CSS，其余见交付报告） */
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
    style?: CSSProperties;
    /** 触发元素（建议可聚焦节点，如 button） */
    children?: ReactNode;
}
/**
 * Tooltip · 悬浮提示（浮层导航组）
 * - 默认 surface 跟随主题表面 + 毛玻璃（--ui-tooltip-glass-*）；`variant="invert"` 切回反转色
 * - hover / focus 显示；Esc 关闭并归还焦点；外部点击关闭
 * - ARIA：气泡 role=tooltip + id；触发元素 aria-describedby 指向该 id
 * - 受控 / 非受控双模式；不携带任何样式，全部走 theme.css
 */
export declare const Tooltip: React.ForwardRefExoticComponent<TooltipProps & React.RefAttributes<HTMLSpanElement>>;
