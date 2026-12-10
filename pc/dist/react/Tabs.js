import { jsxs, Fragment, jsx } from "react/jsx-runtime";
import { forwardRef, useState, useRef, useCallback, useLayoutEffect, useEffect } from "react";
import { cx } from "../utils/cx.js";
const Tabs = forwardRef(function Tabs2({
  items,
  value,
  defaultValue,
  onChange,
  ariaLabel = "标签页",
  className,
  style
}, ref) {
  const isControlled = value != null;
  const [inner, setInner] = useState(
    () => {
      var _a;
      return defaultValue ?? ((_a = items[0]) == null ? void 0 : _a.key) ?? "";
    }
  );
  const selected = isControlled ? value : inner;
  const wrapRef = useRef(null);
  const scrollRef = useRef(null);
  const select = useCallback(
    (key) => {
      if (!isControlled) setInner(key);
      onChange == null ? void 0 : onChange(key);
    },
    [isControlled, onChange]
  );
  const updateArrows = useCallback(() => {
    const scroller = scrollRef.current;
    const wrap = wrapRef.current;
    if (!scroller || !wrap) return;
    const max = scroller.scrollWidth - scroller.clientWidth;
    const x = scroller.scrollLeft;
    const left = wrap.querySelector(".ui-tabs-arrow--left");
    const right = wrap.querySelector(".ui-tabs-arrow--right");
    left == null ? void 0 : left.classList.toggle("is-visible", x > 1);
    right == null ? void 0 : right.classList.toggle("is-visible", x < max - 1);
  }, []);
  useLayoutEffect(() => {
    updateArrows();
    const scroller = scrollRef.current;
    if (!scroller) return;
    const onScroll = () => updateArrows();
    scroller.addEventListener("scroll", onScroll, { passive: true });
    const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(updateArrows) : null;
    ro == null ? void 0 : ro.observe(scroller);
    window.addEventListener("resize", updateArrows);
    return () => {
      scroller.removeEventListener("scroll", onScroll);
      ro == null ? void 0 : ro.disconnect();
      window.removeEventListener("resize", updateArrows);
    };
  }, [updateArrows, items.length]);
  useEffect(() => {
    var _a, _b;
    const tab = (_a = scrollRef.current) == null ? void 0 : _a.querySelector(`#tab-${CSS.escape(selected)}`);
    (_b = tab == null ? void 0 : tab.scrollIntoView) == null ? void 0 : _b.call(tab, { inline: "nearest", block: "nearest", behavior: "smooth" });
  }, [selected]);
  const onKeyDown = (e) => {
    var _a;
    const tabs = items;
    const i = tabs.findIndex((t) => t.key === selected);
    if (i < 0) return;
    let n = -1;
    if (e.key === "ArrowRight" || e.key === "ArrowDown") n = (i + 1) % tabs.length;
    else if (e.key === "ArrowLeft" || e.key === "ArrowUp") n = (i - 1 + tabs.length) % tabs.length;
    else if (e.key === "Home") n = 0;
    else if (e.key === "End") n = tabs.length - 1;
    else return;
    e.preventDefault();
    const key = tabs[n].key;
    select(key);
    const el = (_a = scrollRef.current) == null ? void 0 : _a.querySelector(`#tab-${CSS.escape(key)}`);
    el == null ? void 0 : el.focus();
  };
  const scrollByStep = (dir) => {
    const scroller = scrollRef.current;
    if (!scroller) return;
    const step = Math.max(80, scroller.clientWidth * 0.8);
    scroller.scrollBy({ left: dir * step, behavior: "smooth" });
  };
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsxs(
      "div",
      {
        className: cx("ui-tabs-wrap", className),
        style,
        ref: (node) => {
          wrapRef.current = node;
          if (typeof ref === "function") ref(node);
          else if (ref) ref.current = node;
        },
        children: [
          /* @__PURE__ */ jsx(
            "button",
            {
              className: "ui-tabs-arrow ui-tabs-arrow--left",
              "aria-label": "向左滚动标签",
              type: "button",
              onClick: () => scrollByStep(-1)
            }
          ),
          /* @__PURE__ */ jsx("div", { className: "ui-tabs-scroll", ref: scrollRef, children: /* @__PURE__ */ jsx("div", { className: "ui-tabs", role: "tablist", "aria-label": ariaLabel, onKeyDown, children: items.map((it) => {
            const active = it.key === selected;
            return /* @__PURE__ */ jsx(
              "button",
              {
                role: "tab",
                id: `tab-${it.key}`,
                "aria-selected": active,
                "aria-controls": `panel-${it.key}`,
                tabIndex: active ? 0 : -1,
                onClick: () => select(it.key),
                children: it.label
              },
              it.key
            );
          }) }) }),
          /* @__PURE__ */ jsx(
            "button",
            {
              className: "ui-tabs-arrow ui-tabs-arrow--right",
              "aria-label": "向右滚动标签",
              type: "button",
              onClick: () => scrollByStep(1)
            }
          )
        ]
      }
    ),
    items.map((it) => {
      const active = it.key === selected;
      return /* @__PURE__ */ jsx(
        "div",
        {
          className: "ui-tabpanel",
          id: `panel-${it.key}`,
          role: "tabpanel",
          "aria-labelledby": `tab-${it.key}`,
          hidden: !active,
          children: it.content
        },
        it.key
      );
    })
  ] });
});
export {
  Tabs
};
//# sourceMappingURL=Tabs.js.map
