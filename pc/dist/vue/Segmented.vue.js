import { defineComponent, computed, ref, onMounted, onBeforeUnmount, watch, nextTick, openBlock, createElementBlock, normalizeClass, createElementVNode, normalizeStyle, Fragment, renderList, createBlock, resolveDynamicComponent, createTextVNode, toDisplayString } from "vue";
const _hoisted_1 = ["aria-label", "aria-disabled"];
const _hoisted_2 = ["aria-pressed", "disabled", "onClick"];
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "Segmented",
  props: {
    options: {},
    value: {},
    defaultValue: {},
    size: { default: "md" },
    disabled: { type: Boolean, default: false },
    ariaLabel: {}
  },
  emits: ["change"],
  setup(__props, { emit: __emit }) {
    var _a;
    const props = __props;
    const emit = __emit;
    const isControlled = computed(() => props.value != null);
    const inner = ref(props.defaultValue ?? ((_a = props.options[0]) == null ? void 0 : _a.value));
    const selected = computed(() => isControlled.value ? props.value : inner.value);
    const rootRef = ref(null);
    const thumb = ref({ left: 0, width: 0 });
    function updateThumb() {
      const root = rootRef.value;
      if (!root) return;
      const btns = Array.from(root.querySelectorAll("button"));
      const idx = props.options.findIndex((o) => o.value === selected.value);
      const btn = btns[idx];
      if (btn) thumb.value = { left: btn.offsetLeft, width: btn.offsetWidth };
    }
    let ro = null;
    onMounted(() => {
      updateThumb();
      if (typeof window !== "undefined" && window.ResizeObserver && rootRef.value) {
        ro = new ResizeObserver(() => updateThumb());
        ro.observe(rootRef.value);
      }
      window.addEventListener("resize", updateThumb);
    });
    onBeforeUnmount(() => {
      ro == null ? void 0 : ro.disconnect();
      window.removeEventListener("resize", updateThumb);
    });
    watch(selected, () => nextTick(updateThumb));
    watch(() => props.options, () => nextTick(updateThumb), { deep: true });
    function select(o) {
      if (props.disabled || o.disabled) return;
      if (!isControlled.value) inner.value = o.value;
      emit("change", o.value);
    }
    const cls = computed(() => [
      "ui-segmented",
      props.size !== "md" && `ui-size-${props.size}`
    ]);
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", {
        ref_key: "rootRef",
        ref: rootRef,
        class: normalizeClass(cls.value),
        "aria-label": __props.ariaLabel,
        "aria-disabled": __props.disabled || void 0
      }, [
        createElementVNode("span", {
          class: "thumb",
          style: normalizeStyle({ left: thumb.value.left + "px", width: thumb.value.width + "px" })
        }, null, 4),
        (openBlock(true), createElementBlock(Fragment, null, renderList(__props.options, (o) => {
          return openBlock(), createElementBlock("button", {
            key: String(o.value),
            type: "button",
            "aria-pressed": o.value === selected.value,
            disabled: __props.disabled || o.disabled,
            onClick: ($event) => select(o)
          }, [
            typeof o.label === "object" && o.label !== null ? (openBlock(), createBlock(resolveDynamicComponent(o.label), { key: 0 })) : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
              createTextVNode(toDisplayString(o.label), 1)
            ], 64))
          ], 8, _hoisted_2);
        }), 128))
      ], 10, _hoisted_1);
    };
  }
});
export {
  _sfc_main as default
};
//# sourceMappingURL=Segmented.vue.js.map
