import type { Renderable } from './_shared';
export type TagType = 'brand' | 'up' | 'down' | 'default';
export interface TagProps {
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
