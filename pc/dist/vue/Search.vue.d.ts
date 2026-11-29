interface SearchTag {
    text: string;
    variant?: 'up' | 'down' | 'brand';
}
interface SearchOption {
    label: string;
    value: string;
    code?: string;
    tag?: SearchTag;
}
interface SearchProps {
    options?: SearchOption[];
    value?: string;
    defaultValue?: string;
    placeholder?: string;
}
declare const _default: import("vue").DefineComponent<SearchProps, {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {} & {
    change: (value: string) => any;
    select: (option: SearchOption) => any;
}, string, import("vue").PublicProps, Readonly<SearchProps> & Readonly<{
    onChange?: ((value: string) => any) | undefined;
    onSelect?: ((option: SearchOption) => any) | undefined;
}>, {
    placeholder: string;
    options: SearchOption[];
}, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>;
export default _default;
