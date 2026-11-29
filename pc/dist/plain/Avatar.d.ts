import type { Renderable } from './_shared';
export type AvatarTone = 'brand' | 'danger' | 'success' | 'warning' | 'info';
export type AvatarSize = 'xs' | 'sm' | 'md' | 'lg' | number;
export interface AvatarProps {
    src?: string;
    alt?: string;
    text?: string;
    icon?: Renderable;
    size?: AvatarSize;
    tone?: AvatarTone;
    className?: string;
    style?: string | Record<string, string>;
    'aria-label'?: string;
    id?: string;
}
/**
 * Avatar · 头像（基础）
 * 来源优先级 src > icon > text；尺寸 xs/sm/md/lg 或数字像素，文字字号按比例缩放。
 */
export declare function Avatar(props: AvatarProps): JSX.Element;
