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
    /** 玻璃材质开关：false 时根节点输出 data-glass="off"，由 theme.css 回退为不透明实心面；默认 true 保持既有磨砂观感 */
    glass?: boolean;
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
    glass: boolean;
    placeholder: string;
    options: SearchOption[];
}, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>;
export default _default;
