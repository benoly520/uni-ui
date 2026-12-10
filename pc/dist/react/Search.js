import { jsxs, jsx } from "react/jsx-runtime";
import { forwardRef, useState, useRef, useCallback, useMemo, useEffect } from "react";
import { cx } from "../utils/cx.js";
import { IconSearch } from "./icons.js";
const Search = forwardRef(function Search2({
  options = [],
  value,
  defaultValue,
  placeholder = "搜索…",
  onChange,
  onSelect,
  className,
  style
}, ref) {
  const isControlled = value != null;
  const [inner, setInner] = useState(defaultValue ?? "");
  const curVal = isControlled ? value : inner;
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);
  const rootRef = useRef(null);
  const setRef = useCallback(
    (el) => {
      rootRef.current = el;
      if (typeof ref === "function") ref(el);
      else if (ref) ref.current = el;
    },
    [ref]
  );
  const visible = useMemo(() => {
    const q = curVal.trim().toLowerCase();
    if (!q) return options;
    return options.filter(
      (o) => o.label.toLowerCase().includes(q) || (o.code ?? "").toLowerCase().includes(q)
    );
  }, [options, curVal]);
  useEffect(() => {
    if (!open) return;
    const onDocClick = (e) => {
      if (rootRef.current && !rootRef.current.contains(e.target)) {
        setOpen(false);
        setActive(-1);
      }
    };
    document.addEventListener("click", onDocClick);
    return () => document.removeEventListener("click", onDocClick);
  }, [open]);
  const commitValue = useCallback(
    (next) => {
      if (!isControlled) setInner(next);
      onChange == null ? void 0 : onChange(next);
    },
    [isControlled, onChange]
  );
  const selectOption = useCallback(
    (opt) => {
      commitValue(opt.label);
      onSelect == null ? void 0 : onSelect(opt);
      setOpen(false);
      setActive(-1);
    },
    [commitValue, onSelect]
  );
  const onKeyDown = (e) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((a) => Math.min(a + 1, visible.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((a) => Math.max(a - 1, 0));
    } else if (e.key === "Enter") {
      if (visible[active]) {
        e.preventDefault();
        selectOption(visible[active]);
      }
    } else if (e.key === "Escape") {
      setOpen(false);
      setActive(-1);
    }
  };
  return /* @__PURE__ */ jsxs(
    "div",
    {
      ref: setRef,
      className: cx("ui-search", open && "open", className),
      style,
      children: [
        /* @__PURE__ */ jsx("span", { className: "ico ui-icon", children: /* @__PURE__ */ jsx(IconSearch, {}) }),
        /* @__PURE__ */ jsx(
          "input",
          {
            className: "ui-search-input",
            placeholder,
            "aria-label": "全局搜索",
            value: curVal,
            onFocus: () => setOpen(true),
            onChange: (e) => {
              commitValue(e.target.value);
              setOpen(true);
              setActive(-1);
            },
            onKeyDown
          }
        ),
        /* @__PURE__ */ jsx("div", { className: "ui-search-suggest", role: "listbox", children: visible.map((opt, i) => /* @__PURE__ */ jsxs(
          "div",
          {
            className: cx("opt", i === active && "active"),
            role: "option",
            onMouseDown: (e) => {
              e.preventDefault();
              selectOption(opt);
            },
            children: [
              /* @__PURE__ */ jsxs("span", { children: [
                opt.label,
                opt.tag && /* @__PURE__ */ jsx(
                  "span",
                  {
                    className: cx(
                      "ui-tag",
                      opt.tag.variant && `ui-tag--${opt.tag.variant}`
                    ),
                    children: opt.tag.text
                  }
                )
              ] }),
              opt.code && /* @__PURE__ */ jsx("span", { className: "code", children: opt.code })
            ]
          },
          opt.value
        )) })
      ]
    }
  );
});
export {
  Search
};
//# sourceMappingURL=Search.js.map
