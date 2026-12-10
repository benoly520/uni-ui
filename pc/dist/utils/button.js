const VARIANT_ALIAS = {
  primary: "primary",
  default: "secondary",
  ghost: "ghost",
  outline: "outline",
  danger: "destructive"
};
const VARIANT_INTENT = {
  primary: "brand",
  default: "neutral",
  ghost: "neutral",
  outline: "neutral",
  danger: "danger"
};
const INTENT_APPEARANCE = {
  brand: { solid: "primary", outline: "outline", ghost: "ghost" },
  neutral: { solid: "secondary", outline: "outline", ghost: "ghost" },
  danger: { solid: "destructive", outline: "outline", ghost: "ghost" }
};
function resolveButtonVariant(variant, intent, appearance) {
  if (intent === void 0 && appearance === void 0) {
    return VARIANT_ALIAS[variant] ?? variant ?? "secondary";
  }
  const base = variant ?? "default";
  const resolvedIntent = intent ?? VARIANT_INTENT[base] ?? "neutral";
  const resolvedAppearance = appearance ?? "solid";
  return INTENT_APPEARANCE[resolvedIntent][resolvedAppearance];
}
export {
  resolveButtonVariant
};
//# sourceMappingURL=button.js.map
