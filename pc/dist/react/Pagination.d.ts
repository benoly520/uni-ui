import React, { type CSSProperties } from 'react';
export interface PaginationProps {
    /** 总条目数 */
    total: number;
    /** 每页条目数 */
    pageSize?: number;
    /** 受控当前页（1-based） */
    page?: number;
    /** 非受控初始页 */
    defaultPage?: number;
    /** 翻页回调 */
    onChange?: (page: number) => void;
    /** 当前页两侧保留页码数 */
    siblingCount?: number;
    /** 无障碍标签 */
    ariaLabel?: string;
    className?: string;
    style?: CSSProperties;
}
/**
 * Pagination · 翻页（浮层导航组）
 * - 当前页 `is-active`+`aria-current`；上/下页 `data-prev/next`+`aria-label`；页码省略 `…`
 * - 受控/非受控双模式；不携带样式，全部走 theme.css
 */
export declare const Pagination: React.ForwardRefExoticComponent<PaginationProps & React.RefAttributes<HTMLElement>>;
