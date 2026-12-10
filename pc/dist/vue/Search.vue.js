import { defineComponent, computed, ref, watch, onBeforeUnmount, openBlock, createElementBlock, normalizeClass, createElementVNode, createVNode, unref, Fragment, renderList, withModifiers, createTextVNode, toDisplayString, createCommentVNode } from "vue";
import { IconSearch } from "./icons.js";
const _hoisted_1 = { class: "ico ui-icon" };
const _hoisted_2 = ["placeholder", "value"];
const _hoisted_3 = {
  class: "ui-search-suggest",
  role: "listbox"
};
const _hoisted_4 = ["onMousedown"];
const _hoisted_5 = {
  key: 0,
  class: "code"
};
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "Search",
  props: {
    options: { default: () => [] },
    value: {},
    defaultValue: {},
    placeholder: { default: "搜索…" }
  },
  emits: ["change", "select"],
  setup(__props, { emit: __emit }) {
    const props = __props;
    const emit = __emit;
    const isControlled = computed(() => props.value != null);
    const inner = ref(props.defaultValue ?? "");
    const curVal = computed(() => isControlled.value ? props.value : inner.value);
    const open = ref(false);
    const active = ref(-1);
    const visible = computed(() => {
      const q = curVal.value.trim().toLowerCase();
      if (!q) return props.options;
      return props.options.filter(
        (o) => o.label.toLowerCase().includes(q) || (o.code ?? "").toLowerCase().includes(q)
      );
    });
    function commitValue(next) {
      if (!isControlled.value) inner.value = next;
      emit("change", next);
    }
    function selectOption(opt) {
      commitValue(opt.label);
      emit("select", opt);
      open.value = false;
      active.value = -1;
    }
    function onKeyDown(e) {
      if (e.key === "ArrowDown") {
        e.preventDefault();
        active.value = Math.min(active.value + 1, visible.value.length - 1);
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        active.value = Math.max(active.value - 1, 0);
      } else if (e.key === "Enter") {
        if (visible.value[active.value]) {
          e.preventDefault();
          selectOption(visible.value[active.value]);
        }
      } else if (e.key === "Escape") {
        open.value = false;
        active.value = -1;
      }
    }
    const rootRef = ref(null);
    function onDocClick(e) {
      if (rootRef.value && !rootRef.value.contains(e.target)) {
        open.value = false;
        active.value = -1;
      }
    }
    watch(open, (v) => {
      if (v) document.addEventListener("click", onDocClick);
      else document.removeEventListener("click", onDocClick);
    });
    onBeforeUnmount(() => document.removeEventListener("click", onDocClick));
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", {
        ref_key: "rootRef",
        ref: rootRef,
        class: normalizeClass(["ui-search", open.value && "open"])
      }, [
        createElementVNode("span", _hoisted_1, [
          createVNode(unref(IconSearch))
        ]),
        createElementVNode("input", {
          class: "ui-search-input",
          placeholder: __props.placeholder,
          "aria-label": "全局搜索",
          value: curVal.value,
          onFocus: _cache[0] || (_cache[0] = ($event) => open.value = true),
          onInput: _cache[1] || (_cache[1] = (e) => {
            commitValue(e.target.value);
            open.value = true;
            active.value = -1;
          }),
          onKeydown: onKeyDown
        }, null, 40, _hoisted_2),
        createElementVNode("div", _hoisted_3, [
          (openBlock(true), createElementBlock(Fragment, null, renderList(visible.value, (opt, i) => {
            return openBlock(), createElementBlock("div", {
              key: opt.value,
              class: normalizeClass(["opt", i === active.value && "active"]),
              role: "option",
              onMousedown: withModifiers(($event) => selectOption(opt), ["prevent"])
            }, [
              createElementVNode("span", null, [
                createTextVNode(toDisplayString(opt.label) + " ", 1),
                opt.tag ? (openBlock(), createElementBlock("span", {
                  key: 0,
                  class: normalizeClass(["ui-tag", opt.tag.variant && `ui-tag--${opt.tag.variant}`])
                }, toDisplayString(opt.tag.text), 3)) : createCommentVNode("", true)
              ]),
              opt.code ? (openBlock(), createElementBlock("span", _hoisted_5, toDisplayString(opt.code), 1)) : createCommentVNode("", true)
            ], 42, _hoisted_4);
          }), 128))
        ])
      ], 2);
    };
  }
});
export {
  _sfc_main as default
};
//# sourceMappingURL=Search.vue.js.map
