import React, { type CSSProperties } from 'react';
export type SkeletonShape = 'text' | 'circle' | 'rect';
export interface SkeletonProps {
    /** 玻璃材质开关：false 时根节点输出 data-glass="off"，由 theme.css 回退为不透明实心面；默认 true 保持既有磨砂观感 */
    glass?: boolean;
    /** 占位形状 */
    shape?: SkeletonShape;
    /** 宽度（数字转 px） */
    width?: string | number;
    /** 高度（数字转 px）；text 默认 14px */
    height?: string | number;
    /** 是否显示微光动画 */
    active?: boolean;
    className?: string;
    style?: CSSProperties;
}
/**
 * Skeleton · 骨架屏（反馈组）
 * - 根 ui-skeleton（自带 ui-shimmer 动画）；形状/尺寸经内联 style 驱动
 * - rect/text/circle；active 控制动画（data-active 仅作可读标记，不驱动 CSS）
 * - 不新增 CSS、不改 theme.css
 */
export declare const Skeleton: React.ForwardRefExoticComponent<SkeletonProps & React.RefAttributes<HTMLDivElement>>;
