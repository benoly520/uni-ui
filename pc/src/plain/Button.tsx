import { cx } from './_shared';
import type { Renderable } from './_shared';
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
export type ButtonSize = 'lg' | 'md' | 'sm' | 'xs';

export interface ButtonProps {
  /** 单轴变体：primary / secondary / outline / ghost / destructive / subtle */
  variant?: ButtonVariant | ButtonLegacyVariant;
  /** @deprecated 已废弃，仅作旧代码别名，归一到 variant */
  intent?: ButtonIntent;
  /** @deprecated 已废弃，仅作旧代码别名，归一到 variant */
  appearance?: ButtonAppearance;
  size?: ButtonSize;
  pill?: boolean;
  loading?: boolean;
  type?: 'button' | 'submit' | 'reset';
  icon?: Renderable;
  disabled?: boolean;
  onClick?: (e: MouseEvent) => void;
  className?: string;
  style?: string | Record<string, string>;
  id?: string;
  /** lazy subtree：运行时是 thunk，显式调用 props.children() */
  children?: any;
}

/**
 * 单轴 variant（shadcn / Primer 流派）：颜色与强调级别合并为一个枚举。
 * 旧 intent / appearance 与旧 variant 值由 resolveButtonVariant 归一，DOM 只输出一个语义类。
 * pill 全圆角；loading 置 aria-busy 且禁用点击。
 *
 * 约定：props 一律直接读 props.x；带默认值的拆成 thunk（PLAIN_E1105/1112 友好）。
 */
export function Button(props: ButtonProps) {
  const resolvedVariant = () =>
    resolveButtonVariant(props.variant, props.intent, props.appearance);
  const size = () => props.size ?? 'md';
  const pill = () => props.pill ?? false;
  const loading = () => props.loading ?? false;
  const type = () => props.type ?? 'button';
  const isDisabled = () => (props.disabled ?? false) || loading();
  return (
    <button
      id={props.id}
      class={cx(
        'ui-btn',
        'ui-btn--' + resolvedVariant(),
        size() !== 'md' && 'ui-size-' + size(),
        pill() && 'ui-btn--pill',
        loading() && 'ui-btn--loading',
        props.className,
      )}
      type={type()}
      disabled={isDisabled()}
      aria-busy={loading() || undefined}
      style={props.style}
      onClick={(e: MouseEvent) => {
        if (!isDisabled()) props.onClick?.(e);
      }}
    >
      {props.icon != null && <span class="ui-icon">{props.icon}</span>}
      {props.children?.()}
    </button>
  );
}
