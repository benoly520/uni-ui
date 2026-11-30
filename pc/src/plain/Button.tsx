import { cx } from './_shared';
import type { Renderable } from './_shared';

export type ButtonVariant = 'primary' | 'default' | 'ghost' | 'outline' | 'danger';
export type ButtonIntent = 'brand' | 'neutral' | 'danger';
export type ButtonAppearance = 'solid' | 'outline' | 'ghost';
export type ButtonSize = 'lg' | 'md' | 'sm' | 'xs';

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

export interface ButtonProps {
  /** 旧语义变体；新代码建议改用 intent + appearance */
  variant?: ButtonVariant;
  /** 操作意图：品牌 / 中性 / 危险（语义色，不随品牌换肤改变含义） */
  intent?: ButtonIntent;
  /** 强调级别：实心 / 描边 / 幽灵（与 intent 正交） */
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
 * 新语义 intent（brand/neutral/danger）× appearance（solid/outline/ghost）；
 * 兼容旧 variant primary/default/ghost/outline/danger，类名与旧视觉保持不变。
 * danger 意图未显式指定 appearance 时默认 outline；确认弹窗中请显式 solid。
 * pill 全圆角；loading 置 aria-busy 且禁用点击。
 *
 * 约定：props 一律直接读 props.x；带默认值的拆成 thunk（PLAIN_E1105/1112 友好）。
 */
export function Button(props: ButtonProps) {
  const variant = () => props.variant ?? 'default';
  const legacy = () => props.intent === undefined && props.appearance === undefined;
  const resolvedIntent = () => props.intent ?? VARIANT_INTENT[variant()];
  const resolvedAppearance = () => {
    if (props.appearance !== undefined) return props.appearance;
    if (props.intent !== undefined) return defaultAppearance(resolvedIntent());
    return VARIANT_APPEARANCE[variant()];
  };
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
        legacy() ? 'ui-btn--' + variant() : 'ui-btn--intent-' + resolvedIntent(),
        !legacy() && 'ui-btn--appearance-' + resolvedAppearance(),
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
