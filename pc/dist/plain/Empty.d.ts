import type { Renderable } from './_shared';
export interface EmptyProps {
    /** 玻璃材质开关：false 时根节点输出 data-glass="off"，由 theme.css 回退为不透明实心面；默认 true 保持既有磨砂观感 */
    glass?: boolean;
    description?: Renderable;
    /** 图标插槽（24×24 + currentColor）；默认内置 table 图标，可覆盖 */
    icon?: Renderable;
    /** lazy subtree：运行时是 thunk，显式调用 props.children() */
    children?: any;
    className?: string;
    style?: string | Record<string, string>;
    id?: string;
}
/**
 * Empty · 空态（展示）
 * 默认图标为内置内联 SVG（等价 lucide table，零图标库运行时）；可传 description / icon / 操作区 children。
 */
export declare function Empty(props: EmptyProps): JSX.Element;
