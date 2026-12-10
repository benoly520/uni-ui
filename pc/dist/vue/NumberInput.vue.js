import { defineComponent, computed, ref, openBlock, createElementBlock, toDisplayString, createCommentVNode, createElementVNode } from "vue";
const _hoisted_1 = ["data-min", "data-max", "data-step", "data-precision", "data-prefix", "data-suffix"];
const _hoisted_2 = {
  key: 0,
  class: "ui-number-prefix"
};
const _hoisted_3 = ["aria-label", "value"];
const _hoisted_4 = {
  key: 1,
  class: "ui-number-suffix"
};
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "NumberInput",
  props: {
    min: { default: -Infinity },
    max: { default: Infinity },
    step: { default: 1 },
    precision: { default: 0 },
    prefix: { default: void 0 },
    suffix: { default: void 0 },
    value: { default: void 0 },
    defaultValue: { default: 0 },
    ariaLabel: {}
  },
  emits: ["change"],
  setup(__props, { emit: __emit }) {
    const props = __props;
    const emit = __emit;
    const isControlled = computed(() => props.value != null);
    const inner = ref(props.defaultValue);
    const draft = ref(null);
    const v = computed(() => isControlled.value ? props.value : inner.value);
    const clamp = (n) => Math.min(props.max, Math.max(props.min, n));
    const group = (n) => n.toLocaleString("en-US", {
      minimumFractionDigits: props.precision,
      maximumFractionDigits: props.precision
    });
    const show = (n) => `${props.prefix ? props.prefix : ""}${group(n)}${props.suffix ? props.suffix : ""}`;
    function parse(raw) {
      const pRE = props.prefix ? props.prefix.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "\\s*" : "";
      const sRE = props.suffix ? `\\s*${props.suffix.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}` : "";
      const s = raw.replace(new RegExp(pRE), "").replace(new RegExp(sRE), "").replace(/[, ]/g, "");
      const n = parseFloat(s);
      return isNaN(n) ? 0 : n;
    }
    function commit(n) {
      const c = clamp(n);
      if (!isControlled.value) inner.value = c;
      emit("change", c);
    }
    const display = computed(() => draft.value ?? show(v.value));
    function onInput(e) {
      draft.value = e.target.value;
    }
    function onBlur() {
      const n = clamp(parse(draft.value ?? show(v.value)));
      draft.value = null;
      commit(n);
    }
    function onEnter(e) {
      if (e.key === "Enter") e.target.blur();
    }
    function stepBy(dir) {
      draft.value = null;
      commit(clamp(v.value + dir * props.step));
    }
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", {
        class: "ui-number",
        "data-min": __props.min !== -Infinity ? __props.min : void 0,
        "data-max": __props.max !== Infinity ? __props.max : void 0,
        "data-step": __props.step,
        "data-precision": __props.precision,
        "data-prefix": __props.prefix,
        "data-suffix": __props.suffix
      }, [
        __props.prefix != null ? (openBlock(), createElementBlock("span", _hoisted_2, toDisplayString(__props.prefix), 1)) : createCommentVNode("", true),
        createElementVNode("button", {
          type: "button",
          class: "ui-number-step",
          "data-step": "down",
          "aria-label": "减少",
          onClick: _cache[0] || (_cache[0] = ($event) => stepBy(-1))
        }, "−"),
        createElementVNode("input", {
          class: "ui-number-input",
          inputmode: "decimal",
          "aria-label": __props.ariaLabel,
          value: display.value,
          onInput,
          onBlur,
          onKeydown: onEnter
        }, null, 40, _hoisted_3),
        createElementVNode("button", {
          type: "button",
          class: "ui-number-step",
          "data-step": "up",
          "aria-label": "增加",
          onClick: _cache[1] || (_cache[1] = ($event) => stepBy(1))
        }, "+"),
        __props.suffix != null ? (openBlock(), createElementBlock("span", _hoisted_4, toDisplayString(__props.suffix), 1)) : createCommentVNode("", true)
      ], 8, _hoisted_1);
    };
  }
});
export {
  _sfc_main as default
};
//# sourceMappingURL=NumberInput.vue.js.map
