import { jsxs, jsx } from "react/jsx-runtime";
import { forwardRef, useState } from "react";
import { cx } from "../utils/cx.js";
import { IconCheck } from "./icons.js";
const Steps = forwardRef(function Steps2({
  steps,
  current,
  defaultCurrent = 0,
  clickable = true,
  onChange,
  className,
  style
}, ref) {
  const isControlled = current != null;
  const [inner, setInner] = useState(defaultCurrent);
  const cur = isControlled ? current : inner;
  const go = (i) => {
    if (!clickable) return;
    if (!isControlled) setInner(i);
    onChange == null ? void 0 : onChange(i);
  };
  const nodes = [];
  steps.forEach((s, i) => {
    const isDone = i < cur;
    const isCurrent = i === cur;
    nodes.push(
      /* @__PURE__ */ jsxs(
        "div",
        {
          className: cx(
            "ui-step",
            isDone && "is-done",
            isCurrent && "is-current",
            clickable && "is-clickable"
          ),
          "data-step": i,
          onClick: clickable ? () => go(i) : void 0,
          children: [
            /* @__PURE__ */ jsx("span", { className: "ui-step-dot", children: isDone ? /* @__PURE__ */ jsx(IconCheck, { strokeWidth: 3 }) : i + 1 }),
            /* @__PURE__ */ jsxs("span", { className: "ui-step-text", children: [
              /* @__PURE__ */ jsx("span", { className: "ui-step-title", children: s.title }),
              s.desc != null && /* @__PURE__ */ jsx("span", { className: "ui-step-desc", children: s.desc })
            ] })
          ]
        },
        `step-${i}`
      )
    );
    if (i < steps.length - 1) {
      nodes.push(/* @__PURE__ */ jsx("span", { className: "ui-step-line" }, `line-${i}`));
    }
  });
  return /* @__PURE__ */ jsx("div", { className: cx("ui-steps", className), style, ref, children: nodes });
});
export {
  Steps
};
//# sourceMappingURL=Steps.js.map
