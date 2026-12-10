import { jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
import { cx } from "../utils/cx.js";
const Input = forwardRef(function Input2({
  value,
  defaultValue,
  onChange,
  size = "md",
  disabled = false,
  error = false,
  placeholder,
  type = "text",
  name,
  id,
  maxLength,
  prefix,
  suffix,
  className,
  style,
  "aria-label": ariaLabel,
  ...rest
}, ref) {
  const isControlled = value != null;
  const handleChange = (e) => {
    onChange == null ? void 0 : onChange(e.target.value, e);
  };
  const inputEl = /* @__PURE__ */ jsx(
    "input",
    {
      ref,
      className: cx("ui-input", size !== "md" && `ui-size-${size}`, error && "ui-input--error", className),
      type,
      value: isControlled ? value : void 0,
      defaultValue: isControlled ? void 0 : defaultValue,
      placeholder,
      name,
      id,
      maxLength,
      disabled,
      "aria-invalid": error || void 0,
      "aria-label": ariaLabel,
      onChange: handleChange,
      style,
      ...rest
    }
  );
  if (!prefix && !suffix) return inputEl;
  return /* @__PURE__ */ jsxs("span", { className: "ui-input-wrap", children: [
    prefix != null && /* @__PURE__ */ jsx("span", { className: "ui-icon", "aria-hidden": "true", children: prefix }),
    inputEl,
    suffix != null && /* @__PURE__ */ jsx("span", { className: "ui-icon", "aria-hidden": "true", children: suffix })
  ] });
});
export {
  Input
};
//# sourceMappingURL=Input.js.map
