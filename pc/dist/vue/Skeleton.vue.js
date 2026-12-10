import { defineComponent, computed, openBlock, createElementBlock, normalizeStyle } from "vue";
const _hoisted_1 = ["data-active"];
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "Skeleton",
  props: {
    shape: { default: "rect" },
    width: {},
    height: {},
    active: { type: Boolean, default: true },
    style: {}
  },
  setup(__props) {
    const props = __props;
    function toSize(v) {
      if (v == null) return void 0;
      return typeof v === "number" ? `${v}px` : v;
    }
    const shapeStyle = computed(() => {
      var _a;
      const s = {};
      if (props.shape === "circle") {
        const size = toSize(props.width ?? props.height ?? 40);
        s.width = size;
        s.height = size ?? toSize(props.height ?? 40);
        s.borderRadius = "50%";
      } else if (props.shape === "text") {
        if (props.height != null) s.height = toSize(props.height);
        else if (!((_a = props.style) == null ? void 0 : _a.height)) s.height = "14px";
        if (props.width != null) s.width = toSize(props.width);
      } else {
        if (props.width != null) s.width = toSize(props.width);
        if (props.height != null) s.height = toSize(props.height);
      }
      return s;
    });
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", {
        class: "ui-skeleton",
        role: "presentation",
        "data-active": __props.active ? "true" : "false",
        style: normalizeStyle({ ...shapeStyle.value, ...__props.style })
      }, null, 12, _hoisted_1);
    };
  }
});
export {
  _sfc_main as default
};
//# sourceMappingURL=Skeleton.vue.js.map
