import { jsx } from "react/jsx-runtime";
import { forwardRef } from "react";
import { cx } from "../utils/cx.js";
const Breadcrumb = forwardRef(
  function Breadcrumb2({ items, separator = "/", "aria-label": ariaLabel = "路径导航", className, style }, ref) {
    const nodes = [];
    items.forEach((it, i) => {
      const isLast = i === items.length - 1;
      if (isLast) {
        nodes.push(
          /* @__PURE__ */ jsx("span", { className: "current", "aria-current": "page", children: it.label }, `c-${i}`)
        );
      } else {
        nodes.push(
          /* @__PURE__ */ jsx("a", { href: it.href, children: it.label }, `a-${i}`)
        );
        nodes.push(
          /* @__PURE__ */ jsx("span", { className: "sep", children: separator }, `s-${i}`)
        );
      }
    });
    return /* @__PURE__ */ jsx("nav", { className: cx("ui-breadcrumb", className), style, "aria-label": ariaLabel, ref, children: nodes });
  }
);
export {
  Breadcrumb
};
//# sourceMappingURL=Breadcrumb.js.map
