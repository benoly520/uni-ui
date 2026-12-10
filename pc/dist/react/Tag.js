import { jsxs, jsx } from "react/jsx-runtime";
import { forwardRef } from "react";
import { cx } from "../utils/cx.js";
const CLOSE_STYLE = {
  border: "none",
  background: "transparent",
  color: "currentColor",
  cursor: "pointer",
  display: "inline-flex",
  alignItems: "center",
  padding: 0,
  marginLeft: "2px",
  fontSize: "inherit",
  lineHeight: 1
};
const Tag = forwardRef(function Tag2({ type = "default", closable = false, color, icon, onClose, className, style, children }, ref) {
  const customStyle = color ? { color, borderColor: color } : void 0;
  return /* @__PURE__ */ jsxs(
    "span",
    {
      ref,
      className: cx(
        "ui-tag",
        type !== "default" && `ui-tag--${type}`,
        closable && "ui-tag--closable",
        className
      ),
      style: { ...customStyle, ...style },
      children: [
        icon != null && /* @__PURE__ */ jsx("span", { className: "ui-icon", children: icon }),
        children,
        closable && /* @__PURE__ */ jsx("button", { type: "button", className: "ui-tag-close", "aria-label": "关闭", style: CLOSE_STYLE, onClick: onClose, children: /* @__PURE__ */ jsx("span", { "aria-hidden": "true", children: "×" }) })
      ]
    }
  );
});
export {
  Tag
};
//# sourceMappingURL=Tag.js.map
