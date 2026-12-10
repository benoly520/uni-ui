import { jsxs, jsx } from "react/jsx-runtime";
import { forwardRef } from "react";
import { cx } from "../utils/cx.js";
const Toast = forwardRef(function Toast2({ show = false, content, icon, children, className, style }, ref) {
  return /* @__PURE__ */ jsxs(
    "div",
    {
      ref,
      className: cx("ui-toast", "ui-glass", show && "show", className),
      role: "status",
      "aria-live": "polite",
      style,
      children: [
        icon != null && /* @__PURE__ */ jsx("span", { className: "ui-icon", children: icon }),
        children ?? content
      ]
    }
  );
});
export {
  Toast
};
//# sourceMappingURL=Toast.js.map
