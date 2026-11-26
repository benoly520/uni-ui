import React, { type CSSProperties, type ReactNode } from 'react';
export type BadgeTone = 'brand' | 'danger' | 'success' | 'warning' | 'info';
export interface BadgeProps {
    /** 玻璃材质开关：false 时根节点输出 data-glass="off"，由 theme.css 回退为不透明实心面；默认 true 保持既有磨砂观感 */
    glass?: boolean;
    /** 语义色（token 驱动，无硬色值） */
    tone?: BadgeTone;
    /** 前置状态圆点 */
    dot?: boolean;
    /** 计数值；配合 max 截断为 99+ */
    count?: number;
    /** 截断阈值 */
    max?: number;
    /** count===0 时是否仍渲染 */
    showZero?: boolean;
    /** 徽标文本/标签 */
    children?: ReactNode;
    className?: string;
    style?: CSSProperties;
}
/**
 * Badge · 标记 / 计数徽标（基础输入组）
 * - tone 经内联 style 写 --ui-color-*（soft 作底、主色作字），无硬色值
 * - dot 前置 currentColor 圆点；count 覆盖文本并支持 max 截断
 * - 不携带样式，全部走 theme.css
 */
export declare const Badge: React.ForwardRefExoticComponent<BadgeProps & React.RefAttributes<HTMLSpanElement>>;
