import { type CSSProperties } from 'vue';
type SkeletonShape = 'text' | 'circle' | 'rect';
type __VLS_Props = {
    /** 玻璃材质开关：false 时根节点输出 data-glass="off"，由 theme.css 回退为不透明实心面；默认 true 保持既有磨砂观感 */
    glass?: boolean;
    /** 占位形状 */
    shape?: SkeletonShape;
    /** 宽度（数字转 px） */
    width?: string | number;
    /** 高度（数字转 px）；text 默认 14px */
    height?: string | number;
    /** 是否显示微光动画 */
    active?: boolean;
    /** 内联样式 */
    style?: CSSProperties;
};
declare const _default: import("vue").DefineComponent<__VLS_Props, {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {}, string, import("vue").PublicProps, Readonly<__VLS_Props> & Readonly<{}>, {
    glass: boolean;
    active: boolean;
    shape: SkeletonShape;
}, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>;
export default _default;
