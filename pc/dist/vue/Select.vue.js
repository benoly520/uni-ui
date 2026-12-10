import { defineComponent, computed, ref, watch, onBeforeUnmount, openBlock, createElementBlock, normalizeClass, createElementVNode, withModifiers, createTextVNode, toDisplayString, createVNode, unref, withDirectives, vModelText, createCommentVNode, Fragment, renderList } from "vue";
import { IconCaret, IconCheck } from "./icons.js";
const _hoisted_1 = ["data-multiple"];
const _hoisted_2 = ["aria-expanded"];
const _hoisted_3 = { class: "caret ui-icon" };
const _hoisted_4 = {
  class: "ui-select-menu",
  role: "listbox"
};
const _hoisted_5 = ["data-val", "aria-selected", "onClick"];
const _hoisted_6 = {
  key: 0,
  class: "check ui-icon"
};
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "Select",
  props: {
    options: {},
    value: {},
    defaultValue: {},
    multiple: { type: Boolean, default: false },
    searchable: { type: Boolean, default: false },
    placeholder: { default: "请选择" }
  },
  emits: ["change"],
  setup(__props, { emit: __emit }) {
    const props = __props;
    const emit = __emit;
    const isControlled = computed(() => props.value != null);
    const inner = ref(props.defaultValue ?? (props.multiple ? [] : ""));
    const curVal = computed(() => isControlled.value ? props.value : inner.value);
    const selectedSet = computed(() => new Set(Array.isArray(curVal.value) ? curVal.value : curVal.value ? [curVal.value] : []));
    const open = ref(false);
    const query = ref("");
    const filtered = computed(() => {
      if (!props.searchable || !query.value.trim()) return props.options;
      const q = query.value.trim().toLowerCase();
      return props.options.filter(
        (o) => o.label.toLowerCase().includes(q) || o.value.toLowerCase().includes(q)
      );
    });
    const labelText = computed(() => {
      if (props.multiple) {
        const labels = props.options.filter((o) => selectedSet.value.has(o.value)).map((o) => o.label);
        return labels.length ? labels.join("、") : props.placeholder;
      }
      const opt = props.options.find((o) => o.value === curVal.value);
      return opt ? opt.label : props.placeholder;
    });
    function commit(next) {
      if (!isControlled.value) inner.value = next;
      if (props.multiple) {
        const opts = props.options.filter((o) => next.includes(o.value));
        emit("change", next, opts);
      } else {
        const opt = props.options.find((o) => o.value === next);
        emit("change", next, opt);
      }
    }
    function onOptionClick(opt) {
      if (opt.disabled) return;
      if (props.multiple) {
        const arr = selectedSet.value.has(opt.value) ? curVal.value.filter((v) => v !== opt.value) : [...curVal.value, opt.value];
        commit(arr);
      } else {
        commit(opt.value);
        open.value = false;
      }
    }
    const rootRef = ref(null);
    function onRootKey(e) {
      var _a, _b;
      if (e.key !== "Escape" || !open.value) return;
      open.value = false;
      (_b = (_a = rootRef.value) == null ? void 0 : _a.querySelector(".ui-select-trigger")) == null ? void 0 : _b.focus();
    }
    function onDocClick(e) {
      if (rootRef.value && !rootRef.value.contains(e.target)) open.value = false;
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
        class: normalizeClass(["ui-select", open.value && "open"]),
        "data-multiple": __props.multiple || void 0,
        onKeydown: onRootKey
      }, [
        createElementVNode("button", {
          type: "button",
          class: "ui-select-trigger",
          "aria-haspopup": "listbox",
          "aria-expanded": open.value,
          onClick: _cache[0] || (_cache[0] = withModifiers(($event) => open.value = !open.value, ["stop"]))
        }, [
          createTextVNode(toDisplayString(labelText.value) + " ", 1),
          createElementVNode("span", _hoisted_3, [
            createVNode(unref(IconCaret))
          ])
        ], 8, _hoisted_2),
        createElementVNode("div", _hoisted_4, [
          __props.searchable ? withDirectives((openBlock(), createElementBlock("input", {
            key: 0,
            class: "ui-select-search",
            placeholder: "搜索…",
            "onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => query.value = $event),
            onClick: _cache[2] || (_cache[2] = withModifiers(() => {
            }, ["stop"]))
          }, null, 512)), [
            [vModelText, query.value]
          ]) : createCommentVNode("", true),
          (openBlock(true), createElementBlock(Fragment, null, renderList(filtered.value, (opt) => {
            return openBlock(), createElementBlock("div", {
              key: opt.value,
              class: normalizeClass(["ui-select-option", __props.multiple && "multi"]),
              role: "option",
              "data-val": opt.value,
              "aria-selected": selectedSet.value.has(opt.value),
              onClick: ($event) => onOptionClick(opt)
            }, [
              createTextVNode(toDisplayString(opt.label) + " ", 1),
              __props.multiple ? (openBlock(), createElementBlock("span", _hoisted_6, [
                createVNode(unref(IconCheck), { "stroke-width": 2.4 })
              ])) : createCommentVNode("", true)
            ], 10, _hoisted_5);
          }), 128))
        ])
      ], 42, _hoisted_1);
    };
  }
});
export {
  _sfc_main as default
};
//# sourceMappingURL=Select.vue.js.map
