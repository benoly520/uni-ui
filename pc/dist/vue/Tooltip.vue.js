import { defineComponent, computed, ref, onBeforeUnmount, useSlots, cloneVNode, openBlock, createElementBlock, normalizeClass, createBlock, resolveDynamicComponent, createElementVNode, unref, renderSlot, Fragment, createTextVNode, toDisplayString, createCommentVNode } from "vue";
const _hoisted_1 = ["id", "aria-hidden"];
let tipSeq = 0;
function nextTipId() {
  return `tip-${++tipSeq}`;
}
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "Tooltip",
  props: {
    content: {},
    variant: { default: "surface" },
    placement: { default: "top" },
    open: { type: Boolean, default: void 0 },
    defaultOpen: { type: Boolean, default: false },
    delay: { default: 0 },
    disabled: { type: Boolean, default: false },
    id: {}
  },
  emits: ["open-change"],
  setup(__props, { emit: __emit }) {
    const props = __props;
    const emit = __emit;
    const tipId = props.id ?? nextTipId();
    const isControlled = computed(() => props.open != null);
    const innerOpen = ref(props.defaultOpen);
    const open = computed(() => isControlled.value ? props.open : innerOpen.value);
    let hideTimer;
    let showTimer;
    function clearTimers() {
      window.clearTimeout(hideTimer);
      window.clearTimeout(showTimer);
    }
    onBeforeUnmount(clearTimers);
    function setOpen(next) {
      if (!isControlled.value) innerOpen.value = next;
      emit("open-change", next);
    }
    function show() {
      if (props.disabled) return;
      clearTimers();
      showTimer = window.setTimeout(() => setOpen(true), props.delay);
    }
    function hide() {
      if (props.disabled) return;
      clearTimers();
      hideTimer = window.setTimeout(() => setOpen(false), 120);
    }
    function onMouseEnter() {
      show();
    }
    function onMouseLeave() {
      hide();
    }
    function onFocusIn() {
      show();
    }
    function onFocusOut(e) {
      const cur = e.currentTarget;
      if (e.relatedTarget && cur.contains(e.relatedTarget)) return;
      hide();
    }
    function onKeyDown(e) {
      if (e.key === "Escape" && open.value) {
        setOpen(false);
        const el = e.currentTarget.querySelector("[aria-describedby]") || e.currentTarget.firstElementChild;
        el == null ? void 0 : el.focus();
      }
    }
    const slots = useSlots();
    const triggerNode = computed(() => {
      var _a;
      const vns = ((_a = slots.default) == null ? void 0 : _a.call(slots)) ?? [];
      const first = vns[0];
      if (!first) return null;
      return cloneVNode(first, { "aria-describedby": tipId });
    });
    const hasContent = computed(() => props.content != null);
    const contentIsNode = computed(
      () => typeof props.content === "object" || typeof props.content === "function"
    );
    const renderContent = () => props.content;
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("span", {
        class: normalizeClass(["ui-tip", [
          __props.variant === "surface" && "ui-tip--surface",
          __props.placement !== "top" && `ui-tip--${__props.placement}`,
          open.value && "is-open"
        ]]),
        onMouseenter: onMouseEnter,
        onMouseleave: onMouseLeave,
        onFocusin: onFocusIn,
        onFocusout: onFocusOut,
        onKeydown: onKeyDown
      }, [
        (openBlock(), createBlock(resolveDynamicComponent(triggerNode.value))),
        createElementVNode("span", {
          class: "bubble",
          role: "tooltip",
          id: unref(tipId),
          "aria-hidden": open.value ? void 0 : true
        }, [
          renderSlot(_ctx.$slots, "content", {}, () => [
            contentIsNode.value ? (openBlock(), createBlock(resolveDynamicComponent(renderContent), { key: 0 })) : hasContent.value ? (openBlock(), createElementBlock(Fragment, { key: 1 }, [
              createTextVNode(toDisplayString(__props.content), 1)
            ], 64)) : createCommentVNode("", true)
          ])
        ], 8, _hoisted_1)
      ], 34);
    };
  }
});
export {
  _sfc_main as default
};
//# sourceMappingURL=Tooltip.vue.js.map
