import { defineComponent, ref, computed, watchEffect, openBlock, createElementBlock, createElementVNode, Fragment, renderList, createCommentVNode } from "vue";
import { carouselIndex, carouselReducedMotion, carouselInterval, carouselKey } from "../utils/carousel.js";
const _hoisted_1 = ["aria-label"];
const _hoisted_2 = ["aria-live"];
const _hoisted_3 = ["hidden", "aria-label"];
const _hoisted_4 = ["src", "alt", "title"];
const _hoisted_5 = {
  key: 0,
  class: "ui-carousel-empty"
};
const _hoisted_6 = ["disabled"];
const _hoisted_7 = ["disabled"];
const _hoisted_8 = {
  class: "ui-carousel-dots",
  role: "group",
  "aria-label": "选择图片"
};
const _hoisted_9 = ["aria-label", "aria-current", "onClick"];
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "Carousel",
  props: {
    items: {},
    index: {},
    defaultIndex: {},
    loop: { type: Boolean, default: true },
    autoplay: { type: Boolean, default: false },
    interval: { default: 3e3 },
    ariaLabel: { default: "图片轮播" }
  },
  emits: ["change", "update:index"],
  setup(__props, { emit: __emit }) {
    const props = __props;
    const emit = __emit;
    const inner = ref(props.defaultIndex ?? 0);
    const hover = ref(false);
    const focus = ref(false);
    const current = computed(() => carouselIndex(props.index ?? inner.value, props.items.length));
    function select(index) {
      const next = carouselIndex(index, props.items.length, props.loop);
      if (!props.items.length || next === current.value) return;
      if (props.index === void 0) inner.value = next;
      emit("update:index", next);
      emit("change", next);
    }
    function blur(event) {
      if (!event.currentTarget.contains(event.relatedTarget)) focus.value = false;
    }
    function keydown(event) {
      const next = carouselKey(event, current.value, props.items.length);
      if (next !== void 0) {
        event.preventDefault();
        select(next);
      }
    }
    watchEffect((cleanup) => {
      const index = current.value;
      if (!props.autoplay || hover.value || focus.value || carouselReducedMotion() || props.items.length < 2 || !props.loop && index === props.items.length - 1) return;
      const timer = setInterval(() => select(index + 1), carouselInterval(props.interval));
      cleanup(() => clearInterval(timer));
    });
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", {
        class: "ui-carousel",
        role: "region",
        "aria-roledescription": "轮播图",
        "aria-label": __props.ariaLabel,
        tabindex: "0",
        onMouseenter: _cache[2] || (_cache[2] = ($event) => hover.value = true),
        onMouseleave: _cache[3] || (_cache[3] = ($event) => hover.value = false),
        onFocusin: _cache[4] || (_cache[4] = ($event) => focus.value = true),
        onFocusout: blur,
        onKeydown: keydown
      }, [
        createElementVNode("div", {
          class: "ui-carousel-viewport",
          "aria-live": __props.autoplay && !hover.value && !focus.value ? "off" : "polite"
        }, [
          (openBlock(true), createElementBlock(Fragment, null, renderList(__props.items, (item, i) => {
            return openBlock(), createElementBlock("div", {
              key: i,
              class: "ui-carousel-slide",
              hidden: i !== current.value,
              role: "group",
              "aria-roledescription": "幻灯片",
              "aria-label": `${i + 1} / ${__props.items.length}`
            }, [
              createElementVNode("img", {
                class: "ui-carousel-image",
                src: item.src,
                alt: item.alt ?? "",
                title: item.title
              }, null, 8, _hoisted_4)
            ], 8, _hoisted_3);
          }), 128)),
          !__props.items.length ? (openBlock(), createElementBlock("div", _hoisted_5, "暂无图片")) : createCommentVNode("", true)
        ], 8, _hoisted_2),
        createElementVNode("button", {
          type: "button",
          class: "ui-carousel-prev",
          "aria-label": "上一张",
          disabled: __props.items.length < 2 || !__props.loop && current.value === 0,
          onClick: _cache[0] || (_cache[0] = ($event) => select(current.value - 1))
        }, "‹", 8, _hoisted_6),
        createElementVNode("button", {
          type: "button",
          class: "ui-carousel-next",
          "aria-label": "下一张",
          disabled: __props.items.length < 2 || !__props.loop && current.value === __props.items.length - 1,
          onClick: _cache[1] || (_cache[1] = ($event) => select(current.value + 1))
        }, "›", 8, _hoisted_7),
        createElementVNode("div", _hoisted_8, [
          (openBlock(true), createElementBlock(Fragment, null, renderList(__props.items, (_, i) => {
            return openBlock(), createElementBlock("button", {
              key: i,
              type: "button",
              class: "ui-carousel-dot",
              "aria-label": `第 ${i + 1} 张`,
              "aria-current": i === current.value ? "true" : "false",
              onClick: ($event) => select(i)
            }, null, 8, _hoisted_9);
          }), 128))
        ])
      ], 40, _hoisted_1);
    };
  }
});
export {
  _sfc_main as default
};
//# sourceMappingURL=Carousel.vue.js.map
