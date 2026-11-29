import { type VNode } from 'vue';
declare const _default: __VLS_WithSlots<import("vue").DefineComponent<{
    /** 玻璃材质开关：false 时根节点输出 data-glass="off"，由 theme.css 回退为不透明实心面；默认 true 保持既有磨砂观感 */
    glass?: boolean;
    /** 气泡内容（与 React / Plain 端同名的 prop；亦可使用 content 插槽） */
    content?: unknown;
    /** surface=跟随主题表面 + 毛玻璃（默认）；invert=反转色（macOS 浮层惯例） */
    variant?: "invert" | "surface";
    /** 气泡方位（仅 top 已有 CSS，其余见交付报告） */
    placement?: "bottom" | "left" | "right" | "top";
    /** 受控显示 */
    open?: boolean;
    /** 非受控初始显示 */
    defaultOpen?: boolean;
    /** 显示延迟（ms） */
    delay?: number;
    /** 禁用提示 */
    disabled?: boolean;
    /** 气泡 id（默认自动生成，用于 aria-describedby） */
    id?: string;
}, {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {} & {
    "open-change": (open: boolean) => any;
}, string, import("vue").PublicProps, Readonly<{
    /** 玻璃材质开关：false 时根节点输出 data-glass="off"，由 theme.css 回退为不透明实心面；默认 true 保持既有磨砂观感 */
    glass?: boolean;
    /** 气泡内容（与 React / Plain 端同名的 prop；亦可使用 content 插槽） */
    content?: unknown;
    /** surface=跟随主题表面 + 毛玻璃（默认）；invert=反转色（macOS 浮层惯例） */
    variant?: "invert" | "surface";
    /** 气泡方位（仅 top 已有 CSS，其余见交付报告） */
    placement?: "bottom" | "left" | "right" | "top";
    /** 受控显示 */
    open?: boolean;
    /** 非受控初始显示 */
    defaultOpen?: boolean;
    /** 显示延迟（ms） */
    delay?: number;
    /** 禁用提示 */
    disabled?: boolean;
    /** 气泡 id（默认自动生成，用于 aria-describedby） */
    id?: string;
}> & Readonly<{
    "onOpen-change"?: ((open: boolean) => any) | undefined;
}>, {
    open: boolean;
    glass: boolean;
    disabled: boolean;
    variant: "invert" | "surface";
    defaultOpen: boolean;
    placement: "bottom" | "left" | "right" | "top";
    delay: number;
}, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>, {
    default?: () => VNode[];
    content?: () => VNode[];
}>;
export default _default;
type __VLS_WithSlots<T, S> = T & {
    new (): {
        $slots: S;
    };
};
