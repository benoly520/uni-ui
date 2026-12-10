import { defineComponent, ref, watch, onMounted, onBeforeUnmount, useSlots, openBlock, createElementBlock, normalizeClass, createElementVNode, toDisplayString, createCommentVNode, renderSlot } from "vue";
const _hoisted_1 = ["data-glass", "aria-hidden"];
const _hoisted_2 = ["aria-label"];
const _hoisted_3 = { key: 0 };
const _hoisted_4 = {
  key: 0,
  class: "ui-drawer-title"
};
const _hoisted_5 = {
  key: 1,
  class: "ui-label"
};
const _hoisted_6 = { class: "body" };
const FOCUSABLE = 'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])';
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "Drawer",
  props: {
    glass: { type: Boolean, default: true },
    open: { type: Boolean },
    side: { default: "right" },
    title: {},
    subtitle: {},
    showClose: { type: Boolean, default: true },
    ariaLabel: {},
    closeOnOverlay: { type: Boolean, default: true }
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
    const labelText = () => props.ariaLabel ?? (typeof props.title === "string" ? props.title : "抽屉");
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", {
        "data-glass": __props.glass === false ? "off" : void 0,
        ref_key: "overlayRef",
        ref: overlayRef,
        class: normalizeClass(["ui-drawer-overlay", { show: __props.open }]),
        role: "presentation",
        "aria-hidden": __props.open ? void 0 : true,
        onMousedown: onOverlayMouseDown,
        onKeydown: onKeyDown
      }, [
        createElementVNode("aside", {
          class: normalizeClass(["ui-drawer ui-glass", __props.side !== "right" && `ui-drawer--${__props.side}`]),
          role: "dialog",
          tabindex: "-1",
          "aria-modal": "true",
          "aria-label": labelText()
        }, [
          __props.title != null || __props.showClose ? (openBlock(), createElementBlock("header", _hoisted_3, [
            createElementVNode("div", null, [
              __props.title != null ? (openBlock(), createElementBlock("div", _hoisted_4, toDisplayString(__props.title), 1)) : createCommentVNode("", true),
              __props.subtitle != null ? (openBlock(), createElementBlock("div", _hoisted_5, toDisplayString(__props.subtitle), 1)) : createCommentVNode("", true)
            ]),
            __props.showClose ? (openBlock(), createElementBlock("button", {
              key: 0,
              class: "ui-btn ui-btn--ghost ui-size-sm",
              "aria-label": "关闭",
              type: "button",
              onClick: _cache[0] || (_cache[0] = ($event) => emit("open-change", false))
            }, " ✕ ")) : createCommentVNode("", true)
          ])) : createCommentVNode("", true),
          createElementVNode("div", _hoisted_6, [
            renderSlot(_ctx.$slots, "default")
          ])
        ], 10, _hoisted_2)
      ], 42, _hoisted_1);
    };
  }
});
export {
  _sfc_main as default
};
//# sourceMappingURL=Drawer.vue.js.map
