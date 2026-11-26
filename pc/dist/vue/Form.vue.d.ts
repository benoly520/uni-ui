import { type CSSProperties } from 'vue';
interface FormRule {
    required?: boolean;
    pattern?: RegExp;
    min?: number;
    message?: string;
}
interface FormField {
    name: string;
    label: string;
    type?: 'text' | 'date' | 'number' | 'email';
    placeholder?: string;
    defaultValue?: string;
    rules?: FormRule[];
}
interface FormProps {
    /** 玻璃材质开关：false 时根节点输出 data-glass="off"，由 theme.css 回退为不透明实心面；默认 true 保持既有磨砂观感 */
    glass?: boolean;
    fields: FormField[];
    grid?: boolean;
    submitText?: string;
    /** id 命名空间前缀：同页多个 Form 必须传唯一值，避免重复 id */
    idPrefix?: string;
    className?: string;
    style?: CSSProperties;
}
declare const _default: import("vue").DefineComponent<FormProps, {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {} & {
    submit: (values: Record<string, string>) => any;
}, string, import("vue").PublicProps, Readonly<FormProps> & Readonly<{
    onSubmit?: ((values: Record<string, string>) => any) | undefined;
}>, {
    glass: boolean;
    grid: boolean;
    submitText: string;
}, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>;
export default _default;
