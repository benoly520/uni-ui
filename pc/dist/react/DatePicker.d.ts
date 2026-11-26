import React, { type CSSProperties } from 'react';
export type DatePickerValue = string | [string, string] | null;
export interface DatePickerProps {
    /** 玻璃材质开关：false 时根节点输出 data-glass="off"，由 theme.css 回退为不透明实心面；默认 true 保持既有磨砂观感 */
    glass?: boolean;
    /** 范围模式（选起止两日）；否则单日 */
    range?: boolean;
    /** 受控值：单日 'YYYY-MM-DD'；范围 [起, 止]；未选 null */
    value?: DatePickerValue;
    /** 非受控初始值 */
    defaultValue?: DatePickerValue;
    /** 值变化。范围模式仅选满两日时触发 */
    onChange?: (value: DatePickerValue) => void;
    /** 未选占位；单日默认「选择日期」，范围默认「选择日期区间」 */
    placeholder?: string;
    className?: string;
    style?: CSSProperties;
    'aria-label'?: string;
}
/**
 * DatePicker · 单日 / 日期范围（金融增强）
 * - 周一为周起点、上下月导航、今天/清除、范围高亮、选满自动收起
 * - 受控 value + onChange；范围模式仅选满两日时回调（对齐 initDatePicker）
 * - 不携带样式，全部走 theme.css；图标为内置 24×24 currentColor 内联 SVG
 */
export declare const DatePicker: React.ForwardRefExoticComponent<DatePickerProps & React.RefAttributes<HTMLDivElement>>;
