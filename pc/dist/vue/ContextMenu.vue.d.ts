import { type Ref } from 'vue';
interface ContextMenuItem {
    key: string;
    label: unknown;
    shortcut?: string;
    danger?: boolean;
    separator?: boolean;
}
type __VLS_Props = {
    /** 玻璃材质开关：false 时根节点输出 data-glass="off"，由 theme.css 回退为不透明实心面；默认 true 保持既有磨砂观感 */
    glass?: boolean;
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
    glass: boolean;
    defaultOpen: boolean;
    ariaLabel: string;
}, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>;
export default _default;
