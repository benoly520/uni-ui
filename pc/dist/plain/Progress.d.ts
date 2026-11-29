export interface ProgressProps {
    value?: number;
    max?: number;
    indeterminate?: boolean;
    className?: string;
    style?: string | Record<string, string>;
    id?: string;
}
/**
 * Progress · 进度条（展示）
 * 确定值按 value/max 计算百分比宽度；indeterminate 为不确定态（无具体进度）。
 */
export declare function Progress(props: ProgressProps): JSX.Element;
