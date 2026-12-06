import React, { type ButtonHTMLAttributes, type CSSProperties, type ReactNode } from 'react';
export type ButtonVariant = 'primary' | 'default' | 'ghost' | 'outline' | 'danger';
export type ButtonIntent = 'brand' | 'neutral' | 'danger';
export type ButtonAppearance = 'solid' | 'outline' | 'ghost';
export type ButtonSize = 'lg' | 'md' | 'xs' | 'sm';
export interface ButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'onClick' | 'type'> {
    /** 旧语义变体；新代码建议改用 intent + appearance */
    variant?: ButtonVariant;
    /** 操作意图：品牌 / 中性 / 危险（语义色，不随品牌换肤改变含义） */
    intent?: ButtonIntent;
    /** 强调级别：实心 / 描边 / 幽灵（与 intent 正交） */
    appearance?: ButtonAppearance;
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
 * - 新语义：intent（brand/neutral/danger）× appearance（solid/outline/ghost）
 * - 兼容语义：variant primary/default/ghost/outline/danger，类名与旧视觉保持不变
 * - danger 意图未显式指定 appearance 时默认 outline；确认弹窗中请显式 solid
 * - loading 设 aria-busy、禁用点击；disabled 原生禁用
 * - 图标节点包入 .ui-icon（见 icon.md）；纯声明式，无独立 init JS
 */
export declare const Button: React.ForwardRefExoticComponent<ButtonProps & React.RefAttributes<HTMLButtonElement>>;
