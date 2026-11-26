import React, { type CSSProperties } from 'react';
export interface ProgressProps {
    /** 玻璃材质开关：false 时根节点输出 data-glass="off"，由 theme.css 回退为不透明实心面；默认 true 保持既有磨砂观感 */
    glass?: boolean;
    /** 当前进度（受控） */
    value?: number;
    /** 满值 */
    max?: number;
    /** 不确定态：无具体进度 */
    indeterminate?: boolean;
    className?: string;
    style?: CSSProperties;
}
/**
 * Progress · 进度条（反馈组）
 * - 根 ui-progress + 子 span 填充；width = value/max*100%
 * - indeterminate 加 ui-progress--indeterminate（theme.css 待补专属样式）
 * - role=progressbar + aria-valuenow/min/max；纯展示，进度由父组件驱动
 */
export declare const Progress: React.ForwardRefExoticComponent<ProgressProps & React.RefAttributes<HTMLDivElement>>;
