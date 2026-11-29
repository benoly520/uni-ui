type SwitchSize = 'lg' | 'md' | 'xs' | 'sm';
type __VLS_Props = {
    /** 受控开/关 */
    checked?: boolean;
    /** 非受控初始值 */
    defaultChecked?: boolean;
    /** 尺寸 Scale（track 高=控件高，宽=1.7×高） */
    size?: SwitchSize;
    disabled?: boolean;
    /** 无障碍标签（纯图标 toggle 必须） */
    label?: string;
};
declare const _default: import("vue").DefineComponent<__VLS_Props, {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {} & {
    change: (checked: boolean) => any;
}, string, import("vue").PublicProps, Readonly<__VLS_Props> & Readonly<{
    onChange?: ((checked: boolean) => any) | undefined;
}>, {
    size: SwitchSize;
    disabled: boolean;
    defaultChecked: boolean;
    checked: boolean;
}, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>;
export default _default;
