import { defineComponent, ref, computed, watch, onMounted, onBeforeUnmount, openBlock, createElementBlock, Fragment, createElementVNode, normalizeStyle, renderList, normalizeClass, toDisplayString } from "vue";
const _hoisted_1 = ["aria-label"];
const _hoisted_2 = ["data-num"];
const _hoisted_3 = ["data-num"];
const _hoisted_4 = { class: "ui-vtable-meta" };
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "VirtualTable",
  props: {
    rows: {},
    columns: {},
    rowHeight: { default: 33 },
    buffer: { default: 6 },
    ariaLabel: {}
  },
  setup(__props) {
    const props = __props;
    const scrollRef = ref(null);
    const range = ref([0, 0]);
    const total = computed(() => props.rows.length);
    const gridStyle = computed(() => ({
      gridTemplateColumns: props.columns.map((c) => c.width || "1fr").join(" ")
    }));
    function computeRange(scrollTop, clientHeight, t, rh, buf) {
      const ch = clientHeight || 320;
      const start = Math.floor(scrollTop / rh);
      const vis = Math.ceil(ch / rh) + buf * 2;
      const s = Math.max(0, start - buf);
      const e = Math.min(t, s + vis);
      return [s, e];
    }
    function recompute() {
      const el = scrollRef.value;
      if (!el) return;
      range.value = computeRange(el.scrollTop, el.clientHeight, total.value, props.rowHeight, props.buffer);
    }
    const windowRows = computed(() => {
      const [s, e] = range.value;
      const out = [];
      const end = Math.min(e, props.rows.length);
      for (let i = s; i < end; i++) out.push(i);
      return out;
    });
    watch(() => [props.rows.length, props.rowHeight, props.buffer], recompute);
    onMounted(() => {
      recompute();
      window.addEventListener("resize", recompute);
    });
    onBeforeUnmount(() => window.removeEventListener("resize", recompute));
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock(Fragment, null, [
        createElementVNode("div", {
          ref_key: "scrollRef",
          ref: scrollRef,
          class: "ui-vtable",
          "aria-label": __props.ariaLabel,
          onScroll: recompute
        }, [
          createElementVNode("div", {
            class: "ui-vtable-head",
            style: normalizeStyle(gridStyle.value)
          }, [
            (openBlock(true), createElementBlock(Fragment, null, renderList(__props.columns, (col) => {
              return openBlock(), createElementBlock("span", {
                key: col.key,
                class: normalizeClass(col.sticky && "sticky-col"),
                "data-num": col.numeric || void 0
              }, toDisplayString(col.title), 11, _hoisted_2);
            }), 128))
          ], 4),
          createElementVNode("div", {
            class: "ui-vtable-viewport",
            style: normalizeStyle({ height: total.value * __props.rowHeight + "px" })
          }, [
            (openBlock(true), createElementBlock(Fragment, null, renderList(windowRows.value, (i) => {
              return openBlock(), createElementBlock("div", {
                key: i,
                class: "ui-vtable-row",
                style: normalizeStyle({ ...gridStyle.value, transform: `translateY(${i * __props.rowHeight}px)` })
              }, [
                (openBlock(true), createElementBlock(Fragment, null, renderList(__props.columns, (col) => {
                  return openBlock(), createElementBlock("span", {
                    key: col.key,
                    class: normalizeClass([
                      col.sticky && "sticky-col",
                      col.numeric && "ui-num",
                      col.trend && col.trend(__props.rows[i]) && `ui-num--${col.trend(__props.rows[i])}`
                    ]),
                    "data-num": col.numeric || void 0
                  }, toDisplayString(__props.rows[i][col.key]), 11, _hoisted_3);
                }), 128))
              ], 4);
            }), 128))
          ], 4)
        ], 40, _hoisted_1),
        createElementVNode("div", _hoisted_4, "渲染 " + toDisplayString(range.value[1] - range.value[0]) + " 行 / 共 " + toDisplayString(total.value) + " 行", 1)
      ], 64);
    };
  }
});
export {
  _sfc_main as default
};
//# sourceMappingURL=VirtualTable.vue.js.map
