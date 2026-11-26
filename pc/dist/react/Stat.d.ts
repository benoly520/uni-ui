import React, { type CSSProperties } from 'react';
export type StatTrend = 'up' | 'down' | 'muted';
export interface StatProps {
    /** 玻璃材质开关：false 时根节点输出 data-glass="off"，由 theme.css 回退为不透明实心面；默认 true 保持既有磨砂观感 */
    glass?: boolean;
    /** 指标名（如「上证指数」） */
    label?: string;
    /** 主值，强制 tabular-nums 等宽数字 */
    value?: string | number;
    /** 前缀（如 ¥） */
    prefix?: string;
    /** 后缀（如 亿） */
    suffix?: string;
    /** 涨跌文案（如 +1.24% / 较昨日 —） */
    delta?: string;
    /** 涨跌着色：走 --ui-color-up/down；muted 灰色 */
    trend?: StatTrend;
    className?: string;
    style?: CSSProperties;
}
/**
 * Stat · 指标卡（数据表单组）
 * - label / value(.ui-num 等宽) / delta(.ui-num--* 着色)
 * - trend 同时加 ui-num--* 类与 data-num 属性（着色由类驱动，见 dom 契约）
 * - 纯展示，受控，零内部状态；不携带样式，全部走 theme.css
 */
export declare const Stat: React.ForwardRefExoticComponent<StatProps & React.RefAttributes<HTMLDivElement>>;
