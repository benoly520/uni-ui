interface StepItem {
    title: unknown;
    desc?: unknown;
}
type __VLS_Props = {
    steps: StepItem[];
    current?: number;
    defaultCurrent?: number;
    clickable?: boolean;
};
declare const _default: import("vue").DefineComponent<__VLS_Props, {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {} & {
    change: (index: number) => any;
}, string, import("vue").PublicProps, Readonly<__VLS_Props> & Readonly<{
    onChange?: ((index: number) => any) | undefined;
}>, {
    current: number;
    defaultCurrent: number;
    clickable: boolean;
}, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>;
export default _default;
