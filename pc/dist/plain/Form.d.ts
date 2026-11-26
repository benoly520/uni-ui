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
    style?: string | Record<string, string>;
    id?: string;
}
/**
 * Form · 表单栅格 + 字段校验（数据表单组）
 * label/control 布局、错误态；提交时逐字段校验，通过则 onSubmit(values)。
 */
export declare function Form(props: FormProps): JSX.Element;
