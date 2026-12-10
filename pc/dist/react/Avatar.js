import { jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
import { cx } from "../utils/cx.js";
const SIZE_PX = {
  xs: 24,
  sm: 28,
  md: 32,
  lg: 40
};
function pxOf(size) {
  if (typeof size === "number") return size;
  return SIZE_PX[size] ?? 32;
}
const Avatar = forwardRef(function Avatar2({
  src,
  alt,
  text,
  icon,
  size = "md",
  tone = "brand",
  className,
  style,
  "aria-label": ariaLabel
}, ref) {
  const px = pxOf(size);
  const fs = Math.round(px * 0.4);
  const rootStyle = {
    width: `${px}px`,
    height: `${px}px`,
    fontSize: `${fs}px`,
    background: `var(--ui-color-${tone})`,
    ...style
  };
  if (src) {
    return /* @__PURE__ */ jsx("span", { ref, className: cx("ui-avatar", className), style: rootStyle, "aria-label": ariaLabel, children: /* @__PURE__ */ jsx(
      "img",
      {
        className: "ui-avatar-img",
        src,
        alt: alt ?? "",
        style: { width: "100%", height: "100%", borderRadius: "50%", objectFit: "cover" }
      }
    ) });
  }
  return /* @__PURE__ */ jsxs("span", { ref, className: cx("ui-avatar", className), style: rootStyle, "aria-label": ariaLabel, children: [
    icon != null && /* @__PURE__ */ jsx("span", { className: "ui-icon", children: icon }),
    text
  ] });
});
export {
  Avatar
};
//# sourceMappingURL=Avatar.js.map
