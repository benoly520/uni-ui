interface SegmentedOption {
    /** 选项显示文案（文本或节点） */
    label: unknown;
    /** 选项值（受控/非受控标识） */
    value: string | number;
    /** 单选项禁用 */
    disabled?: boolean;
}
type SegmentedSize = 'lg' | 'md' | 'xs' | 'sm';
type __VLS_Props = {
    /** 玻璃材质开关：false 时根节点输出 data-glass="off"，由 theme.css 回退为不透明实心面；默认 true 保持既有磨砂观感 */
    glass?: boolean;
    /** 选项列表 */
    options: SegmentedOption[];
    /** 受控选中值 */
    value?: string | number;
    /** 非受控初始值（缺省取首项 value） */
    defaultValue?: string | number;
    /** 尺寸 Scale（全局修饰，md 默认无类） */
    size?: SegmentedSize;
    /** 整组禁用 */
    disabled?: boolean;
    ariaLabel?: string;
};
declare const _default: import("vue").DefineComponent<__VLS_Props, {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {} & {
    change: (value: string | number) => any;
}, string, import("vue").PublicProps, Readonly<__VLS_Props> & Readonly<{
    onChange?: ((value: string | number) => any) | undefined;
}>, {
    glass: boolean;
    size: SegmentedSize;
    disabled: boolean;
}, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>;
export default _default;
