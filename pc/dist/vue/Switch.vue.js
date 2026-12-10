import { defineComponent, computed, ref, openBlock, createElementBlock, normalizeClass } from "vue";
const _hoisted_1 = ["aria-checked", "aria-label", "disabled"];
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "Switch",
  props: {
    checked: { type: Boolean, default: void 0 },
    defaultChecked: { type: Boolean, default: false },
    size: { default: "md" },
    disabled: { type: Boolean, default: false },
    label: {}
  },
  emits: ["change"],
  setup(__props, { emit: __emit }) {
    const props = __props;
    const emit = __emit;
    const isControlled = computed(() => props.checked !== void 0);
    const inner = ref(props.defaultChecked);
    const on = computed(() => isControlled.value ? props.checked : inner.value);
    const cls = computed(() => [
      "ui-switch",
      props.size !== "md" && `ui-size-${props.size}`
    ]);
    function toggle() {
      if (props.disabled) return;
      const next = !on.value;
      if (!isControlled.value) inner.value = next;
      emit("change", next);
    }
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("button", {
        type: "button",
        role: "switch",
        "aria-checked": on.value,
        "aria-label": __props.label,
        class: normalizeClass(cls.value),
        disabled: __props.disabled,
        onClick: toggle
      }, null, 10, _hoisted_1);
    };
  }
});
export {
  _sfc_main as default
};
//# sourceMappingURL=Switch.vue.js.map
