import { jsx, jsxs } from "react/jsx-runtime";
import { forwardRef, useRef, useMemo, useState, useEffect, useCallback } from "react";
import { cx } from "../utils/cx.js";
import { IconCalendar, IconChevronLeft, IconChevronRight } from "./icons.js";
const fmt = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(
  d.getDate()
).padStart(2, "0")}`;
const parse = (s) => {
  const [y, m, d] = s.split("-").map(Number);
  return new Date(y, m - 1, d);
};
const same = (a, b) => !!a && !!b && a.getTime() === b.getTime();
const DatePicker = forwardRef(
  function DatePicker2({
    range = false,
    value,
    defaultValue,
    onChange,
    placeholder,
    className,
    style,
    "aria-label": ariaLabel
  }, ref) {
    const isControlled = value !== void 0;
    const rootRef = useRef(null);
    const popRef = useRef(null);
    const today = useMemo(() => {
      const t = /* @__PURE__ */ new Date();
      t.setHours(0, 0, 0, 0);
      return t;
    }, []);
    const initFrom = (v) => {
      if (range) {
        const arr = v ?? null;
        const s2 = (arr == null ? void 0 : arr[0]) ? parse(arr[0]) : null;
        const e = (arr == null ? void 0 : arr[1]) ? parse(arr[1]) : null;
        return { start: s2, end: e, view: new Date((s2 ?? today).getFullYear(), (s2 ?? today).getMonth(), 1) };
      }
      const s = typeof v === "string" && v ? parse(v) : null;
      return { start: s, end: null, view: new Date((s ?? today).getFullYear(), (s ?? today).getMonth(), 1) };
    };
    const init = initFrom(defaultValue ?? null);
    const [open, setOpen] = useState(false);
    const [view, setView] = useState(init.view);
    const [start, setStart] = useState(init.start);
    const [end, setEnd] = useState(init.end);
    useEffect(() => {
      if (!isControlled) return;
      const r = initFrom(value);
      setStart(r.start);
      setEnd(r.end);
      setView(r.view);
    }, [isControlled, value]);
    const triggerText = (() => {
      const committed = isControlled ? initFrom(value ?? null) : { start, end };
      if (range) {
        if (committed.start && committed.end) return `${fmt(committed.start)} ~ ${fmt(committed.end)}`;
        if (committed.start) return fmt(committed.start);
        return placeholder ?? "选择日期区间";
      }
      return committed.start ? fmt(committed.start) : placeholder ?? "选择日期";
    })();
    const popAria = range ? "选择日期区间" : "选择日期";
    const triggerAria = ariaLabel ?? popAria;
    const commit = useCallback(
      (s, e) => {
        if (range) onChange == null ? void 0 : onChange(s && e ? [fmt(s), fmt(e)] : null);
        else onChange == null ? void 0 : onChange(s ? fmt(s) : null);
      },
      [range, onChange]
    );
    const pick = useCallback(
      (date) => {
        if (range) {
          let ns = start;
          let ne = end;
          if (!start || start && end) {
            ns = date;
            ne = null;
          } else if (date < start) {
            ne = start;
            ns = date;
          } else {
            ne = date;
          }
          setStart(ns);
          setEnd(ne);
          if (ns && ne) {
            commit(ns, ne);
            setOpen(false);
          }
        } else {
          setStart(date);
          commit(date, null);
          setOpen(false);
        }
      },
      [range, start, end, commit]
    );
    const cells = useMemo(() => {
      const first = new Date(view.getFullYear(), view.getMonth(), 1);
      const lead = (first.getDay() + 6) % 7;
      const days = new Date(view.getFullYear(), view.getMonth() + 1, 0).getDate();
      const prevDays = new Date(view.getFullYear(), view.getMonth(), 0).getDate();
      const out = [];
      for (let i = 0; i < lead; i++) {
        const d = prevDays - lead + 1 + i;
        out.push(
          /* @__PURE__ */ jsx("div", { className: "dp-cell is-out", "data-disabled": "1", children: d }, `o${i}`)
        );
      }
      for (let d = 1; d <= days; d++) {
        const date = new Date(view.getFullYear(), view.getMonth(), d);
        const cls = cx(
          "dp-cell",
          same(date, today) && "is-today",
          range ? cx(
            same(date, start) && "is-selected is-start",
            same(date, end) && "is-selected is-end",
            start && end && date > start && date < end && "in-range"
          ) : same(date, start) && "is-selected"
        );
        out.push(
          /* @__PURE__ */ jsx(
            "div",
            {
              className: cls || "dp-cell",
              "data-date": fmt(date),
              onClick: () => pick(date),
              children: d
            },
            d
          )
        );
      }
      return out;
    }, [view, today, start, end, range, pick]);
    useEffect(() => {
      if (!open) return;
      const onDoc = (e) => {
        if (rootRef.current && !rootRef.current.contains(e.target)) {
          setOpen(false);
        }
      };
      document.addEventListener("mousedown", onDoc);
      return () => document.removeEventListener("mousedown", onDoc);
    }, [open]);
    return /* @__PURE__ */ jsxs(
      "div",
      {
        className: cx("ui-datepicker", className),
        style,
        ref: (node) => {
          rootRef.current = node;
          if (typeof ref === "function") ref(node);
          else if (ref) ref.current = node;
        },
        ...range ? { "data-range": "" } : {},
        children: [
          /* @__PURE__ */ jsxs(
            "button",
            {
              type: "button",
              className: "ui-datepicker-trigger ui-input",
              "aria-haspopup": "dialog",
              "aria-expanded": open,
              "aria-label": triggerAria,
              onClick: (e) => {
                e.stopPropagation();
                setOpen((o) => !o);
              },
              children: [
                /* @__PURE__ */ jsx("span", { className: "ui-icon", children: /* @__PURE__ */ jsx(IconCalendar, {}) }),
                /* @__PURE__ */ jsx("span", { className: "dp-text", children: triggerText })
              ]
            }
          ),
          /* @__PURE__ */ jsxs(
            "div",
            {
              className: "ui-datepicker-pop",
              role: "dialog",
              "aria-label": popAria,
              hidden: !open,
              ref: popRef,
              children: [
                /* @__PURE__ */ jsxs("div", { className: "dp-head", children: [
                  /* @__PURE__ */ jsx(
                    "button",
                    {
                      type: "button",
                      className: "dp-nav",
                      "data-nav": "prev",
                      "aria-label": "上个月",
                      onClick: () => setView(new Date(view.getFullYear(), view.getMonth() - 1, 1)),
                      children: /* @__PURE__ */ jsx("span", { className: "ui-icon", children: /* @__PURE__ */ jsx(IconChevronLeft, { strokeWidth: 2.4 }) })
                    }
                  ),
                  /* @__PURE__ */ jsxs("span", { className: "dp-title", children: [
                    view.getFullYear(),
                    "年",
                    view.getMonth() + 1,
                    "月"
                  ] }),
                  /* @__PURE__ */ jsx(
                    "button",
                    {
                      type: "button",
                      className: "dp-nav",
                      "data-nav": "next",
                      "aria-label": "下个月",
                      onClick: () => setView(new Date(view.getFullYear(), view.getMonth() + 1, 1)),
                      children: /* @__PURE__ */ jsx("span", { className: "ui-icon", children: /* @__PURE__ */ jsx(IconChevronRight, { strokeWidth: 2.4 }) })
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxs("div", { className: "dp-week", children: [
                  /* @__PURE__ */ jsx("span", { children: "一" }),
                  /* @__PURE__ */ jsx("span", { children: "二" }),
                  /* @__PURE__ */ jsx("span", { children: "三" }),
                  /* @__PURE__ */ jsx("span", { children: "四" }),
                  /* @__PURE__ */ jsx("span", { children: "五" }),
                  /* @__PURE__ */ jsx("span", { children: "六" }),
                  /* @__PURE__ */ jsx("span", { children: "日" })
                ] }),
                /* @__PURE__ */ jsx("div", { className: "dp-grid", children: cells }),
                /* @__PURE__ */ jsxs("div", { className: "dp-foot", children: [
                  /* @__PURE__ */ jsx(
                    "button",
                    {
                      type: "button",
                      className: "ui-btn ui-btn--ghost ui-size-sm",
                      "data-act": "today",
                      onClick: () => {
                        if (range) {
                          setStart(new Date(today));
                          setEnd(new Date(today));
                          commit(new Date(today), new Date(today));
                        } else {
                          setStart(new Date(today));
                          commit(new Date(today), null);
                        }
                        setOpen(false);
                      },
                      children: "今天"
                    }
                  ),
                  /* @__PURE__ */ jsx(
                    "button",
                    {
                      type: "button",
                      className: "ui-btn ui-btn--primary ui-size-sm",
                      "data-act": "clear",
                      onClick: () => {
                        setStart(null);
                        setEnd(null);
                        commit(null, null);
                      },
                      children: "清除"
                    }
                  )
                ] })
              ]
            }
          )
        ]
      }
    );
  }
);
export {
  DatePicker
};
//# sourceMappingURL=DatePicker.js.map
