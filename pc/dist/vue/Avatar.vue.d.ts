type AvatarTone = 'brand' | 'danger' | 'success' | 'warning' | 'info';
type AvatarSize = 'xs' | 'sm' | 'md' | 'lg' | number;
type __VLS_Props = {
    /** 图片头像（优先）；存在时忽略 text / icon */
    src?: string;
    /** 图片替代文本（无障碍） */
    alt?: string;
    /** 文字头像（首字母/文字） */
    text?: string;
    /** 图标头像节点（24×24 + currentColor） */
    icon?: unknown;
    /** 尺寸：预设档或自定义像素 */
    size?: AvatarSize;
    /** 文字/图标头像底色（token 驱动） */
    tone?: AvatarTone;
    ariaLabel?: string;
};
declare const _default: import("vue").DefineComponent<__VLS_Props, {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {}, string, import("vue").PublicProps, Readonly<__VLS_Props> & Readonly<{}>, {
    size: AvatarSize;
    tone: AvatarTone;
}, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>;
export default _default;
