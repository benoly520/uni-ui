export type SkeletonShape = 'text' | 'circle' | 'rect';
export interface SkeletonProps {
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
