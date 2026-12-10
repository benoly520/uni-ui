import { defineComponent, computed, openBlock, createElementBlock, normalizeStyle, createCommentVNode, Fragment, createTextVNode, toDisplayString, renderSlot } from "vue";
const _hoisted_1 = {
  key: 0,
  class: "ui-badge-dot",
  style: { "width": "8px", "height": "8px", "border-radius": "50%", "background": "currentColor", "flex": "none" }
};
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "Badge",
  props: {
    tone: { default: "brand" },
    dot: { type: Boolean, default: false },
    count: {},
    max: { default: 99 },
    showZero: { type: Boolean, default: false }
  },
  setup(__props) {
    const props = __props;
    const visible = computed(() => !(props.count != null && props.count === 0 && !props.showZero));
    const toneStyle = computed(() => ({
      background: `var(--ui-color-${props.tone}-soft, var(--ui-color-brand-soft))`,
      color: `var(--ui-color-${props.tone}, var(--ui-color-brand))`
    }));
    const content = computed(() => {
      if (props.count != null) return props.count > props.max ? `${props.max}+` : `${props.count}`;
      return null;
    });
    return (_ctx, _cache) => {
      return visible.value ? (openBlock(), createElementBlock("span", {
        key: 0,
        class: "ui-badge",
        style: normalizeStyle(toneStyle.value)
      }, [
        __props.dot ? (openBlock(), createElementBlock("span", _hoisted_1)) : createCommentVNode("", true),
        content.value !== null ? (openBlock(), createElementBlock(Fragment, { key: 1 }, [
          createTextVNode(toDisplayString(content.value), 1)
        ], 64)) : renderSlot(_ctx.$slots, "default", {}, void 0, void 0, 2)
      ], 4)) : createCommentVNode("", true);
    };
  }
});
export {
  _sfc_main as default
};
//# sourceMappingURL=Badge.vue.js.map
