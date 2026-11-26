type DatePickerValue = string | [string, string] | null;
type __VLS_Props = {
    /** 玻璃材质开关：false 时根节点输出 data-glass="off"，由 theme.css 回退为不透明实心面；默认 true 保持既有磨砂观感 */
    glass?: boolean;
    /** 范围模式（选起止两日）；否则单日 */
    range?: boolean;
    /** 受控值：单日 'YYYY-MM-DD'；范围 [起, 止]；未选 null */
    value?: DatePickerValue;
    /** 非受控初始值 */
    defaultValue?: DatePickerValue;
    /** 未选占位；单日默认「选择日期」，范围默认「选择日期区间」 */
    placeholder?: string;
    'aria-label'?: string;
};
declare const _default: import("vue").DefineComponent<__VLS_Props, {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {} & {
    change: (value: DatePickerValue) => any;
}, string, import("vue").PublicProps, Readonly<__VLS_Props> & Readonly<{
    onChange?: ((value: DatePickerValue) => any) | undefined;
}>, {
    glass: boolean;
    'aria-label': string;
    range: boolean;
    defaultValue: DatePickerValue;
    placeholder: string;
}, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>;
export default _default;
