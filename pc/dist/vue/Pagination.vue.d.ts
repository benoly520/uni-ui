type __VLS_Props = {
    /** 玻璃材质开关：false 时根节点输出 data-glass="off"，由 theme.css 回退为不透明实心面；默认 true 保持既有磨砂观感 */
    glass?: boolean;
    /** 总条目数 */
    total: number;
    /** 每页条目数 */
    pageSize?: number;
    /** 受控当前页（1-based） */
    page?: number;
    /** 非受控初始页 */
    defaultPage?: number;
    /** 当前页两侧保留页码数 */
    siblingCount?: number;
    /** 无障碍标签 */
    ariaLabel?: string;
};
declare const _default: import("vue").DefineComponent<__VLS_Props, {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {} & {
    change: (page: number) => any;
}, string, import("vue").PublicProps, Readonly<__VLS_Props> & Readonly<{
    onChange?: ((page: number) => any) | undefined;
}>, {
    glass: boolean;
    ariaLabel: string;
    pageSize: number;
    defaultPage: number;
    siblingCount: number;
}, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>;
export default _default;
