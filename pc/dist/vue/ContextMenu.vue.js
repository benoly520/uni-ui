import { defineComponent, computed, ref, onMounted, watch, onBeforeUnmount, openBlock, createElementBlock, normalizeStyle, normalizeClass, Fragment, renderList, createElementVNode, toDisplayString, createCommentVNode } from "vue";
const _hoisted_1 = ["aria-label"];
const _hoisted_2 = {
  key: 0,
  class: "ui-contextmenu-sep"
};
const _hoisted_3 = ["data-key", "onClick"];
const _hoisted_4 = {
  key: 0,
  class: "ui-contextmenu-shortcut"
};
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "ContextMenu",
  props: {
    items: {},
    targetRef: {},
    open: { type: Boolean, default: void 0 },
    defaultOpen: { type: Boolean, default: false },
    ariaLabel: { default: "操作菜单" }
  },
  emits: ["open-change", "select"],
  setup(__props, { emit: __emit }) {
    const props = __props;
    const emit = __emit;
    const isControlled = computed(() => props.open != null);
    const innerOpen = ref(props.defaultOpen);
    const isOpen = computed(() => isControlled.value ? props.open : innerOpen.value);
    const pos = ref({ x: 0, y: 0 });
    const menuRef = ref(null);
    function setOpen(next) {
      if (!isControlled.value) innerOpen.value = next;
      emit("open-change", next);
    }
    function openAt(x, y) {
      pos.value = { x, y };
      setOpen(true);
    }
    let onCtx = null;
    let onDoc = null;
    let onKey = null;
    onMounted(() => {
      var _a;
      const target = (_a = props.targetRef) == null ? void 0 : _a.value;
      if (target) {
        onCtx = (e) => {
          e.preventDefault();
          openAt(e.clientX, e.clientY);
        };
        target.addEventListener("contextmenu", onCtx);
      }
    });
    watch(isOpen, (o) => {
      if (o) {
        onDoc = (e) => {
          if (menuRef.value && !menuRef.value.contains(e.target)) setOpen(false);
        };
        onKey = (e) => {
          if (e.key === "Escape") setOpen(false);
        };
        document.addEventListener("mousedown", onDoc);
        document.addEventListener("keydown", onKey);
      } else {
        if (onDoc) document.removeEventListener("mousedown", onDoc);
        if (onKey) document.removeEventListener("keydown", onKey);
      }
    }, { immediate: true });
    watch(
      () => [isOpen.value, pos.value, props.items],
      () => {
        if (!isOpen.value || !menuRef.value) return;
        const r = menuRef.value.getBoundingClientRect();
        let px = pos.value.x;
        let py = pos.value.y;
        if (px + r.width > window.innerWidth) px = px - r.width;
        if (py + r.height > window.innerHeight) py = py - r.height;
        if (px !== pos.value.x || py !== pos.value.y) pos.value = { x: px, y: py };
      },
      { deep: true }
    );
    onBeforeUnmount(() => {
      var _a;
      const target = (_a = props.targetRef) == null ? void 0 : _a.value;
      if (target && onCtx) target.removeEventListener("contextmenu", onCtx);
      if (onDoc) document.removeEventListener("mousedown", onDoc);
      if (onKey) document.removeEventListener("keydown", onKey);
    });
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", {
        ref_key: "menuRef",
        ref: menuRef,
        class: normalizeClass(["ui-contextmenu", isOpen.value && "is-open"]),
        role: "menu",
        "aria-label": __props.ariaLabel,
        style: normalizeStyle({ left: pos.value.x + "px", top: pos.value.y + "px" })
      }, [
        (openBlock(true), createElementBlock(Fragment, null, renderList(__props.items, (it) => {
          return openBlock(), createElementBlock(Fragment, {
            key: it.key
          }, [
            it.separator ? (openBlock(), createElementBlock("div", _hoisted_2)) : (openBlock(), createElementBlock("div", {
              key: 1,
              class: normalizeClass(["ui-contextmenu-item", it.danger && "is-danger"]),
              role: "menuitem",
              "data-key": it.key,
              onClick: () => {
                emit("select", it.key);
                setOpen(false);
              }
            }, [
              createElementVNode("span", null, toDisplayString(it.label), 1),
              it.shortcut != null ? (openBlock(), createElementBlock("span", _hoisted_4, toDisplayString(it.shortcut), 1)) : createCommentVNode("", true)
            ], 10, _hoisted_3))
          ], 64);
        }), 128))
      ], 14, _hoisted_1);
    };
  }
});
export {
  _sfc_main as default
};
//# sourceMappingURL=ContextMenu.vue.js.map
