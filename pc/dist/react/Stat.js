import { jsxs, jsx } from "react/jsx-runtime";
import { forwardRef } from "react";
import { cx } from "../utils/cx.js";
const trendClass = (t) => t == null ? void 0 : `ui-num--${t}`;
const Stat = forwardRef(function Stat2({ label, value, prefix, suffix, delta, trend, className, style }, ref) {
  return /* @__PURE__ */ jsxs("div", { ref, className: cx("ui-stat", className), style, children: [
    label != null && /* @__PURE__ */ jsx("span", { className: "label", children: label }),
    value != null && /* @__PURE__ */ jsxs(
      "span",
      {
        className: cx("value", "ui-num", trendClass(trend)),
        "data-num": trend,
        children: [
          prefix,
          value,
          suffix
        ]
      }
    ),
    delta != null && /* @__PURE__ */ jsx("span", { className: cx("delta", trendClass(trend)), "data-num": trend, children: delta })
  ] });
});
export {
  Stat
};
//# sourceMappingURL=Stat.js.map
