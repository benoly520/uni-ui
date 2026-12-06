type ButtonVariant = 'primary' | 'default' | 'ghost' | 'outline' | 'danger';
type ButtonIntent = 'brand' | 'neutral' | 'danger';
type ButtonAppearance = 'solid' | 'outline' | 'ghost';
type ButtonSize = 'lg' | 'md' | 'xs' | 'sm';
type __VLS_Props = {
    /** 旧语义变体；新代码建议改用 intent + appearance */
    variant?: ButtonVariant;
    /** 操作意图：品牌 / 中性 / 危险（语义色，不随品牌换肤改变含义） */
    intent?: ButtonIntent;
    /** 强调级别：实心 / 描边 / 幽灵（与 intent 正交） */
    appearance?: ButtonAppearance;
    /** 尺寸 Scale（全局修饰，md 默认无类） */
    size?: ButtonSize;
    /** 胶囊形状，与语义正交，可叠加任意变体 */
    pill?: boolean;
    /** 文字透明 + spinner，pointer-events:none，aria-busy */
    loading?: boolean;
    /** 表单语义：button / submit / reset */
    type?: 'button' | 'submit' | 'reset';
    /** 原生禁用 */
    disabled?: boolean;
    /** 图标插槽：任意 24×24 + currentColor 节点，置于文本前 */
    icon?: unknown;
};
declare var __VLS_5: {};
type __VLS_Slots = {} & {
    default?: (props: typeof __VLS_5) => any;
};
declare const __VLS_component: import("vue").DefineComponent<__VLS_Props, {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {} & {
    click: (ev: MouseEvent) => any;
}, string, import("vue").PublicProps, Readonly<__VLS_Props> & Readonly<{
    onClick?: ((ev: MouseEvent) => any) | undefined;
}>, {
    type: "button" | "submit" | "reset";
    size: ButtonSize;
    disabled: boolean;
    variant: ButtonVariant;
    pill: boolean;
    loading: boolean;
}, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>;
declare const _default: __VLS_WithSlots<typeof __VLS_component, __VLS_Slots>;
export default _default;
type __VLS_WithSlots<T, S> = T & {
    new (): {
        $slots: S;
    };
};
