interface DataTableColumn {
    key: string;
    title: string;
    numeric?: boolean;
    sortable?: boolean;
    sticky?: boolean;
    render?: (row: Record<string, any>, rowIndex: number) => any;
}
interface DataTableProps {
    /** 玻璃材质开关：false 时根节点输出 data-glass="off"，由 theme.css 回退为不透明实心面；默认 true 保持既有磨砂观感 */
    glass?: boolean;
    columns: DataTableColumn[];
    data: Record<string, any>[];
    compact?: boolean;
    selectable?: boolean;
    rowKey?: string;
    sortKey?: string;
    sortDir?: 'asc' | 'desc';
    defaultSortKey?: string;
    defaultSortDir?: 'asc' | 'desc';
    selectedKeys?: string[];
}
declare const _default: import("vue").DefineComponent<DataTableProps, {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {} & {
    sort: (key: string, dir: "asc" | "desc") => any;
    select: (keys: string[]) => any;
}, string, import("vue").PublicProps, Readonly<DataTableProps> & Readonly<{
    onSort?: ((key: string, dir: "asc" | "desc") => any) | undefined;
    onSelect?: ((keys: string[]) => any) | undefined;
}>, {
    glass: boolean;
    compact: boolean;
    selectable: boolean;
    rowKey: string;
    defaultSortDir: "asc" | "desc";
}, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>;
export default _default;
