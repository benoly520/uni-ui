import { defineComponent, ref, watch, onMounted, onBeforeUnmount, useSlots, computed, openBlock, createElementBlock, normalizeClass, createElementVNode, createBlock, resolveDynamicComponent, Fragment, createTextVNode, toDisplayString, createCommentVNode, renderSlot } from "vue";
const _hoisted_1 = ["data-glass", "aria-hidden"];
const _hoisted_2 = ["aria-label"];
const _hoisted_3 = { key: 0 };
const _hoisted_4 = {
  key: 1,
  class: "ui-dialog-actions"
};
const FOCUSABLE = 'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])';
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "Dialog",
  props: {
    glass: { type: Boolean, default: true },
    open: { type: Boolean },
    title: {},
    ariaLabel: {},
    closeOnOverlay: { type: Boolean, default: true },
    footer: {}
  },
  emits: ["open-change"],
  setup(__props, { emit: __emit }) {
    const props = __props;
    const emit = __emit;
    const overlayRef = ref(null);
    let lastFocus = null;
    function focusables() {
      const root = overlayRef.value;
      if (!root) return [];
      return Array.from(root.querySelectorAll(FOCUSABLE)).filter(
        (el) => !el.hasAttribute("disabled")
      );
    }
    function onKeyDown(e) {
      if (e.key !== "Tab") return;
      const f = focusables();
      if (!f.length) return;
      const first = f[0];
      const last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
    function onOverlayMouseDown(e) {
      if (props.closeOnOverlay && e.target === overlayRef.value) emit("open-change", false);
    }
    let escHandler = null;
    let focusFrame;
    function applyOpen(open) {
      var _a;
      if (focusFrame !== void 0) cancelAnimationFrame(focusFrame);
      focusFrame = void 0;
      const overlay = overlayRef.value;
      if (!overlay) return;
      if (open) {
        lastFocus = document.activeElement;
        overlay.removeAttribute("inert");
        overlay.setAttribute("aria-hidden", "false");
        focusFrame = requestAnimationFrame(() => {
          var _a2;
          focusFrame = void 0;
          if (!props.open || !overlay.isConnected) return;
          const f = focusables();
          (_a2 = f[0] ?? overlay.querySelector('[role="dialog"]')) == null ? void 0 : _a2.focus();
        });
        if (escHandler) document.removeEventListener("keydown", escHandler);
        escHandler = (e) => {
          if (e.key === "Escape") emit("open-change", false);
        };
        document.addEventListener("keydown", escHandler);
      } else {
        overlay.setAttribute("inert", "");
        overlay.setAttribute("aria-hidden", "true");
        if (escHandler) {
          document.removeEventListener("keydown", escHandler);
          escHandler = null;
        }
        (_a = lastFocus == null ? void 0 : lastFocus.focus) == null ? void 0 : _a.call(lastFocus);
      }
    }
    watch(() => props.open, applyOpen, { immediate: true });
    onMounted(() => applyOpen(props.open));
    onBeforeUnmount(() => {
      if (focusFrame !== void 0) cancelAnimationFrame(focusFrame);
      if (escHandler) document.removeEventListener("keydown", escHandler);
    });
    useSlots();
    const labelText = () => props.ariaLabel ?? (typeof props.title === "string" ? props.title : "对话框");
    const renderFooter = () => props.footer;
    const renderTitle = () => props.title;
    const titleIsNode = computed(
      () => typeof props.title === "object" || typeof props.title === "function"
    );
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", {
        "data-glass": __props.glass === false ? "off" : void 0,
        ref_key: "overlayRef",
        ref: overlayRef,
        class: normalizeClass(["ui-overlay", { show: __props.open }]),
        role: "presentation",
        "aria-hidden": __props.open ? void 0 : true,
        onMousedown: onOverlayMouseDown,
        onKeydown: onKeyDown
      }, [
        createElementVNode("div", {
          class: "ui-dialog ui-glass",
          role: "dialog",
          tabindex: "-1",
          "aria-modal": "true",
          "aria-label": labelText()
        }, [
          __props.title != null ? (openBlock(), createElementBlock("h3", _hoisted_3, [
            titleIsNode.value ? (openBlock(), createBlock(resolveDynamicComponent(renderTitle), { key: 0 })) : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
              createTextVNode(toDisplayString(__props.title), 1)
            ], 64))
          ])) : createCommentVNode("", true),
          renderSlot(_ctx.$slots, "default"),
          _ctx.$slots.footer || __props.footer != null ? (openBlock(), createElementBlock("div", _hoisted_4, [
            renderSlot(_ctx.$slots, "footer", {}, () => [
              (openBlock(), createBlock(resolveDynamicComponent(renderFooter)))
            ])
          ])) : createCommentVNode("", true)
        ], 8, _hoisted_2)
      ], 42, _hoisted_1);
    };
  }
});
export {
  _sfc_main as default
};
//# sourceMappingURL=Dialog.vue.js.map
