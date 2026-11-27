type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
type ButtonSize = 'large' | 'medium' | 'small';
type __VLS_Props = {
    /** 语义变体，默认 primary */
    variant?: ButtonVariant;
    /** 尺寸，默认 medium */
    size?: ButtonSize;
    /** 通栏（占满父容器宽度） */
    block?: boolean;
    /** 胶囊形状 */
    round?: boolean;
    /** 加载态：展示 spinner、禁用点击并设置 aria-busy */
    loading?: boolean;
    /** 表单语义：button / submit / reset */
    type?: 'button' | 'submit' | 'reset';
    /** 图标节点（任意 1em 尺寸、currentColor 的 SVG），置于文本前 */
    icon?: unknown;
    /** 原生禁用 */
    disabled?: boolean;
};
declare var __VLS_5: {};
type __VLS_Slots = {} & {
    default?: (props: typeof __VLS_5) => any;
};
declare const __VLS_component: import("vue").DefineComponent<__VLS_Props, {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {} & {
    click: (event: MouseEvent) => any;
}, string, import("vue").PublicProps, Readonly<__VLS_Props> & Readonly<{
    onClick?: ((event: MouseEvent) => any) | undefined;
}>, {
    type: "button" | "submit" | "reset";
    disabled: boolean;
    variant: ButtonVariant;
    size: ButtonSize;
    block: boolean;
    round: boolean;
    loading: boolean;
}, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>;
declare const _default: __VLS_WithSlots<typeof __VLS_component, __VLS_Slots>;
export default _default;
type __VLS_WithSlots<T, S> = T & {
    new (): {
        $slots: S;
    };
};
