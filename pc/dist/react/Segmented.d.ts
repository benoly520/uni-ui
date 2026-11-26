import React, { type CSSProperties, type ReactNode } from 'react';
export interface SegmentedOption {
    /** 选项显示文案（文本或节点） */
    label: ReactNode;
    /** 选项值（受控/非受控标识） */
    value: string | number;
    /** 单选项禁用 */
    disabled?: boolean;
}
export type SegmentedSize = 'lg' | 'md' | 'xs' | 'sm';
export interface SegmentedProps {
    /** 玻璃材质开关：false 时根节点输出 data-glass="off"，由 theme.css 回退为不透明实心面；默认 true 保持既有磨砂观感 */
    glass?: boolean;
    /** 选项列表 */
    options: SegmentedOption[];
    /** 受控选中值 */
    value?: string | number;
    /** 非受控初始值（缺省取首项 value） */
    defaultValue?: string | number;
    /** 选中变更回调 */
    onChange?: (value: string | number) => void;
    /** 尺寸 Scale（全局修饰，md 默认无类） */
    size?: SegmentedSize;
    /** 整组禁用 */
    disabled?: boolean;
    'aria-label'?: string;
    className?: string;
    style?: CSSProperties;
}
/**
 * Segmented · 苹果分段控件（基础输入组）
 * - 选中滑块 .thumb 位置由选中按钮 offsetLeft/offsetWidth 计算（挂载/变更/resize 重算）
 * - 受控 value + onChange；非受控 defaultValue；选项 aria-pressed 为选中真理源
 * - 不携带样式，全部走 theme.css
 */
export declare const Segmented: React.ForwardRefExoticComponent<SegmentedProps & React.RefAttributes<HTMLDivElement>>;
