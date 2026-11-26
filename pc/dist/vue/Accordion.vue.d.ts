interface AccordionItemData {
    key: string;
    title: unknown;
    badge?: unknown;
    content?: unknown;
}
type __VLS_Props = {
    /** 玻璃材质开关：false 时根节点输出 data-glass="off"，由 theme.css 回退为不透明实心面；默认 true 保持既有磨砂观感 */
    glass?: boolean;
    items: AccordionItemData[];
    activeKeys?: string[];
    defaultActiveKeys?: string[];
};
declare const _default: import("vue").DefineComponent<__VLS_Props, {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {} & {
    change: (keys: string[]) => any;
}, string, import("vue").PublicProps, Readonly<__VLS_Props> & Readonly<{
    onChange?: ((keys: string[]) => any) | undefined;
}>, {
    glass: boolean;
    activeKeys: string[];
    defaultActiveKeys: string[];
}, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>;
export default _default;
