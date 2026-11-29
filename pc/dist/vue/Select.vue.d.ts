interface SelectOption {
    label: string;
    value: string;
    disabled?: boolean;
}
interface SelectProps {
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
    multiple: boolean;
    placeholder: string;
    searchable: boolean;
}, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>;
export default _default;
