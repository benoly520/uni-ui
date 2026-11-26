import React, { type CSSProperties, type ReactNode } from 'react';
export interface PopoverProps {
    /** 玻璃材质开关：false 时根节点输出 data-glass="off"，由 theme.css 回退为不透明实心面；默认 true 保持既有磨砂观感 */
    glass?: boolean;
    /** 面板内容（可含可交互元素，如按钮） */
    content: ReactNode;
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
    style?: CSSProperties;
    /** 触发元素 */
    children?: ReactNode;
}
/**
 * Popover · 可交互悬浮资料卡（浮层导航组）
 * - hover / focus 弹出；面板内按钮可点（区别于 Tooltip 不可交互）
 * - 外部点击 / Esc 关闭；受控 / 非受控双模式
 * - 不携带样式，全部走 theme.css
 */
export declare const Popover: React.ForwardRefExoticComponent<PopoverProps & React.RefAttributes<HTMLDivElement>>;
