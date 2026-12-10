import { defineComponent, computed, resolveComponent, openBlock, createElementBlock, normalizeClass, createElementVNode, withModifiers, createVNode, unref, createCommentVNode, toDisplayString, Fragment, renderList, createBlock } from "vue";
import { IconCaret } from "./icons.js";
const _hoisted_1 = ["aria-expanded"];
const _hoisted_2 = ["checked", "aria-label"];
const _hoisted_3 = { class: "ui-tree-label" };
const _hoisted_4 = {
  key: 1,
  class: "ui-tree-count"
};
const _hoisted_5 = {
  key: 0,
  class: "ui-tree-children"
};
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "TreeNode",
  props: {
    node: {},
    expanded: {},
    checked: {},
    checkable: { type: Boolean },
    onExpand: { type: Function },
    onCheck: { type: Function }
  },
  setup(__props) {
    const props = __props;
    const hasChildren = computed(() => {
      var _a;
      return !!((_a = props.node.children) == null ? void 0 : _a.length);
    });
    const isExpanded = computed(() => props.expanded.includes(props.node.key));
    const isChecked = computed(() => props.checked.includes(props.node.key));
    function onRowClick(e) {
      if (e.target.closest(".ui-tree-check")) return;
      if (hasChildren.value) props.onExpand(props.node.key);
    }
    function onCaretClick() {
      if (hasChildren.value) props.onExpand(props.node.key);
    }
    function onCheckClick(e) {
      const input = e.target;
      props.onCheck(props.node.key);
      input.checked = isChecked.value;
    }
    return (_ctx, _cache) => {
      const _component_TreeNode = resolveComponent("TreeNode", true);
      return openBlock(), createElementBlock("li", {
        class: normalizeClass([
          "ui-tree-node",
          !hasChildren.value && "ui-tree-leaf",
          !isExpanded.value && "is-collapsed"
        ]),
        role: "treeitem",
        "aria-expanded": hasChildren.value ? isExpanded.value : void 0
      }, [
        createElementVNode("div", {
          class: "ui-tree-row",
          onClick: onRowClick
        }, [
          createElementVNode("span", {
            class: "ui-tree-caret ui-icon",
            onClick: withModifiers(onCaretClick, ["stop"])
          }, [
            createVNode(unref(IconCaret), { "stroke-width": 2.4 })
          ]),
          __props.checkable ? (openBlock(), createElementBlock("input", {
            key: 0,
            type: "checkbox",
            class: "ui-tree-check",
            checked: isChecked.value,
            "aria-label": `选择 ${__props.node.label}`,
            onChange: onCheckClick,
            onClick: _cache[0] || (_cache[0] = withModifiers(() => {
            }, ["stop"]))
          }, null, 40, _hoisted_2)) : createCommentVNode("", true),
          createElementVNode("span", _hoisted_3, toDisplayString(__props.node.label), 1),
          __props.node.count != null ? (openBlock(), createElementBlock("span", _hoisted_4, toDisplayString(__props.node.count), 1)) : createCommentVNode("", true)
        ]),
        hasChildren.value && isExpanded.value ? (openBlock(), createElementBlock("ul", _hoisted_5, [
          (openBlock(true), createElementBlock(Fragment, null, renderList(__props.node.children, (c) => {
            return openBlock(), createBlock(_component_TreeNode, {
              key: c.key,
              node: c,
              expanded: __props.expanded,
              checked: __props.checked,
              checkable: __props.checkable,
              "on-expand": __props.onExpand,
              "on-check": __props.onCheck
            }, null, 8, ["node", "expanded", "checked", "checkable", "on-expand", "on-check"]);
          }), 128))
        ])) : createCommentVNode("", true)
      ], 10, _hoisted_1);
    };
  }
});
export {
  _sfc_main as default
};
//# sourceMappingURL=TreeNode.vue.js.map
