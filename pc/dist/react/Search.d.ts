import React, { type CSSProperties } from 'react';
export interface SearchTag {
    text: string;
    variant?: 'up' | 'down' | 'brand';
}
export interface SearchOption {
    label: string;
    value: string;
    code?: string;
    tag?: SearchTag;
}
export interface SearchProps {
    options?: SearchOption[];
    value?: string;
    defaultValue?: string;
    placeholder?: string;
    onChange?: (value: string) => void;
    onSelect?: (option: SearchOption) => void;
    className?: string;
    style?: CSSProperties;
}
/**
 * Search · 搜索框（数据表单组）
 * - 左放大镜、联想 listbox、键盘 ↑↓ 选择 / Enter 确认 / Esc 关闭
 * - 受控 value + onChange / onSelect
 * - 还原预览 initSearch 逻辑（两侧一致）
 */
export declare const Search: React.ForwardRefExoticComponent<SearchProps & React.RefAttributes<HTMLDivElement>>;
