import { defineComponent, computed, ref, onMounted, onUnmounted, watch, openBlock, createElementBlock, Fragment, createElementVNode, renderList, toDisplayString } from "vue";
const _hoisted_1 = ["aria-label"];
const _hoisted_2 = ["id", "aria-selected", "aria-controls", "tabindex", "onClick"];
const _hoisted_3 = ["id", "aria-labelledby", "hidden"];
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "Tabs",
  props: {
    items: {},
    value: {},
    defaultValue: {},
    ariaLabel: { default: "标签页" }
  },
  emits: ["change"],
  setup(__props, { emit: __emit }) {
    var _a;
    const props = __props;
    const emit = __emit;
    const isControlled = computed(() => props.value != null);
    const inner = ref(props.defaultValue ?? ((_a = props.items[0]) == null ? void 0 : _a.key) ?? "");
    const selected = computed(() => isControlled.value ? props.value : inner.value);
    const wrapRef = ref(null);
    const scrollRef = ref(null);
    function select(key) {
      if (!isControlled.value) inner.value = key;
      emit("change", key);
    }
    function updateArrows() {
      const scroller = scrollRef.value;
      const wrap = wrapRef.value;
      if (!scroller || !wrap) return;
      const max = scroller.scrollWidth - scroller.clientWidth;
      const x = scroller.scrollLeft;
      const left = wrap.querySelector(".ui-tabs-arrow--left");
      const right = wrap.querySelector(".ui-tabs-arrow--right");
      left == null ? void 0 : left.classList.toggle("is-visible", x > 1);
      right == null ? void 0 : right.classList.toggle("is-visible", x < max - 1);
    }
    function onScroll() {
      updateArrows();
    }
    function onWinResize() {
      updateArrows();
    }
    let ro = null;
    onMounted(() => {
      var _a2;
      updateArrows();
      (_a2 = scrollRef.value) == null ? void 0 : _a2.addEventListener("scroll", onScroll, { passive: true });
      ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(updateArrows) : null;
      ro == null ? void 0 : ro.observe(scrollRef.value);
      window.addEventListener("resize", onWinResize);
    });
    onUnmounted(() => {
      var _a2;
      (_a2 = scrollRef.value) == null ? void 0 : _a2.removeEventListener("scroll", onScroll);
      ro == null ? void 0 : ro.disconnect();
      window.removeEventListener("resize", onWinResize);
    });
    watch(selected, () => {
      var _a2;
      const tab = (_a2 = scrollRef.value) == null ? void 0 : _a2.querySelector(`#tab-${CSS.escape(selected.value)}`);
      tab == null ? void 0 : tab.scrollIntoView({ inline: "nearest", block: "nearest", behavior: "smooth" });
    });
    function onKeyDown(e) {
      var _a2;
      const tabs = props.items;
      const i = tabs.findIndex((t) => t.key === selected.value);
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
      const el = (_a2 = scrollRef.value) == null ? void 0 : _a2.querySelector(`#tab-${CSS.escape(key)}`);
      el == null ? void 0 : el.focus();
    }
    function scrollByStep(dir) {
      const scroller = scrollRef.value;
      if (!scroller) return;
      const step = Math.max(80, scroller.clientWidth * 0.8);
      scroller.scrollBy({ left: dir * step, behavior: "smooth" });
    }
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock(Fragment, null, [
        createElementVNode("div", {
          class: "ui-tabs-wrap",
          ref_key: "wrapRef",
          ref: wrapRef
        }, [
          createElementVNode("button", {
            class: "ui-tabs-arrow ui-tabs-arrow--left",
            "aria-label": "向左滚动标签",
            type: "button",
            onClick: _cache[0] || (_cache[0] = ($event) => scrollByStep(-1))
          }),
          createElementVNode("div", {
            class: "ui-tabs-scroll",
            ref_key: "scrollRef",
            ref: scrollRef
          }, [
            createElementVNode("div", {
              class: "ui-tabs",
              role: "tablist",
              "aria-label": __props.ariaLabel,
              onKeydown: onKeyDown
            }, [
              (openBlock(true), createElementBlock(Fragment, null, renderList(__props.items, (it) => {
                return openBlock(), createElementBlock("button", {
                  key: it.key,
                  role: "tab",
                  id: `tab-${it.key}`,
                  "aria-selected": it.key === selected.value,
                  "aria-controls": `panel-${it.key}`,
                  tabindex: it.key === selected.value ? 0 : -1,
                  onClick: ($event) => select(it.key)
                }, toDisplayString(it.label), 9, _hoisted_2);
              }), 128))
            ], 40, _hoisted_1)
          ], 512),
          createElementVNode("button", {
            class: "ui-tabs-arrow ui-tabs-arrow--right",
            "aria-label": "向右滚动标签",
            type: "button",
            onClick: _cache[1] || (_cache[1] = ($event) => scrollByStep(1))
          })
        ], 512),
        (openBlock(true), createElementBlock(Fragment, null, renderList(__props.items, (it) => {
          return openBlock(), createElementBlock("div", {
            key: it.key,
            class: "ui-tabpanel",
            id: `panel-${it.key}`,
            role: "tabpanel",
            "aria-labelledby": `tab-${it.key}`,
            hidden: it.key !== selected.value
          }, toDisplayString(it.content), 9, _hoisted_3);
        }), 128))
      ], 64);
    };
  }
});
export {
  _sfc_main as default
};
//# sourceMappingURL=Tabs.vue.js.map
