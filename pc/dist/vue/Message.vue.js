import { defineComponent, openBlock, createElementBlock, normalizeStyle, normalizeClass, createElementVNode, renderSlot, createTextVNode, toDisplayString } from "vue";
const _hoisted_1 = { class: "msg-text" };
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "Message",
  props: {
    show: { type: Boolean, default: false },
    type: { default: "info" },
    content: { default: "" },
    style: {}
  },
  setup(__props) {
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", {
        class: normalizeClass(["ui-message", [`ui-message--${__props.type}`, { show: __props.show }]]),
        role: "status",
        "aria-live": "polite",
        style: normalizeStyle(__props.style)
      }, [
        _cache[0] || (_cache[0] = createElementVNode("span", { class: "dot" }, null, -1)),
        createElementVNode("span", _hoisted_1, [
          renderSlot(_ctx.$slots, "default", {}, () => [
            createTextVNode(toDisplayString(__props.content), 1)
          ])
        ])
      ], 6);
    };
  }
});
export {
  _sfc_main as default
};
//# sourceMappingURL=Message.vue.js.map
