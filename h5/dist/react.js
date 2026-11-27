import { jsxs, jsx } from "react/jsx-runtime";
import { forwardRef } from "react";
import { c as cx } from "./cx-DjYnfFVy.js";
const Button = forwardRef(function Button2({
  variant = "primary",
  size = "medium",
  block = false,
  round = false,
  loading = false,
  disabled = false,
  type = "button",
  icon,
  onClick,
  className,
  children,
  ...rest
}, ref) {
  const isDisabled = disabled || loading;
  return /* @__PURE__ */ jsxs(
    "button",
    {
      ref,
      type,
      className: cx(
        "h5-btn",
        `h5-btn--${variant}`,
        size !== "medium" && `h5-btn--${size}`,
        block && "h5-btn--block",
        round && "h5-btn--round",
        loading && "h5-btn--loading",
        className
      ),
      disabled: isDisabled,
      "aria-busy": loading || void 0,
      onClick: isDisabled ? void 0 : onClick,
      ...rest,
      children: [
        loading ? /* @__PURE__ */ jsx("span", { className: "h5-btn__spinner", "aria-hidden": "true" }) : icon != null && /* @__PURE__ */ jsx("span", { className: "h5-btn__icon", children: icon }),
        children
      ]
    }
  );
});
export {
  Button
};
//# sourceMappingURL=react.js.map
