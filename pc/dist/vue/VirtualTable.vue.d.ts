interface VTableColumn {
    key: string;
    title: string;
    numeric?: boolean;
    sticky?: boolean;
    trend?: (row: Record<string, any>) => 'up' | 'down' | undefined;
    width?: string;
}
interface VirtualTableProps {
    rows: Record<string, any>[];
    columns: VTableColumn[];
    rowHeight?: number;
    buffer?: number;
    ariaLabel?: string;
}
declare const _default: import("vue").DefineComponent<VirtualTableProps, {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {}, string, import("vue").PublicProps, Readonly<VirtualTableProps> & Readonly<{}>, {
    rowHeight: number;
    buffer: number;
}, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>;
export default _default;
