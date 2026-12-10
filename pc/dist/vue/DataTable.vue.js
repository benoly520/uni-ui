import { defineComponent, computed, ref, openBlock, createElementBlock, normalizeClass, createElementVNode, createCommentVNode, Fragment, renderList, createTextVNode, toDisplayString, withModifiers } from "vue";
const _hoisted_1 = {
  key: 0,
  class: "col-check"
};
const _hoisted_2 = ["checked"];
const _hoisted_3 = ["data-key", "data-num", "data-dir", "onClick"];
const _hoisted_4 = {
  key: 0,
  class: "arrow"
};
const _hoisted_5 = ["aria-selected", "onClick"];
const _hoisted_6 = {
  key: 0,
  class: "col-check"
};
const _hoisted_7 = ["checked", "onChange"];
const _hoisted_8 = ["data-num"];
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "DataTable",
  props: {
    columns: {},
    data: {},
    compact: { type: Boolean, default: false },
    selectable: { type: Boolean, default: false },
    rowKey: { default: "id" },
    sortKey: {},
    sortDir: {},
    defaultSortKey: {},
    defaultSortDir: { default: "asc" },
    selectedKeys: {}
  },
  emits: ["sort", "select"],
  setup(__props, { emit: __emit }) {
    const props = __props;
    const emit = __emit;
    const isSortControlled = computed(() => props.sortKey != null);
    const sortInner = ref({
      key: props.defaultSortKey,
      dir: props.defaultSortDir
    });
    const curSort = computed(
      () => isSortControlled.value ? { key: props.sortKey, dir: props.sortDir ?? "asc" } : sortInner.value
    );
    const isSelControlled = computed(() => props.selectedKeys != null);
    const selInner = ref([]);
    const selected = computed(
      () => isSelControlled.value ? props.selectedKeys : selInner.value
    );
    const selectedSet = computed(() => new Set(selected.value));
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
    const displayed = computed(() => {
      if (!curSort.value.key) return props.data;
      const col = props.columns.find((c) => c.key === curSort.value.key);
      return sortRows(props.data, curSort.value.key, curSort.value.dir, !!(col == null ? void 0 : col.numeric));
    });
    function handleSort(col) {
      if (!col.sortable) return;
      const isSorted = curSort.value.key === col.key;
      const asc = !isSorted || curSort.value.dir === "desc";
      const nextDir = asc ? "asc" : "desc";
      if (!isSortControlled.value) sortInner.value = { key: col.key, dir: nextDir };
      emit("sort", col.key, nextDir);
    }
    function commitSel(next) {
      if (!isSelControlled.value) selInner.value = next;
      emit("select", next);
    }
    function toggleRow(key) {
      const next = selectedSet.value.has(key) ? selected.value.filter((k) => k !== key) : [...selected.value, key];
      commitSel(next);
    }
    const allChecked = computed(
      () => displayed.value.length > 0 && displayed.value.every((r) => selectedSet.value.has(r[props.rowKey]))
    );
    function toggleAll() {
      if (allChecked.value) {
        const remove = new Set(displayed.value.map((r) => r[props.rowKey]));
        commitSel(selected.value.filter((k) => !remove.has(k)));
      } else {
        const add = displayed.value.map((r) => r[props.rowKey]);
        commitSel(Array.from(/* @__PURE__ */ new Set([...selected.value, ...add])));
      }
    }
    function onRowCheck(e, key) {
      toggleRow(key);
      e.target.checked = selectedSet.value.has(key);
    }
    function onAllCheck(e) {
      toggleAll();
      e.target.checked = allChecked.value;
    }
    function onRowClick(e, key) {
      if (props.selectable && e.target.closest(".col-check")) return;
      if (props.selectable) toggleRow(key);
    }
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", {
        class: normalizeClass(["ui-table", [
          __props.compact && "ui-table--compact",
          __props.selectable && "ui-table--selectable"
        ]])
      }, [
        createElementVNode("table", null, [
          createElementVNode("thead", null, [
            createElementVNode("tr", null, [
              __props.selectable ? (openBlock(), createElementBlock("th", _hoisted_1, [
                createElementVNode("input", {
                  type: "checkbox",
                  class: "row-check-all",
                  "aria-label": "全选",
                  checked: allChecked.value,
                  onChange: onAllCheck
                }, null, 40, _hoisted_2)
              ])) : createCommentVNode("", true),
              (openBlock(true), createElementBlock(Fragment, null, renderList(__props.columns, (col) => {
                return openBlock(), createElementBlock("th", {
                  key: col.key,
                  class: normalizeClass([
                    col.sticky && "sticky-col",
                    col.sortable && "ui-th--sortable",
                    curSort.value.key === col.key && "is-sorted"
                  ]),
                  "data-key": col.key,
                  "data-num": col.numeric || void 0,
                  "data-dir": curSort.value.key === col.key ? curSort.value.dir : void 0,
                  onClick: ($event) => handleSort(col)
                }, [
                  createTextVNode(toDisplayString(col.title) + " ", 1),
                  col.sortable ? (openBlock(), createElementBlock("span", _hoisted_4, "▾")) : createCommentVNode("", true)
                ], 10, _hoisted_3);
              }), 128))
            ])
          ]),
          createElementVNode("tbody", null, [
            (openBlock(true), createElementBlock(Fragment, null, renderList(displayed.value, (row, ri) => {
              return openBlock(), createElementBlock("tr", {
                key: row[__props.rowKey],
                class: normalizeClass(selectedSet.value.has(row[__props.rowKey]) && "is-selected"),
                "aria-selected": selectedSet.value.has(row[__props.rowKey]) || void 0,
                onClick: ($event) => onRowClick($event, row[__props.rowKey])
              }, [
                __props.selectable ? (openBlock(), createElementBlock("td", _hoisted_6, [
                  createElementVNode("input", {
                    type: "checkbox",
                    class: "row-check",
                    "aria-label": "选择",
                    checked: selectedSet.value.has(row[__props.rowKey]),
                    onChange: ($event) => onRowCheck($event, row[__props.rowKey]),
                    onClick: _cache[0] || (_cache[0] = withModifiers(() => {
                    }, ["stop"]))
                  }, null, 40, _hoisted_7)
                ])) : createCommentVNode("", true),
                (openBlock(true), createElementBlock(Fragment, null, renderList(__props.columns, (col) => {
                  return openBlock(), createElementBlock("td", {
                    key: col.key,
                    class: normalizeClass([col.sticky && "sticky-col", col.numeric && "ui-num"]),
                    "data-num": col.numeric || void 0
                  }, [
                    col.render ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
                      createTextVNode(toDisplayString(col.render(row, ri)), 1)
                    ], 64)) : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
                      createTextVNode(toDisplayString(row[col.key]), 1)
                    ], 64))
                  ], 10, _hoisted_8);
                }), 128))
              ], 10, _hoisted_5);
            }), 128))
          ])
        ])
      ], 2);
    };
  }
});
export {
  _sfc_main as default
};
//# sourceMappingURL=DataTable.vue.js.map
