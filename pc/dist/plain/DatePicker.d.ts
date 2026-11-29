export type DatePickerValue = string | [string, string] | null;
export interface DatePickerProps {
    range?: boolean;
    value?: DatePickerValue;
    defaultValue?: DatePickerValue;
    onChange?: (value: DatePickerValue) => void;
    placeholder?: string;
    className?: string;
    style?: string | Record<string, string>;
    'aria-label'?: string;
    id?: string;
}
/**
 * DatePicker · 日期选择（输入）
 * 单日 / 区间两种模式；周一起始；区间仅选满两日才回调；点击外部 / 清除关闭。
 */
export declare function DatePicker(props: DatePickerProps): JSX.Element;
