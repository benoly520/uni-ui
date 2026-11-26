import { type CSSProperties } from 'vue';
type __VLS_Props = {
    /** 玻璃材质开关：false 时根节点输出 data-glass="off"，由 theme.css 回退为不透明实心面；默认 true 保持既有磨砂观感 */
    glass?: boolean;
    /** 可见性；命令式/受控都用 show 切换入场/退场动画 */
    show?: boolean;
    /** 类型，左 .dot 用语义色 token */
    type?: 'success' | 'warning' | 'info' | 'danger';
    /** 通知正文 */
    content?: string;
    /** 内联样式 */
    style?: CSSProperties;
};
declare var __VLS_1: {};
type __VLS_Slots = {} & {
    default?: (props: typeof __VLS_1) => any;
};
declare const __VLS_component: import("vue").DefineComponent<__VLS_Props, {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {}, string, import("vue").PublicProps, Readonly<__VLS_Props> & Readonly<{}>, {
    glass: boolean;
    type: "success" | "warning" | "info" | "danger";
    content: string;
    show: boolean;
}, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>;
declare const _default: __VLS_WithSlots<typeof __VLS_component, __VLS_Slots>;
export default _default;
type __VLS_WithSlots<T, S> = T & {
    new (): {
        $slots: S;
    };
};
