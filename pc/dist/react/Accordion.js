import { jsx, jsxs } from "react/jsx-runtime";
import { forwardRef, useState, useMemo, useCallback, useRef, useLayoutEffect } from "react";
import { cx } from "../utils/cx.js";
import { IconCaret } from "./icons.js";
const AccordionItemView = ({
  item,
  open,
  onToggle
}) => {
  const panelRef = useRef(null);
  useLayoutEffect(() => {
    const p = panelRef.current;
    if (!p) return;
    p.style.maxHeight = open ? `${p.scrollHeight}px` : "0px";
  }, [open, item.content]);
  return /* @__PURE__ */ jsxs("div", { className: cx("ui-accordion-item", open && "is-open"), children: [
    /* @__PURE__ */ jsxs(
      "button",
      {
        type: "button",
        className: "ui-accordion-header",
        "aria-expanded": open,
        onClick: onToggle,
        children: [
          /* @__PURE__ */ jsx("span", { children: item.title }),
          item.badge != null && /* @__PURE__ */ jsx("span", { className: "ui-accordion-badge", children: item.badge }),
          /* @__PURE__ */ jsx("span", { className: "ui-accordion-caret ui-icon", children: /* @__PURE__ */ jsx(IconCaret, { strokeWidth: 2.4 }) })
        ]
      }
    ),
    /* @__PURE__ */ jsx("div", { className: "ui-accordion-panel", ref: panelRef, children: /* @__PURE__ */ jsx("div", { className: "ui-accordion-panel-inner", children: item.content }) })
  ] });
};
const Accordion = forwardRef(
  function Accordion2({ items, activeKeys, defaultActiveKeys, onChange, className, style }, ref) {
    const isControlled = activeKeys != null;
    const [inner, setInner] = useState(defaultActiveKeys ?? []);
    const keys = isControlled ? activeKeys : inner;
    const set = useMemo(() => new Set(keys), [keys]);
    const toggle = useCallback(
      (key) => {
        const next = set.has(key) ? keys.filter((k) => k !== key) : [...keys, key];
        if (!isControlled) setInner(next);
        onChange == null ? void 0 : onChange(next);
      },
      [set, keys, isControlled, onChange]
    );
    return /* @__PURE__ */ jsx("div", { className: cx("ui-accordion", className), style, ref, children: items.map((item) => /* @__PURE__ */ jsx(
      AccordionItemView,
      {
        item,
        open: set.has(item.key),
        onToggle: () => toggle(item.key)
      },
      item.key
    )) });
  }
);
export {
  Accordion
};
//# sourceMappingURL=Accordion.js.map
