export type StatTrend = 'up' | 'down' | 'muted';
export interface StatProps {
    label?: string;
    value?: string | number;
    prefix?: string;
    suffix?: string;
    delta?: string;
    trend?: StatTrend;
    className?: string;
    style?: string | Record<string, string>;
    id?: string;
}
/**
 * Stat · 指标卡（展示）
 * 主值等宽数字（ui-num）；涨跌着色跟随 trend（up/down/muted）。
 */
export declare function Stat(props: StatProps): JSX.Element;
