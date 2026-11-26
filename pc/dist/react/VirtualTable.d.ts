import React, { type CSSProperties } from 'react';
export interface VTableColumn {
    key: string;
    title: string;
    numeric?: boolean;
    sticky?: boolean;
    /** 涨跌着色：返回 up/down 给单元格加 ui-num--* */
    trend?: (row: Record<string, any>) => 'up' | 'down' | undefined;
    /** grid 列宽，默认 1fr */
    width?: string;
}
export interface VirtualTableProps {
    /** 玻璃材质开关：false 时根节点输出 data-glass="off"，由 theme.css 回退为不透明实心面；默认 true 保持既有磨砂观感 */
    glass?: boolean;
    rows: Record<string, any>[];
    columns: VTableColumn[];
    /** 固定行高（px），默认 33 对齐 theme.css */
    rowHeight?: number;
    /** 上下缓冲行，默认 6 */
    buffer?: number;
    ariaLabel?: string;
    className?: string;
    style?: CSSProperties;
}
/**
 * VirtualTable · 虚拟滚动表（数据表单组）
 * - 固定行高 + 仅渲染可视窗口（上下 buffer）；5000 行 DOM 仅 ~22 节点
 * - 表头 sticky 吸顶、首列 sticky 冻结；列宽经内联 grid 驱动
 * - 还原预览 initVirtualTable 窗口化算法（两侧一致）
 */
export declare const VirtualTable: React.ForwardRefExoticComponent<VirtualTableProps & React.RefAttributes<HTMLDivElement>>;
