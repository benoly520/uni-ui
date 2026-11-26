import React, { type CSSProperties, type ReactNode } from 'react';
export interface DataTableColumn {
    /** 单元格取值键 row[key] */
    key: string;
    /** 表头文案 */
    title: string;
    /** data-num + .ui-num 右对齐等宽 */
    numeric?: boolean;
    /** 加 .ui-th--sortable，启用排序 */
    sortable?: boolean;
    /** 加 .sticky-col 冻结首列 */
    sticky?: boolean;
    /** 自定义单元格（覆盖 row[key]） */
    render?: (row: Record<string, any>, rowIndex: number) => ReactNode;
}
export interface DataTableProps {
    /** 玻璃材质开关：false 时根节点输出 data-glass="off"，由 theme.css 回退为不透明实心面；默认 true 保持既有磨砂观感 */
    glass?: boolean;
    columns: DataTableColumn[];
    data: Record<string, any>[];
    /** 紧凑密度（投研默认） */
    compact?: boolean;
    /** 行多选 + 表头全选 */
    selectable?: boolean;
    /** 行标识键 */
    rowKey?: string;
    /** 受控排序列 key */
    sortKey?: string;
    /** 受控排序方向 */
    sortDir?: 'asc' | 'desc';
    defaultSortKey?: string;
    defaultSortDir?: 'asc' | 'desc';
    /** 受控选中行 key */
    selectedKeys?: string[];
    onSort?: (key: string, dir: 'asc' | 'desc') => void;
    onSelect?: (keys: string[]) => void;
    className?: string;
    style?: CSSProperties;
}
/**
 * DataTable · 数据表（数据表单组）
 * - 紧凑 / 列排序(.ui-th--sortable，.col-check 守卫) / 涨跌着色 / 可选行多选冻结首列
 * - 受控/非受控排序与选择；排序与选中不改原 data
 * - 还原预览 initTableSort 算法（asc = !isSorted || dir==='desc'）
 */
export declare const DataTable: React.ForwardRefExoticComponent<DataTableProps & React.RefAttributes<HTMLDivElement>>;
