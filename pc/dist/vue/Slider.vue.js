import { defineComponent, computed, ref, openBlock, createElementBlock, createElementVNode, normalizeStyle, toDisplayString } from "vue";
const _hoisted_1 = { class: "ui-slider-wrap" };
const _hoisted_2 = { class: "ui-slider" };
const _hoisted_3 = ["aria-valuemin", "aria-valuemax", "aria-valuenow", "aria-label"];
const _hoisted_4 = ["aria-valuemin", "aria-valuemax", "aria-valuenow", "aria-label"];
const _hoisted_5 = { class: "ui-slider-vals" };
const _hoisted_6 = { class: "s-min" };
const _hoisted_7 = { class: "s-max" };
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "Slider",
  props: {
    min: { default: 0 },
    max: { default: 100 },
    step: { default: 1 },
    value: {},
    defaultValue: {},
    format: { type: [String, Function], default: "num" },
    minLabel: { default: "最小值" },
    maxLabel: { default: "最大值" }
  },
  emits: ["change"],
  setup(__props, { emit: __emit }) {
    const props = __props;
    const emit = __emit;
    const isControlled = computed(() => props.value != null);
    const inner = ref(props.defaultValue ?? [props.min, props.max]);
    const lo = computed(
      () => isControlled.value ? Math.min(props.value[0], props.value[1]) : inner.value[0]
    );
    const hi = computed(
      () => isControlled.value ? Math.max(props.value[0], props.value[1]) : inner.value[1]
    );
    const trackRef = ref(null);
    const range = computed(() => props.max - props.min || 1);
    function formatVal(v, fmt) {
      if (typeof fmt === "function") return fmt(v);
      if (fmt === "pct") return (v >= 0 ? "+" : "") + v.toFixed(1) + "%";
      return String(v);
    }
    function clampStep(v) {
      const snapped = Math.round((v - props.min) / props.step) * props.step;
      return Math.min(props.max, Math.max(props.min, snapped));
    }
    const pct = (v) => (v - props.min) / range.value * 100;
    function commit(next) {
      if (!isControlled.value) inner.value = next;
      emit("change", next);
    }
    function valFromX(clientX) {
      const r = trackRef.value.getBoundingClientRect();
      let p = (clientX - r.left) / r.width;
      p = Math.min(1, Math.max(0, p));
      return clampStep(props.min + p * range.value);
    }
    function startDrag(handle, e) {
      e.preventDefault();
      const move = (ev) => {
        const v = valFromX(ev.clientX);
        const next = handle === 0 ? [Math.min(v, hi.value), hi.value] : [lo.value, Math.max(v, lo.value)];
        commit(next);
      };
      const up = () => {
        document.removeEventListener("pointermove", move);
        document.removeEventListener("pointerup", up);
      };
      document.addEventListener("pointermove", move);
      document.addEventListener("pointerup", up);
    }
    function onKey(handle, e) {
      let d = 0;
      if (e.key === "ArrowLeft" || e.key === "ArrowDown") d = -props.step;
      else if (e.key === "ArrowRight" || e.key === "ArrowUp") d = props.step;
      else if (e.key === "Home") d = handle === 0 ? props.min - lo.value : props.min - hi.value;
      else if (e.key === "End") d = handle === 0 ? props.max - lo.value : props.max - hi.value;
      else return;
      e.preventDefault();
      const next = handle === 0 ? [Math.min(Math.max(props.min, lo.value + d), hi.value), hi.value] : [lo.value, Math.max(Math.min(props.max, hi.value + d), lo.value)];
      commit(next);
    }
    const pLo = computed(() => pct(lo.value));
    const pHi = computed(() => pct(hi.value));
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", _hoisted_1, [
        createElementVNode("div", _hoisted_2, [
          createElementVNode("div", {
            class: "ui-slider-track",
            ref_key: "trackRef",
            ref: trackRef
          }, [
            createElementVNode("div", {
              class: "ui-slider-fill",
              style: normalizeStyle({ left: pLo.value + "%", width: pHi.value - pLo.value + "%" })
            }, null, 4),
            createElementVNode("div", {
              class: "ui-slider-thumb",
              "data-handle": "0",
              tabindex: "0",
              role: "slider",
              "aria-valuemin": __props.min,
              "aria-valuemax": __props.max,
              "aria-valuenow": lo.value,
              "aria-label": __props.minLabel,
              style: normalizeStyle({ left: pLo.value + "%" }),
              onPointerdown: _cache[0] || (_cache[0] = ($event) => startDrag(0, $event)),
              onKeydown: _cache[1] || (_cache[1] = ($event) => onKey(0, $event))
            }, null, 44, _hoisted_3),
            createElementVNode("div", {
              class: "ui-slider-thumb",
              "data-handle": "1",
              tabindex: "0",
              role: "slider",
              "aria-valuemin": __props.min,
              "aria-valuemax": __props.max,
              "aria-valuenow": hi.value,
              "aria-label": __props.maxLabel,
              style: normalizeStyle({ left: pHi.value + "%" }),
              onPointerdown: _cache[2] || (_cache[2] = ($event) => startDrag(1, $event)),
              onKeydown: _cache[3] || (_cache[3] = ($event) => onKey(1, $event))
            }, null, 44, _hoisted_4)
          ], 512)
        ]),
        createElementVNode("div", _hoisted_5, [
          createElementVNode("span", _hoisted_6, toDisplayString(formatVal(lo.value, __props.format)), 1),
          createElementVNode("span", _hoisted_7, toDisplayString(formatVal(hi.value, __props.format)), 1)
        ])
      ]);
    };
  }
});
export {
  _sfc_main as default
};
//# sourceMappingURL=Slider.vue.js.map
