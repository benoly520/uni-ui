import { jsxs, jsx } from "react/jsx-runtime";
import { forwardRef, useState } from "react";
import { cx } from "../utils/cx.js";
function getPages(current, totalPages, sibling) {
  const totalNumbers = sibling * 2 + 5;
  if (totalPages <= totalNumbers) {
    return Array.from({ length: totalPages }, (_, i) => i + 1);
  }
  const left = Math.max(2, current - sibling);
  const right = Math.min(totalPages - 1, current + sibling);
  const showLeft = left > 2;
  const showRight = right < totalPages - 1;
  const pages = [1];
  if (showLeft) pages.push("ellipsis");
  for (let i = left; i <= right; i++) pages.push(i);
  if (showRight) pages.push("ellipsis");
  pages.push(totalPages);
  return pages;
}
const Pagination = forwardRef(function Pagination2({
  total,
  pageSize = 10,
  page,
  defaultPage = 1,
  onChange,
  siblingCount = 1,
  ariaLabel = "分页",
  className,
  style
}, ref) {
  const isControlled = page != null;
  const [inner, setInner] = useState(defaultPage);
  const current = isControlled ? page : inner;
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  const safeCurrent = Math.min(Math.max(1, current), totalPages);
  const go = (p) => {
    if (p < 1 || p > totalPages || p === safeCurrent) return;
    if (!isControlled) setInner(p);
    onChange == null ? void 0 : onChange(p);
  };
  const items = getPages(safeCurrent, totalPages, siblingCount);
  return /* @__PURE__ */ jsxs(
    "nav",
    {
      ref,
      className: cx("ui-pagination", className),
      style,
      role: "navigation",
      "aria-label": ariaLabel,
      children: [
        /* @__PURE__ */ jsx(
          "button",
          {
            "aria-label": "上一页",
            "data-prev": true,
            type: "button",
            disabled: safeCurrent <= 1,
            onClick: () => go(safeCurrent - 1),
            children: "‹"
          }
        ),
        items.map(
          (it, i) => it === "ellipsis" ? /* @__PURE__ */ jsx(
            "button",
            {
              className: "ui-pagination--ellipsis",
              type: "button",
              disabled: true,
              "aria-label": "更多页",
              children: "…"
            },
            `e-${i}`
          ) : /* @__PURE__ */ jsx(
            "button",
            {
              type: "button",
              className: cx(it === safeCurrent && "is-active"),
              "aria-current": it === safeCurrent ? "page" : void 0,
              onClick: () => go(it),
              children: it
            },
            it
          )
        ),
        /* @__PURE__ */ jsx(
          "button",
          {
            "aria-label": "下一页",
            "data-next": true,
            type: "button",
            disabled: safeCurrent >= totalPages,
            onClick: () => go(safeCurrent + 1),
            children: "›"
          }
        )
      ]
    }
  );
});
export {
  Pagination
};
//# sourceMappingURL=Pagination.js.map
