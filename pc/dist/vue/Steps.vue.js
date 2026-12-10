import { defineComponent, computed, ref, openBlock, createElementBlock, Fragment, renderList, createElementVNode, normalizeClass, createBlock, unref, createTextVNode, toDisplayString, createCommentVNode } from "vue";
import { IconCheck } from "./icons.js";
const _hoisted_1 = { class: "ui-steps" };
const _hoisted_2 = ["data-step", "onClick"];
const _hoisted_3 = { class: "ui-step-dot" };
const _hoisted_4 = { class: "ui-step-text" };
const _hoisted_5 = { class: "ui-step-title" };
const _hoisted_6 = {
  key: 0,
  class: "ui-step-desc"
};
const _hoisted_7 = {
  key: 0,
  class: "ui-step-line"
};
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "Steps",
  props: {
    steps: {},
    current: { default: void 0 },
    defaultCurrent: { default: 0 },
    clickable: { type: Boolean, default: true }
  },
  emits: ["change"],
  setup(__props, { emit: __emit }) {
    const props = __props;
    const emit = __emit;
    const isControlled = computed(() => props.current != null);
    const inner = ref(props.defaultCurrent);
    const cur = computed(() => isControlled.value ? props.current : inner.value);
    function go(i) {
      if (!props.clickable) return;
      if (!isControlled.value) inner.value = i;
      emit("change", i);
    }
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", _hoisted_1, [
        (openBlock(true), createElementBlock(Fragment, null, renderList(__props.steps, (s, i) => {
          return openBlock(), createElementBlock(Fragment, {
            key: `step-${i}`
          }, [
            createElementVNode("div", {
              class: normalizeClass([
                "ui-step",
                i < cur.value && "is-done",
                i === cur.value && "is-current",
                __props.clickable && "is-clickable"
              ]),
              "data-step": i,
              onClick: ($event) => __props.clickable ? go(i) : void 0
            }, [
              createElementVNode("span", _hoisted_3, [
                i < cur.value ? (openBlock(), createBlock(unref(IconCheck), {
                  key: 0,
                  "stroke-width": 3
                })) : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
                  createTextVNode(toDisplayString(i + 1), 1)
                ], 64))
              ]),
              createElementVNode("span", _hoisted_4, [
                createElementVNode("span", _hoisted_5, toDisplayString(s.title), 1),
                s.desc != null ? (openBlock(), createElementBlock("span", _hoisted_6, toDisplayString(s.desc), 1)) : createCommentVNode("", true)
              ])
            ], 10, _hoisted_2),
            i < __props.steps.length - 1 ? (openBlock(), createElementBlock("span", _hoisted_7)) : createCommentVNode("", true)
          ], 64);
        }), 128))
      ]);
    };
  }
});
export {
  _sfc_main as default
};
//# sourceMappingURL=Steps.vue.js.map
