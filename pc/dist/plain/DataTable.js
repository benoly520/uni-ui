import { signal, createEl, effect, stringify, when, each, insert } from "plain";
import { cx } from "./_shared.js";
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
function DataTable(props) {
  const compact = () => props.compact ?? false;
  const selectable = () => props.selectable ?? false;
  const rowKey = () => props.rowKey ?? "id";
  const isSortControlled = () => props.sortKey != null;
  const sortInner = signal({
    key: props.defaultSortKey,
    dir: props.defaultSortDir || "asc"
  });
  const curSort = () => isSortControlled() ? { key: props.sortKey, dir: props.sortDir || "asc" } : sortInner();
  const isSelControlled = () => props.selectedKeys != null;
  const selInner = signal([]);
  const selected = () => isSelControlled() ? props.selectedKeys : selInner();
  const selectedSet = () => new Set(selected());
  const dataRows = () => props.data;
  const columnsArr = () => props.columns;
  const displayed = () => {
    const s = curSort();
    if (!s.key) return dataRows();
    const col = columnsArr().find((c) => c.key === s.key);
    return sortRows(dataRows(), s.key, s.dir, !!(col == null ? void 0 : col.numeric));
  };
  const handleSort = (col) => {
    var _a;
    if (!col.sortable) return;
    const cur = curSort();
    const isSorted = cur.key === col.key;
    const asc = !isSorted || cur.dir === "desc";
    const nextDir = asc ? "asc" : "desc";
    if (!isSortControlled()) sortInner.set({ key: col.key, dir: nextDir });
    (_a = props.onSort) == null ? void 0 : _a.call(props, col.key, nextDir);
  };
  const commitSel = (next) => {
    var _a;
    if (!isSelControlled()) selInner.set(next);
    (_a = props.onSelect) == null ? void 0 : _a.call(props, next);
  };
  const toggleRow = (key) => {
    const s = selectedSet();
    const next = s.has(key) ? selected().filter((k) => k !== key) : [...selected(), key];
    commitSel(next);
  };
  const allChecked = () => {
    const d = displayed();
    return d.length > 0 && d.every((r) => selectedSet().has(r[rowKey()]));
  };
  const toggleAll = () => {
    if (allChecked()) {
      const removeKeys = new Set(displayed().map((r) => r[rowKey()]));
      commitSel(selected().filter((k) => !removeKeys.has(k)));
    } else {
      const add = displayed().map((r) => r[rowKey()]);
      commitSel(Array.from(/* @__PURE__ */ new Set([...selected(), ...add])));
    }
  };
  {
    const __f1 = document.createDocumentFragment();
    const __el2 = createEl("div", __f1);
    effect(() => {
      const __v = props.id;
      if (__v == null) __el2.removeAttribute("id");
      else __el2.id = __v;
    });
    effect(() => {
      __el2.className = stringify(cx(
        "ui-table",
        compact() && "ui-table--compact",
        selectable() && "ui-table--selectable",
        props.className
      ));
    });
    effect(() => {
      const __s = props.style;
      if (typeof __s === "string") __el2.setAttribute("style", __s);
      else Object.assign(__el2.style, __s);
    });
    const __el3 = createEl("table", __el2);
    const __el4 = createEl("thead", __el3);
    const __el5 = createEl("tr", __el4);
    when(__el5, () => selectable(), () => {
      const __f6 = document.createDocumentFragment();
      const __el7 = createEl("th", __f6);
      __el7.setAttribute("class", "col-check");
      const __el8 = createEl("input", __el7);
      __el8.setAttribute("type", "checkbox");
      __el8.setAttribute("class", "row-check-all");
      __el8.setAttribute("aria-label", "全选");
      effect(() => {
        __el8.checked = allChecked();
      });
      __el8.addEventListener("change", (e) => {
        toggleAll();
        e.target.checked = allChecked();
      });
      __el7.appendChild(__el8);
      __f6.appendChild(__el7);
      return __f6;
    }, null);
    each(__el5, () => columnsArr(), (col) => {
      const isSorted = () => curSort().key === col.key;
      const __f9 = document.createDocumentFragment();
      const __el10 = createEl("th", __f9);
      effect(() => {
        __el10.className = stringify(cx(
          col.sticky && "sticky-col",
          col.sortable && "ui-th--sortable",
          isSorted() && "is-sorted"
        ));
      });
      effect(() => {
        const __v = col.key;
        if (__v === false || __v == null) __el10.removeAttribute("data-key");
        else __el10.setAttribute("data-key", stringify(__v));
      });
      effect(() => {
        const __v = col.numeric || void 0;
        if (__v === false || __v == null) __el10.removeAttribute("data-num");
        else __el10.setAttribute("data-num", stringify(__v));
      });
      effect(() => {
        const __v = isSorted() ? curSort().dir : void 0;
        if (__v === false || __v == null) __el10.removeAttribute("data-dir");
        else __el10.setAttribute("data-dir", stringify(__v));
      });
      __el10.addEventListener("click", () => handleSort(col));
      insert(__el10, () => col.title);
      when(__el10, () => col.sortable, () => {
        const __f11 = document.createDocumentFragment();
        const __el12 = createEl("span", __f11);
        __el12.setAttribute("class", "arrow");
        __el12.appendChild(document.createTextNode("▾"));
        __f11.appendChild(__el12);
        return __f11;
      }, null);
      __f9.appendChild(__el10);
      return __f9;
    });
    __el4.appendChild(__el5);
    __el3.appendChild(__el4);
    const __el13 = createEl("tbody", __el3);
    each(__el13, () => displayed(), (row, ri) => {
      const key = row[rowKey()];
      const isSel = () => selectedSet().has(key);
      const __f14 = document.createDocumentFragment();
      const __el15 = createEl("tr", __f14);
      effect(() => {
        __el15.className = stringify(cx(isSel() && "is-selected"));
      });
      effect(() => {
        const __v = isSel() || void 0;
        if (__v === false || __v == null) __el15.removeAttribute("aria-selected");
        else __el15.setAttribute("aria-selected", stringify(__v));
      });
      __el15.addEventListener("click", (e) => {
        if (selectable() && e.target.closest(".col-check")) return;
        if (selectable()) toggleRow(key);
      });
      when(__el15, () => selectable(), () => {
        const __f16 = document.createDocumentFragment();
        const __el17 = createEl("td", __f16);
        __el17.setAttribute("class", "col-check");
        const __el18 = createEl("input", __el17);
        __el18.setAttribute("type", "checkbox");
        __el18.setAttribute("class", "row-check");
        __el18.setAttribute("aria-label", "选择");
        effect(() => {
          __el18.checked = isSel();
        });
        __el18.addEventListener("change", (e) => {
          toggleRow(key);
          e.target.checked = isSel();
        });
        __el18.addEventListener("click", (e) => e.stopPropagation());
        __el17.appendChild(__el18);
        __f16.appendChild(__el17);
        return __f16;
      }, null);
      each(__el15, () => columnsArr(), (col) => {
        const __f19 = document.createDocumentFragment();
        const __el20 = createEl("td", __f19);
        effect(() => {
          __el20.className = stringify(cx(col.sticky && "sticky-col", col.numeric && "ui-num"));
        });
        effect(() => {
          const __v = col.numeric || void 0;
          if (__v === false || __v == null) __el20.removeAttribute("data-num");
          else __el20.setAttribute("data-num", stringify(__v));
        });
        when(__el20, () => col.render, () => {
          const __f21 = document.createDocumentFragment();
          insert(__f21, () => col.render(row, ri));
          return __f21;
        }, () => {
          const __f22 = document.createDocumentFragment();
          insert(__f22, () => row[col.key]);
          return __f22;
        });
        __f19.appendChild(__el20);
        return __f19;
      });
      __f14.appendChild(__el15);
      return __f14;
    });
    __el3.appendChild(__el13);
    __el2.appendChild(__el3);
    __f1.appendChild(__el2);
    return __f1;
  }
}
export {
  DataTable
};
//# sourceMappingURL=DataTable.js.map
