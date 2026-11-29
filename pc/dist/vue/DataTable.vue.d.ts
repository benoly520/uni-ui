interface DataTableColumn {
    key: string;
    title: string;
    numeric?: boolean;
    sortable?: boolean;
    sticky?: boolean;
    render?: (row: Record<string, any>, rowIndex: number) => any;
}
interface DataTableProps {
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
    compact: boolean;
    selectable: boolean;
    rowKey: string;
    defaultSortDir: "asc" | "desc";
}, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>;
export default _default;
