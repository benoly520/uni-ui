/** 单轴变体：颜色与强调级别合并为一个枚举，参照 shadcn / Primer。 */
export type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'destructive' | 'subtle';
/** 旧变体：仅作兼容别名，归一到单一 variant。 */
export type ButtonLegacyVariant = 'primary' | 'default' | 'ghost' | 'outline' | 'danger';
/** 已废弃的意图轴，仅作旧代码别名。 */
export type ButtonIntent = 'brand' | 'neutral' | 'danger';
/** 已废弃的外观轴，仅作旧代码别名。 */
export type ButtonAppearance = 'solid' | 'outline' | 'ghost';
/**
 * 把新旧 API 统一归一为单个 variant。
 * @param variant 单轴变体或旧变体别名
 * @param intent 已废弃的意图别名
 * @param appearance 已废弃的外观别名
 */
export declare function resolveButtonVariant(variant?: ButtonVariant | ButtonLegacyVariant, intent?: ButtonIntent, appearance?: ButtonAppearance): ButtonVariant;
