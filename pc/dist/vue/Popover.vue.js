import { defineComponent, computed, ref, onUnmounted, onMounted, useSlots, cloneVNode, openBlock, createElementBlock, createBlock, resolveDynamicComponent, createElementVNode, unref, renderSlot } from "vue";
const _hoisted_1 = ["id", "aria-label", "hidden"];
let popSeq = 0;
function nextPopId() {
  return `pop-${++popSeq}`;
}
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "Popover",
  props: {
    open: { type: Boolean, default: void 0 },
    defaultOpen: { type: Boolean, default: false },
    ariaLabel: { default: "Popover" },
    id: {}
  },
  emits: ["open-change"],
  setup(__props, { emit: __emit }) {
    const props = __props;
    const emit = __emit;
    const popId = props.id ?? nextPopId();
    const isControlled = computed(() => props.open != null);
    const innerOpen = ref(props.defaultOpen);
    const open = computed(() => isControlled.value ? props.open : innerOpen.value);
    const rootRef = ref(null);
    let hideTimer;
    onUnmounted(() => window.clearTimeout(hideTimer));
    function setOpen(next) {
      if (!isControlled.value) innerOpen.value = next;
      emit("open-change", next);
    }
    function show() {
      window.clearTimeout(hideTimer);
      setOpen(true);
    }
    function hide() {
      window.clearTimeout(hideTimer);
      hideTimer = window.setTimeout(() => setOpen(false), 120);
    }
    function onRootEnter() {
      show();
    }
    function onRootLeave() {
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
        const el = e.currentTarget.querySelector("[aria-controls]") || e.currentTarget.firstElementChild;
        el == null ? void 0 : el.focus();
      }
    }
    function onDocClick(e) {
      if (rootRef.value && !rootRef.value.contains(e.target)) setOpen(false);
    }
    onMounted(() => document.addEventListener("click", onDocClick));
    onUnmounted(() => document.removeEventListener("click", onDocClick));
    const slots = useSlots();
    const triggerNode = computed(() => {
      var _a, _b;
      const vns = ((_a = slots.default) == null ? void 0 : _a.call(slots)) ?? [];
      const first = vns[0];
      if (!first) return null;
      const prevOnClick = (_b = first.props) == null ? void 0 : _b.onClick;
      return cloneVNode(first, {
        "aria-expanded": open.value,
        "aria-controls": popId,
        onClick: (e) => {
          prevOnClick == null ? void 0 : prevOnClick(e);
          setOpen(!open.value);
        }
      });
    });
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", {
        ref_key: "rootRef",
        ref: rootRef,
        class: "ui-popover",
        onMouseenter: onRootEnter,
        onMouseleave: onRootLeave,
        onFocusin: onFocusIn,
        onFocusout: onFocusOut,
        onKeydown: onKeyDown
      }, [
        (openBlock(), createBlock(resolveDynamicComponent(triggerNode.value))),
        createElementVNode("div", {
          class: "ui-popover-panel",
          id: unref(popId),
          role: "dialog",
          "aria-label": __props.ariaLabel,
          hidden: !open.value
        }, [
          renderSlot(_ctx.$slots, "content")
        ], 8, _hoisted_1)
      ], 544);
    };
  }
});
export {
  _sfc_main as default
};
//# sourceMappingURL=Popover.vue.js.map
