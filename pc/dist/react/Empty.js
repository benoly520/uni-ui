import { jsxs, jsx } from "react/jsx-runtime";
import { forwardRef } from "react";
import { cx } from "../utils/cx.js";
import { IconTable } from "./icons.js";
const Empty = forwardRef(function Empty2({ description, icon, children, className, style }, ref) {
  return /* @__PURE__ */ jsxs("div", { ref, className: cx("ui-empty", className), style, children: [
    /* @__PURE__ */ jsx("span", { className: "ico ui-icon", children: icon ?? /* @__PURE__ */ jsx(IconTable, {}) }),
    description != null && /* @__PURE__ */ jsx("span", { className: "ui-label", children: description }),
    children
  ] });
});
export {
  Empty
};
//# sourceMappingURL=Empty.js.map
