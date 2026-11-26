import type { Renderable } from './_shared';
export type TagType = 'brand' | 'up' | 'down' | 'default';
export interface TagProps {
    /** 玻璃材质开关：false 时根节点输出 data-glass="off"，由 theme.css 回退为不透明实心面；默认 true 保持既有磨砂观感 */
    glass?: boolean;
    type?: TagType;
    closable?: boolean;
    color?: string;
    icon?: Renderable;
    onClose?: () => void;
    className?: string;
    style?: string | Record<string, string>;
    id?: string;
    /** lazy subtree：运行时是 thunk，显式调用 props.children() */
    children?: any;
}
/**
 * Tag · 标签（基础）
 * 语义类型 brand/up/down/default；closable 渲染关闭按钮；color 覆盖 type 配色。
 */
export declare function Tag(props: TagProps): JSX.Element;
