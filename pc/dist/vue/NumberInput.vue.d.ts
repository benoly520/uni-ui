type __VLS_Props = {
    /** 玻璃材质开关：false 时根节点输出 data-glass="off"，由 theme.css 回退为不透明实心面；默认 true 保持既有磨砂观感 */
    glass?: boolean;
    min?: number;
    max?: number;
    step?: number;
    precision?: number;
    prefix?: string;
    suffix?: string;
    value?: number | null;
    defaultValue?: number;
    ariaLabel?: string;
};
declare const _default: import("vue").DefineComponent<__VLS_Props, {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {} & {
    change: (value: number) => any;
}, string, import("vue").PublicProps, Readonly<__VLS_Props> & Readonly<{
    onChange?: ((value: number) => any) | undefined;
}>, {
    glass: boolean;
    max: number;
    step: number;
    value: number | null;
    defaultValue: number;
    prefix: string;
    suffix: string;
    min: number;
    precision: number;
}, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>;
export default _default;
