type SliderFormat = 'pct' | 'num' | ((v: number) => string);
type __VLS_Props = {
    min?: number;
    max?: number;
    step?: number;
    /** 受控值：[低值, 高值] */
    value?: [number, number];
    defaultValue?: [number, number];
    format?: SliderFormat;
    minLabel?: string;
    maxLabel?: string;
};
declare const _default: import("vue").DefineComponent<__VLS_Props, {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {} & {
    change: (value: [number, number]) => any;
}, string, import("vue").PublicProps, Readonly<__VLS_Props> & Readonly<{
    onChange?: ((value: [number, number]) => any) | undefined;
}>, {
    max: number;
    step: number;
    min: number;
    format: SliderFormat;
    minLabel: string;
    maxLabel: string;
}, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>;
export default _default;
