import { defineComponent, computed, openBlock, createElementBlock, normalizeClass, createBlock, resolveDynamicComponent, createCommentVNode, renderSlot } from "vue";
import { resolveButtonVariant } from "../utils/button.js";
const _hoisted_1 = ["type", "disabled", "aria-busy"];
const _hoisted_2 = {
  key: 0,
  class: "ui-icon"
};
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "Button",
  props: {
    variant: {},
    intent: {},
    appearance: {},
    size: { default: "md" },
    pill: { type: Boolean, default: false },
    loading: { type: Boolean, default: false },
    type: { default: "button" },
    disabled: { type: Boolean, default: false },
    icon: {}
  },
  emits: ["click"],
  setup(__props, { emit: __emit }) {
    const props = __props;
    const emit = __emit;
    const isDisabled = computed(() => props.disabled || props.loading);
    const resolvedVariant = computed(
      () => resolveButtonVariant(props.variant, props.intent, props.appearance)
    );
    const cls = computed(() => [
      "ui-btn",
      `ui-btn--${resolvedVariant.value}`,
      props.size !== "md" && `ui-size-${props.size}`,
      props.pill && "ui-btn--pill",
      props.loading && "ui-btn--loading"
    ]);
    function onClick(ev) {
      if (isDisabled.value) return;
      emit("click", ev);
    }
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("button", {
        class: normalizeClass(cls.value),
        type: __props.type,
        disabled: isDisabled.value,
        "aria-busy": __props.loading || void 0,
        onClick
      }, [
        __props.icon != null ? (openBlock(), createElementBlock("span", _hoisted_2, [
          (openBlock(), createBlock(resolveDynamicComponent(__props.icon)))
        ])) : createCommentVNode("", true),
        renderSlot(_ctx.$slots, "default")
      ], 10, _hoisted_1);
    };
  }
});
export {
  _sfc_main as default
};
//# sourceMappingURL=Button.vue.js.map
