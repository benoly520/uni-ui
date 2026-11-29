import { type CSSProperties } from 'vue';
type __VLS_Props = {
    /** 当前进度（受控） */
    value?: number;
    /** 满值 */
    max?: number;
    /** 不确定态：无具体进度 */
    indeterminate?: boolean;
    /** 内联样式 */
    style?: CSSProperties;
};
declare const _default: import("vue").DefineComponent<__VLS_Props, {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {}, string, import("vue").PublicProps, Readonly<__VLS_Props> & Readonly<{}>, {
    max: number;
    value: number;
    indeterminate: boolean;
}, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>;
export default _default;
