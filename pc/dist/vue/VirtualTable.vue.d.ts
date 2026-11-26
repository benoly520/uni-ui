interface VTableColumn {
    key: string;
    title: string;
    numeric?: boolean;
    sticky?: boolean;
    trend?: (row: Record<string, any>) => 'up' | 'down' | undefined;
    width?: string;
}
interface VirtualTableProps {
    /** 玻璃材质开关：false 时根节点输出 data-glass="off"，由 theme.css 回退为不透明实心面；默认 true 保持既有磨砂观感 */
    glass?: boolean;
    rows: Record<string, any>[];
    columns: VTableColumn[];
    rowHeight?: number;
    buffer?: number;
    ariaLabel?: string;
}
declare const _default: import("vue").DefineComponent<VirtualTableProps, {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {}, string, import("vue").PublicProps, Readonly<VirtualTableProps> & Readonly<{}>, {
    glass: boolean;
    rowHeight: number;
    buffer: number;
}, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>;
export default _default;
