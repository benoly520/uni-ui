import React, { type CSSProperties, type ReactNode } from 'react';
export type TagType = 'brand' | 'up' | 'down' | 'default';
export interface TagProps {
    /** 玻璃材质开关：false 时根节点输出 data-glass="off"，由 theme.css 回退为不透明实心面；默认 true 保持既有磨砂观感 */
    glass?: boolean;
    /** 语义类型（default 无修饰类） */
    type?: TagType;
    /** 可关闭：渲染关闭按钮并发出 onClose */
    closable?: boolean;
    /** 自定义色（覆盖 type）：同时写 color + border-color */
    color?: string;
    /** 图标插槽（24×24 + currentColor），置于文本前 */
    icon?: ReactNode;
    /** 关闭按钮点击 */
    onClose?: () => void;
    className?: string;
    style?: CSSProperties;
    children?: ReactNode;
}
/**
 * Tag · 标签（反馈组）
 * - type: brand/up/down/default；closable 渲染 ui-tag-close 按钮
 * - color 内联覆盖 type 着色（双向）；icon 包入 .ui-icon
 * - 不携带样式，全部走 theme.css（关闭钮内联 var(--ui-*)）
 */
export declare const Tag: React.ForwardRefExoticComponent<TagProps & React.RefAttributes<HTMLSpanElement>>;
