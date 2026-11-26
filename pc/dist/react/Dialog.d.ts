import React, { type CSSProperties, type ReactNode } from 'react';
export interface DialogProps {
    /** 玻璃材质开关：false 时根节点输出 data-glass="off"，由 theme.css 回退为不透明实心面；默认 true 保持既有磨砂观感 */
    glass?: boolean;
    /** 受控打开状态 */
    open: boolean;
    /** 打开/关闭回调（Esc/遮罩/动作均可触发） */
    onOpenChange?: (open: boolean) => void;
    /** 标题，渲染为面板内 <h3>，并作默认 aria-label */
    title?: ReactNode;
    /** 底部操作区（按钮组） */
    footer?: ReactNode;
    /** 无障碍标签（默认取 title 或 '对话框'） */
    ariaLabel?: string;
    /** 点击遮罩是否关闭 */
    closeOnOverlay?: boolean;
    className?: string;
    style?: CSSProperties;
    /** 主体内容 */
    children?: ReactNode;
}
/**
 * Dialog · 模态对话框（浮层导航组）
 * - 焦点陷阱：打开聚焦首项、Tab/Shift+Tab 循环、Esc 关闭、点遮罩关闭、关闭恢复触发焦点
 * - role=dialog + aria-modal=true；受控 open + onOpenChange
 * - 不携带样式，全部走 theme.css
 */
export declare const Dialog: React.ForwardRefExoticComponent<DialogProps & React.RefAttributes<HTMLDivElement>>;
