type DatePickerValue = string | [string, string] | null;
type __VLS_Props = {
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
    'aria-label': string;
    range: boolean;
    defaultValue: DatePickerValue;
    placeholder: string;
}, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>;
export default _default;
