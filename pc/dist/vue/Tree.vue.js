import { defineComponent, computed, ref, watch, openBlock, createElementBlock, createElementVNode, Fragment, renderList, createBlock } from "vue";
import _sfc_main$1 from "./TreeNode.vue.js";
const _hoisted_1 = ["aria-label"];
const _hoisted_2 = { class: "ui-tree-children" };
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "Tree",
  props: {
    data: {},
    checkable: { type: Boolean, default: true },
    defaultExpandedKeys: {},
    defaultCheckedKeys: { default: () => [] },
    expandedKeys: {},
    checkedKeys: {},
    "aria-label": { default: "树" }
  },
  emits: ["expand", "check"],
  setup(__props, { expose: __expose, emit: __emit }) {
    const props = __props;
    const emit = __emit;
    function collectParentKeys(nodes, acc = []) {
      var _a;
      for (const n of nodes) {
        if ((_a = n.children) == null ? void 0 : _a.length) {
          acc.push(n.key);
          collectParentKeys(n.children, acc);
        }
      }
      return acc;
    }
    const isExpControlled = computed(() => props.expandedKeys != null);
    const isChkControlled = computed(() => props.checkedKeys != null);
    const expanded = ref(
      props.defaultExpandedKeys != null ? props.defaultExpandedKeys.slice() : collectParentKeys(props.data)
    );
    const checked = ref(props.defaultCheckedKeys.slice());
    watch(
      () => props.expandedKeys,
      (v) => {
        if (v) expanded.value = v.slice();
      },
      { deep: true, immediate: true }
    );
    watch(
      () => props.checkedKeys,
      (v) => {
        if (v) checked.value = v.slice();
      },
      { deep: true, immediate: true }
    );
    function toggleExpand(key) {
      const isOpen = expanded.value.includes(key);
      const next = isOpen ? expanded.value.filter((k) => k !== key) : [...expanded.value, key];
      if (!isExpControlled.value) expanded.value = next;
      emit("expand", next, { key, expanded: !isOpen });
    }
    function toggleCheck(key) {
      const isOn = checked.value.includes(key);
      const next = isOn ? checked.value.filter((k) => k !== key) : [...checked.value, key];
      if (!isChkControlled.value) checked.value = next;
      emit("check", next, { key, checked: !isOn });
    }
    __expose({ expandedKeys: expanded, checkedKeys: checked });
    const ariaLabel = computed(() => {
      const p = props;
      return p["aria-label"] ?? p.ariaLabel ?? "树";
    });
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", {
        class: "ui-tree",
        role: "tree",
        "aria-label": ariaLabel.value
      }, [
        createElementVNode("ul", _hoisted_2, [
          (openBlock(true), createElementBlock(Fragment, null, renderList(__props.data, (node) => {
            return openBlock(), createBlock(_sfc_main$1, {
              key: node.key,
              node,
              expanded: expanded.value,
              checked: checked.value,
              checkable: __props.checkable,
              "on-expand": toggleExpand,
              "on-check": toggleCheck
            }, null, 8, ["node", "expanded", "checked", "checkable"]);
          }), 128))
        ])
      ], 8, _hoisted_1);
    };
  }
});
export {
  _sfc_main as default
};
//# sourceMappingURL=Tree.vue.js.map
