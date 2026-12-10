import { defineComponent, computed, openBlock, createElementBlock, toDisplayString, createCommentVNode, normalizeClass } from "vue";
const _hoisted_1 = { class: "ui-stat" };
const _hoisted_2 = {
  key: 0,
  class: "label"
};
const _hoisted_3 = ["data-num"];
const _hoisted_4 = ["data-num"];
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "Stat",
  props: {
    label: {},
    value: {},
    prefix: {},
    suffix: {},
    delta: {},
    trend: {}
  },
  setup(__props) {
    const props = __props;
    const trendClass = computed(
      () => props.trend == null ? void 0 : `ui-num--${props.trend}`
    );
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", _hoisted_1, [
        __props.label != null ? (openBlock(), createElementBlock("span", _hoisted_2, toDisplayString(__props.label), 1)) : createCommentVNode("", true),
        __props.value != null ? (openBlock(), createElementBlock("span", {
          key: 1,
          class: normalizeClass(["value ui-num", trendClass.value]),
          "data-num": __props.trend
        }, toDisplayString(__props.prefix) + toDisplayString(__props.value) + toDisplayString(__props.suffix), 11, _hoisted_3)) : createCommentVNode("", true),
        __props.delta != null ? (openBlock(), createElementBlock("span", {
          key: 2,
          class: normalizeClass(["delta", trendClass.value]),
          "data-num": __props.trend
        }, toDisplayString(__props.delta), 11, _hoisted_4)) : createCommentVNode("", true)
      ]);
    };
  }
});
export {
  _sfc_main as default
};
//# sourceMappingURL=Stat.vue.js.map
