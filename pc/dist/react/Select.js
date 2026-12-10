import { jsxs, jsx } from "react/jsx-runtime";
import { forwardRef, useState, useMemo, useRef, useCallback, useEffect } from "react";
import { cx } from "../utils/cx.js";
import { IconCaret, IconCheck } from "./icons.js";
const Select = forwardRef(function Select2({
  options,
  value,
  defaultValue,
  multiple = false,
  searchable = false,
  placeholder = "请选择",
  onChange,
  className,
  style
}, ref) {
  const isControlled = value != null;
  const [inner, setInner] = useState(
    () => defaultValue ?? (multiple ? [] : "")
  );
  const curVal = isControlled ? value : inner;
  const selectedSet = useMemo(
    () => new Set(Array.isArray(curVal) ? curVal : curVal ? [curVal] : []),
    [curVal]
  );
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const rootRef = useRef(null);
  const setRef = useCallback(
    (el) => {
      rootRef.current = el;
      if (typeof ref === "function") ref(el);
      else if (ref) ref.current = el;
    },
    [ref]
  );
  const commit = useCallback(
    (next) => {
      if (!isControlled) setInner(next);
      if (multiple) {
        const opts = options.filter((o) => next.includes(o.value));
        onChange == null ? void 0 : onChange(next, opts);
      } else {
        const opt = options.find((o) => o.value === next);
        onChange == null ? void 0 : onChange(next, opt);
      }
    },
    [isControlled, multiple, options, onChange]
  );
  const toggleOpen = useCallback(() => setOpen((o) => !o), []);
  const filtered = useMemo(() => {
    if (!searchable || !query.trim()) return options;
    const q = query.trim().toLowerCase();
    return options.filter(
      (o) => o.label.toLowerCase().includes(q) || o.value.toLowerCase().includes(q)
    );
  }, [options, searchable, query]);
  useEffect(() => {
    if (!open) return;
    const onDocClick = (e) => {
      if (rootRef.current && !rootRef.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener("click", onDocClick);
    return () => document.removeEventListener("click", onDocClick);
  }, [open]);
  const onRootKey = (e) => {
    var _a, _b;
    if (e.key !== "Escape" || !open) return;
    setOpen(false);
    (_b = (_a = rootRef.current) == null ? void 0 : _a.querySelector(".ui-select-trigger")) == null ? void 0 : _b.focus();
  };
  const onOptionClick = (opt) => {
    if (opt.disabled) return;
    if (multiple) {
      const arr = selectedSet.has(opt.value) ? curVal.filter((v) => v !== opt.value) : [...curVal, opt.value];
      commit(arr);
    } else {
      commit(opt.value);
      setOpen(false);
    }
  };
  const labelText = useMemo(() => {
    if (multiple) {
      const labels = options.filter((o) => selectedSet.has(o.value)).map((o) => o.label);
      return labels.length ? labels.join("、") : placeholder;
    }
    const opt = options.find((o) => o.value === curVal);
    return opt ? opt.label : placeholder;
  }, [multiple, options, selectedSet, curVal, placeholder]);
  return /* @__PURE__ */ jsxs(
    "div",
    {
      ref: setRef,
      className: cx("ui-select", open && "open", className),
      "data-multiple": multiple || void 0,
      style,
      onKeyDown: onRootKey,
      children: [
        /* @__PURE__ */ jsxs(
          "button",
          {
            type: "button",
            className: "ui-select-trigger",
            "aria-haspopup": "listbox",
            "aria-expanded": open,
            onClick: (e) => {
              e.stopPropagation();
              toggleOpen();
            },
            children: [
              labelText,
              /* @__PURE__ */ jsx("span", { className: "caret ui-icon", children: /* @__PURE__ */ jsx(IconCaret, {}) })
            ]
          }
        ),
        /* @__PURE__ */ jsxs("div", { className: "ui-select-menu", role: "listbox", children: [
          searchable && /* @__PURE__ */ jsx(
            "input",
            {
              className: "ui-select-search",
              placeholder: "搜索…",
              value: query,
              onChange: (e) => setQuery(e.target.value),
              onClick: (e) => e.stopPropagation()
            }
          ),
          filtered.map((opt) => /* @__PURE__ */ jsxs(
            "div",
            {
              className: cx("ui-select-option", multiple && "multi"),
              role: "option",
              "data-val": opt.value,
              "aria-selected": selectedSet.has(opt.value),
              onClick: () => onOptionClick(opt),
              children: [
                opt.label,
                multiple && /* @__PURE__ */ jsx("span", { className: "check ui-icon", children: /* @__PURE__ */ jsx(IconCheck, { strokeWidth: 2.4 }) })
              ]
            },
            opt.value
          ))
        ] })
      ]
    }
  );
});
export {
  Select
};
//# sourceMappingURL=Select.js.map
