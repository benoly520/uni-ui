import { type VNode } from 'vue';
type __VLS_Props = {
    /** 玻璃材质开关：false 时根节点输出 data-glass="off"，由 theme.css 回退为不透明实心面；默认 true 保持既有磨砂观感 */
    glass?: boolean;
    /** 受控打开状态 */
    open: boolean;
    /** 标题，渲染为面板内 <h3>，并作默认 aria-label */
    title?: unknown;
    /** 无障碍标签（默认取 title 或 '对话框'） */
    ariaLabel?: string;
    /** 点击遮罩是否关闭 */
    closeOnOverlay?: boolean;
    /** 底部操作区（按钮组），亦可用 footer 插槽 */
    footer?: unknown;
};
type __VLS_Slots = {
    default?: () => VNode[];
    footer?: () => VNode[];
};
declare const __VLS_component: import("vue").DefineComponent<__VLS_Props, {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {} & {
    "open-change": (open: boolean) => any;
}, string, import("vue").PublicProps, Readonly<__VLS_Props> & Readonly<{
    "onOpen-change"?: ((open: boolean) => any) | undefined;
}>, {
    glass: boolean;
    closeOnOverlay: boolean;
}, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>;
declare const _default: __VLS_WithSlots<typeof __VLS_component, __VLS_Slots>;
export default _default;
type __VLS_WithSlots<T, S> = T & {
    new (): {
        $slots: S;
    };
};
