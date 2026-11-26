export interface PaginationProps {
    /** 玻璃材质开关：false 时根节点输出 data-glass="off"，由 theme.css 回退为不透明实心面；默认 true 保持既有磨砂观感 */
    glass?: boolean;
    total: number;
    pageSize?: number;
    page?: number;
    defaultPage?: number;
    onChange?: (page: number) => void;
    siblingCount?: number;
    'aria-label'?: string;
    className?: string;
    style?: string | Record<string, string>;
    id?: string;
}
/**
 * Pagination · 分页（导航）
 * 受控 / 非受控；超出时显示省略号（1 … left..right … total）。
 */
export declare function Pagination(props: PaginationProps): JSX.Element;
