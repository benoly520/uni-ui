import React, { type CSSProperties, type ReactNode, type RefObject } from 'react';
export interface ContextMenuItem {
    /** 唯一命令键（data-key） */
    key: string;
    /** 项文案 */
    label: ReactNode;
    /** 右侧快捷键提示（可选） */
    shortcut?: string;
    /** 危险项（红 hover） */
    danger?: boolean;
    /** 渲染为分隔线 */
    separator?: boolean;
}
export interface ContextMenuProps {
    /** 玻璃材质开关：false 时根节点输出 data-glass="off"，由 theme.css 回退为不透明实心面；默认 true 保持既有磨砂观感 */
    glass?: boolean;
    /** 菜单项（命令式传入） */
    items: ContextMenuItem[];
    /** 右键触发目标 */
    targetRef: RefObject<HTMLElement | null>;
    /** 受控显隐（可选） */
    open?: boolean;
    /** 非受控初始 */
    defaultOpen?: boolean;
    /** 显隐变化 */
    onOpenChange?: (open: boolean) => void;
    /** 点击项执行 */
    onSelect?: (key: string) => void;
    'aria-label'?: string;
    className?: string;
    style?: CSSProperties;
}
/**
 * ContextMenu · 右键菜单（标的一行操作）
 * - 右键光标处弹出（近视口边缘翻转）、点项执行、外部/Esc 关闭、危险项红 hover
 * - 受控 open + 命令式 items；不携带样式，全部走 theme.css
 */
export declare const ContextMenu: React.ForwardRefExoticComponent<ContextMenuProps & React.RefAttributes<HTMLDivElement>>;
