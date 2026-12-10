import { jsx } from "react/jsx-runtime";
import { forwardRef } from "react";
import { cx } from "../utils/cx.js";
const Progress = forwardRef(function Progress2({ value = 0, max = 100, indeterminate = false, className, style }, ref) {
  const pct = indeterminate ? 0 : Math.min(100, Math.max(0, value / (max || 1) * 100));
  return /* @__PURE__ */ jsx(
    "div",
    {
      ref,
      className: cx("ui-progress", indeterminate && "ui-progress--indeterminate", className),
      role: "progressbar",
      "aria-valuemin": 0,
      "aria-valuemax": max,
      ...indeterminate ? {} : { "aria-valuenow": value },
      style,
      children: /* @__PURE__ */ jsx("span", { style: { width: indeterminate ? void 0 : `${pct}%` } })
    }
  );
});
export {
  Progress
};
//# sourceMappingURL=Progress.js.map
