export type BadgeTone = 'brand' | 'danger' | 'success' | 'warning' | 'info';
export interface BadgeProps {
    tone?: BadgeTone;
    dot?: boolean;
    count?: number;
    max?: number;
    showZero?: boolean;
    /** lazy subtree：运行时是 thunk，显式调用 props.children() */
    children?: any;
    className?: string;
    style?: string | Record<string, string>;
    id?: string;
}
/**
 * Badge · 徽标（基础）
 * count 超过 max 截断为 `max+`；dot 渲染状态圆点；count 为 0 且非 showZero 渲染空片段。
 */
export declare function Badge(props: BadgeProps): JSX.Element;
