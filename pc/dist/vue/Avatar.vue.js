import { defineComponent, computed, openBlock, createElementBlock, normalizeStyle, Fragment, createBlock, resolveDynamicComponent, createTextVNode, toDisplayString } from "vue";
const _hoisted_1 = ["aria-label"];
const _hoisted_2 = ["src", "alt"];
const _hoisted_3 = {
  key: 0,
  class: "ui-icon"
};
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "Avatar",
  props: {
    src: {},
    alt: {},
    text: {},
    icon: {},
    size: { default: "md" },
    tone: { default: "brand" },
    ariaLabel: {}
  },
  setup(__props) {
    const props = __props;
    const SIZE_PX = { xs: 24, sm: 28, md: 32, lg: 40 };
    function pxOf(size) {
      if (typeof size === "number") return size;
      return SIZE_PX[size] ?? 32;
    }
    const px = computed(() => pxOf(props.size));
    const fs = computed(() => Math.round(px.value * 0.4));
    const rootStyle = computed(() => ({
      width: `${px.value}px`,
      height: `${px.value}px`,
      fontSize: `${fs.value}px`,
      background: `var(--ui-color-${props.tone})`
    }));
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("span", {
        class: "ui-avatar",
        style: normalizeStyle(rootStyle.value),
        "aria-label": __props.ariaLabel
      }, [
        __props.src ? (openBlock(), createElementBlock("img", {
          key: 0,
          class: "ui-avatar-img",
          src: __props.src,
          alt: __props.alt ?? "",
          style: { "width": "100%", "height": "100%", "borderRadius": "50%", "objectFit": "cover" }
        }, null, 8, _hoisted_2)) : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
          __props.icon != null ? (openBlock(), createElementBlock("span", _hoisted_3, [
            (openBlock(), createBlock(resolveDynamicComponent(__props.icon)))
          ])) : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
            createTextVNode(toDisplayString(__props.text), 1)
          ], 64))
        ], 64))
      ], 12, _hoisted_1);
    };
  }
});
export {
  _sfc_main as default
};
//# sourceMappingURL=Avatar.vue.js.map
