import { defineComponent, computed, openBlock, createElementBlock, normalizeStyle, normalizeClass, createElementVNode } from "vue";
const _hoisted_1 = ["aria-valuemax", "aria-valuenow"];
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "Progress",
  props: {
    value: { default: 0 },
    max: { default: 100 },
    indeterminate: { type: Boolean, default: false },
    style: {}
  },
  setup(__props) {
    const props = __props;
    const pct = computed(
      () => props.indeterminate ? 0 : Math.min(100, Math.max(0, props.value / (props.max || 1) * 100))
    );
    const widthStyle = computed(
      () => props.indeterminate ? void 0 : { width: `${pct.value}%` }
    );
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", {
        class: normalizeClass(["ui-progress", { "ui-progress--indeterminate": __props.indeterminate }]),
        role: "progressbar",
        "aria-valuemin": "0",
        "aria-valuemax": __props.max,
        "aria-valuenow": __props.indeterminate ? void 0 : __props.value,
        style: normalizeStyle(__props.style)
      }, [
        createElementVNode("span", {
          style: normalizeStyle(widthStyle.value)
        }, null, 4)
      ], 14, _hoisted_1);
    };
  }
});
export {
  _sfc_main as default
};
//# sourceMappingURL=Progress.vue.js.map
