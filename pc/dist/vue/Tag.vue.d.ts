type TagType = 'brand' | 'up' | 'down' | 'default';
type __VLS_Props = {
    /** 玻璃材质开关：false 时根节点输出 data-glass="off"，由 theme.css 回退为不透明实心面；默认 true 保持既有磨砂观感 */
    glass?: boolean;
    /** 语义类型（default 无修饰类） */
    type?: TagType;
    /** 可关闭：渲染关闭按钮并发出 close */
    closable?: boolean;
    /** 自定义色（覆盖 type）：同时写 color + border-color */
    color?: string;
    /** 图标插槽（24×24 + currentColor），置于文本前 */
    icon?: unknown;
};
declare var __VLS_5: {};
type __VLS_Slots = {} & {
    default?: (props: typeof __VLS_5) => any;
};
declare const __VLS_component: import("vue").DefineComponent<__VLS_Props, {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {} & {
    close: () => any;
}, string, import("vue").PublicProps, Readonly<__VLS_Props> & Readonly<{
    onClose?: (() => any) | undefined;
}>, {
    glass: boolean;
    type: TagType;
    icon: undefined;
    color: string;
    closable: boolean;
}, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>;
declare const _default: __VLS_WithSlots<typeof __VLS_component, __VLS_Slots>;
export default _default;
type __VLS_WithSlots<T, S> = T & {
    new (): {
        $slots: S;
    };
};
