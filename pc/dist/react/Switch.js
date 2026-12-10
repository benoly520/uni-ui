import { jsx } from "react/jsx-runtime";
import { forwardRef, useState } from "react";
import { cx } from "../utils/cx.js";
const Switch = forwardRef(function Switch2({
  checked,
  defaultChecked = false,
  onChange,
  size = "md",
  disabled = false,
  label,
  className,
  style
}, ref) {
  const isControlled = checked != null;
  const [inner, setInner] = useState(defaultChecked);
  const on = isControlled ? checked : inner;
  const toggle = () => {
    if (disabled) return;
    const next = !on;
    if (!isControlled) setInner(next);
    onChange == null ? void 0 : onChange(next);
  };
  return /* @__PURE__ */ jsx(
    "button",
    {
      ref,
      type: "button",
      role: "switch",
      "aria-checked": on,
      "aria-label": label,
      className: cx("ui-switch", size !== "md" && `ui-size-${size}`, className),
      disabled,
      onClick: toggle,
      style
    }
  );
});
export {
  Switch
};
//# sourceMappingURL=Switch.js.map
