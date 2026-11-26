import React, { type ButtonHTMLAttributes, type CSSProperties, type ReactNode } from 'react';
export type ButtonVariant = 'primary' | 'default' | 'ghost' | 'outline' | 'danger';
export type ButtonSize = 'lg' | 'md' | 'xs' | 'sm';
export interface ButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'onClick' | 'type'> {
    /** 玻璃材质开关：false 时根节点输出 data-glass="off"，由 theme.css 回退为不透明实心面；默认 true 保持既有磨砂观感 */
    glass?: boolean;
    /** 语义变体（颜色语义） */
    variant?: ButtonVariant;
    /** 尺寸 Scale（全局修饰，md 默认无类） */
    size?: ButtonSize;
    /** 胶囊形状，与语义正交，可叠加任意变体 */
    pill?: boolean;
    /** 文字透明 + spinner，pointer-events:none，aria-busy */
    loading?: boolean;
    /** 表单语义：button / submit / reset */
    type?: 'button' | 'submit' | 'reset';
    /** 图标插槽：任意 24×24 + currentColor 节点，置于文本前 */
    icon?: ReactNode;
    onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
    className?: string;
    style?: CSSProperties;
    children?: ReactNode;
}
/**
 * Button · 毛玻璃按钮（基础输入组）
 * - 变体 primary/default/ghost/outline/danger；形状 pill；尺寸 ui-size-*
 * - loading 设 aria-busy、禁用点击；disabled 原生禁用
 * - 图标节点包入 .ui-icon（见 icon.md）；纯声明式，无独立 init JS
 */
export declare const Button: React.ForwardRefExoticComponent<ButtonProps & React.RefAttributes<HTMLButtonElement>>;
