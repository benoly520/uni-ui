export type BadgeTone = 'brand' | 'danger' | 'success' | 'warning' | 'info';
export interface BadgeProps {
    /** 玻璃材质开关：false 时根节点输出 data-glass="off"，由 theme.css 回退为不透明实心面；默认 true 保持既有磨砂观感 */
    glass?: boolean;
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
