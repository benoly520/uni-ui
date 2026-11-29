export interface PaginationProps {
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
