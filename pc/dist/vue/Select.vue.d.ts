interface SelectOption {
    label: string;
    value: string;
    disabled?: boolean;
}
interface SelectProps {
    /** 玻璃材质开关：false 时根节点输出 data-glass="off"，由 theme.css 回退为不透明实心面；默认 true 保持既有磨砂观感 */
    glass?: boolean;
    options: SelectOption[];
    value?: string | string[];
    defaultValue?: string | string[];
    multiple?: boolean;
    searchable?: boolean;
    placeholder?: string;
}
declare const _default: import("vue").DefineComponent<SelectProps, {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {} & {
    change: (value: string | string[], option: SelectOption | SelectOption[] | undefined) => any;
}, string, import("vue").PublicProps, Readonly<SelectProps> & Readonly<{
    onChange?: ((value: string | string[], option: SelectOption | SelectOption[] | undefined) => any) | undefined;
}>, {
    glass: boolean;
    multiple: boolean;
    placeholder: string;
    searchable: boolean;
}, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>;
export default _default;
