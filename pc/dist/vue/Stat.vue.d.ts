type StatTrend = 'up' | 'down' | 'muted';
type __VLS_Props = {
    /** 玻璃材质开关：false 时根节点输出 data-glass="off"，由 theme.css 回退为不透明实心面；默认 true 保持既有磨砂观感 */
    glass?: boolean;
    /** 指标名（如「上证指数」） */
    label?: string;
    /** 主值，强制 tabular-nums 等宽数字 */
    value?: string | number;
    /** 前缀（如 ¥） */
    prefix?: string;
    /** 后缀（如 亿） */
    suffix?: string;
    /** 涨跌文案（如 +1.24% / 较昨日 —） */
    delta?: string;
    /** 涨跌着色：走 --ui-color-up/down；muted 灰色 */
    trend?: StatTrend;
};
declare const _default: import("vue").DefineComponent<__VLS_Props, {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {}, string, import("vue").PublicProps, Readonly<__VLS_Props> & Readonly<{}>, {
    glass: boolean;
}, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>;
export default _default;
