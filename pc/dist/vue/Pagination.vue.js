import { defineComponent, computed, ref, openBlock, createElementBlock, createElementVNode, Fragment, renderList, normalizeClass, toDisplayString } from "vue";
const _hoisted_1 = ["aria-label"];
const _hoisted_2 = ["disabled"];
const _hoisted_3 = {
  key: 0,
  class: "ui-pagination--ellipsis",
  type: "button",
  disabled: "",
  "aria-label": "更多页"
};
const _hoisted_4 = ["aria-current", "onClick"];
const _hoisted_5 = ["disabled"];
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "Pagination",
  props: {
    total: {},
    pageSize: { default: 10 },
    page: {},
    defaultPage: { default: 1 },
    siblingCount: { default: 1 },
    ariaLabel: { default: "分页" }
  },
  emits: ["change"],
  setup(__props, { emit: __emit }) {
    const props = __props;
    const emit = __emit;
    const isControlled = computed(() => props.page != null);
    const inner = ref(props.defaultPage);
    const current = computed(() => isControlled.value ? props.page : inner.value);
    const totalPages = computed(() => Math.max(1, Math.ceil(props.total / props.pageSize)));
    const safeCurrent = computed(() => Math.min(Math.max(1, current.value), totalPages.value));
    function getPages(cur, tp, sibling) {
      const totalNumbers = sibling * 2 + 5;
      if (tp <= totalNumbers) {
        return Array.from({ length: tp }, (_, i) => i + 1);
      }
      const left = Math.max(2, cur - sibling);
      const right = Math.min(tp - 1, cur + sibling);
      const showLeft = left > 2;
      const showRight = right < tp - 1;
      const pages = [1];
      if (showLeft) pages.push("ellipsis");
      for (let i = left; i <= right; i++) pages.push(i);
      if (showRight) pages.push("ellipsis");
      pages.push(tp);
      return pages;
    }
    const items = computed(() => getPages(safeCurrent.value, totalPages.value, props.siblingCount));
    function go(p) {
      if (p < 1 || p > totalPages.value || p === safeCurrent.value) return;
      if (!isControlled.value) inner.value = p;
      emit("change", p);
    }
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("nav", {
        class: "ui-pagination",
        role: "navigation",
        "aria-label": __props.ariaLabel
      }, [
        createElementVNode("button", {
          "aria-label": "上一页",
          "data-prev": "",
          type: "button",
          disabled: safeCurrent.value <= 1,
          onClick: _cache[0] || (_cache[0] = ($event) => go(safeCurrent.value - 1))
        }, " ‹ ", 8, _hoisted_2),
        (openBlock(true), createElementBlock(Fragment, null, renderList(items.value, (it, i) => {
          return openBlock(), createElementBlock(Fragment, {
            key: typeof it === "number" ? it : `e-${i}`
          }, [
            it === "ellipsis" ? (openBlock(), createElementBlock("button", _hoisted_3, " … ")) : (openBlock(), createElementBlock("button", {
              key: 1,
              type: "button",
              class: normalizeClass({ "is-active": it === safeCurrent.value }),
              "aria-current": it === safeCurrent.value ? "page" : void 0,
              onClick: ($event) => go(it)
            }, toDisplayString(it), 11, _hoisted_4))
          ], 64);
        }), 128)),
        createElementVNode("button", {
          "aria-label": "下一页",
          "data-next": "",
          type: "button",
          disabled: safeCurrent.value >= totalPages.value,
          onClick: _cache[1] || (_cache[1] = ($event) => go(safeCurrent.value + 1))
        }, " › ", 8, _hoisted_5)
      ], 8, _hoisted_1);
    };
  }
});
export {
  _sfc_main as default
};
//# sourceMappingURL=Pagination.vue.js.map
