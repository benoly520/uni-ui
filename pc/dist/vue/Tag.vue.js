import { defineComponent, openBlock, createElementBlock, normalizeStyle, normalizeClass, createBlock, resolveDynamicComponent, createCommentVNode, renderSlot, createElementVNode } from "vue";
const _hoisted_1 = {
  key: 0,
  class: "ui-icon"
};
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "Tag",
  props: {
    type: { default: "default" },
    closable: { type: Boolean, default: false },
    color: { default: "" },
    icon: { default: void 0 }
  },
  emits: ["close"],
  setup(__props, { emit: __emit }) {
    const emit = __emit;
    const closeStyle = {
      border: "none",
      background: "transparent",
      color: "currentColor",
      cursor: "pointer",
      display: "inline-flex",
      alignItems: "center",
      padding: 0,
      marginLeft: "2px",
      fontSize: "inherit",
      lineHeight: 1
    };
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("span", {
        class: normalizeClass(["ui-tag", [__props.type !== "default" && `ui-tag--${__props.type}`, __props.closable && "ui-tag--closable"]]),
        style: normalizeStyle(__props.color ? { color: __props.color, borderColor: __props.color } : void 0)
      }, [
        __props.icon != null ? (openBlock(), createElementBlock("span", _hoisted_1, [
          (openBlock(), createBlock(resolveDynamicComponent(__props.icon)))
        ])) : createCommentVNode("", true),
        renderSlot(_ctx.$slots, "default"),
        __props.closable ? (openBlock(), createElementBlock("button", {
          key: 1,
          type: "button",
          class: "ui-tag-close",
          "aria-label": "关闭",
          style: closeStyle,
          onClick: _cache[0] || (_cache[0] = ($event) => emit("close"))
        }, [..._cache[1] || (_cache[1] = [
          createElementVNode("span", { "aria-hidden": "true" }, "×", -1)
        ])])) : createCommentVNode("", true)
      ], 6);
    };
  }
});
export {
  _sfc_main as default
};
//# sourceMappingURL=Tag.vue.js.map
