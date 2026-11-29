import { type Ref } from 'vue';
interface ContextMenuItem {
    key: string;
    label: unknown;
    shortcut?: string;
    danger?: boolean;
    separator?: boolean;
}
type __VLS_Props = {
    items: ContextMenuItem[];
    targetRef: Ref<HTMLElement | null>;
    open?: boolean;
    defaultOpen?: boolean;
    ariaLabel?: string;
};
declare const _default: import("vue").DefineComponent<__VLS_Props, {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {} & {
    select: (key: string) => any;
    "open-change": (open: boolean) => any;
}, string, import("vue").PublicProps, Readonly<__VLS_Props> & Readonly<{
    onSelect?: ((key: string) => any) | undefined;
    "onOpen-change"?: ((open: boolean) => any) | undefined;
}>, {
    open: boolean;
    defaultOpen: boolean;
    ariaLabel: string;
}, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>;
export default _default;
