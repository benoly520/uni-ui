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
    rows: Record<string, any>[];
    columns: VTableColumn[];
    /** 固定行高（px），默认 33 对齐 theme.css */
    rowHeight?: number;
    /** 上下缓冲行，默认 6 */
    buffer?: number;
    ariaLabel?: string;
    className?: string;
    style?: string | Record<string, string>;
    id?: string;
}
/**
 * VirtualTable · 虚拟滚动表（数据表单组）
 * 固定行高 + 仅渲染可视窗口（上下 buffer）；窗口外不创建 DOM。
 * 表头 sticky 吸顶、首列 sticky 冻结；列宽经内联 grid 驱动。
 * resize 监听在 ref 清理里回收，消除旧实现长期挂监听的泄漏。
 */
export declare function VirtualTable(props: VirtualTableProps): JSX.Element;
