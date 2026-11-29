interface AccordionItemData {
    key: string;
    title: unknown;
    badge?: unknown;
    content?: unknown;
}
type __VLS_Props = {
    items: AccordionItemData[];
    activeKeys?: string[];
    defaultActiveKeys?: string[];
};
declare const _default: import("vue").DefineComponent<__VLS_Props, {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {} & {
    change: (keys: string[]) => any;
}, string, import("vue").PublicProps, Readonly<__VLS_Props> & Readonly<{
    onChange?: ((keys: string[]) => any) | undefined;
}>, {
    activeKeys: string[];
    defaultActiveKeys: string[];
}, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>;
export default _default;
