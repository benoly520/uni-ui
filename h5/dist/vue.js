import { defineComponent, computed, openBlock, createElementBlock, normalizeClass, createBlock, resolveDynamicComponent, createCommentVNode, renderSlot } from "vue";
const _hoisted_1 = ["type", "disabled", "aria-busy"];
const _hoisted_2 = {
  key: 0,
  class: "h5-btn__spinner",
  "aria-hidden": "true"
};
const _hoisted_3 = {
  key: 1,
  class: "h5-btn__icon"
};
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "Button",
  props: {
    variant: { default: "primary" },
    size: { default: "medium" },
    block: { type: Boolean, default: false },
    round: { type: Boolean, default: false },
    loading: { type: Boolean, default: false },
    type: { default: "button" },
    icon: {},
    disabled: { type: Boolean, default: false }
  },
  emits: ["click"],
  setup(__props, { emit: __emit }) {
    const props = __props;
    const emit = __emit;
    const isDisabled = computed(() => props.disabled || props.loading);
    const cls = computed(() => [
      "h5-btn",
      `h5-btn--${props.variant}`,
      props.size !== "medium" && `h5-btn--${props.size}`,
      props.block && "h5-btn--block",
      props.round && "h5-btn--round",
      props.loading && "h5-btn--loading"
    ]);
    function onClick(event) {
      if (isDisabled.value) return;
      emit("click", event);
    }
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("button", {
        class: normalizeClass(cls.value),
        type: __props.type,
        disabled: isDisabled.value,
        "aria-busy": __props.loading || void 0,
        onClick
      }, [
        __props.loading ? (openBlock(), createElementBlock("span", _hoisted_2)) : __props.icon != null ? (openBlock(), createElementBlock("span", _hoisted_3, [
          (openBlock(), createBlock(resolveDynamicComponent(__props.icon)))
        ])) : createCommentVNode("", true),
        renderSlot(_ctx.$slots, "default")
      ], 10, _hoisted_1);
    };
  }
});
export {
  _sfc_main as Button
};
//# sourceMappingURL=vue.js.map
