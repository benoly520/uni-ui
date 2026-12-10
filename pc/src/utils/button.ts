/** 单轴变体：颜色与强调级别合并为一个枚举，参照 shadcn / Primer。 */
export type ButtonVariant =
  | 'primary'
  | 'secondary'
  | 'outline'
  | 'ghost'
  | 'destructive'
  | 'subtle';

/** 旧变体：仅作兼容别名，归一到单一 variant。 */
export type ButtonLegacyVariant = 'primary' | 'default' | 'ghost' | 'outline' | 'danger';

/** 已废弃的意图轴，仅作旧代码别名。 */
export type ButtonIntent = 'brand' | 'neutral' | 'danger';

/** 已废弃的外观轴，仅作旧代码别名。 */
export type ButtonAppearance = 'solid' | 'outline' | 'ghost';

/** 旧 variant → 新 variant 别名表。 */
const VARIANT_ALIAS: Record<ButtonLegacyVariant, ButtonVariant> = {
  primary: 'primary',
  default: 'secondary',
  ghost: 'ghost',
  outline: 'outline',
  danger: 'destructive',
};

/** 旧 variant → 意图，供只传 appearance 时推导 intent。 */
const VARIANT_INTENT: Record<ButtonLegacyVariant, ButtonIntent> = {
  primary: 'brand',
  default: 'neutral',
  ghost: 'neutral',
  outline: 'neutral',
  danger: 'danger',
};

/** 旧 intent × appearance → 新 variant 映射表。 */
const INTENT_APPEARANCE: Record<ButtonIntent, Record<ButtonAppearance, ButtonVariant>> = {
  brand: { solid: 'primary', outline: 'outline', ghost: 'ghost' },
  neutral: { solid: 'secondary', outline: 'outline', ghost: 'ghost' },
  danger: { solid: 'destructive', outline: 'outline', ghost: 'ghost' },
};

/**
 * 把新旧 API 统一归一为单个 variant。
 * @param variant 单轴变体或旧变体别名
 * @param intent 已废弃的意图别名
 * @param appearance 已废弃的外观别名
 */
export function resolveButtonVariant(
  variant?: ButtonVariant | ButtonLegacyVariant,
  intent?: ButtonIntent,
  appearance?: ButtonAppearance,
): ButtonVariant {
  if (intent === undefined && appearance === undefined) {
    return VARIANT_ALIAS[variant as ButtonLegacyVariant] ?? (variant as ButtonVariant) ?? 'secondary';
  }
  const base = variant ?? 'default';
  const resolvedIntent = intent ?? VARIANT_INTENT[base as ButtonLegacyVariant] ?? 'neutral';
  const resolvedAppearance = appearance ?? 'solid';
  return INTENT_APPEARANCE[resolvedIntent][resolvedAppearance];
}
