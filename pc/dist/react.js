import { jsxs, jsx, Fragment } from "react/jsx-runtime";
import React, { useState, useEffect, forwardRef, useMemo, useCallback, useRef, useLayoutEffect, useId, createElement } from "react";
import { d as carouselIndex, c as carouselReducedMotion, a as carouselInterval, b as carouselKey } from "./carousel-hS0bryc3.js";
import { c as cx } from "./cx-pO2J0QXL.js";
import require$$0 from "react-dom";
function Carousel(props) {
  const { items, loop = true, autoplay = false } = props;
  const [inner, setInner] = useState(props.defaultIndex ?? 0);
  const [hover, setHover] = useState(false);
  const [focus, setFocus] = useState(false);
  const current = carouselIndex(props.index ?? inner, items.length);
  function select(index) {
    var _a;
    const next = carouselIndex(index, items.length, loop);
    if (!items.length || next === current) return;
    if (props.index === void 0) setInner(next);
    (_a = props.onChange) == null ? void 0 : _a.call(props, next);
  }
  useEffect(() => {
    if (!autoplay || hover || focus || carouselReducedMotion() || items.length < 2 || !loop && current === items.length - 1) return;
    const timer2 = setInterval(() => select(current + 1), carouselInterval(props.interval));
    return () => clearInterval(timer2);
  }, [
    autoplay,
    hover,
    focus,
    items.length,
    loop,
    current,
    props.interval,
    props.onChange,
    props.index
  ]);
  return /* @__PURE__ */ jsxs(
    "div",
    {
      className: ["ui-carousel", props.className].filter(Boolean).join(" "),
      id: props.id,
      style: props.style,
      role: "region",
      "aria-roledescription": "轮播图",
      "aria-label": props.ariaLabel ?? "图片轮播",
      tabIndex: 0,
      onMouseEnter: () => setHover(true),
      onMouseLeave: () => setHover(false),
      onFocus: () => setFocus(true),
      onBlur: (event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setFocus(false);
      },
      onKeyDown: (event) => {
        const next = carouselKey(event, current, items.length);
        if (next !== void 0) {
          event.preventDefault();
          select(next);
        }
      },
      children: [
        /* @__PURE__ */ jsxs("div", { className: "ui-carousel-viewport", "aria-live": autoplay && !hover && !focus ? "off" : "polite", children: [
          items.map((item, i) => /* @__PURE__ */ jsx(
            "div",
            {
              className: "ui-carousel-slide",
              hidden: i !== current,
              role: "group",
              "aria-roledescription": "幻灯片",
              "aria-label": `${i + 1} / ${items.length}`,
              children: /* @__PURE__ */ jsx(
                "img",
                {
                  className: "ui-carousel-image",
                  src: item.src,
                  alt: item.alt ?? "",
                  title: item.title
                }
              )
            },
            i
          )),
          !items.length && /* @__PURE__ */ jsx("div", { className: "ui-carousel-empty", children: "暂无图片" })
        ] }),
        /* @__PURE__ */ jsx(
          "button",
          {
            type: "button",
            className: "ui-carousel-prev",
            "aria-label": "上一张",
            disabled: items.length < 2 || !loop && current === 0,
            onClick: () => select(current - 1),
            children: "‹"
          }
        ),
        /* @__PURE__ */ jsx(
          "button",
          {
            type: "button",
            className: "ui-carousel-next",
            "aria-label": "下一张",
            disabled: items.length < 2 || !loop && current === items.length - 1,
            onClick: () => select(current + 1),
            children: "›"
          }
        ),
        /* @__PURE__ */ jsx("div", { className: "ui-carousel-dots", role: "group", "aria-label": "选择图片", children: items.map((_, i) => /* @__PURE__ */ jsx(
          "button",
          {
            type: "button",
            className: "ui-carousel-dot",
            "aria-label": `第 ${i + 1} 张`,
            "aria-current": i === current ? "true" : "false",
            onClick: () => select(i)
          },
          i
        )) })
      ]
    }
  );
}
function Svg({ strokeWidth, children }) {
  return /* @__PURE__ */ jsx(
    "svg",
    {
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth,
      strokeLinecap: "round",
      strokeLinejoin: "round",
      children
    }
  );
}
const IconCaret = ({ strokeWidth = 2 } = {}) => /* @__PURE__ */ jsx(Svg, { strokeWidth, children: /* @__PURE__ */ jsx("path", { d: "M6 9l6 6 6-6" }) });
const IconCheck = ({ strokeWidth = 2 } = {}) => /* @__PURE__ */ jsx(Svg, { strokeWidth, children: /* @__PURE__ */ jsx("path", { d: "M20 6L9 17l-5-5" }) });
const IconChevronLeft = ({ strokeWidth = 2 } = {}) => /* @__PURE__ */ jsx(Svg, { strokeWidth, children: /* @__PURE__ */ jsx("path", { d: "M15 18l-6-6 6-6" }) });
const IconChevronRight = ({ strokeWidth = 2 } = {}) => /* @__PURE__ */ jsx(Svg, { strokeWidth, children: /* @__PURE__ */ jsx("path", { d: "M9 18l6-6-6-6" }) });
const IconSearch = ({ strokeWidth = 2 } = {}) => /* @__PURE__ */ jsxs(Svg, { strokeWidth, children: [
  /* @__PURE__ */ jsx("circle", { cx: 11, cy: 11, r: 7 }),
  /* @__PURE__ */ jsx("path", { d: "M21 21l-4.3-4.3" })
] });
const IconCalendar = ({ strokeWidth = 2 } = {}) => /* @__PURE__ */ jsxs(Svg, { strokeWidth, children: [
  /* @__PURE__ */ jsx("rect", { x: 3, y: 4, width: 18, height: 17, rx: 2 }),
  /* @__PURE__ */ jsx("path", { d: "M3 9h18M8 2v4M16 2v4" })
] });
const IconTable = ({ strokeWidth = 2 } = {}) => /* @__PURE__ */ jsxs(Svg, { strokeWidth, children: [
  /* @__PURE__ */ jsx("path", { d: "M12 3v18" }),
  /* @__PURE__ */ jsx("rect", { width: 18, height: 18, x: 3, y: 3, rx: 2 }),
  /* @__PURE__ */ jsx("path", { d: "M3 9h18" }),
  /* @__PURE__ */ jsx("path", { d: "M3 15h18" })
] });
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
const SIZE_PX = {
  xs: 24,
  sm: 28,
  md: 32,
  lg: 40
};
function pxOf(size) {
  if (typeof size === "number") return size;
  return SIZE_PX[size] ?? 32;
}
const Avatar = forwardRef(function Avatar2({
  src,
  alt,
  text,
  icon,
  size = "md",
  tone = "brand",
  className,
  style,
  "aria-label": ariaLabel
}, ref) {
  const px = pxOf(size);
  const fs = Math.round(px * 0.4);
  const rootStyle = {
    width: `${px}px`,
    height: `${px}px`,
    fontSize: `${fs}px`,
    background: `var(--ui-color-${tone})`,
    ...style
  };
  if (src) {
    return /* @__PURE__ */ jsx("span", { ref, className: cx("ui-avatar", className), style: rootStyle, "aria-label": ariaLabel, children: /* @__PURE__ */ jsx(
      "img",
      {
        className: "ui-avatar-img",
        src,
        alt: alt ?? "",
        style: { width: "100%", height: "100%", borderRadius: "50%", objectFit: "cover" }
      }
    ) });
  }
  return /* @__PURE__ */ jsxs("span", { ref, className: cx("ui-avatar", className), style: rootStyle, "aria-label": ariaLabel, children: [
    icon != null && /* @__PURE__ */ jsx("span", { className: "ui-icon", children: icon }),
    text
  ] });
});
const Badge = forwardRef(function Badge2({
  tone = "brand",
  dot = false,
  count,
  max = 99,
  showZero = false,
  children,
  className,
  style
}, ref) {
  if (count != null && count === 0 && !showZero) return null;
  const toneStyle = {
    background: `var(--ui-color-${tone}-soft, var(--ui-color-brand-soft))`,
    color: `var(--ui-color-${tone}, var(--ui-color-brand))`
  };
  const content = count != null ? count > max ? `${max}+` : `${count}` : children;
  return /* @__PURE__ */ jsxs(
    "span",
    {
      ref,
      className: cx("ui-badge", className),
      style: { ...toneStyle, ...style },
      children: [
        dot && /* @__PURE__ */ jsx(
          "span",
          {
            className: "ui-badge-dot",
            style: {
              width: "8px",
              height: "8px",
              borderRadius: "50%",
              background: "currentColor",
              flex: "none"
            }
          }
        ),
        content
      ]
    }
  );
});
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
const VARIANT_INTENT = {
  primary: "brand",
  default: "neutral",
  ghost: "neutral",
  outline: "neutral",
  danger: "danger"
};
const VARIANT_APPEARANCE = {
  primary: "solid",
  default: "solid",
  ghost: "ghost",
  outline: "outline",
  danger: "solid"
};
function defaultAppearance(intent) {
  return intent === "danger" ? "outline" : "solid";
}
const Button = forwardRef(function Button2({
  variant = "default",
  intent,
  appearance,
  size = "md",
  pill = false,
  loading = false,
  disabled = false,
  type = "button",
  icon,
  onClick,
  className,
  style,
  children,
  ...rest
}, ref) {
  const isDisabled = disabled || loading;
  const legacy = intent === void 0 && appearance === void 0;
  const resolvedIntent = intent ?? VARIANT_INTENT[variant];
  const resolvedAppearance = appearance ?? (intent !== void 0 ? defaultAppearance(resolvedIntent) : VARIANT_APPEARANCE[variant]);
  return /* @__PURE__ */ jsxs(
    "button",
    {
      ref,
      type,
      className: cx(
        "ui-btn",
        legacy ? `ui-btn--${variant}` : `ui-btn--intent-${resolvedIntent}`,
        !legacy && `ui-btn--appearance-${resolvedAppearance}`,
        size !== "md" && `ui-size-${size}`,
        pill && "ui-btn--pill",
        loading && "ui-btn--loading",
        className
      ),
      disabled: isDisabled,
      "aria-busy": loading || void 0,
      onClick: isDisabled ? void 0 : onClick,
      style,
      ...rest,
      children: [
        icon != null && /* @__PURE__ */ jsx("span", { className: "ui-icon", children: icon }),
        children
      ]
    }
  );
});
const ContextMenu = forwardRef(
  function ContextMenu2({
    items,
    targetRef,
    open,
    defaultOpen = false,
    onOpenChange,
    onSelect,
    "aria-label": ariaLabel = "操作菜单",
    className,
    style
  }, ref) {
    const isControlled = open != null;
    const [innerOpen, setInnerOpen] = useState(defaultOpen);
    const isOpen = isControlled ? open : innerOpen;
    const [pos, setPos] = useState({ x: 0, y: 0 });
    const menuRef = useRef(null);
    const setOpen = useCallback(
      (next) => {
        if (!isControlled) setInnerOpen(next);
        onOpenChange == null ? void 0 : onOpenChange(next);
      },
      [isControlled, onOpenChange]
    );
    const openAt = useCallback(
      (x, y) => {
        setPos({ x, y });
        setOpen(true);
      },
      [setOpen]
    );
    useEffect(() => {
      const target = targetRef.current;
      if (!target) return;
      const onCtx = (e) => {
        e.preventDefault();
        openAt(e.clientX, e.clientY);
      };
      target.addEventListener("contextmenu", onCtx);
      return () => target.removeEventListener("contextmenu", onCtx);
    }, [targetRef, openAt]);
    useEffect(() => {
      if (!isOpen) return;
      const onDoc = (e) => {
        if (menuRef.current && !menuRef.current.contains(e.target)) setOpen(false);
      };
      const onKey = (e) => {
        if (e.key === "Escape") setOpen(false);
      };
      document.addEventListener("mousedown", onDoc);
      document.addEventListener("keydown", onKey);
      return () => {
        document.removeEventListener("mousedown", onDoc);
        document.removeEventListener("keydown", onKey);
      };
    }, [isOpen, setOpen]);
    useLayoutEffect(() => {
      if (!isOpen || !menuRef.current) return;
      const r = menuRef.current.getBoundingClientRect();
      let px = pos.x;
      let py = pos.y;
      if (px + r.width > window.innerWidth) px = px - r.width;
      if (py + r.height > window.innerHeight) py = py - r.height;
      if (px !== pos.x || py !== pos.y) setPos({ x: px, y: py });
    }, [isOpen, pos, items]);
    return /* @__PURE__ */ jsx(
      "div",
      {
        ref: (node) => {
          menuRef.current = node;
          if (typeof ref === "function") ref(node);
          else if (ref) ref.current = node;
        },
        className: cx("ui-contextmenu", isOpen && "is-open", className),
        role: "menu",
        "aria-label": ariaLabel,
        style: { ...style, left: `${pos.x}px`, top: `${pos.y}px` },
        children: items.map(
          (it) => it.separator ? /* @__PURE__ */ jsx("div", { className: "ui-contextmenu-sep" }, it.key) : /* @__PURE__ */ jsxs(
            "div",
            {
              className: cx("ui-contextmenu-item", it.danger && "is-danger"),
              role: "menuitem",
              "data-key": it.key,
              onClick: () => {
                onSelect == null ? void 0 : onSelect(it.key);
                setOpen(false);
              },
              children: [
                /* @__PURE__ */ jsx("span", { children: it.label }),
                it.shortcut != null && /* @__PURE__ */ jsx("span", { className: "ui-contextmenu-shortcut", children: it.shortcut })
              ]
            },
            it.key
          )
        )
      }
    );
  }
);
function sortRows(rows, key, dir, numeric) {
  const sign = dir === "asc" ? 1 : -1;
  return rows.map((r, i) => ({ r, i })).sort((a, b) => {
    const va = a.r[key];
    const vb = b.r[key];
    if (numeric) {
      const na = parseFloat(String(va).replace(/[+,%\s]/g, ""));
      const nb = parseFloat(String(vb).replace(/[+,%\s]/g, ""));
      if (na < nb) return -1 * sign;
      if (na > nb) return 1 * sign;
    } else {
      const sa = String(va);
      const sb = String(vb);
      if (sa < sb) return -1 * sign;
      if (sa > sb) return 1 * sign;
    }
    return a.i - b.i;
  }).map((x) => x.r);
}
const DataTable = forwardRef(
  function DataTable2({
    columns,
    data,
    compact = false,
    selectable = false,
    rowKey = "id",
    sortKey,
    sortDir,
    defaultSortKey,
    defaultSortDir = "asc",
    selectedKeys,
    onSort,
    onSelect,
    className,
    style
  }, ref) {
    const isSortControlled = sortKey != null;
    const [sortInner, setSortInner] = useState(() => ({ key: defaultSortKey, dir: defaultSortDir }));
    const curSort = isSortControlled ? { key: sortKey, dir: sortDir ?? "asc" } : sortInner;
    const isSelControlled = selectedKeys != null;
    const [selInner, setSelInner] = useState([]);
    const selected = isSelControlled ? selectedKeys : selInner;
    const selectedSet = useMemo(() => new Set(selected), [selected]);
    const displayed = useMemo(() => {
      if (!curSort.key) return data;
      const col = columns.find((c) => c.key === curSort.key);
      return sortRows(data, curSort.key, curSort.dir, !!(col == null ? void 0 : col.numeric));
    }, [data, columns, curSort.key, curSort.dir]);
    const handleSort = useCallback(
      (col) => {
        if (!col.sortable) return;
        const isSorted = curSort.key === col.key;
        const asc = !isSorted || curSort.dir === "desc";
        const nextDir = asc ? "asc" : "desc";
        if (!isSortControlled)
          setSortInner({ key: col.key, dir: nextDir });
        onSort == null ? void 0 : onSort(col.key, nextDir);
      },
      [curSort.key, curSort.dir, isSortControlled, onSort]
    );
    const commitSel = useCallback(
      (next) => {
        if (!isSelControlled) setSelInner(next);
        onSelect == null ? void 0 : onSelect(next);
      },
      [isSelControlled, onSelect]
    );
    const toggleRow = useCallback(
      (key) => {
        const next = selectedSet.has(key) ? selected.filter((k) => k !== key) : [...selected, key];
        commitSel(next);
      },
      [selected, selectedSet, commitSel]
    );
    const allChecked = displayed.length > 0 && displayed.every((r) => selectedSet.has(r[rowKey]));
    const toggleAll = useCallback(() => {
      if (allChecked) {
        const remove = new Set(displayed.map((r) => r[rowKey]));
        commitSel(selected.filter((k) => !remove.has(k)));
      } else {
        const add = displayed.map((r) => r[rowKey]);
        commitSel(Array.from(/* @__PURE__ */ new Set([...selected, ...add])));
      }
    }, [allChecked, displayed, rowKey, selected, commitSel]);
    return /* @__PURE__ */ jsx(
      "div",
      {
        ref,
        className: cx(
          "ui-table",
          compact && "ui-table--compact",
          selectable && "ui-table--selectable",
          className
        ),
        style,
        children: /* @__PURE__ */ jsxs("table", { children: [
          /* @__PURE__ */ jsx("thead", { children: /* @__PURE__ */ jsxs("tr", { children: [
            selectable && /* @__PURE__ */ jsx("th", { className: "col-check", children: /* @__PURE__ */ jsx(
              "input",
              {
                type: "checkbox",
                className: "row-check-all",
                "aria-label": "全选",
                checked: allChecked,
                onChange: toggleAll
              }
            ) }),
            columns.map((col) => {
              const isSorted = curSort.key === col.key;
              return /* @__PURE__ */ jsxs(
                "th",
                {
                  className: cx(
                    col.sticky && "sticky-col",
                    col.sortable && "ui-th--sortable",
                    isSorted && "is-sorted"
                  ),
                  "data-key": col.key,
                  "data-num": col.numeric || void 0,
                  "data-dir": isSorted ? curSort.dir : void 0,
                  onClick: () => handleSort(col),
                  children: [
                    col.title,
                    col.sortable && /* @__PURE__ */ jsx("span", { className: "arrow", children: "▾" })
                  ]
                },
                col.key
              );
            })
          ] }) }),
          /* @__PURE__ */ jsx("tbody", { children: displayed.map((row, ri) => {
            const key = row[rowKey];
            const isSel = selectedSet.has(key);
            return /* @__PURE__ */ jsxs(
              "tr",
              {
                className: cx(isSel && "is-selected"),
                "aria-selected": isSel || void 0,
                onClick: (e) => {
                  if (selectable && e.target.closest(".col-check"))
                    return;
                  if (selectable) toggleRow(key);
                },
                children: [
                  selectable && /* @__PURE__ */ jsx("td", { className: "col-check", children: /* @__PURE__ */ jsx(
                    "input",
                    {
                      type: "checkbox",
                      className: "row-check",
                      "aria-label": "选择",
                      checked: isSel,
                      onChange: () => toggleRow(key),
                      onClick: (e) => e.stopPropagation()
                    }
                  ) }),
                  columns.map((col) => /* @__PURE__ */ jsx(
                    "td",
                    {
                      className: cx(
                        col.sticky && "sticky-col",
                        col.numeric && "ui-num"
                      ),
                      "data-num": col.numeric || void 0,
                      children: col.render ? col.render(row, ri) : row[col.key]
                    },
                    col.key
                  ))
                ]
              },
              key
            );
          }) })
        ] })
      }
    );
  }
);
const fmt = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(
  d.getDate()
).padStart(2, "0")}`;
const parse = (s) => {
  const [y, m2, d] = s.split("-").map(Number);
  return new Date(y, m2 - 1, d);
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
const FOCUSABLE$1 = 'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])';
const Dialog = forwardRef(function Dialog2({
  glass,
  open,
  onOpenChange,
  title,
  footer,
  ariaLabel,
  closeOnOverlay = true,
  className,
  style,
  children
}, ref) {
  const overlayRef = useRef(null);
  const lastFocus = useRef(null);
  const focusables = () => {
    var _a;
    return Array.from(
      ((_a = overlayRef.current) == null ? void 0 : _a.querySelectorAll(FOCUSABLE$1)) ?? []
    ).filter((el) => !el.hasAttribute("disabled"));
  };
  useEffect(() => {
    var _a, _b;
    const overlay = overlayRef.current;
    if (!overlay) return;
    if (open) {
      lastFocus.current = document.activeElement;
      overlay.removeAttribute("inert");
      overlay.setAttribute("aria-hidden", "false");
      const id = requestAnimationFrame(() => {
        var _a2;
        const f = focusables();
        (_a2 = f[0] ?? overlay.querySelector('[role="dialog"]')) == null ? void 0 : _a2.focus();
      });
      return () => cancelAnimationFrame(id);
    } else {
      overlay.setAttribute("inert", "");
      overlay.setAttribute("aria-hidden", "true");
      (_b = (_a = lastFocus.current) == null ? void 0 : _a.focus) == null ? void 0 : _b.call(_a);
    }
  }, [open]);
  const onKeyDown = (e) => {
    if (e.key !== "Tab") return;
    const f = focusables();
    if (!f.length) return;
    const first = f[0];
    const last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  };
  const onOverlayClick = (e) => {
    if (closeOnOverlay && e.target === overlayRef.current) onOpenChange == null ? void 0 : onOpenChange(false);
  };
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === "Escape") onOpenChange == null ? void 0 : onOpenChange(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, onOpenChange]);
  return /* @__PURE__ */ jsx(
    "div",
    {
      "data-glass": glass === false ? "off" : void 0,
      ref: (node) => {
        overlayRef.current = node;
        if (typeof ref === "function") ref(node);
        else if (ref) ref.current = node;
      },
      className: cx("ui-overlay", open && "show"),
      role: "presentation",
      "aria-hidden": open ? void 0 : true,
      onMouseDown: onOverlayClick,
      onKeyDown,
      children: /* @__PURE__ */ jsxs(
        "div",
        {
          className: cx("ui-dialog", "ui-glass", className),
          style,
          role: "dialog",
          tabIndex: -1,
          "aria-modal": "true",
          "aria-label": ariaLabel ?? (typeof title === "string" ? title : "对话框"),
          children: [
            title != null && /* @__PURE__ */ jsx("h3", { children: title }),
            children,
            footer != null && /* @__PURE__ */ jsx("div", { className: "ui-dialog-actions", children: footer })
          ]
        }
      )
    }
  );
});
const FOCUSABLE = 'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])';
const Drawer = forwardRef(function Drawer2({
  glass,
  open,
  onOpenChange,
  side = "right",
  title,
  subtitle,
  showClose = true,
  ariaLabel,
  closeOnOverlay = true,
  className,
  style,
  children
}, ref) {
  const overlayRef = useRef(null);
  const lastFocus = useRef(null);
  const focusables = () => {
    var _a;
    return Array.from(
      ((_a = overlayRef.current) == null ? void 0 : _a.querySelectorAll(FOCUSABLE)) ?? []
    ).filter((el) => !el.hasAttribute("disabled"));
  };
  useEffect(() => {
    var _a, _b;
    const overlay = overlayRef.current;
    if (!overlay) return;
    if (open) {
      lastFocus.current = document.activeElement;
      overlay.removeAttribute("inert");
      overlay.setAttribute("aria-hidden", "false");
      const id = requestAnimationFrame(() => {
        var _a2;
        const f = focusables();
        (_a2 = f[0] ?? overlay.querySelector('[role="dialog"]')) == null ? void 0 : _a2.focus();
      });
      return () => cancelAnimationFrame(id);
    } else {
      overlay.setAttribute("inert", "");
      overlay.setAttribute("aria-hidden", "true");
      (_b = (_a = lastFocus.current) == null ? void 0 : _a.focus) == null ? void 0 : _b.call(_a);
    }
  }, [open]);
  const onKeyDown = (e) => {
    if (e.key !== "Tab") return;
    const f = focusables();
    if (!f.length) return;
    const first = f[0];
    const last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  };
  const onOverlayClick = (e) => {
    if (closeOnOverlay && e.target === overlayRef.current) onOpenChange == null ? void 0 : onOpenChange(false);
  };
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === "Escape") onOpenChange == null ? void 0 : onOpenChange(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, onOpenChange]);
  return /* @__PURE__ */ jsx(
    "div",
    {
      "data-glass": glass === false ? "off" : void 0,
      ref: (node) => {
        overlayRef.current = node;
        if (typeof ref === "function") ref(node);
        else if (ref) ref.current = node;
      },
      className: cx("ui-drawer-overlay", open && "show"),
      role: "presentation",
      "aria-hidden": open ? void 0 : true,
      onMouseDown: onOverlayClick,
      onKeyDown,
      children: /* @__PURE__ */ jsxs(
        "aside",
        {
          className: cx("ui-drawer", "ui-glass", side !== "right" && `ui-drawer--${side}`, className),
          style,
          role: "dialog",
          tabIndex: -1,
          "aria-modal": "true",
          "aria-label": ariaLabel ?? (typeof title === "string" ? title : "抽屉"),
          children: [
            (title != null || showClose) && /* @__PURE__ */ jsxs("header", { children: [
              /* @__PURE__ */ jsxs("div", { children: [
                title != null && /* @__PURE__ */ jsx("div", { className: "ui-drawer-title", children: title }),
                subtitle != null && /* @__PURE__ */ jsx("div", { className: "ui-label", children: subtitle })
              ] }),
              showClose && /* @__PURE__ */ jsx(
                "button",
                {
                  className: "ui-btn ui-btn--ghost ui-size-sm",
                  "aria-label": "关闭",
                  type: "button",
                  onClick: () => onOpenChange == null ? void 0 : onOpenChange(false),
                  children: "✕"
                }
              )
            ] }),
            /* @__PURE__ */ jsx("div", { className: "body", children })
          ]
        }
      )
    }
  );
});
const Empty = forwardRef(function Empty2({ description, icon, children, className, style }, ref) {
  return /* @__PURE__ */ jsxs("div", { ref, className: cx("ui-empty", className), style, children: [
    /* @__PURE__ */ jsx("span", { className: "ico ui-icon", children: icon ?? /* @__PURE__ */ jsx(IconTable, {}) }),
    description != null && /* @__PURE__ */ jsx("span", { className: "ui-label", children: description }),
    children
  ] });
});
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
const Input = forwardRef(function Input2({
  value,
  defaultValue,
  onChange,
  size = "md",
  disabled = false,
  error = false,
  placeholder,
  type = "text",
  name,
  id,
  maxLength,
  prefix,
  suffix,
  className,
  style,
  "aria-label": ariaLabel,
  ...rest
}, ref) {
  const isControlled = value != null;
  const handleChange = (e) => {
    onChange == null ? void 0 : onChange(e.target.value, e);
  };
  const inputEl = /* @__PURE__ */ jsx(
    "input",
    {
      ref,
      className: cx("ui-input", size !== "md" && `ui-size-${size}`, error && "ui-input--error", className),
      type,
      value: isControlled ? value : void 0,
      defaultValue: isControlled ? void 0 : defaultValue,
      placeholder,
      name,
      id,
      maxLength,
      disabled,
      "aria-invalid": error || void 0,
      "aria-label": ariaLabel,
      onChange: handleChange,
      style,
      ...rest
    }
  );
  if (!prefix && !suffix) return inputEl;
  return /* @__PURE__ */ jsxs("span", { className: "ui-input-wrap", children: [
    prefix != null && /* @__PURE__ */ jsx("span", { className: "ui-icon", "aria-hidden": "true", children: prefix }),
    inputEl,
    suffix != null && /* @__PURE__ */ jsx("span", { className: "ui-icon", "aria-hidden": "true", children: suffix })
  ] });
});
const Message = forwardRef(function Message2({ show = false, type = "info", content, children, className, style }, ref) {
  return /* @__PURE__ */ jsxs(
    "div",
    {
      ref,
      className: cx("ui-message", `ui-message--${type}`, show && "show", className),
      role: "status",
      "aria-live": "polite",
      style,
      children: [
        /* @__PURE__ */ jsx("span", { className: "dot" }),
        /* @__PURE__ */ jsx("span", { className: "msg-text", children: children ?? content })
      ]
    }
  );
});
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
    const parse2 = (raw) => {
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
      const n = clamp(parse2(draft ?? show(v)));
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
const Popover = forwardRef(function Popover2({
  content,
  open: openProp,
  defaultOpen = false,
  onOpenChange,
  ariaLabel = "Popover",
  id,
  className,
  style,
  children
}, ref) {
  const isControlled = openProp != null;
  const [innerOpen, setInnerOpen] = useState(defaultOpen);
  const open = isControlled ? openProp : innerOpen;
  const autoId = useId();
  const popId = id ?? autoId;
  useRef(null);
  const hideTimer = useRef(void 0);
  useEffect(() => () => window.clearTimeout(hideTimer.current), []);
  const setOpen = useCallback(
    (next) => {
      if (!isControlled) setInnerOpen(next);
      onOpenChange == null ? void 0 : onOpenChange(next);
    },
    [isControlled, onOpenChange]
  );
  const show = useCallback(() => {
    window.clearTimeout(hideTimer.current);
    setOpen(true);
  }, [setOpen]);
  const hide = useCallback(() => {
    window.clearTimeout(hideTimer.current);
    hideTimer.current = window.setTimeout(() => setOpen(false), 120);
  }, [setOpen]);
  const onRootEnter = () => show();
  const onRootLeave = () => hide();
  const onFocusIn = () => show();
  const onFocusOut = (e) => {
    if (e.currentTarget.contains(e.relatedTarget)) return;
    hide();
  };
  const onKeyDown = (e) => {
    if (e.key === "Escape" && open) {
      setOpen(false);
      const t = e.currentTarget.querySelector("[aria-controls]") || e.currentTarget.firstElementChild;
      t == null ? void 0 : t.focus();
    }
  };
  const trigger = (() => {
    if (!children || typeof children !== "object" || Array.isArray(children)) return children;
    try {
      const child = children;
      const prevOnClick = child.props.onClick;
      return React.cloneElement(child, {
        "aria-expanded": open,
        "aria-controls": popId,
        onClick: (e) => {
          prevOnClick == null ? void 0 : prevOnClick(e);
          setOpen(!open);
        }
      });
    } catch {
      return children;
    }
  })();
  return /* @__PURE__ */ jsxs(
    "div",
    {
      ref,
      className: cx("ui-popover", className),
      style,
      onMouseEnter: onRootEnter,
      onMouseLeave: onRootLeave,
      onFocus: onFocusIn,
      onBlur: onFocusOut,
      onKeyDown,
      children: [
        trigger,
        /* @__PURE__ */ jsx(
          "div",
          {
            className: "ui-popover-panel",
            id: popId,
            role: "dialog",
            "aria-label": ariaLabel,
            hidden: !open,
            children: content
          }
        )
      ]
    }
  );
});
const Progress = forwardRef(function Progress2({ value = 0, max = 100, indeterminate = false, className, style }, ref) {
  const pct = indeterminate ? 0 : Math.min(100, Math.max(0, value / (max || 1) * 100));
  return /* @__PURE__ */ jsx(
    "div",
    {
      ref,
      className: cx("ui-progress", indeterminate && "ui-progress--indeterminate", className),
      role: "progressbar",
      "aria-valuemin": 0,
      "aria-valuemax": max,
      ...indeterminate ? {} : { "aria-valuenow": value },
      style,
      children: /* @__PURE__ */ jsx("span", { style: { width: indeterminate ? void 0 : `${pct}%` } })
    }
  );
});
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
const Segmented = forwardRef(function Segmented2({
  options,
  value,
  defaultValue,
  onChange,
  size = "md",
  disabled = false,
  "aria-label": ariaLabel,
  className,
  style
}, ref) {
  const isControlled = value != null;
  const [inner, setInner] = useState(
    () => {
      var _a;
      return defaultValue ?? ((_a = options[0]) == null ? void 0 : _a.value);
    }
  );
  const selected = isControlled ? value : inner;
  const rootRef = useRef(null);
  const [thumb, setThumb] = useState({
    left: 0,
    width: 0
  });
  const updateThumb = useCallback(() => {
    const root2 = rootRef.current;
    if (!root2) return;
    const btns = Array.from(root2.querySelectorAll("button"));
    const idx = options.findIndex((o) => o.value === selected);
    const btn = btns[idx];
    if (btn) setThumb({ left: btn.offsetLeft, width: btn.offsetWidth });
  }, [options, selected]);
  useLayoutEffect(() => {
    updateThumb();
    const onResize = () => updateThumb();
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [updateThumb]);
  const select = (o) => {
    if (disabled || o.disabled) return;
    if (!isControlled) setInner(o.value);
    onChange == null ? void 0 : onChange(o.value);
  };
  return /* @__PURE__ */ jsxs(
    "div",
    {
      ref: (node) => {
        rootRef.current = node;
        if (typeof ref === "function") ref(node);
        else if (ref) ref.current = node;
      },
      className: cx("ui-segmented", size !== "md" && `ui-size-${size}`, className),
      "aria-label": ariaLabel,
      "aria-disabled": disabled || void 0,
      style,
      children: [
        /* @__PURE__ */ jsx(
          "span",
          {
            className: "thumb",
            style: { left: `${thumb.left}px`, width: `${thumb.width}px` }
          }
        ),
        options.map((o) => /* @__PURE__ */ jsx(
          "button",
          {
            type: "button",
            "aria-pressed": o.value === selected,
            disabled: disabled || o.disabled,
            onClick: () => select(o),
            children: o.label
          },
          String(o.value)
        ))
      ]
    }
  );
});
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
function toSize(v) {
  if (v == null) return void 0;
  return typeof v === "number" ? `${v}px` : v;
}
const Skeleton = forwardRef(function Skeleton2({ shape = "rect", width, height, active = true, className, style }, ref) {
  const shapeStyle = {};
  if (shape === "circle") {
    const size = toSize(width ?? height ?? 40);
    shapeStyle.width = size;
    shapeStyle.height = size ?? toSize(height ?? 40);
    shapeStyle.borderRadius = "50%";
  } else if (shape === "text") {
    if (height != null) shapeStyle.height = toSize(height);
    else if (!(style == null ? void 0 : style.height)) shapeStyle.height = "14px";
    if (width != null) shapeStyle.width = toSize(width);
  } else {
    if (width != null) shapeStyle.width = toSize(width);
    if (height != null) shapeStyle.height = toSize(height);
  }
  return /* @__PURE__ */ jsx(
    "div",
    {
      ref,
      className: cx("ui-skeleton", className),
      role: "presentation",
      "aria-hidden": !active ? void 0 : void 0,
      "data-active": active ? "true" : "false",
      style: { ...shapeStyle, ...style }
    }
  );
});
function formatVal(v, fmt2) {
  if (typeof fmt2 === "function") return fmt2(v);
  if (fmt2 === "pct") return (v >= 0 ? "+" : "") + v.toFixed(1) + "%";
  return String(v);
}
function decimalsOf(n) {
  const s = String(n);
  const i = s.indexOf(".");
  return i < 0 ? 0 : s.length - i - 1;
}
function clampStep(v, min, max, step) {
  const s = step || 1;
  const snapped = min + Math.round((v - min) / s) * s;
  const d = Math.max(decimalsOf(min), decimalsOf(s));
  const val = d > 0 ? Number(snapped.toFixed(d)) : snapped;
  return Math.min(max, Math.max(min, val));
}
const Slider = forwardRef(function Slider2({
  min = 0,
  max = 100,
  step = 1,
  value,
  defaultValue,
  format = "num",
  onChange,
  className,
  style,
  minLabel = "最小值",
  maxLabel = "最大值"
}, ref) {
  const isControlled = value != null;
  const [inner, setInner] = useState(
    () => defaultValue ?? [min, max]
  );
  const lo = isControlled ? Math.min(value[0], value[1]) : inner[0];
  const hi = isControlled ? Math.max(value[0], value[1]) : inner[1];
  const dragCleanupRef = useRef(null);
  useEffect(() => () => {
    var _a;
    return (_a = dragCleanupRef.current) == null ? void 0 : _a.call(dragCleanupRef);
  }, []);
  const trackRef = useRef(null);
  const range = max - min || 1;
  const commit = useCallback(
    (next) => {
      if (!isControlled) setInner(next);
      onChange == null ? void 0 : onChange(next);
    },
    [isControlled, onChange]
  );
  const pct = useCallback((v) => (v - min) / range * 100, [min, range]);
  const valFromX = useCallback(
    (clientX) => {
      const r = trackRef.current.getBoundingClientRect();
      let p = (clientX - r.left) / r.width;
      p = Math.min(1, Math.max(0, p));
      return clampStep(min + p * range, min, max, step);
    },
    [min, max, range, step]
  );
  const startDrag = (handle) => (e) => {
    e.preventDefault();
    const move = (ev) => {
      const v = valFromX(ev.clientX);
      const next = handle === 0 ? [Math.min(v, hi), hi] : [lo, Math.max(v, lo)];
      commit(next);
    };
    const cleanup = () => {
      document.removeEventListener("pointermove", move);
      document.removeEventListener("pointerup", cleanup);
      dragCleanupRef.current = null;
    };
    dragCleanupRef.current = cleanup;
    document.addEventListener("pointermove", move);
    document.addEventListener("pointerup", cleanup);
  };
  const onKey = (handle) => (e) => {
    let d = 0;
    if (e.key === "ArrowLeft" || e.key === "ArrowDown") d = -step;
    else if (e.key === "ArrowRight" || e.key === "ArrowUp") d = step;
    else if (e.key === "Home") d = handle === 0 ? min - lo : min - hi;
    else if (e.key === "End") d = handle === 0 ? max - lo : max - hi;
    else return;
    e.preventDefault();
    const next = handle === 0 ? [Math.min(Math.max(min, lo + d), hi), hi] : [lo, Math.max(Math.min(max, hi + d), lo)];
    commit(next);
  };
  const pLo = pct(lo);
  const pHi = pct(hi);
  return /* @__PURE__ */ jsxs("div", { className: cx("ui-slider-wrap", className), style, ref, children: [
    /* @__PURE__ */ jsx("div", { className: "ui-slider", children: /* @__PURE__ */ jsxs("div", { className: "ui-slider-track", ref: trackRef, children: [
      /* @__PURE__ */ jsx(
        "div",
        {
          className: "ui-slider-fill",
          style: { left: `${pLo}%`, width: `${pHi - pLo}%` }
        }
      ),
      /* @__PURE__ */ jsx(
        "div",
        {
          className: "ui-slider-thumb",
          "data-handle": "0",
          tabIndex: 0,
          role: "slider",
          "aria-valuemin": min,
          "aria-valuemax": max,
          "aria-valuenow": lo,
          "aria-label": minLabel,
          style: { left: `${pLo}%` },
          onPointerDown: startDrag(0),
          onKeyDown: onKey(0)
        }
      ),
      /* @__PURE__ */ jsx(
        "div",
        {
          className: "ui-slider-thumb",
          "data-handle": "1",
          tabIndex: 0,
          role: "slider",
          "aria-valuemin": min,
          "aria-valuemax": max,
          "aria-valuenow": hi,
          "aria-label": maxLabel,
          style: { left: `${pHi}%` },
          onPointerDown: startDrag(1),
          onKeyDown: onKey(1)
        }
      )
    ] }) }),
    /* @__PURE__ */ jsxs("div", { className: "ui-slider-vals", children: [
      /* @__PURE__ */ jsx("span", { className: "s-min", children: formatVal(lo, format) }),
      /* @__PURE__ */ jsx("span", { className: "s-max", children: formatVal(hi, format) })
    ] })
  ] });
});
const trendClass = (t) => t == null ? void 0 : `ui-num--${t}`;
const Stat = forwardRef(function Stat2({ label, value, prefix, suffix, delta, trend, className, style }, ref) {
  return /* @__PURE__ */ jsxs("div", { ref, className: cx("ui-stat", className), style, children: [
    label != null && /* @__PURE__ */ jsx("span", { className: "label", children: label }),
    value != null && /* @__PURE__ */ jsxs(
      "span",
      {
        className: cx("value", "ui-num", trendClass(trend)),
        "data-num": trend,
        children: [
          prefix,
          value,
          suffix
        ]
      }
    ),
    delta != null && /* @__PURE__ */ jsx("span", { className: cx("delta", trendClass(trend)), "data-num": trend, children: delta })
  ] });
});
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
const Switch = forwardRef(function Switch2({
  checked,
  defaultChecked = false,
  onChange,
  size = "md",
  disabled = false,
  label,
  className,
  style
}, ref) {
  const isControlled = checked != null;
  const [inner, setInner] = useState(defaultChecked);
  const on = isControlled ? checked : inner;
  const toggle = () => {
    if (disabled) return;
    const next = !on;
    if (!isControlled) setInner(next);
    onChange == null ? void 0 : onChange(next);
  };
  return /* @__PURE__ */ jsx(
    "button",
    {
      ref,
      type: "button",
      role: "switch",
      "aria-checked": on,
      "aria-label": label,
      className: cx("ui-switch", size !== "md" && `ui-size-${size}`, className),
      disabled,
      onClick: toggle,
      style
    }
  );
});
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
const CLOSE_STYLE = {
  border: "none",
  background: "transparent",
  color: "currentColor",
  cursor: "pointer",
  display: "inline-flex",
  alignItems: "center",
  padding: 0,
  marginLeft: "2px",
  fontSize: "inherit",
  lineHeight: 1
};
const Tag = forwardRef(function Tag2({ type = "default", closable = false, color, icon, onClose, className, style, children }, ref) {
  const customStyle = color ? { color, borderColor: color } : void 0;
  return /* @__PURE__ */ jsxs(
    "span",
    {
      ref,
      className: cx(
        "ui-tag",
        type !== "default" && `ui-tag--${type}`,
        closable && "ui-tag--closable",
        className
      ),
      style: { ...customStyle, ...style },
      children: [
        icon != null && /* @__PURE__ */ jsx("span", { className: "ui-icon", children: icon }),
        children,
        closable && /* @__PURE__ */ jsx("button", { type: "button", className: "ui-tag-close", "aria-label": "关闭", style: CLOSE_STYLE, onClick: onClose, children: /* @__PURE__ */ jsx("span", { "aria-hidden": "true", children: "×" }) })
      ]
    }
  );
});
const Toast = forwardRef(function Toast2({ show = false, content, icon, children, className, style }, ref) {
  return /* @__PURE__ */ jsxs(
    "div",
    {
      ref,
      className: cx("ui-toast", "ui-glass", show && "show", className),
      role: "status",
      "aria-live": "polite",
      style,
      children: [
        icon != null && /* @__PURE__ */ jsx("span", { className: "ui-icon", children: icon }),
        children ?? content
      ]
    }
  );
});
const Tooltip = forwardRef(function Tooltip2({
  content,
  variant = "surface",
  placement = "top",
  open: openProp,
  defaultOpen = false,
  onOpenChange,
  delay = 0,
  disabled = false,
  id,
  className,
  style,
  children
}, ref) {
  const isControlled = openProp != null;
  const [innerOpen, setInnerOpen] = useState(defaultOpen);
  const open = isControlled ? openProp : innerOpen;
  const autoId = useId();
  const tipId = id ?? autoId;
  const hideTimer = useRef(void 0);
  const showTimer = useRef(void 0);
  useEffect(() => () => {
    window.clearTimeout(hideTimer.current);
    window.clearTimeout(showTimer.current);
  }, []);
  const setOpen = useCallback(
    (next) => {
      if (!isControlled) setInnerOpen(next);
      onOpenChange == null ? void 0 : onOpenChange(next);
    },
    [isControlled, onOpenChange]
  );
  const clearTimers = () => {
    window.clearTimeout(hideTimer.current);
    window.clearTimeout(showTimer.current);
  };
  const show = useCallback(() => {
    if (disabled) return;
    clearTimers();
    showTimer.current = window.setTimeout(() => setOpen(true), delay);
  }, [disabled, delay, setOpen]);
  const hide = useCallback(() => {
    if (disabled) return;
    clearTimers();
    hideTimer.current = window.setTimeout(() => setOpen(false), 120);
  }, [disabled, setOpen]);
  const onMouseEnter = () => show();
  const onMouseLeave = () => hide();
  const onFocusIn = () => show();
  const onFocusOut = (e) => {
    if (e.currentTarget.contains(e.relatedTarget)) return;
    hide();
  };
  const onKeyDown = (e) => {
    if (e.key === "Escape" && open) {
      setOpen(false);
      const t = e.currentTarget.querySelector("[aria-describedby]") || e.currentTarget.firstElementChild;
      t == null ? void 0 : t.focus();
    }
  };
  const trigger = (() => {
    if (!children || typeof children !== "object" || Array.isArray(children)) return children;
    try {
      return React.cloneElement(children, {
        "aria-describedby": tipId
      });
    } catch {
      return children;
    }
  })();
  return /* @__PURE__ */ jsxs(
    "span",
    {
      ref,
      className: cx(
        "ui-tip",
        variant === "surface" && "ui-tip--surface",
        placement !== "top" && `ui-tip--${placement}`,
        open && "is-open",
        className
      ),
      style,
      onMouseEnter: disabled ? void 0 : onMouseEnter,
      onMouseLeave: disabled ? void 0 : onMouseLeave,
      onFocus: disabled ? void 0 : onFocusIn,
      onBlur: disabled ? void 0 : onFocusOut,
      onKeyDown: disabled ? void 0 : onKeyDown,
      children: [
        trigger,
        /* @__PURE__ */ jsx(
          "span",
          {
            className: "bubble",
            role: "tooltip",
            id: tipId,
            "aria-hidden": open ? void 0 : true,
            children: content
          }
        )
      ]
    }
  );
});
function parentKeys(nodes, acc = []) {
  var _a;
  for (const n of nodes) {
    if ((_a = n.children) == null ? void 0 : _a.length) {
      acc.push(n.key);
      parentKeys(n.children, acc);
    }
  }
  return acc;
}
const Tree = forwardRef(function Tree2({
  data,
  checkable = true,
  defaultExpandedKeys,
  defaultCheckedKeys,
  expandedKeys,
  checkedKeys,
  onExpand,
  onCheck,
  className,
  style,
  "aria-label": ariaLabel = "树"
}, ref) {
  const isExpControlled = expandedKeys != null;
  const isChkControlled = checkedKeys != null;
  const [expandedInner, setExpandedInner] = useState(
    () => defaultExpandedKeys ?? parentKeys(data)
  );
  const [checkedInner, setCheckedInner] = useState(
    () => defaultCheckedKeys ?? []
  );
  const expanded = isExpControlled ? expandedKeys : expandedInner;
  const checked = isChkControlled ? checkedKeys : checkedInner;
  const expandedSet = useMemo(() => new Set(expanded), [expanded]);
  const checkedSet = useMemo(() => new Set(checked), [checked]);
  const toggleExpand = useCallback(
    (key) => {
      const isOpen = expandedSet.has(key);
      const next = isOpen ? expanded.filter((k) => k !== key) : [...expanded, key];
      if (!isExpControlled) setExpandedInner(next);
      onExpand == null ? void 0 : onExpand(next, { key, expanded: !isOpen });
    },
    [expanded, expandedSet, isExpControlled, onExpand]
  );
  const toggleCheck = useCallback(
    (key) => {
      const isOn = checkedSet.has(key);
      const next = isOn ? checked.filter((k) => k !== key) : [...checked, key];
      if (!isChkControlled) setCheckedInner(next);
      onCheck == null ? void 0 : onCheck(next, { key, checked: !isOn });
    },
    [checked, checkedSet, isChkControlled, onCheck]
  );
  const renderNode = (node) => {
    var _a;
    const hasChildren = !!((_a = node.children) == null ? void 0 : _a.length);
    const isOpen = expandedSet.has(node.key);
    const isOn = checkedSet.has(node.key);
    return /* @__PURE__ */ jsxs(
      "li",
      {
        className: cx(
          "ui-tree-node",
          !hasChildren && "ui-tree-leaf",
          !isOpen && "is-collapsed"
        ),
        role: "treeitem",
        "aria-expanded": hasChildren ? isOpen : void 0,
        children: [
          /* @__PURE__ */ jsxs(
            "div",
            {
              className: "ui-tree-row",
              onClick: (e) => {
                if (e.target.closest(".ui-tree-check")) return;
                if (hasChildren) toggleExpand(node.key);
              },
              children: [
                /* @__PURE__ */ jsx(
                  "span",
                  {
                    className: "ui-tree-caret ui-icon",
                    onClick: (e) => {
                      e.stopPropagation();
                      if (hasChildren) toggleExpand(node.key);
                    },
                    children: /* @__PURE__ */ jsx(IconCaret, { strokeWidth: 2.4 })
                  }
                ),
                checkable && /* @__PURE__ */ jsx(
                  "input",
                  {
                    type: "checkbox",
                    className: "ui-tree-check",
                    checked: isOn,
                    "aria-label": `选择 ${node.label}`,
                    onChange: () => toggleCheck(node.key),
                    onClick: (e) => e.stopPropagation()
                  }
                ),
                /* @__PURE__ */ jsx("span", { className: "ui-tree-label", children: node.label }),
                node.count != null && /* @__PURE__ */ jsx("span", { className: "ui-tree-count", children: node.count })
              ]
            }
          ),
          hasChildren && isOpen && /* @__PURE__ */ jsx("ul", { className: "ui-tree-children", children: node.children.map(renderNode) })
        ]
      },
      node.key
    );
  };
  return /* @__PURE__ */ jsx("div", { className: cx("ui-tree", className), style, ref, role: "tree", "aria-label": ariaLabel, children: /* @__PURE__ */ jsx("ul", { className: "ui-tree-children", children: data.map(renderNode) }) });
});
function computeRange(scrollTop, clientHeight, total, rowHeight, buffer) {
  const ch = clientHeight || 320;
  const start = Math.floor(scrollTop / rowHeight);
  const vis = Math.ceil(ch / rowHeight) + buffer * 2;
  const s = Math.max(0, start - buffer);
  const e = Math.min(total, s + vis);
  return [s, e];
}
const VirtualTable = forwardRef(
  function VirtualTable2({
    rows,
    columns,
    rowHeight = 33,
    buffer = 6,
    ariaLabel,
    className,
    style
  }, ref) {
    const innerRef = useRef(null);
    const total = rows.length;
    const [range, setRange] = useState([0, 0]);
    const gridStyle = useMemo(
      () => ({
        gridTemplateColumns: columns.map((c) => c.width || "1fr").join(" ")
      }),
      [columns]
    );
    const recompute = useCallback(() => {
      const el = innerRef.current;
      if (!el) return;
      setRange(computeRange(el.scrollTop, el.clientHeight, total, rowHeight, buffer));
    }, [total, rowHeight, buffer]);
    useLayoutEffect(() => {
      recompute();
    }, [recompute]);
    useEffect(() => {
      window.addEventListener("resize", recompute);
      return () => window.removeEventListener("resize", recompute);
    }, [recompute]);
    const onScroll = useCallback(() => recompute(), [recompute]);
    const setRef = useCallback(
      (el) => {
        innerRef.current = el;
        if (typeof ref === "function") ref(el);
        else if (ref) ref.current = el;
      },
      [ref]
    );
    const [s, e] = range;
    const windowRows = [];
    for (let i = s; i < e; i++) {
      const row = rows[i];
      if (!row) continue;
      windowRows.push(
        /* @__PURE__ */ jsx(
          "div",
          {
            className: "ui-vtable-row",
            style: {
              ...gridStyle,
              transform: `translateY(${i * rowHeight}px)`
            },
            children: columns.map((col) => {
              var _a;
              const t = (_a = col.trend) == null ? void 0 : _a.call(col, row);
              return /* @__PURE__ */ jsx(
                "span",
                {
                  className: cx(
                    col.sticky && "sticky-col",
                    col.numeric && "ui-num",
                    t && `ui-num--${t}`
                  ),
                  "data-num": col.numeric || void 0,
                  children: row[col.key]
                },
                col.key
              );
            })
          },
          i
        )
      );
    }
    return /* @__PURE__ */ jsxs(Fragment, { children: [
      /* @__PURE__ */ jsxs(
        "div",
        {
          ref: setRef,
          className: cx("ui-vtable", className),
          style,
          "aria-label": ariaLabel,
          onScroll,
          children: [
            /* @__PURE__ */ jsx("div", { className: "ui-vtable-head", style: gridStyle, children: columns.map((col) => /* @__PURE__ */ jsx(
              "span",
              {
                className: cx(col.sticky && "sticky-col"),
                "data-num": col.numeric || void 0,
                children: col.title
              },
              col.key
            )) }),
            /* @__PURE__ */ jsx("div", { className: "ui-vtable-viewport", style: { height: total * rowHeight }, children: windowRows })
          ]
        }
      ),
      /* @__PURE__ */ jsxs("div", { className: "ui-vtable-meta", children: [
        "渲染 ",
        e - s,
        " 行 / 共 ",
        total,
        " 行"
      ] })
    ] });
  }
);
var createRoot;
var m = require$$0;
if (process.env.NODE_ENV === "production") {
  createRoot = m.createRoot;
  m.hydrateRoot;
} else {
  var i = m.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED;
  createRoot = function(c, o) {
    i.usingClientEntryPoint = true;
    try {
      return m.createRoot(c, o);
    } finally {
      i.usingClientEntryPoint = false;
    }
  };
}
let container$1 = null;
let root$1 = null;
let timer$1 = null;
function ensureMount$1() {
  if (!container$1) {
    container$1 = document.createElement("div");
    document.body.appendChild(container$1);
    root$1 = createRoot(container$1);
  }
  return root$1;
}
function render$1(show, content, icon) {
  ensureMount$1().render(
    createElement(Toast, { show, content, icon })
  );
}
function toast(content, options) {
  const duration = (options == null ? void 0 : options.duration) ?? 2400;
  render$1(true, content, options == null ? void 0 : options.icon);
  if (timer$1) clearTimeout(timer$1);
  if (duration > 0) {
    timer$1 = setTimeout(() => render$1(false, content, options == null ? void 0 : options.icon), duration);
  }
}
let container = null;
let root = null;
let timer = null;
function ensureMount() {
  if (!container) {
    container = document.createElement("div");
    document.body.appendChild(container);
    root = createRoot(container);
  }
  return root;
}
function render(show, text, type) {
  ensureMount().render(createElement(Message, { show, type, content: text }));
}
function showMessage(text, type = "info", duration = 2600) {
  render(true, text, type);
  if (timer) clearTimeout(timer);
  if (duration > 0) {
    timer = setTimeout(() => render(false, text, type), duration);
  }
}
const EMPTY = { brand: "", up: "", down: "", text: "", grid: "", bg: "" };
function uniChartTheme() {
  if (typeof document === "undefined") return EMPTY;
  const cs = getComputedStyle(document.documentElement);
  const g = (n) => cs.getPropertyValue(n).trim();
  return {
    brand: g("--ui-color-brand"),
    up: g("--ui-color-up"),
    down: g("--ui-color-down"),
    text: g("--ui-text-muted"),
    grid: g("--ui-border"),
    bg: g("--ui-bg-elevated")
  };
}
function useChartTheme() {
  const [theme, setTheme] = useState(() => uniChartTheme());
  useEffect(() => {
    if (typeof document === "undefined" || typeof MutationObserver === "undefined") return;
    setTheme(uniChartTheme());
    const obs = new MutationObserver(() => setTheme(uniChartTheme()));
    obs.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme", "data-mkt", "style"]
    });
    return () => obs.disconnect();
  }, []);
  return theme;
}
export {
  Accordion,
  Avatar,
  Badge,
  Breadcrumb,
  Button,
  Carousel,
  ContextMenu,
  DataTable,
  DatePicker,
  Dialog,
  Drawer,
  Empty,
  Form,
  Input,
  Message,
  NumberInput,
  Pagination,
  Popover,
  Progress,
  Search,
  Segmented,
  Select,
  Skeleton,
  Slider,
  Stat,
  Steps,
  Switch,
  Tabs,
  Tag,
  Toast,
  Tooltip,
  Tree,
  VirtualTable,
  showMessage,
  toast,
  uniChartTheme,
  useChartTheme
};
//# sourceMappingURL=react.js.map
