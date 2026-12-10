import { defineComponent, computed, ref, watch, nextTick, openBlock, createElementBlock, Fragment, renderList, normalizeClass, createElementVNode, toDisplayString, createCommentVNode, createVNode, unref } from "vue";
import { IconCaret } from "./icons.js";
const _hoisted_1 = { class: "ui-accordion" };
const _hoisted_2 = ["aria-expanded", "onClick"];
const _hoisted_3 = {
  key: 0,
  class: "ui-accordion-badge"
};
const _hoisted_4 = { class: "ui-accordion-caret ui-icon" };
const _hoisted_5 = { class: "ui-accordion-panel-inner" };
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "Accordion",
  props: {
    items: {},
    activeKeys: { default: void 0 },
    defaultActiveKeys: { default: () => [] }
  },
  emits: ["change"],
  setup(__props, { emit: __emit }) {
    const props = __props;
    const emit = __emit;
    const isControlled = computed(() => props.activeKeys != null);
    const inner = ref(props.defaultActiveKeys ?? []);
    const keys = computed(() => isControlled.value ? props.activeKeys : inner.value);
    const set = computed(() => new Set(keys.value));
    const panels = ref({});
    function syncPanel(key) {
      const p = panels.value[key];
      if (!p) return;
      p.style.maxHeight = set.value.has(key) ? `${p.scrollHeight}px` : "0px";
    }
    function toggle(key) {
      const next = set.value.has(key) ? keys.value.filter((k) => k !== key) : [...keys.value, key];
      if (!isControlled.value) inner.value = next;
      emit("change", next);
    }
    watch(
      () => [keys.value, props.items],
      async () => {
        await nextTick();
        props.items.forEach((it) => syncPanel(it.key));
      },
      { deep: true, immediate: true }
    );
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", _hoisted_1, [
        (openBlock(true), createElementBlock(Fragment, null, renderList(__props.items, (item) => {
          return openBlock(), createElementBlock("div", {
            key: item.key,
            class: normalizeClass(["ui-accordion-item", set.value.has(item.key) && "is-open"])
          }, [
            createElementVNode("button", {
              type: "button",
              class: "ui-accordion-header",
              "aria-expanded": set.value.has(item.key),
              onClick: ($event) => toggle(item.key)
            }, [
              createElementVNode("span", null, toDisplayString(item.title), 1),
              item.badge != null ? (openBlock(), createElementBlock("span", _hoisted_3, toDisplayString(item.badge), 1)) : createCommentVNode("", true),
              createElementVNode("span", _hoisted_4, [
                createVNode(unref(IconCaret), { "stroke-width": 2.4 })
              ])
            ], 8, _hoisted_2),
            createElementVNode("div", {
              class: "ui-accordion-panel",
              ref_for: true,
              ref: (el) => {
                panels.value[item.key] = el ?? null;
              }
            }, [
              createElementVNode("div", _hoisted_5, toDisplayString(item.content), 1)
            ], 512)
          ], 2);
        }), 128))
      ]);
    };
  }
});
export {
  _sfc_main as default
};
//# sourceMappingURL=Accordion.vue.js.map
