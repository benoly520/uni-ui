import React, { type CSSProperties, type ReactNode } from 'react';
export interface BreadcrumbItem {
    /** 节点文案 */
    label: ReactNode;
    /** 链接地址（末项忽略，始终为当前页不链接） */
    href?: string;
}
export interface BreadcrumbProps {
    /** 玻璃材质开关：false 时根节点输出 data-glass="off"，由 theme.css 回退为不透明实心面；默认 true 保持既有磨砂观感 */
    glass?: boolean;
    /** 路径节点 */
    items: BreadcrumbItem[];
    /** 分隔符 */
    separator?: ReactNode;
    /** 根 nav aria-label */
    'aria-label'?: string;
    className?: string;
    style?: CSSProperties;
}
/**
 * Breadcrumb · 路径导航（研究路径）
 * - 末项 aria-current=page 不链接、不 hover 高亮；链接 hover 跟随品牌色
 * - 纯展示，items 驱动；不携带样式，全部走 theme.css
 */
export declare const Breadcrumb: React.ForwardRefExoticComponent<BreadcrumbProps & React.RefAttributes<HTMLElement>>;
