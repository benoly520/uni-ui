import { jsxs, jsx } from "react/jsx-runtime";
import { forwardRef } from "react";
import { cx } from "../utils/cx.js";
const Badge = forwardRef(function Badge2({
  tone = "brand",
  dot = false,
  count,
  max = 99,
  showZero = false,
  children,
  className,
  style
}, ref) {
  if (count != null && count === 0 && !showZero) return null;
  const toneStyle = {
    background: `var(--ui-color-${tone}-soft, var(--ui-color-brand-soft))`,
    color: `var(--ui-color-${tone}, var(--ui-color-brand))`
  };
  const content = count != null ? count > max ? `${max}+` : `${count}` : children;
  return /* @__PURE__ */ jsxs(
    "span",
    {
      ref,
      className: cx("ui-badge", className),
      style: { ...toneStyle, ...style },
      children: [
        dot && /* @__PURE__ */ jsx(
          "span",
          {
            className: "ui-badge-dot",
            style: {
              width: "8px",
              height: "8px",
              borderRadius: "50%",
              background: "currentColor",
              flex: "none"
            }
          }
        ),
        content
      ]
    }
  );
});
export {
  Badge
};
//# sourceMappingURL=Badge.js.map
