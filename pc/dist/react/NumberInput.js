import { jsxs, jsx } from "react/jsx-runtime";
import { forwardRef, useState } from "react";
import { cx } from "../utils/cx.js";
const toNum = (v, d) => v == null ? d : v;
const NumberInput = forwardRef(
  function NumberInput2({
    min = -Infinity,
    max = Infinity,
    step = 1,
    precision = 0,
    prefix,
    suffix,
    value,
    defaultValue = 0,
    onChange,
    "aria-label": ariaLabel,
    className,
    style
  }, ref) {
    const isControlled = value != null;
    const [inner, setInner] = useState(defaultValue);
    const [draft, setDraft] = useState(null);
    const v = toNum(isControlled ? value : inner, 0);
    const clamp = (n) => Math.min(max, Math.max(min, n));
    const group = (n) => n.toLocaleString("en-US", {
      minimumFractionDigits: precision,
      maximumFractionDigits: precision
    });
    const show = (n) => `${prefix ? prefix : ""}${group(n)}${suffix ? suffix : ""}`;
    const parse = (raw) => {
      const re = new RegExp(
        `${prefix ? prefix.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "\\s*" : ""}`
      );
      const s = raw.replace(re, "").replace(new RegExp(`\\s*${suffix ? suffix.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") : ""}`), "").replace(/[, ]/g, "");
      const n = parseFloat(s);
      return isNaN(n) ? 0 : n;
    };
    const commit = (n) => {
      const c = clamp(n);
      if (!isControlled) setInner(c);
      onChange == null ? void 0 : onChange(c);
    };
    const onInput = (e) => {
      setDraft(e.target.value);
    };
    const onBlur = () => {
      const n = clamp(parse(draft ?? show(v)));
      setDraft(null);
      commit(n);
    };
    const onKeyDown = (e) => {
      if (e.key === "Enter") e.target.blur();
    };
    const stepBy = (dir) => {
      setDraft(null);
      commit(clamp(v + dir * step));
    };
    const display = draft ?? show(v);
    return /* @__PURE__ */ jsxs(
      "div",
      {
        ref,
        className: cx("ui-number", className),
        style,
        "data-min": min !== -Infinity ? min : void 0,
        "data-max": max !== Infinity ? max : void 0,
        "data-step": step,
        "data-precision": precision,
        "data-prefix": prefix,
        "data-suffix": suffix,
        children: [
          prefix != null && /* @__PURE__ */ jsx("span", { className: "ui-number-prefix", children: prefix }),
          /* @__PURE__ */ jsx(
            "button",
            {
              type: "button",
              className: "ui-number-step",
              "data-step": "down",
              "aria-label": "减少",
              onClick: () => stepBy(-1),
              children: "−"
            }
          ),
          /* @__PURE__ */ jsx(
            "input",
            {
              className: "ui-number-input",
              inputMode: "decimal",
              "aria-label": ariaLabel,
              value: display,
              onChange: onInput,
              onBlur,
              onKeyDown
            }
          ),
          /* @__PURE__ */ jsx(
            "button",
            {
              type: "button",
              className: "ui-number-step",
              "data-step": "up",
              "aria-label": "增加",
              onClick: () => stepBy(1),
              children: "+"
            }
          ),
          suffix != null && /* @__PURE__ */ jsx("span", { className: "ui-number-suffix", children: suffix })
        ]
      }
    );
  }
);
export {
  NumberInput
};
//# sourceMappingURL=NumberInput.js.map
