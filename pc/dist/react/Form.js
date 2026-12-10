import { jsx, Fragment, jsxs } from "react/jsx-runtime";
import { forwardRef, useState, useCallback } from "react";
import { cx } from "../utils/cx.js";
function validateField(field, value) {
  const v = (value ?? "").trim();
  for (const rule of field.rules ?? []) {
    if (rule.required && !v) return rule.message ?? "必填";
    if (rule.pattern && !rule.pattern.test(v))
      return rule.message ?? "格式不正确";
    if (rule.min != null && field.type === "number" && !(Number(v) > rule.min))
      return rule.message ?? `需大于 ${rule.min}`;
  }
  return "";
}
const Form = forwardRef(function Form2({
  fields,
  grid = true,
  submitText = "提交",
  onSubmit,
  idPrefix,
  className,
  style
}, ref) {
  const [values, setValues] = useState(
    () => Object.fromEntries(fields.map((f) => [f.name, f.defaultValue ?? ""]))
  );
  const [errors, setErrors] = useState({});
  const fid = (name) => idPrefix ? `${idPrefix}-${name}` : name;
  const handleSubmit = useCallback(
    (e) => {
      e.preventDefault();
      const nextErrors = {};
      for (const f of fields) {
        const msg = validateField(f, values[f.name] ?? "");
        if (msg) nextErrors[f.name] = msg;
      }
      setErrors(nextErrors);
      if (Object.keys(nextErrors).length === 0) onSubmit == null ? void 0 : onSubmit(values);
    },
    [fields, values, onSubmit]
  );
  const rows = /* @__PURE__ */ jsx(Fragment, { children: fields.map((f) => /* @__PURE__ */ jsxs(
    "div",
    {
      className: cx("ui-form-row", errors[f.name] && "ui-form-item--error"),
      children: [
        /* @__PURE__ */ jsxs("label", { className: "ui-label", children: [
          f.label,
          /* @__PURE__ */ jsx(
            "input",
            {
              className: cx("ui-input", errors[f.name] && "ui-input--error"),
              id: fid(f.name),
              name: f.name,
              type: f.type ?? "text",
              placeholder: f.placeholder,
              value: values[f.name] ?? "",
              onChange: (e) => setValues((prev) => ({ ...prev, [f.name]: e.target.value }))
            }
          )
        ] }),
        /* @__PURE__ */ jsx("div", { className: "ui-form-error", "data-for": f.name, children: errors[f.name] })
      ]
    },
    f.name
  )) });
  return /* @__PURE__ */ jsxs(
    "form",
    {
      ref,
      className: cx("ui-form", className),
      style,
      noValidate: true,
      onSubmit: handleSubmit,
      children: [
        grid ? /* @__PURE__ */ jsx("div", { className: "ui-form-grid", children: rows }) : rows,
        /* @__PURE__ */ jsx("div", { className: "row", children: /* @__PURE__ */ jsx("button", { type: "submit", className: "ui-btn ui-btn--primary", children: submitText }) })
      ]
    }
  );
});
export {
  Form
};
//# sourceMappingURL=Form.js.map
