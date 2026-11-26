import React, { type CSSProperties } from 'react';
export interface FormRule {
    required?: boolean;
    pattern?: RegExp;
    min?: number;
    message?: string;
}
export interface FormField {
    name: string;
    label: string;
    type?: 'text' | 'date' | 'number' | 'email';
    placeholder?: string;
    defaultValue?: string;
    rules?: FormRule[];
}
export interface FormProps {
    /** 玻璃材质开关：false 时根节点输出 data-glass="off"，由 theme.css 回退为不透明实心面；默认 true 保持既有磨砂观感 */
    glass?: boolean;
    fields: FormField[];
    /** 字段栅格布局，默认 true */
    grid?: boolean;
    submitText?: string;
    onSubmit?: (values: Record<string, string>) => void;
    /** id 命名空间前缀：同页多个 Form 必须传唯一值，否则同名字段会串 label */
    idPrefix?: string;
    className?: string;
    style?: CSSProperties;
}
/**
 * Form · 表单栅格 + 字段校验（数据表单组）
 * - label/control 布局、错误态 .ui-form-item--error（行）+ .ui-input--error（红边）
 * - 提交时逐字段校验，通过则 onSubmit(values)
 * - 还原预览 demoForm 校验语义（两侧一致）
 */
export declare const Form: React.ForwardRefExoticComponent<FormProps & React.RefAttributes<HTMLFormElement>>;
