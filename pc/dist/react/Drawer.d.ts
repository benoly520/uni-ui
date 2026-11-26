import React, { type CSSProperties, type ReactNode } from 'react';
export type DrawerSide = 'right' | 'left' | 'bottom';
export interface DrawerProps {
    /** 玻璃材质开关：false 时根节点输出 data-glass="off"，由 theme.css 回退为不透明实心面；默认 true 保持既有磨砂观感 */
    glass?: boolean;
    /** 受控打开状态 */
    open: boolean;
    /** 打开/关闭回调 */
    onOpenChange?: (open: boolean) => void;
    /** 滑出方向：right（默认）/ left / bottom */
    side?: DrawerSide;
    /** 标题 */
    title?: ReactNode;
    /** 副标题（位于标题下方 .ui-label） */
    subtitle?: ReactNode;
    /** 是否显示关闭按钮（header 内） */
    showClose?: boolean;
    /** 无障碍标签（默认取 title 或 '抽屉'） */
    ariaLabel?: string;
    /** 点击遮罩是否关闭 */
    closeOnOverlay?: boolean;
    className?: string;
    style?: CSSProperties;
    /** 主体内容 */
    children?: ReactNode;
}
/**
 * Drawer · 侧滑抽屉（浮层导航组）
 * - 方向 right/left/bottom（默认 right）；焦点陷阱 + Esc + 遮罩关闭（与 Dialog 同标准）
 * - role=dialog aria-modal=true；受控 open + onOpenChange
 * - 不携带样式，全部走 theme.css
 */
export declare const Drawer: React.ForwardRefExoticComponent<DrawerProps & React.RefAttributes<HTMLDivElement>>;
