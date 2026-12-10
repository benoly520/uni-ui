import { defineComponent, reactive, ref, openBlock, createElementBlock, withModifiers, normalizeStyle, normalizeClass, Fragment, renderList, createElementVNode, createTextVNode, toDisplayString, withDirectives, vModelDynamic } from "vue";
const _hoisted_1 = {
  key: 0,
  class: "ui-form-grid"
};
const _hoisted_2 = { class: "ui-label" };
const _hoisted_3 = ["id", "name", "type", "placeholder", "onUpdate:modelValue"];
const _hoisted_4 = ["data-for"];
const _hoisted_5 = { class: "ui-label" };
const _hoisted_6 = ["id", "name", "type", "placeholder", "onUpdate:modelValue"];
const _hoisted_7 = ["data-for"];
const _hoisted_8 = { class: "row" };
const _hoisted_9 = {
  type: "submit",
  class: "ui-btn ui-btn--primary"
};
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "Form",
  props: {
    fields: {},
    grid: { type: Boolean, default: true },
    submitText: { default: "提交" },
    idPrefix: {},
    className: {},
    style: {}
  },
  emits: ["submit"],
  setup(__props, { emit: __emit }) {
    const props = __props;
    const emit = __emit;
    const values = reactive(
      Object.fromEntries(props.fields.map((f) => [f.name, f.defaultValue ?? ""]))
    );
    const errors = ref({});
    const fid = (name) => props.idPrefix ? `${props.idPrefix}-${name}` : name;
    function validateField(field, value) {
      const v = (value ?? "").trim();
      for (const rule of field.rules ?? []) {
        if (rule.required && !v) return rule.message ?? "必填";
        if (rule.pattern && !rule.pattern.test(v)) return rule.message ?? "格式不正确";
        if (rule.min != null && field.type === "number" && !(Number(v) > rule.min))
          return rule.message ?? `需大于 ${rule.min}`;
      }
      return "";
    }
    function handleSubmit() {
      const nextErrors = {};
      for (const f of props.fields) {
        const msg = validateField(f, values[f.name] ?? "");
        if (msg) nextErrors[f.name] = msg;
      }
      errors.value = nextErrors;
      if (Object.keys(nextErrors).length === 0) emit("submit", { ...values });
    }
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("form", {
        class: normalizeClass(["ui-form", __props.className]),
        style: normalizeStyle(__props.style),
        novalidate: "",
        onSubmit: withModifiers(handleSubmit, ["prevent"])
      }, [
        __props.grid ? (openBlock(), createElementBlock("div", _hoisted_1, [
          (openBlock(true), createElementBlock(Fragment, null, renderList(__props.fields, (f) => {
            return openBlock(), createElementBlock("div", {
              key: f.name,
              class: normalizeClass(["ui-form-row", errors.value[f.name] && "ui-form-item--error"])
            }, [
              createElementVNode("label", _hoisted_2, [
                createTextVNode(toDisplayString(f.label) + " ", 1),
                withDirectives(createElementVNode("input", {
                  class: normalizeClass(["ui-input", errors.value[f.name] && "ui-input--error"]),
                  id: fid(f.name),
                  name: f.name,
                  type: f.type ?? "text",
                  placeholder: f.placeholder,
                  "onUpdate:modelValue": ($event) => values[f.name] = $event
                }, null, 10, _hoisted_3), [
                  [vModelDynamic, values[f.name]]
                ])
              ]),
              createElementVNode("div", {
                class: "ui-form-error",
                "data-for": f.name
              }, toDisplayString(errors.value[f.name]), 9, _hoisted_4)
            ], 2);
          }), 128))
        ])) : (openBlock(true), createElementBlock(Fragment, { key: 1 }, renderList(__props.fields, (f) => {
          return openBlock(), createElementBlock("div", {
            key: f.name,
            class: normalizeClass(["ui-form-row", errors.value[f.name] && "ui-form-item--error"])
          }, [
            createElementVNode("label", _hoisted_5, [
              createTextVNode(toDisplayString(f.label) + " ", 1),
              withDirectives(createElementVNode("input", {
                class: normalizeClass(["ui-input", errors.value[f.name] && "ui-input--error"]),
                id: fid(f.name),
                name: f.name,
                type: f.type ?? "text",
                placeholder: f.placeholder,
                "onUpdate:modelValue": ($event) => values[f.name] = $event
              }, null, 10, _hoisted_6), [
                [vModelDynamic, values[f.name]]
              ])
            ]),
            createElementVNode("div", {
              class: "ui-form-error",
              "data-for": f.name
            }, toDisplayString(errors.value[f.name]), 9, _hoisted_7)
          ], 2);
        }), 128)),
        createElementVNode("div", _hoisted_8, [
          createElementVNode("button", _hoisted_9, toDisplayString(__props.submitText), 1)
        ])
      ], 38);
    };
  }
});
export {
  _sfc_main as default
};
//# sourceMappingURL=Form.vue.js.map
