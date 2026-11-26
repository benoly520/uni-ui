import React, { type CSSProperties } from 'react';
export interface SelectOption {
    label: string;
    value: string;
    disabled?: boolean;
}
export interface SelectProps {
    /** 玻璃材质开关：false 时根节点输出 data-glass="off"，由 theme.css 回退为不透明实心面；默认 true 保持既有磨砂观感 */
    glass?: boolean;
    options: SelectOption[];
    /** 受控选中值：单选 string / 多选 string[] */
    value?: string | string[];
    defaultValue?: string | string[];
    multiple?: boolean;
    searchable?: boolean;
    placeholder?: string;
    onChange?: (value: string | string[], option: SelectOption | SelectOption[] | undefined) => void;
    className?: string;
    style?: CSSProperties;
}
/**
 * Select · 下拉选择（数据表单组）
 * - 单/多选(data-multiple)、搜索过滤、caret/check 图标
 * - 点击外部 / Esc 关闭；受控 value + onChange
 * - 还原预览 initSelect 开合/过滤逻辑（两侧一致）
 */
export declare const Select: React.ForwardRefExoticComponent<SelectProps & React.RefAttributes<HTMLDivElement>>;
