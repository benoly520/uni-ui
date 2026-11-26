import React, { type CSSProperties, type ReactNode } from 'react';
export type AvatarTone = 'brand' | 'danger' | 'success' | 'warning' | 'info';
export type AvatarSize = 'xs' | 'sm' | 'md' | 'lg' | number;
export interface AvatarProps {
    /** 玻璃材质开关：false 时根节点输出 data-glass="off"，由 theme.css 回退为不透明实心面；默认 true 保持既有磨砂观感 */
    glass?: boolean;
    /** 图片头像（优先）；存在时忽略 text / icon */
    src?: string;
    /** 图片替代文本（无障碍） */
    alt?: string;
    /** 文字头像（首字母/文字） */
    text?: string;
    /** 图标头像节点（24×24 + currentColor） */
    icon?: ReactNode;
    /** 尺寸：预设档或自定义像素 */
    size?: AvatarSize;
    /** 文字/图标头像底色（token 驱动） */
    tone?: AvatarTone;
    className?: string;
    style?: CSSProperties;
    'aria-label'?: string;
}
/**
 * Avatar · 头像（基础输入组）
 * - 三种源：图片(src) > 图标(icon) > 文字(text)
 * - 尺寸经内联 style 写 width/height/font-size（预览实证），不派生尺寸 class
 * - 不携带样式，全部走 theme.css
 */
export declare const Avatar: React.ForwardRefExoticComponent<AvatarProps & React.RefAttributes<HTMLSpanElement>>;
