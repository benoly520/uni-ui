import React, {
  forwardRef,
  type ButtonHTMLAttributes,
  type CSSProperties,
  type ReactNode,
} from 'react';
import { cx } from '../utils/cx';
import {
  resolveButtonVariant,
  type ButtonVariant,
  type ButtonLegacyVariant,
  type ButtonIntent,
  type ButtonAppearance,
} from '../utils/button';

export type {
  ButtonVariant,
  ButtonLegacyVariant,
  ButtonIntent,
  ButtonAppearance,
} from '../utils/button';
export type ButtonSize = 'lg' | 'md' | 'xs' | 'sm';

export interface ButtonProps
  extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'onClick' | 'type'> {
  /** 单轴变体：primary / secondary / outline / ghost / destructive / subtle */
  variant?: ButtonVariant | ButtonLegacyVariant;
  /** @deprecated 已废弃，仅作旧代码别名，归一到 variant */
  intent?: ButtonIntent;
  /** @deprecated 已废弃，仅作旧代码别名，归一到 variant */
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
 * 单轴 variant（shadcn / Primer 流派）：颜色与强调级别合并为一个枚举。
 * 旧 intent / appearance 与旧 variant 值由 resolveButtonVariant 归一，DOM 只输出一个语义类。
 * loading 设 aria-busy、禁用点击；disabled 原生禁用。
 * 图标节点包入 .ui-icon（见 icon.md）；纯声明式，无独立 init JS。
 */
export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  {
    variant,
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
  const resolvedVariant = resolveButtonVariant(variant, intent, appearance);
  return (
    <button
      ref={ref}
      type={type}
      className={cx(
        'ui-btn',
        `ui-btn--${resolvedVariant}`,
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
