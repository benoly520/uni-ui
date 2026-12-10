import { defineComponent, openBlock, createElementBlock, normalizeStyle, createElementVNode, createBlock, resolveDynamicComponent, unref, toDisplayString, createCommentVNode, renderSlot } from "vue";
import { IconTable } from "./icons.js";
const _hoisted_1 = { class: "ico ui-icon" };
const _hoisted_2 = {
  key: 0,
  class: "ui-label"
};
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "Empty",
  props: {
    description: { default: "" },
    icon: { default: void 0 },
    style: {}
  },
  setup(__props) {
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", {
        class: "ui-empty",
        style: normalizeStyle(__props.style)
      }, [
        createElementVNode("span", _hoisted_1, [
          __props.icon != null ? (openBlock(), createBlock(resolveDynamicComponent(__props.icon), { key: 0 })) : (openBlock(), createBlock(unref(IconTable), { key: 1 }))
        ]),
        __props.description ? (openBlock(), createElementBlock("span", _hoisted_2, toDisplayString(__props.description), 1)) : createCommentVNode("", true),
        renderSlot(_ctx.$slots, "default")
      ], 4);
    };
  }
});
export {
  _sfc_main as default
};
//# sourceMappingURL=Empty.vue.js.map
