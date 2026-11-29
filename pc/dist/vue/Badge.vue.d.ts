type BadgeTone = 'brand' | 'danger' | 'success' | 'warning' | 'info';
type __VLS_Props = {
    /** 语义色（token 驱动，无硬色值） */
    tone?: BadgeTone;
    /** 前置状态圆点 */
    dot?: boolean;
    /** 计数值；配合 max 截断为 99+ */
    count?: number;
    /** 截断阈值 */
    max?: number;
    /** count===0 时是否仍渲染 */
    showZero?: boolean;
};
declare var __VLS_1: {};
type __VLS_Slots = {} & {
    default?: (props: typeof __VLS_1) => any;
};
declare const __VLS_component: import("vue").DefineComponent<__VLS_Props, {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {}, string, import("vue").PublicProps, Readonly<__VLS_Props> & Readonly<{}>, {
    tone: BadgeTone;
    dot: boolean;
    max: number;
    showZero: boolean;
}, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>;
declare const _default: __VLS_WithSlots<typeof __VLS_component, __VLS_Slots>;
export default _default;
type __VLS_WithSlots<T, S> = T & {
    new (): {
        $slots: S;
    };
};
