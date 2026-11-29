import { type VNode } from 'vue';
declare const _default: __VLS_WithSlots<import("vue").DefineComponent<{
    /** 受控显示 */
    open?: boolean;
    /** 非受控初始显示 */
    defaultOpen?: boolean;
    /** 面板无障碍标签 */
    ariaLabel?: string;
    /** 面板 id（默认自动生成，用于 aria-controls） */
    id?: string;
}, {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {} & {
    "open-change": (open: boolean) => any;
}, string, import("vue").PublicProps, Readonly<{
    /** 受控显示 */
    open?: boolean;
    /** 非受控初始显示 */
    defaultOpen?: boolean;
    /** 面板无障碍标签 */
    ariaLabel?: string;
    /** 面板 id（默认自动生成，用于 aria-controls） */
    id?: string;
}> & Readonly<{
    "onOpen-change"?: ((open: boolean) => any) | undefined;
}>, {
    open: boolean;
    defaultOpen: boolean;
    ariaLabel: string;
}, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>, {
    default?: () => VNode[];
    content?: () => VNode[];
}>;
export default _default;
type __VLS_WithSlots<T, S> = T & {
    new (): {
        $slots: S;
    };
};
