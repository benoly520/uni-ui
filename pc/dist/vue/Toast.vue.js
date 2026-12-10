import { defineComponent, openBlock, createElementBlock, normalizeStyle, normalizeClass, createBlock, resolveDynamicComponent, createCommentVNode, renderSlot, createTextVNode, toDisplayString } from "vue";
const _hoisted_1 = {
  key: 0,
  class: "ui-icon"
};
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "Toast",
  props: {
    show: { type: Boolean, default: false },
    content: { default: "" },
    icon: { default: void 0 },
    style: {}
  },
  setup(__props) {
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", {
        class: normalizeClass(["ui-toast ui-glass", { show: __props.show }]),
        role: "status",
        "aria-live": "polite",
        style: normalizeStyle(__props.style)
      }, [
        __props.icon != null ? (openBlock(), createElementBlock("span", _hoisted_1, [
          (openBlock(), createBlock(resolveDynamicComponent(__props.icon)))
        ])) : createCommentVNode("", true),
        renderSlot(_ctx.$slots, "default", {}, () => [
          createTextVNode(toDisplayString(__props.content), 1)
        ])
      ], 6);
    };
  }
});
export {
  _sfc_main as default
};
//# sourceMappingURL=Toast.vue.js.map
