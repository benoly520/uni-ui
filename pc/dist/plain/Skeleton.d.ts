export type SkeletonShape = 'text' | 'circle' | 'rect';
export interface SkeletonProps {
    /** 玻璃材质开关：false 时根节点输出 data-glass="off"，由 theme.css 回退为不透明实心面；默认 true 保持既有磨砂观感 */
    glass?: boolean;
    shape?: SkeletonShape;
    width?: string | number;
    height?: string | number;
    active?: boolean;
    className?: string;
    style?: string | Record<string, string>;
    id?: string;
}
/**
 * Skeleton · 骨架（展示）
 * 形状 text/circle/rect；尺寸数字转 px；active 控制微光动画（data-active 标记）。
 */
export declare function Skeleton(props: SkeletonProps): JSX.Element;
