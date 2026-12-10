import { jsx, jsxs, Fragment } from "react/jsx-runtime";
import { forwardRef, useRef, useState, useMemo, useCallback, useLayoutEffect, useEffect } from "react";
import { cx } from "../utils/cx.js";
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
export {
  VirtualTable
};
//# sourceMappingURL=VirtualTable.js.map
