import React, { type CSSProperties } from 'react';
export interface NumberInputProps {
    /** 玻璃材质开关：false 时根节点输出 data-glass="off"，由 theme.css 回退为不透明实心面；默认 true 保持既有磨砂观感 */
    glass?: boolean;
    /** 下限钳制 */
    min?: number;
    /** 上限钳制 */
    max?: number;
    /** 步进增量 */
    step?: number;
    /** 小数位（千分位 + 定点） */
    precision?: number;
    /** 前置符号（如 ¥），渲染在步进前 */
    prefix?: string;
    /** 后置符号（如 %），渲染在步进后 */
    suffix?: string;
    /** 受控值；null 视为 0 */
    value?: number | null;
    /** 非受控初始值 */
    defaultValue?: number;
    /** 步进 / 失焦 / 回车提交钳制后的值 */
    onChange?: (value: number) => void;
    /** 录入框 aria-label */
    'aria-label'?: string;
    className?: string;
    style?: CSSProperties;
}
/**
 * NumberInput · 格式化数值录入（金融增强）
 * - 千分位 + 定点格式化、步进钳制、¥/% 插槽
 * - 录入中保留草稿不重排，blur/change 才格式化；受控 value + onChange
 * - 不携带样式，全部走 theme.css
 */
export declare const NumberInput: React.ForwardRefExoticComponent<NumberInputProps & React.RefAttributes<HTMLDivElement>>;
