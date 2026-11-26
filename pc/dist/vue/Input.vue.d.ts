type InputSize = 'lg' | 'md' | 'xs' | 'sm';
type __VLS_Props = {
    /** 玻璃材质开关：false 时根节点输出 data-glass="off"，由 theme.css 回退为不透明实心面；默认 true 保持既有磨砂观感 */
    glass?: boolean;
    /** 受控值 */
    value?: string;
    /** 非受控初始值 */
    defaultValue?: string;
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
    prefix?: unknown;
    /** 后导图标/装饰（包入 .ui-icon，装饰性 sibling） */
    suffix?: unknown;
    ariaLabel?: string;
};
declare const _default: import("vue").DefineComponent<__VLS_Props, {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {} & {
    change: (value: string, ev: Event) => any;
}, string, import("vue").PublicProps, Readonly<__VLS_Props> & Readonly<{
    onChange?: ((value: string, ev: Event) => any) | undefined;
}>, {
    glass: boolean;
    type: string;
    size: InputSize;
    disabled: boolean;
    error: boolean;
}, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>;
export default _default;
