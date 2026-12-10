import { defineComponent, openBlock, createElementBlock, Fragment, renderList, toDisplayString, createCommentVNode } from "vue";
const _hoisted_1 = ["aria-label"];
const _hoisted_2 = {
  key: 0,
  class: "current",
  "aria-current": "page"
};
const _hoisted_3 = ["href"];
const _hoisted_4 = {
  key: 2,
  class: "sep"
};
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "Breadcrumb",
  props: {
    items: {},
    separator: { default: "/" },
    ariaLabel: { default: "路径导航" }
  },
  setup(__props) {
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("nav", {
        class: "ui-breadcrumb",
        "aria-label": __props.ariaLabel
      }, [
        (openBlock(true), createElementBlock(Fragment, null, renderList(__props.items, (it, i) => {
          return openBlock(), createElementBlock(Fragment, {
            key: `g-${i}`
          }, [
            i === __props.items.length - 1 ? (openBlock(), createElementBlock("span", _hoisted_2, toDisplayString(it.label), 1)) : (openBlock(), createElementBlock("a", {
              key: 1,
              href: it.href
            }, toDisplayString(it.label), 9, _hoisted_3)),
            i !== __props.items.length - 1 ? (openBlock(), createElementBlock("span", _hoisted_4, toDisplayString(__props.separator), 1)) : createCommentVNode("", true)
          ], 64);
        }), 128))
      ], 8, _hoisted_1);
    };
  }
});
export {
  _sfc_main as default
};
//# sourceMappingURL=Breadcrumb.vue.js.map
