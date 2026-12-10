import { jsxs, jsx } from "react/jsx-runtime";
import { forwardRef } from "react";
import { cx } from "../utils/cx.js";
import { resolveButtonVariant } from "../utils/button.js";
const Button = forwardRef(function Button2({
  variant,
  intent,
  appearance,
  size = "md",
  pill = false,
  loading = false,
  disabled = false,
  type = "button",
  icon,
  onClick,
  className,
  style,
  children,
  ...rest
}, ref) {
  const isDisabled = disabled || loading;
  const resolvedVariant = resolveButtonVariant(variant, intent, appearance);
  return /* @__PURE__ */ jsxs(
    "button",
    {
      ref,
      type,
      className: cx(
        "ui-btn",
        `ui-btn--${resolvedVariant}`,
        size !== "md" && `ui-size-${size}`,
        pill && "ui-btn--pill",
        loading && "ui-btn--loading",
        className
      ),
      disabled: isDisabled,
      "aria-busy": loading || void 0,
      onClick: isDisabled ? void 0 : onClick,
      style,
      ...rest,
      children: [
        icon != null && /* @__PURE__ */ jsx("span", { className: "ui-icon", children: icon }),
        children
      ]
    }
  );
});
export {
  Button
};
//# sourceMappingURL=Button.js.map
