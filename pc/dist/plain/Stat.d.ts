export type StatTrend = 'up' | 'down' | 'muted';
export interface StatProps {
    /** 玻璃材质开关：false 时根节点输出 data-glass="off"，由 theme.css 回退为不透明实心面；默认 true 保持既有磨砂观感 */
    glass?: boolean;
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
