import { jsx, jsxs } from "react/jsx-runtime";
import { forwardRef, useState, useMemo, useCallback } from "react";
import { cx } from "../utils/cx.js";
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
export {
  DataTable
};
//# sourceMappingURL=DataTable.js.map
