import React, {
  forwardRef,
  type ButtonHTMLAttributes,
  type CSSProperties,
  type ReactNode,
} from 'react';
import { cx } from '../utils/cx';

export type ButtonVariant = 'primary' | 'default' | 'ghost' | 'outline' | 'danger';
export type ButtonIntent = 'brand' | 'neutral' | 'danger';
export type ButtonAppearance = 'solid' | 'outline' | 'ghost';
export type ButtonSize = 'lg' | 'md' | 'xs' | 'sm';

/** 旧 variant → 意图映射，仅供兼容分支使用 */
const VARIANT_INTENT: Record<ButtonVariant, ButtonIntent> = {
  primary: 'brand',
  default: 'neutral',
  ghost: 'neutral',
  outline: 'neutral',
  danger: 'danger',
};

/** 旧 variant → 外观映射，仅供兼容分支使用 */
const VARIANT_APPEARANCE: Record<ButtonVariant, ButtonAppearance> = {
  primary: 'solid',
  default: 'solid',
  ghost: 'ghost',
  outline: 'outline',
  danger: 'solid',
};

/** 新语义下未显式指定 appearance 时的默认外观：danger 默认描边，避免与红色品牌主按钮混淆 */
function defaultAppearance(intent: ButtonIntent): ButtonAppearance {
  return intent === 'danger' ? 'outline' : 'solid';
}

export interface ButtonProps
  extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'onClick' | 'type'> {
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
export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  {
    variant = 'default',
    intent,
    appearance,
    size = 'md',
    pill = false,
    loading = false,
    disabled = false,
    type = 'button',
    icon,
    onClick,
    className,
    style,
    children,
    ...rest
  },
  ref,
) {
  const isDisabled = disabled || loading;
  // 未传新属性时保持旧 variant 的单类输出，确保既有使用方与 DOM 契约不变
  const legacy = intent === undefined && appearance === undefined;
  const resolvedIntent = intent ?? VARIANT_INTENT[variant];
  const resolvedAppearance = appearance
    ?? (intent !== undefined ? defaultAppearance(resolvedIntent) : VARIANT_APPEARANCE[variant]);
  return (
    <button
      ref={ref}
      type={type}
      className={cx(
        'ui-btn',
        legacy ? `ui-btn--${variant}` : `ui-btn--intent-${resolvedIntent}`,
        !legacy && `ui-btn--appearance-${resolvedAppearance}`,
        size !== 'md' && `ui-size-${size}`,
        pill && 'ui-btn--pill',
        loading && 'ui-btn--loading',
        className,
      )}
      disabled={isDisabled}
      aria-busy={loading || undefined}
      onClick={isDisabled ? undefined : onClick}
      style={style}
      {...rest}
    >
      {icon != null && <span className="ui-icon">{icon}</span>}
      {children}
    </button>
  );
});
