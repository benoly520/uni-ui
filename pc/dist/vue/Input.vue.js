import { defineComponent, computed, openBlock, createElementBlock, createBlock, resolveDynamicComponent, createCommentVNode, createElementVNode, mergeProps } from "vue";
const _hoisted_1 = {
  key: 0,
  class: "ui-input-wrap"
};
const _hoisted_2 = {
  key: 0,
  class: "ui-icon",
  "aria-hidden": "true"
};
const _hoisted_3 = ["type", "placeholder", "name", "id", "maxlength", "disabled", "aria-invalid", "aria-label"];
const _hoisted_4 = {
  key: 1,
  class: "ui-icon",
  "aria-hidden": "true"
};
const _hoisted_5 = ["type", "placeholder", "name", "id", "maxlength", "disabled", "aria-invalid", "aria-label"];
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "Input",
  props: {
    value: {},
    defaultValue: {},
    size: { default: "md" },
    disabled: { type: Boolean, default: false },
    error: { type: Boolean, default: false },
    placeholder: {},
    type: { default: "text" },
    name: {},
    id: {},
    maxLength: {},
    prefix: {},
    suffix: {},
    ariaLabel: {}
  },
  emits: ["change"],
  setup(__props, { emit: __emit }) {
    const props = __props;
    const emit = __emit;
    const isControlled = computed(() => props.value != null);
    const inputBind = computed(() => {
      if (isControlled.value) return { value: props.value };
      if (props.defaultValue == null) return {};
      return { defaultValue: props.defaultValue };
    });
    const cls = computed(() => [
      "ui-input",
      props.size !== "md" && `ui-size-${props.size}`,
      props.error && "ui-input--error"
    ]);
    function onInput(ev) {
      const target = ev.target;
      emit("change", target.value, ev);
    }
    return (_ctx, _cache) => {
      return __props.prefix || __props.suffix ? (openBlock(), createElementBlock("span", _hoisted_1, [
        __props.prefix != null ? (openBlock(), createElementBlock("span", _hoisted_2, [
          (openBlock(), createBlock(resolveDynamicComponent(__props.prefix)))
        ])) : createCommentVNode("", true),
        createElementVNode("input", mergeProps(inputBind.value, {
          class: cls.value,
          type: __props.type,
          placeholder: __props.placeholder,
          name: __props.name,
          id: __props.id,
          maxlength: __props.maxLength,
          disabled: __props.disabled,
          "aria-invalid": __props.error || void 0,
          "aria-label": __props.ariaLabel,
          onInput
        }), null, 16, _hoisted_3),
        __props.suffix != null ? (openBlock(), createElementBlock("span", _hoisted_4, [
          (openBlock(), createBlock(resolveDynamicComponent(__props.suffix)))
        ])) : createCommentVNode("", true)
      ])) : (openBlock(), createElementBlock("input", mergeProps({ key: 1 }, inputBind.value, {
        class: cls.value,
        type: __props.type,
        placeholder: __props.placeholder,
        name: __props.name,
        id: __props.id,
        maxlength: __props.maxLength,
        disabled: __props.disabled,
        "aria-invalid": __props.error || void 0,
        "aria-label": __props.ariaLabel,
        onInput
      }), null, 16, _hoisted_5));
    };
  }
});
export {
  _sfc_main as default
};
//# sourceMappingURL=Input.vue.js.map
