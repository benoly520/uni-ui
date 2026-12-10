import { jsxs, jsx } from "react/jsx-runtime";
import { forwardRef } from "react";
import { cx } from "../utils/cx.js";
const Message = forwardRef(function Message2({ show = false, type = "info", content, children, className, style }, ref) {
  return /* @__PURE__ */ jsxs(
    "div",
    {
      ref,
      className: cx("ui-message", `ui-message--${type}`, show && "show", className),
      role: "status",
      "aria-live": "polite",
      style,
      children: [
        /* @__PURE__ */ jsx("span", { className: "dot" }),
        /* @__PURE__ */ jsx("span", { className: "msg-text", children: children ?? content })
      ]
    }
  );
});
export {
  Message
};
//# sourceMappingURL=Message.js.map
