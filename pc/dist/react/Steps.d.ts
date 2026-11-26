import React, { type CSSProperties, type ReactNode } from 'react';
export interface StepItem {
    /** 步骤标题 */
    title: ReactNode;
    /** 步骤描述（可选） */
    desc?: ReactNode;
}
export interface StepsProps {
    /** 玻璃材质开关：false 时根节点输出 data-glass="off"，由 theme.css 回退为不透明实心面；默认 true 保持既有磨砂观感 */
    glass?: boolean;
    /** 流程步骤 */
    steps: StepItem[];
    /** 受控当前步索引（高亮 + 描边） */
    current?: number;
    /** 非受控初始当前 */
    defaultCurrent?: number;
    /** 点击重算链（默认 true） */
    clickable?: boolean;
    /** 点击步骤重算并回调新当前 */
    onChange?: (index: number) => void;
    className?: string;
    style?: CSSProperties;
}
/**
 * Steps · 流程向导（回测流程）
 * - 已完成步实心品牌色 + check、当前步高亮、点击步骤重算 is-done 链并重建圆点
 * - 受控 current + onChange；不携带样式，全部走 theme.css
 */
export declare const Steps: React.ForwardRefExoticComponent<StepsProps & React.RefAttributes<HTMLDivElement>>;
