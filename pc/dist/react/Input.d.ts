import React, { type CSSProperties, type ReactNode } from 'react';
export type InputSize = 'lg' | 'md' | 'xs' | 'sm';
export interface InputProps {
    /** 受控值 */
    value?: string;
    /** 非受控初始值 */
    defaultValue?: string;
    /** 值变更回调，回传当前 value 与原始事件 */
    onChange?: (value: string, e: React.ChangeEvent<HTMLInputElement>) => void;
    /** 尺寸 Scale（全局修饰，md 默认无类） */
    size?: InputSize;
    /** 禁用 */
    disabled?: boolean;
    /** 错误态：danger 描边 + 软光晕 + aria-invalid */
    error?: boolean;
    placeholder?: string;
    type?: string;
    name?: string;
    id?: string;
    maxLength?: number;
    /** 前导图标/装饰（包入 .ui-icon，装饰性 sibling） */
    prefix?: ReactNode;
    /** 后导图标/装饰（包入 .ui-icon，装饰性 sibling） */
    suffix?: ReactNode;
    className?: string;
    style?: CSSProperties;
    'aria-label'?: string;
}
/**
 * Input · 单行文本输入（基础输入组）
 * - 受控 value + onChange；非受控 defaultValue
 * - 前后缀图标包入 .ui-icon（装饰性 sibling，不进边框）；size/error 走 class
 * - 不携带样式，全部走 theme.css
 */
export declare const Input: React.ForwardRefExoticComponent<InputProps & React.RefAttributes<HTMLInputElement>>;
