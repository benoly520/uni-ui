import React, { type CSSProperties, type ReactNode } from 'react';
export interface EmptyProps {
    /** 玻璃材质开关：false 时根节点输出 data-glass="off"，由 theme.css 回退为不透明实心面；默认 true 保持既有磨砂观感 */
    glass?: boolean;
    /** 空状态描述文案 */
    description?: ReactNode;
    /** 图标插槽（24×24 + currentColor）；默认内置 table 图标，可覆盖 */
    icon?: ReactNode;
    /** 操作插槽（按钮等），置于描述下 */
    children?: ReactNode;
    className?: string;
    style?: CSSProperties;
}
/**
 * Empty · 空状态（反馈组）
 * - 根 ui-empty；固定结构：.ico.ui-icon（默认内置 table 图标）+ .ui-label（描述）+ 操作插槽
 * - 不携带样式，全部走 theme.css
 */
export declare const Empty: React.ForwardRefExoticComponent<EmptyProps & React.RefAttributes<HTMLDivElement>>;
