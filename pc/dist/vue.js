import { defineComponent, ref, computed, watchEffect, openBlock, createElementBlock, createElementVNode, Fragment, renderList, createCommentVNode, h, watch, nextTick, normalizeClass, toDisplayString, createVNode, unref, normalizeStyle, createBlock, resolveDynamicComponent, createTextVNode, renderSlot, onMounted, onBeforeUnmount, withModifiers, useSlots, reactive, withDirectives, vModelDynamic, mergeProps, onUnmounted, cloneVNode, vModelText, resolveComponent, createApp } from "vue";
import { d as carouselIndex, c as carouselReducedMotion, a as carouselInterval, b as carouselKey } from "./carousel-hS0bryc3.js";
const _hoisted_1$x = ["aria-label"];
const _hoisted_2$o = ["aria-live"];
const _hoisted_3$k = ["hidden", "aria-label"];
const _hoisted_4$i = ["src", "alt", "title"];
const _hoisted_5$c = {
  key: 0,
  class: "ui-carousel-empty"
};
const _hoisted_6$7 = ["disabled"];
const _hoisted_7$5 = ["disabled"];
const _hoisted_8$3 = {
  class: "ui-carousel-dots",
  role: "group",
  "aria-label": "选择图片"
};
const _hoisted_9$2 = ["aria-label", "aria-current", "onClick"];
const _sfc_main$x = /* @__PURE__ */ defineComponent({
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
      const timer2 = setInterval(() => select(index + 1), carouselInterval(props.interval));
      cleanup(() => clearInterval(timer2));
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
              }, null, 8, _hoisted_4$i)
            ], 8, _hoisted_3$k);
          }), 128)),
          !__props.items.length ? (openBlock(), createElementBlock("div", _hoisted_5$c, "暂无图片")) : createCommentVNode("", true)
        ], 8, _hoisted_2$o),
        createElementVNode("button", {
          type: "button",
          class: "ui-carousel-prev",
          "aria-label": "上一张",
          disabled: __props.items.length < 2 || !__props.loop && current.value === 0,
          onClick: _cache[0] || (_cache[0] = ($event) => select(current.value - 1))
        }, "‹", 8, _hoisted_6$7),
        createElementVNode("button", {
          type: "button",
          class: "ui-carousel-next",
          "aria-label": "下一张",
          disabled: __props.items.length < 2 || !__props.loop && current.value === __props.items.length - 1,
          onClick: _cache[1] || (_cache[1] = ($event) => select(current.value + 1))
        }, "›", 8, _hoisted_7$5),
        createElementVNode("div", _hoisted_8$3, [
          (openBlock(true), createElementBlock(Fragment, null, renderList(__props.items, (_, i) => {
            return openBlock(), createElementBlock("button", {
              key: i,
              type: "button",
              class: "ui-carousel-dot",
              "aria-label": `第 ${i + 1} 张`,
              "aria-current": i === current.value ? "true" : "false",
              onClick: ($event) => select(i)
            }, null, 8, _hoisted_9$2);
          }), 128))
        ])
      ], 40, _hoisted_1$x);
    };
  }
});
const Svg = defineComponent({
  name: "UiIconSvg",
  props: {
    /** 描边宽度 */
    strokeWidth: { type: Number, default: 2 }
  },
  setup(props, { slots }) {
    return () => {
      var _a;
      return h(
        "svg",
        {
          viewBox: "0 0 24 24",
          fill: "none",
          stroke: "currentColor",
          "stroke-width": props.strokeWidth,
          "stroke-linecap": "round",
          "stroke-linejoin": "round"
        },
        (_a = slots.default) == null ? void 0 : _a.call(slots)
      );
    };
  }
});
function defineIcon(name, render) {
  return defineComponent({
    name,
    props: {
      /** 描边宽度 */
      strokeWidth: { type: Number, default: 2 }
    },
    setup(props) {
      return () => h(Svg, { strokeWidth: props.strokeWidth }, () => render());
    }
  });
}
const IconCaret = defineIcon("IconCaret", () => h("path", { d: "M6 9l6 6 6-6" }));
const IconCheck = defineIcon("IconCheck", () => h("path", { d: "M20 6L9 17l-5-5" }));
const IconChevronLeft = defineIcon(
  "IconChevronLeft",
  () => h("path", { d: "M15 18l-6-6 6-6" })
);
const IconChevronRight = defineIcon(
  "IconChevronRight",
  () => h("path", { d: "M9 18l6-6-6-6" })
);
const IconSearch = defineIcon("IconSearch", () => [
  h("circle", { cx: 11, cy: 11, r: 7 }),
  h("path", { d: "M21 21l-4.3-4.3" })
]);
const IconCalendar = defineIcon("IconCalendar", () => [
  h("rect", { x: 3, y: 4, width: 18, height: 17, rx: 2 }),
  h("path", { d: "M3 9h18M8 2v4M16 2v4" })
]);
const IconTable = defineIcon("IconTable", () => [
  h("path", { d: "M12 3v18" }),
  h("rect", { width: 18, height: 18, x: 3, y: 3, rx: 2 }),
  h("path", { d: "M3 9h18" }),
  h("path", { d: "M3 15h18" })
]);
const _hoisted_1$w = { class: "ui-accordion" };
const _hoisted_2$n = ["aria-expanded", "onClick"];
const _hoisted_3$j = {
  key: 0,
  class: "ui-accordion-badge"
};
const _hoisted_4$h = { class: "ui-accordion-caret ui-icon" };
const _hoisted_5$b = { class: "ui-accordion-panel-inner" };
const _sfc_main$w = /* @__PURE__ */ defineComponent({
  __name: "Accordion",
  props: {
    items: {},
    activeKeys: { default: void 0 },
    defaultActiveKeys: { default: () => [] }
  },
  emits: ["change"],
  setup(__props, { emit: __emit }) {
    const props = __props;
    const emit = __emit;
    const isControlled = computed(() => props.activeKeys != null);
    const inner = ref(props.defaultActiveKeys ?? []);
    const keys = computed(() => isControlled.value ? props.activeKeys : inner.value);
    const set = computed(() => new Set(keys.value));
    const panels = ref({});
    function syncPanel(key) {
      const p = panels.value[key];
      if (!p) return;
      p.style.maxHeight = set.value.has(key) ? `${p.scrollHeight}px` : "0px";
    }
    function toggle(key) {
      const next = set.value.has(key) ? keys.value.filter((k) => k !== key) : [...keys.value, key];
      if (!isControlled.value) inner.value = next;
      emit("change", next);
    }
    watch(
      () => [keys.value, props.items],
      async () => {
        await nextTick();
        props.items.forEach((it) => syncPanel(it.key));
      },
      { deep: true, immediate: true }
    );
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", _hoisted_1$w, [
        (openBlock(true), createElementBlock(Fragment, null, renderList(__props.items, (item) => {
          return openBlock(), createElementBlock("div", {
            key: item.key,
            class: normalizeClass(["ui-accordion-item", set.value.has(item.key) && "is-open"])
          }, [
            createElementVNode("button", {
              type: "button",
              class: "ui-accordion-header",
              "aria-expanded": set.value.has(item.key),
              onClick: ($event) => toggle(item.key)
            }, [
              createElementVNode("span", null, toDisplayString(item.title), 1),
              item.badge != null ? (openBlock(), createElementBlock("span", _hoisted_3$j, toDisplayString(item.badge), 1)) : createCommentVNode("", true),
              createElementVNode("span", _hoisted_4$h, [
                createVNode(unref(IconCaret), { "stroke-width": 2.4 })
              ])
            ], 8, _hoisted_2$n),
            createElementVNode("div", {
              class: "ui-accordion-panel",
              ref_for: true,
              ref: (el) => {
                panels.value[item.key] = el ?? null;
              }
            }, [
              createElementVNode("div", _hoisted_5$b, toDisplayString(item.content), 1)
            ], 512)
          ], 2);
        }), 128))
      ]);
    };
  }
});
const _hoisted_1$v = ["aria-label"];
const _hoisted_2$m = ["src", "alt"];
const _hoisted_3$i = {
  key: 0,
  class: "ui-icon"
};
const _sfc_main$v = /* @__PURE__ */ defineComponent({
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
        }, null, 8, _hoisted_2$m)) : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
          __props.icon != null ? (openBlock(), createElementBlock("span", _hoisted_3$i, [
            (openBlock(), createBlock(resolveDynamicComponent(__props.icon)))
          ])) : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
            createTextVNode(toDisplayString(__props.text), 1)
          ], 64))
        ], 64))
      ], 12, _hoisted_1$v);
    };
  }
});
const _hoisted_1$u = {
  key: 0,
  class: "ui-badge-dot",
  style: { "width": "8px", "height": "8px", "border-radius": "50%", "background": "currentColor", "flex": "none" }
};
const _sfc_main$u = /* @__PURE__ */ defineComponent({
  __name: "Badge",
  props: {
    tone: { default: "brand" },
    dot: { type: Boolean, default: false },
    count: {},
    max: { default: 99 },
    showZero: { type: Boolean, default: false }
  },
  setup(__props) {
    const props = __props;
    const visible = computed(() => !(props.count != null && props.count === 0 && !props.showZero));
    const toneStyle = computed(() => ({
      background: `var(--ui-color-${props.tone}-soft, var(--ui-color-brand-soft))`,
      color: `var(--ui-color-${props.tone}, var(--ui-color-brand))`
    }));
    const content = computed(() => {
      if (props.count != null) return props.count > props.max ? `${props.max}+` : `${props.count}`;
      return null;
    });
    return (_ctx, _cache) => {
      return visible.value ? (openBlock(), createElementBlock("span", {
        key: 0,
        class: "ui-badge",
        style: normalizeStyle(toneStyle.value)
      }, [
        __props.dot ? (openBlock(), createElementBlock("span", _hoisted_1$u)) : createCommentVNode("", true),
        content.value !== null ? (openBlock(), createElementBlock(Fragment, { key: 1 }, [
          createTextVNode(toDisplayString(content.value), 1)
        ], 64)) : renderSlot(_ctx.$slots, "default", {}, void 0, void 0, 2)
      ], 4)) : createCommentVNode("", true);
    };
  }
});
const _hoisted_1$t = ["aria-label"];
const _hoisted_2$l = {
  key: 0,
  class: "current",
  "aria-current": "page"
};
const _hoisted_3$h = ["href"];
const _hoisted_4$g = {
  key: 2,
  class: "sep"
};
const _sfc_main$t = /* @__PURE__ */ defineComponent({
  __name: "Breadcrumb",
  props: {
    items: {},
    separator: { default: "/" },
    ariaLabel: { default: "路径导航" }
  },
  setup(__props) {
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("nav", {
        class: "ui-breadcrumb",
        "aria-label": __props.ariaLabel
      }, [
        (openBlock(true), createElementBlock(Fragment, null, renderList(__props.items, (it, i) => {
          return openBlock(), createElementBlock(Fragment, {
            key: `g-${i}`
          }, [
            i === __props.items.length - 1 ? (openBlock(), createElementBlock("span", _hoisted_2$l, toDisplayString(it.label), 1)) : (openBlock(), createElementBlock("a", {
              key: 1,
              href: it.href
            }, toDisplayString(it.label), 9, _hoisted_3$h)),
            i !== __props.items.length - 1 ? (openBlock(), createElementBlock("span", _hoisted_4$g, toDisplayString(__props.separator), 1)) : createCommentVNode("", true)
          ], 64);
        }), 128))
      ], 8, _hoisted_1$t);
    };
  }
});
const _hoisted_1$s = ["type", "disabled", "aria-busy"];
const _hoisted_2$k = {
  key: 0,
  class: "ui-icon"
};
const _sfc_main$s = /* @__PURE__ */ defineComponent({
  __name: "Button",
  props: {
    variant: { default: "default" },
    intent: {},
    appearance: {},
    size: { default: "md" },
    pill: { type: Boolean, default: false },
    loading: { type: Boolean, default: false },
    type: { default: "button" },
    disabled: { type: Boolean, default: false },
    icon: {}
  },
  emits: ["click"],
  setup(__props, { emit: __emit }) {
    const VARIANT_INTENT = {
      primary: "brand",
      default: "neutral",
      ghost: "neutral",
      outline: "neutral",
      danger: "danger"
    };
    const VARIANT_APPEARANCE = {
      primary: "solid",
      default: "solid",
      ghost: "ghost",
      outline: "outline",
      danger: "solid"
    };
    function defaultAppearance(intent) {
      return intent === "danger" ? "outline" : "solid";
    }
    const props = __props;
    const emit = __emit;
    const isDisabled = computed(() => props.disabled || props.loading);
    const legacy = computed(() => props.intent === void 0 && props.appearance === void 0);
    const resolvedIntent = computed(() => props.intent ?? VARIANT_INTENT[props.variant]);
    const resolvedAppearance = computed(() => {
      if (props.appearance !== void 0) return props.appearance;
      if (props.intent !== void 0) return defaultAppearance(resolvedIntent.value);
      return VARIANT_APPEARANCE[props.variant];
    });
    const cls = computed(() => [
      "ui-btn",
      legacy.value ? `ui-btn--${props.variant}` : `ui-btn--intent-${resolvedIntent.value}`,
      !legacy.value && `ui-btn--appearance-${resolvedAppearance.value}`,
      props.size !== "md" && `ui-size-${props.size}`,
      props.pill && "ui-btn--pill",
      props.loading && "ui-btn--loading"
    ]);
    function onClick(ev) {
      if (isDisabled.value) return;
      emit("click", ev);
    }
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("button", {
        class: normalizeClass(cls.value),
        type: __props.type,
        disabled: isDisabled.value,
        "aria-busy": __props.loading || void 0,
        onClick
      }, [
        __props.icon != null ? (openBlock(), createElementBlock("span", _hoisted_2$k, [
          (openBlock(), createBlock(resolveDynamicComponent(__props.icon)))
        ])) : createCommentVNode("", true),
        renderSlot(_ctx.$slots, "default")
      ], 10, _hoisted_1$s);
    };
  }
});
const _hoisted_1$r = ["aria-label"];
const _hoisted_2$j = {
  key: 0,
  class: "ui-contextmenu-sep"
};
const _hoisted_3$g = ["data-key", "onClick"];
const _hoisted_4$f = {
  key: 0,
  class: "ui-contextmenu-shortcut"
};
const _sfc_main$r = /* @__PURE__ */ defineComponent({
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
            it.separator ? (openBlock(), createElementBlock("div", _hoisted_2$j)) : (openBlock(), createElementBlock("div", {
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
              it.shortcut != null ? (openBlock(), createElementBlock("span", _hoisted_4$f, toDisplayString(it.shortcut), 1)) : createCommentVNode("", true)
            ], 10, _hoisted_3$g))
          ], 64);
        }), 128))
      ], 14, _hoisted_1$r);
    };
  }
});
const _hoisted_1$q = {
  key: 0,
  class: "col-check"
};
const _hoisted_2$i = ["checked"];
const _hoisted_3$f = ["data-key", "data-num", "data-dir", "onClick"];
const _hoisted_4$e = {
  key: 0,
  class: "arrow"
};
const _hoisted_5$a = ["aria-selected", "onClick"];
const _hoisted_6$6 = {
  key: 0,
  class: "col-check"
};
const _hoisted_7$4 = ["checked", "onChange"];
const _hoisted_8$2 = ["data-num"];
const _sfc_main$q = /* @__PURE__ */ defineComponent({
  __name: "DataTable",
  props: {
    columns: {},
    data: {},
    compact: { type: Boolean, default: false },
    selectable: { type: Boolean, default: false },
    rowKey: { default: "id" },
    sortKey: {},
    sortDir: {},
    defaultSortKey: {},
    defaultSortDir: { default: "asc" },
    selectedKeys: {}
  },
  emits: ["sort", "select"],
  setup(__props, { emit: __emit }) {
    const props = __props;
    const emit = __emit;
    const isSortControlled = computed(() => props.sortKey != null);
    const sortInner = ref({
      key: props.defaultSortKey,
      dir: props.defaultSortDir
    });
    const curSort = computed(
      () => isSortControlled.value ? { key: props.sortKey, dir: props.sortDir ?? "asc" } : sortInner.value
    );
    const isSelControlled = computed(() => props.selectedKeys != null);
    const selInner = ref([]);
    const selected = computed(
      () => isSelControlled.value ? props.selectedKeys : selInner.value
    );
    const selectedSet = computed(() => new Set(selected.value));
    function sortRows(rows, key, dir, numeric) {
      const sign = dir === "asc" ? 1 : -1;
      return rows.map((r, i) => ({ r, i })).sort((a, b) => {
        const va = a.r[key];
        const vb = b.r[key];
        if (numeric) {
          const na = parseFloat(String(va).replace(/[+,%\s]/g, ""));
          const nb = parseFloat(String(vb).replace(/[+,%\s]/g, ""));
          if (na < nb) return -1 * sign;
          if (na > nb) return 1 * sign;
        } else {
          const sa = String(va);
          const sb = String(vb);
          if (sa < sb) return -1 * sign;
          if (sa > sb) return 1 * sign;
        }
        return a.i - b.i;
      }).map((x) => x.r);
    }
    const displayed = computed(() => {
      if (!curSort.value.key) return props.data;
      const col = props.columns.find((c) => c.key === curSort.value.key);
      return sortRows(props.data, curSort.value.key, curSort.value.dir, !!(col == null ? void 0 : col.numeric));
    });
    function handleSort(col) {
      if (!col.sortable) return;
      const isSorted = curSort.value.key === col.key;
      const asc = !isSorted || curSort.value.dir === "desc";
      const nextDir = asc ? "asc" : "desc";
      if (!isSortControlled.value) sortInner.value = { key: col.key, dir: nextDir };
      emit("sort", col.key, nextDir);
    }
    function commitSel(next) {
      if (!isSelControlled.value) selInner.value = next;
      emit("select", next);
    }
    function toggleRow(key) {
      const next = selectedSet.value.has(key) ? selected.value.filter((k) => k !== key) : [...selected.value, key];
      commitSel(next);
    }
    const allChecked = computed(
      () => displayed.value.length > 0 && displayed.value.every((r) => selectedSet.value.has(r[props.rowKey]))
    );
    function toggleAll() {
      if (allChecked.value) {
        const remove = new Set(displayed.value.map((r) => r[props.rowKey]));
        commitSel(selected.value.filter((k) => !remove.has(k)));
      } else {
        const add = displayed.value.map((r) => r[props.rowKey]);
        commitSel(Array.from(/* @__PURE__ */ new Set([...selected.value, ...add])));
      }
    }
    function onRowCheck(e, key) {
      toggleRow(key);
      e.target.checked = selectedSet.value.has(key);
    }
    function onAllCheck(e) {
      toggleAll();
      e.target.checked = allChecked.value;
    }
    function onRowClick(e, key) {
      if (props.selectable && e.target.closest(".col-check")) return;
      if (props.selectable) toggleRow(key);
    }
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", {
        class: normalizeClass(["ui-table", [
          __props.compact && "ui-table--compact",
          __props.selectable && "ui-table--selectable"
        ]])
      }, [
        createElementVNode("table", null, [
          createElementVNode("thead", null, [
            createElementVNode("tr", null, [
              __props.selectable ? (openBlock(), createElementBlock("th", _hoisted_1$q, [
                createElementVNode("input", {
                  type: "checkbox",
                  class: "row-check-all",
                  "aria-label": "全选",
                  checked: allChecked.value,
                  onChange: onAllCheck
                }, null, 40, _hoisted_2$i)
              ])) : createCommentVNode("", true),
              (openBlock(true), createElementBlock(Fragment, null, renderList(__props.columns, (col) => {
                return openBlock(), createElementBlock("th", {
                  key: col.key,
                  class: normalizeClass([
                    col.sticky && "sticky-col",
                    col.sortable && "ui-th--sortable",
                    curSort.value.key === col.key && "is-sorted"
                  ]),
                  "data-key": col.key,
                  "data-num": col.numeric || void 0,
                  "data-dir": curSort.value.key === col.key ? curSort.value.dir : void 0,
                  onClick: ($event) => handleSort(col)
                }, [
                  createTextVNode(toDisplayString(col.title) + " ", 1),
                  col.sortable ? (openBlock(), createElementBlock("span", _hoisted_4$e, "▾")) : createCommentVNode("", true)
                ], 10, _hoisted_3$f);
              }), 128))
            ])
          ]),
          createElementVNode("tbody", null, [
            (openBlock(true), createElementBlock(Fragment, null, renderList(displayed.value, (row, ri) => {
              return openBlock(), createElementBlock("tr", {
                key: row[__props.rowKey],
                class: normalizeClass(selectedSet.value.has(row[__props.rowKey]) && "is-selected"),
                "aria-selected": selectedSet.value.has(row[__props.rowKey]) || void 0,
                onClick: ($event) => onRowClick($event, row[__props.rowKey])
              }, [
                __props.selectable ? (openBlock(), createElementBlock("td", _hoisted_6$6, [
                  createElementVNode("input", {
                    type: "checkbox",
                    class: "row-check",
                    "aria-label": "选择",
                    checked: selectedSet.value.has(row[__props.rowKey]),
                    onChange: ($event) => onRowCheck($event, row[__props.rowKey]),
                    onClick: _cache[0] || (_cache[0] = withModifiers(() => {
                    }, ["stop"]))
                  }, null, 40, _hoisted_7$4)
                ])) : createCommentVNode("", true),
                (openBlock(true), createElementBlock(Fragment, null, renderList(__props.columns, (col) => {
                  return openBlock(), createElementBlock("td", {
                    key: col.key,
                    class: normalizeClass([col.sticky && "sticky-col", col.numeric && "ui-num"]),
                    "data-num": col.numeric || void 0
                  }, [
                    col.render ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
                      createTextVNode(toDisplayString(col.render(row, ri)), 1)
                    ], 64)) : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
                      createTextVNode(toDisplayString(row[col.key]), 1)
                    ], 64))
                  ], 10, _hoisted_8$2);
                }), 128))
              ], 10, _hoisted_5$a);
            }), 128))
          ])
        ])
      ], 2);
    };
  }
});
const _hoisted_1$p = ["data-range"];
const _hoisted_2$h = ["aria-expanded", "aria-label"];
const _hoisted_3$e = { class: "ui-icon" };
const _hoisted_4$d = { class: "dp-text" };
const _hoisted_5$9 = ["aria-label", "hidden"];
const _hoisted_6$5 = { class: "dp-head" };
const _hoisted_7$3 = { class: "ui-icon" };
const _hoisted_8$1 = { class: "dp-title" };
const _hoisted_9$1 = { class: "ui-icon" };
const _hoisted_10 = { class: "dp-grid" };
const _hoisted_11 = ["data-disabled", "data-date", "onClick"];
const _sfc_main$p = /* @__PURE__ */ defineComponent({
  __name: "DatePicker",
  props: {
    range: { type: Boolean, default: false },
    value: {},
    defaultValue: { default: null },
    placeholder: { default: void 0 },
    "aria-label": { default: void 0 }
  },
  emits: ["change"],
  setup(__props, { emit: __emit }) {
    const props = __props;
    const emit = __emit;
    const isControlled = computed(() => props.value !== void 0);
    const open = ref(false);
    const rootRef = ref(null);
    const today = /* @__PURE__ */ new Date();
    today.setHours(0, 0, 0, 0);
    function fmt(d) {
      return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
    }
    function parse(s) {
      const [y, m, d] = s.split("-").map(Number);
      return new Date(y, m - 1, d);
    }
    function same(a, b) {
      return !!a && !!b && a.getTime() === b.getTime();
    }
    function initFrom(v) {
      if (props.range) {
        const arr = v ?? null;
        const s2 = (arr == null ? void 0 : arr[0]) ? parse(arr[0]) : null;
        const e = (arr == null ? void 0 : arr[1]) ? parse(arr[1]) : null;
        return { start: s2, end: e, view: new Date((s2 ?? today).getFullYear(), (s2 ?? today).getMonth(), 1) };
      }
      const s = typeof v === "string" && v ? parse(v) : null;
      return { start: s, end: null, view: new Date((s ?? today).getFullYear(), (s ?? today).getMonth(), 1) };
    }
    const init = initFrom(props.value ?? props.defaultValue ?? null);
    const view = ref(init.view);
    const start = ref(init.start);
    const end = ref(init.end);
    watch(
      () => props.value,
      (v) => {
        if (!isControlled.value) return;
        const r = initFrom(v ?? null);
        start.value = r.start;
        end.value = r.end;
        view.value = r.view;
      }
    );
    const popAria = computed(() => props.range ? "选择日期区间" : "选择日期");
    const triggerAria = computed(() => props["aria-label"] ?? popAria.value);
    const triggerText = computed(() => {
      const committed = isControlled.value ? initFrom(props.value ?? null) : { start: start.value, end: end.value };
      if (props.range) {
        if (committed.start && committed.end) return `${fmt(committed.start)} ~ ${fmt(committed.end)}`;
        if (committed.start) return fmt(committed.start);
        return props.placeholder ?? "选择日期区间";
      }
      return committed.start ? fmt(committed.start) : props.placeholder ?? "选择日期";
    });
    function commit(s, e) {
      if (props.range) emit("change", s && e ? [fmt(s), fmt(e)] : null);
      else emit("change", s ? fmt(s) : null);
    }
    function pick(date) {
      if (props.range) {
        let ns = start.value;
        let ne = end.value;
        if (!start.value || start.value && end.value) {
          ns = date;
          ne = null;
        } else if (date < start.value) {
          ne = start.value;
          ns = date;
        } else {
          ne = date;
        }
        start.value = ns;
        end.value = ne;
        if (ns && ne) {
          commit(ns, ne);
          open.value = false;
        }
      } else {
        start.value = date;
        commit(date, null);
        open.value = false;
      }
    }
    const cells = computed(() => {
      const first = new Date(view.value.getFullYear(), view.value.getMonth(), 1);
      const lead = (first.getDay() + 6) % 7;
      const days = new Date(view.value.getFullYear(), view.value.getMonth() + 1, 0).getDate();
      const prevDays = new Date(view.value.getFullYear(), view.value.getMonth(), 0).getDate();
      const out = [];
      for (let i = 0; i < lead; i++) {
        out.push({ key: `o${i}`, text: prevDays - lead + 1 + i, cls: "dp-cell is-out", out: true });
      }
      for (let d = 1; d <= days; d++) {
        const date = new Date(view.value.getFullYear(), view.value.getMonth(), d);
        const parts = ["dp-cell"];
        if (same(date, today)) parts.push("is-today");
        if (props.range) {
          if (same(date, start.value)) parts.push("is-selected", "is-start");
          if (same(date, end.value)) parts.push("is-selected", "is-end");
          if (start.value && end.value && date > start.value && date < end.value) parts.push("in-range");
        } else if (same(date, start.value)) parts.push("is-selected");
        out.push({ key: `d${d}`, text: d, cls: parts.join(" "), date: fmt(date), out: false });
      }
      return out;
    });
    function toggle() {
      open.value = !open.value;
    }
    function onToday() {
      if (props.range) {
        start.value = new Date(today);
        end.value = new Date(today);
        commit(new Date(today), new Date(today));
      } else {
        start.value = new Date(today);
        commit(new Date(today), null);
      }
      open.value = false;
    }
    function onClear() {
      start.value = null;
      end.value = null;
      commit(null, null);
    }
    let onDoc = null;
    watch(open, (o) => {
      if (o) {
        onDoc = (e) => {
          const root = rootRef.value;
          if (root && !root.contains(e.target)) open.value = false;
        };
        document.addEventListener("mousedown", onDoc);
      } else if (onDoc) {
        document.removeEventListener("mousedown", onDoc);
        onDoc = null;
      }
    });
    onBeforeUnmount(() => {
      if (onDoc) document.removeEventListener("mousedown", onDoc);
    });
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", {
        ref_key: "rootRef",
        ref: rootRef,
        class: "ui-datepicker",
        "data-range": __props.range ? "" : void 0
      }, [
        createElementVNode("button", {
          type: "button",
          class: "ui-datepicker-trigger ui-input",
          "aria-haspopup": "dialog",
          "aria-expanded": open.value,
          "aria-label": triggerAria.value,
          onClick: withModifiers(toggle, ["stop"])
        }, [
          createElementVNode("span", _hoisted_3$e, [
            createVNode(unref(IconCalendar))
          ]),
          createElementVNode("span", _hoisted_4$d, toDisplayString(triggerText.value), 1)
        ], 8, _hoisted_2$h),
        createElementVNode("div", {
          class: "ui-datepicker-pop",
          role: "dialog",
          "aria-label": popAria.value,
          hidden: !open.value
        }, [
          createElementVNode("div", _hoisted_6$5, [
            createElementVNode("button", {
              type: "button",
              class: "dp-nav",
              "data-nav": "prev",
              "aria-label": "上个月",
              onClick: _cache[0] || (_cache[0] = ($event) => view.value = new Date(view.value.getFullYear(), view.value.getMonth() - 1, 1))
            }, [
              createElementVNode("span", _hoisted_7$3, [
                createVNode(unref(IconChevronLeft), { "stroke-width": 2.4 })
              ])
            ]),
            createElementVNode("span", _hoisted_8$1, toDisplayString(view.value.getFullYear()) + "年" + toDisplayString(view.value.getMonth() + 1) + "月", 1),
            createElementVNode("button", {
              type: "button",
              class: "dp-nav",
              "data-nav": "next",
              "aria-label": "下个月",
              onClick: _cache[1] || (_cache[1] = ($event) => view.value = new Date(view.value.getFullYear(), view.value.getMonth() + 1, 1))
            }, [
              createElementVNode("span", _hoisted_9$1, [
                createVNode(unref(IconChevronRight), { "stroke-width": 2.4 })
              ])
            ])
          ]),
          _cache[2] || (_cache[2] = createElementVNode("div", { class: "dp-week" }, [
            createElementVNode("span", null, "一"),
            createElementVNode("span", null, "二"),
            createElementVNode("span", null, "三"),
            createElementVNode("span", null, "四"),
            createElementVNode("span", null, "五"),
            createElementVNode("span", null, "六"),
            createElementVNode("span", null, "日")
          ], -1)),
          createElementVNode("div", _hoisted_10, [
            (openBlock(true), createElementBlock(Fragment, null, renderList(cells.value, (c) => {
              return openBlock(), createElementBlock("div", {
                key: c.key,
                class: normalizeClass(c.cls),
                "data-disabled": c.out ? "1" : void 0,
                "data-date": c.date,
                onClick: ($event) => !c.out && pick(new Date(view.value.getFullYear(), view.value.getMonth(), c.text))
              }, toDisplayString(c.text), 11, _hoisted_11);
            }), 128))
          ]),
          createElementVNode("div", { class: "dp-foot" }, [
            createElementVNode("button", {
              type: "button",
              class: "ui-btn ui-btn--ghost ui-size-sm",
              "data-act": "today",
              onClick: onToday
            }, "今天"),
            createElementVNode("button", {
              type: "button",
              class: "ui-btn ui-btn--primary ui-size-sm",
              "data-act": "clear",
              onClick: onClear
            }, "清除")
          ])
        ], 8, _hoisted_5$9)
      ], 8, _hoisted_1$p);
    };
  }
});
const _hoisted_1$o = ["data-glass", "aria-hidden"];
const _hoisted_2$g = ["aria-label"];
const _hoisted_3$d = { key: 0 };
const _hoisted_4$c = {
  key: 1,
  class: "ui-dialog-actions"
};
const FOCUSABLE$1 = 'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])';
const _sfc_main$o = /* @__PURE__ */ defineComponent({
  __name: "Dialog",
  props: {
    glass: { type: Boolean, default: true },
    open: { type: Boolean },
    title: {},
    ariaLabel: {},
    closeOnOverlay: { type: Boolean, default: true },
    footer: {}
  },
  emits: ["open-change"],
  setup(__props, { emit: __emit }) {
    const props = __props;
    const emit = __emit;
    const overlayRef = ref(null);
    let lastFocus = null;
    function focusables() {
      const root = overlayRef.value;
      if (!root) return [];
      return Array.from(root.querySelectorAll(FOCUSABLE$1)).filter(
        (el) => !el.hasAttribute("disabled")
      );
    }
    function onKeyDown(e) {
      if (e.key !== "Tab") return;
      const f = focusables();
      if (!f.length) return;
      const first = f[0];
      const last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
    function onOverlayMouseDown(e) {
      if (props.closeOnOverlay && e.target === overlayRef.value) emit("open-change", false);
    }
    let escHandler = null;
    let focusFrame;
    function applyOpen(open) {
      var _a;
      if (focusFrame !== void 0) cancelAnimationFrame(focusFrame);
      focusFrame = void 0;
      const overlay = overlayRef.value;
      if (!overlay) return;
      if (open) {
        lastFocus = document.activeElement;
        overlay.removeAttribute("inert");
        overlay.setAttribute("aria-hidden", "false");
        focusFrame = requestAnimationFrame(() => {
          var _a2;
          focusFrame = void 0;
          if (!props.open || !overlay.isConnected) return;
          const f = focusables();
          (_a2 = f[0] ?? overlay.querySelector('[role="dialog"]')) == null ? void 0 : _a2.focus();
        });
        if (escHandler) document.removeEventListener("keydown", escHandler);
        escHandler = (e) => {
          if (e.key === "Escape") emit("open-change", false);
        };
        document.addEventListener("keydown", escHandler);
      } else {
        overlay.setAttribute("inert", "");
        overlay.setAttribute("aria-hidden", "true");
        if (escHandler) {
          document.removeEventListener("keydown", escHandler);
          escHandler = null;
        }
        (_a = lastFocus == null ? void 0 : lastFocus.focus) == null ? void 0 : _a.call(lastFocus);
      }
    }
    watch(() => props.open, applyOpen, { immediate: true });
    onMounted(() => applyOpen(props.open));
    onBeforeUnmount(() => {
      if (focusFrame !== void 0) cancelAnimationFrame(focusFrame);
      if (escHandler) document.removeEventListener("keydown", escHandler);
    });
    useSlots();
    const labelText = () => props.ariaLabel ?? (typeof props.title === "string" ? props.title : "对话框");
    const renderFooter = () => props.footer;
    const renderTitle = () => props.title;
    const titleIsNode = computed(
      () => typeof props.title === "object" || typeof props.title === "function"
    );
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", {
        "data-glass": __props.glass === false ? "off" : void 0,
        ref_key: "overlayRef",
        ref: overlayRef,
        class: normalizeClass(["ui-overlay", { show: __props.open }]),
        role: "presentation",
        "aria-hidden": __props.open ? void 0 : true,
        onMousedown: onOverlayMouseDown,
        onKeydown: onKeyDown
      }, [
        createElementVNode("div", {
          class: "ui-dialog ui-glass",
          role: "dialog",
          tabindex: "-1",
          "aria-modal": "true",
          "aria-label": labelText()
        }, [
          __props.title != null ? (openBlock(), createElementBlock("h3", _hoisted_3$d, [
            titleIsNode.value ? (openBlock(), createBlock(resolveDynamicComponent(renderTitle), { key: 0 })) : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
              createTextVNode(toDisplayString(__props.title), 1)
            ], 64))
          ])) : createCommentVNode("", true),
          renderSlot(_ctx.$slots, "default"),
          _ctx.$slots.footer || __props.footer != null ? (openBlock(), createElementBlock("div", _hoisted_4$c, [
            renderSlot(_ctx.$slots, "footer", {}, () => [
              (openBlock(), createBlock(resolveDynamicComponent(renderFooter)))
            ])
          ])) : createCommentVNode("", true)
        ], 8, _hoisted_2$g)
      ], 42, _hoisted_1$o);
    };
  }
});
const _hoisted_1$n = ["data-glass", "aria-hidden"];
const _hoisted_2$f = ["aria-label"];
const _hoisted_3$c = { key: 0 };
const _hoisted_4$b = {
  key: 0,
  class: "ui-drawer-title"
};
const _hoisted_5$8 = {
  key: 1,
  class: "ui-label"
};
const _hoisted_6$4 = { class: "body" };
const FOCUSABLE = 'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])';
const _sfc_main$n = /* @__PURE__ */ defineComponent({
  __name: "Drawer",
  props: {
    glass: { type: Boolean, default: true },
    open: { type: Boolean },
    side: { default: "right" },
    title: {},
    subtitle: {},
    showClose: { type: Boolean, default: true },
    ariaLabel: {},
    closeOnOverlay: { type: Boolean, default: true }
  },
  emits: ["open-change"],
  setup(__props, { emit: __emit }) {
    const props = __props;
    const emit = __emit;
    const overlayRef = ref(null);
    let lastFocus = null;
    function focusables() {
      const root = overlayRef.value;
      if (!root) return [];
      return Array.from(root.querySelectorAll(FOCUSABLE)).filter(
        (el) => !el.hasAttribute("disabled")
      );
    }
    function onKeyDown(e) {
      if (e.key !== "Tab") return;
      const f = focusables();
      if (!f.length) return;
      const first = f[0];
      const last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
    function onOverlayMouseDown(e) {
      if (props.closeOnOverlay && e.target === overlayRef.value) emit("open-change", false);
    }
    let escHandler = null;
    let focusFrame;
    function applyOpen(open) {
      var _a;
      if (focusFrame !== void 0) cancelAnimationFrame(focusFrame);
      focusFrame = void 0;
      const overlay = overlayRef.value;
      if (!overlay) return;
      if (open) {
        lastFocus = document.activeElement;
        overlay.removeAttribute("inert");
        overlay.setAttribute("aria-hidden", "false");
        focusFrame = requestAnimationFrame(() => {
          var _a2;
          focusFrame = void 0;
          if (!props.open || !overlay.isConnected) return;
          const f = focusables();
          (_a2 = f[0] ?? overlay.querySelector('[role="dialog"]')) == null ? void 0 : _a2.focus();
        });
        if (escHandler) document.removeEventListener("keydown", escHandler);
        escHandler = (e) => {
          if (e.key === "Escape") emit("open-change", false);
        };
        document.addEventListener("keydown", escHandler);
      } else {
        overlay.setAttribute("inert", "");
        overlay.setAttribute("aria-hidden", "true");
        if (escHandler) {
          document.removeEventListener("keydown", escHandler);
          escHandler = null;
        }
        (_a = lastFocus == null ? void 0 : lastFocus.focus) == null ? void 0 : _a.call(lastFocus);
      }
    }
    watch(() => props.open, applyOpen, { immediate: true });
    onMounted(() => applyOpen(props.open));
    onBeforeUnmount(() => {
      if (focusFrame !== void 0) cancelAnimationFrame(focusFrame);
      if (escHandler) document.removeEventListener("keydown", escHandler);
    });
    useSlots();
    const labelText = () => props.ariaLabel ?? (typeof props.title === "string" ? props.title : "抽屉");
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", {
        "data-glass": __props.glass === false ? "off" : void 0,
        ref_key: "overlayRef",
        ref: overlayRef,
        class: normalizeClass(["ui-drawer-overlay", { show: __props.open }]),
        role: "presentation",
        "aria-hidden": __props.open ? void 0 : true,
        onMousedown: onOverlayMouseDown,
        onKeydown: onKeyDown
      }, [
        createElementVNode("aside", {
          class: normalizeClass(["ui-drawer ui-glass", __props.side !== "right" && `ui-drawer--${__props.side}`]),
          role: "dialog",
          tabindex: "-1",
          "aria-modal": "true",
          "aria-label": labelText()
        }, [
          __props.title != null || __props.showClose ? (openBlock(), createElementBlock("header", _hoisted_3$c, [
            createElementVNode("div", null, [
              __props.title != null ? (openBlock(), createElementBlock("div", _hoisted_4$b, toDisplayString(__props.title), 1)) : createCommentVNode("", true),
              __props.subtitle != null ? (openBlock(), createElementBlock("div", _hoisted_5$8, toDisplayString(__props.subtitle), 1)) : createCommentVNode("", true)
            ]),
            __props.showClose ? (openBlock(), createElementBlock("button", {
              key: 0,
              class: "ui-btn ui-btn--ghost ui-size-sm",
              "aria-label": "关闭",
              type: "button",
              onClick: _cache[0] || (_cache[0] = ($event) => emit("open-change", false))
            }, " ✕ ")) : createCommentVNode("", true)
          ])) : createCommentVNode("", true),
          createElementVNode("div", _hoisted_6$4, [
            renderSlot(_ctx.$slots, "default")
          ])
        ], 10, _hoisted_2$f)
      ], 42, _hoisted_1$n);
    };
  }
});
const _hoisted_1$m = { class: "ico ui-icon" };
const _hoisted_2$e = {
  key: 0,
  class: "ui-label"
};
const _sfc_main$m = /* @__PURE__ */ defineComponent({
  __name: "Empty",
  props: {
    description: { default: "" },
    icon: { default: void 0 },
    style: {}
  },
  setup(__props) {
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", {
        class: "ui-empty",
        style: normalizeStyle(__props.style)
      }, [
        createElementVNode("span", _hoisted_1$m, [
          __props.icon != null ? (openBlock(), createBlock(resolveDynamicComponent(__props.icon), { key: 0 })) : (openBlock(), createBlock(unref(IconTable), { key: 1 }))
        ]),
        __props.description ? (openBlock(), createElementBlock("span", _hoisted_2$e, toDisplayString(__props.description), 1)) : createCommentVNode("", true),
        renderSlot(_ctx.$slots, "default")
      ], 4);
    };
  }
});
const _hoisted_1$l = {
  key: 0,
  class: "ui-form-grid"
};
const _hoisted_2$d = { class: "ui-label" };
const _hoisted_3$b = ["id", "name", "type", "placeholder", "onUpdate:modelValue"];
const _hoisted_4$a = ["data-for"];
const _hoisted_5$7 = { class: "ui-label" };
const _hoisted_6$3 = ["id", "name", "type", "placeholder", "onUpdate:modelValue"];
const _hoisted_7$2 = ["data-for"];
const _hoisted_8 = { class: "row" };
const _hoisted_9 = {
  type: "submit",
  class: "ui-btn ui-btn--primary"
};
const _sfc_main$l = /* @__PURE__ */ defineComponent({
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
        __props.grid ? (openBlock(), createElementBlock("div", _hoisted_1$l, [
          (openBlock(true), createElementBlock(Fragment, null, renderList(__props.fields, (f) => {
            return openBlock(), createElementBlock("div", {
              key: f.name,
              class: normalizeClass(["ui-form-row", errors.value[f.name] && "ui-form-item--error"])
            }, [
              createElementVNode("label", _hoisted_2$d, [
                createTextVNode(toDisplayString(f.label) + " ", 1),
                withDirectives(createElementVNode("input", {
                  class: normalizeClass(["ui-input", errors.value[f.name] && "ui-input--error"]),
                  id: fid(f.name),
                  name: f.name,
                  type: f.type ?? "text",
                  placeholder: f.placeholder,
                  "onUpdate:modelValue": ($event) => values[f.name] = $event
                }, null, 10, _hoisted_3$b), [
                  [vModelDynamic, values[f.name]]
                ])
              ]),
              createElementVNode("div", {
                class: "ui-form-error",
                "data-for": f.name
              }, toDisplayString(errors.value[f.name]), 9, _hoisted_4$a)
            ], 2);
          }), 128))
        ])) : (openBlock(true), createElementBlock(Fragment, { key: 1 }, renderList(__props.fields, (f) => {
          return openBlock(), createElementBlock("div", {
            key: f.name,
            class: normalizeClass(["ui-form-row", errors.value[f.name] && "ui-form-item--error"])
          }, [
            createElementVNode("label", _hoisted_5$7, [
              createTextVNode(toDisplayString(f.label) + " ", 1),
              withDirectives(createElementVNode("input", {
                class: normalizeClass(["ui-input", errors.value[f.name] && "ui-input--error"]),
                id: fid(f.name),
                name: f.name,
                type: f.type ?? "text",
                placeholder: f.placeholder,
                "onUpdate:modelValue": ($event) => values[f.name] = $event
              }, null, 10, _hoisted_6$3), [
                [vModelDynamic, values[f.name]]
              ])
            ]),
            createElementVNode("div", {
              class: "ui-form-error",
              "data-for": f.name
            }, toDisplayString(errors.value[f.name]), 9, _hoisted_7$2)
          ], 2);
        }), 128)),
        createElementVNode("div", _hoisted_8, [
          createElementVNode("button", _hoisted_9, toDisplayString(__props.submitText), 1)
        ])
      ], 38);
    };
  }
});
const _hoisted_1$k = {
  key: 0,
  class: "ui-input-wrap"
};
const _hoisted_2$c = {
  key: 0,
  class: "ui-icon",
  "aria-hidden": "true"
};
const _hoisted_3$a = ["type", "placeholder", "name", "id", "maxlength", "disabled", "aria-invalid", "aria-label"];
const _hoisted_4$9 = {
  key: 1,
  class: "ui-icon",
  "aria-hidden": "true"
};
const _hoisted_5$6 = ["type", "placeholder", "name", "id", "maxlength", "disabled", "aria-invalid", "aria-label"];
const _sfc_main$k = /* @__PURE__ */ defineComponent({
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
      return __props.prefix || __props.suffix ? (openBlock(), createElementBlock("span", _hoisted_1$k, [
        __props.prefix != null ? (openBlock(), createElementBlock("span", _hoisted_2$c, [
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
        }), null, 16, _hoisted_3$a),
        __props.suffix != null ? (openBlock(), createElementBlock("span", _hoisted_4$9, [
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
      }), null, 16, _hoisted_5$6));
    };
  }
});
const _hoisted_1$j = { class: "msg-text" };
const _sfc_main$j = /* @__PURE__ */ defineComponent({
  __name: "Message",
  props: {
    show: { type: Boolean, default: false },
    type: { default: "info" },
    content: { default: "" },
    style: {}
  },
  setup(__props) {
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", {
        class: normalizeClass(["ui-message", [`ui-message--${__props.type}`, { show: __props.show }]]),
        role: "status",
        "aria-live": "polite",
        style: normalizeStyle(__props.style)
      }, [
        _cache[0] || (_cache[0] = createElementVNode("span", { class: "dot" }, null, -1)),
        createElementVNode("span", _hoisted_1$j, [
          renderSlot(_ctx.$slots, "default", {}, () => [
            createTextVNode(toDisplayString(__props.content), 1)
          ])
        ])
      ], 6);
    };
  }
});
const _hoisted_1$i = ["data-min", "data-max", "data-step", "data-precision", "data-prefix", "data-suffix"];
const _hoisted_2$b = {
  key: 0,
  class: "ui-number-prefix"
};
const _hoisted_3$9 = ["aria-label", "value"];
const _hoisted_4$8 = {
  key: 1,
  class: "ui-number-suffix"
};
const _sfc_main$i = /* @__PURE__ */ defineComponent({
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
        __props.prefix != null ? (openBlock(), createElementBlock("span", _hoisted_2$b, toDisplayString(__props.prefix), 1)) : createCommentVNode("", true),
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
        }, null, 40, _hoisted_3$9),
        createElementVNode("button", {
          type: "button",
          class: "ui-number-step",
          "data-step": "up",
          "aria-label": "增加",
          onClick: _cache[1] || (_cache[1] = ($event) => stepBy(1))
        }, "+"),
        __props.suffix != null ? (openBlock(), createElementBlock("span", _hoisted_4$8, toDisplayString(__props.suffix), 1)) : createCommentVNode("", true)
      ], 8, _hoisted_1$i);
    };
  }
});
const _hoisted_1$h = ["aria-label"];
const _hoisted_2$a = ["disabled"];
const _hoisted_3$8 = {
  key: 0,
  class: "ui-pagination--ellipsis",
  type: "button",
  disabled: "",
  "aria-label": "更多页"
};
const _hoisted_4$7 = ["aria-current", "onClick"];
const _hoisted_5$5 = ["disabled"];
const _sfc_main$h = /* @__PURE__ */ defineComponent({
  __name: "Pagination",
  props: {
    total: {},
    pageSize: { default: 10 },
    page: {},
    defaultPage: { default: 1 },
    siblingCount: { default: 1 },
    ariaLabel: { default: "分页" }
  },
  emits: ["change"],
  setup(__props, { emit: __emit }) {
    const props = __props;
    const emit = __emit;
    const isControlled = computed(() => props.page != null);
    const inner = ref(props.defaultPage);
    const current = computed(() => isControlled.value ? props.page : inner.value);
    const totalPages = computed(() => Math.max(1, Math.ceil(props.total / props.pageSize)));
    const safeCurrent = computed(() => Math.min(Math.max(1, current.value), totalPages.value));
    function getPages(cur, tp, sibling) {
      const totalNumbers = sibling * 2 + 5;
      if (tp <= totalNumbers) {
        return Array.from({ length: tp }, (_, i) => i + 1);
      }
      const left = Math.max(2, cur - sibling);
      const right = Math.min(tp - 1, cur + sibling);
      const showLeft = left > 2;
      const showRight = right < tp - 1;
      const pages = [1];
      if (showLeft) pages.push("ellipsis");
      for (let i = left; i <= right; i++) pages.push(i);
      if (showRight) pages.push("ellipsis");
      pages.push(tp);
      return pages;
    }
    const items = computed(() => getPages(safeCurrent.value, totalPages.value, props.siblingCount));
    function go(p) {
      if (p < 1 || p > totalPages.value || p === safeCurrent.value) return;
      if (!isControlled.value) inner.value = p;
      emit("change", p);
    }
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("nav", {
        class: "ui-pagination",
        role: "navigation",
        "aria-label": __props.ariaLabel
      }, [
        createElementVNode("button", {
          "aria-label": "上一页",
          "data-prev": "",
          type: "button",
          disabled: safeCurrent.value <= 1,
          onClick: _cache[0] || (_cache[0] = ($event) => go(safeCurrent.value - 1))
        }, " ‹ ", 8, _hoisted_2$a),
        (openBlock(true), createElementBlock(Fragment, null, renderList(items.value, (it, i) => {
          return openBlock(), createElementBlock(Fragment, {
            key: typeof it === "number" ? it : `e-${i}`
          }, [
            it === "ellipsis" ? (openBlock(), createElementBlock("button", _hoisted_3$8, " … ")) : (openBlock(), createElementBlock("button", {
              key: 1,
              type: "button",
              class: normalizeClass({ "is-active": it === safeCurrent.value }),
              "aria-current": it === safeCurrent.value ? "page" : void 0,
              onClick: ($event) => go(it)
            }, toDisplayString(it), 11, _hoisted_4$7))
          ], 64);
        }), 128)),
        createElementVNode("button", {
          "aria-label": "下一页",
          "data-next": "",
          type: "button",
          disabled: safeCurrent.value >= totalPages.value,
          onClick: _cache[1] || (_cache[1] = ($event) => go(safeCurrent.value + 1))
        }, " › ", 8, _hoisted_5$5)
      ], 8, _hoisted_1$h);
    };
  }
});
const _hoisted_1$g = ["id", "aria-label", "hidden"];
let popSeq = 0;
function nextPopId() {
  return `pop-${++popSeq}`;
}
const _sfc_main$g = /* @__PURE__ */ defineComponent({
  __name: "Popover",
  props: {
    open: { type: Boolean, default: void 0 },
    defaultOpen: { type: Boolean, default: false },
    ariaLabel: { default: "Popover" },
    id: {}
  },
  emits: ["open-change"],
  setup(__props, { emit: __emit }) {
    const props = __props;
    const emit = __emit;
    const popId = props.id ?? nextPopId();
    const isControlled = computed(() => props.open != null);
    const innerOpen = ref(props.defaultOpen);
    const open = computed(() => isControlled.value ? props.open : innerOpen.value);
    const rootRef = ref(null);
    let hideTimer;
    onUnmounted(() => window.clearTimeout(hideTimer));
    function setOpen(next) {
      if (!isControlled.value) innerOpen.value = next;
      emit("open-change", next);
    }
    function show() {
      window.clearTimeout(hideTimer);
      setOpen(true);
    }
    function hide() {
      window.clearTimeout(hideTimer);
      hideTimer = window.setTimeout(() => setOpen(false), 120);
    }
    function onRootEnter() {
      show();
    }
    function onRootLeave() {
      hide();
    }
    function onFocusIn() {
      show();
    }
    function onFocusOut(e) {
      const cur = e.currentTarget;
      if (e.relatedTarget && cur.contains(e.relatedTarget)) return;
      hide();
    }
    function onKeyDown(e) {
      if (e.key === "Escape" && open.value) {
        setOpen(false);
        const el = e.currentTarget.querySelector("[aria-controls]") || e.currentTarget.firstElementChild;
        el == null ? void 0 : el.focus();
      }
    }
    function onDocClick(e) {
      if (rootRef.value && !rootRef.value.contains(e.target)) setOpen(false);
    }
    onMounted(() => document.addEventListener("click", onDocClick));
    onUnmounted(() => document.removeEventListener("click", onDocClick));
    const slots = useSlots();
    const triggerNode = computed(() => {
      var _a, _b;
      const vns = ((_a = slots.default) == null ? void 0 : _a.call(slots)) ?? [];
      const first = vns[0];
      if (!first) return null;
      const prevOnClick = (_b = first.props) == null ? void 0 : _b.onClick;
      return cloneVNode(first, {
        "aria-expanded": open.value,
        "aria-controls": popId,
        onClick: (e) => {
          prevOnClick == null ? void 0 : prevOnClick(e);
          setOpen(!open.value);
        }
      });
    });
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", {
        ref_key: "rootRef",
        ref: rootRef,
        class: "ui-popover",
        onMouseenter: onRootEnter,
        onMouseleave: onRootLeave,
        onFocusin: onFocusIn,
        onFocusout: onFocusOut,
        onKeydown: onKeyDown
      }, [
        (openBlock(), createBlock(resolveDynamicComponent(triggerNode.value))),
        createElementVNode("div", {
          class: "ui-popover-panel",
          id: unref(popId),
          role: "dialog",
          "aria-label": __props.ariaLabel,
          hidden: !open.value
        }, [
          renderSlot(_ctx.$slots, "content")
        ], 8, _hoisted_1$g)
      ], 544);
    };
  }
});
const _hoisted_1$f = ["aria-valuemax", "aria-valuenow"];
const _sfc_main$f = /* @__PURE__ */ defineComponent({
  __name: "Progress",
  props: {
    value: { default: 0 },
    max: { default: 100 },
    indeterminate: { type: Boolean, default: false },
    style: {}
  },
  setup(__props) {
    const props = __props;
    const pct = computed(
      () => props.indeterminate ? 0 : Math.min(100, Math.max(0, props.value / (props.max || 1) * 100))
    );
    const widthStyle = computed(
      () => props.indeterminate ? void 0 : { width: `${pct.value}%` }
    );
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", {
        class: normalizeClass(["ui-progress", { "ui-progress--indeterminate": __props.indeterminate }]),
        role: "progressbar",
        "aria-valuemin": "0",
        "aria-valuemax": __props.max,
        "aria-valuenow": __props.indeterminate ? void 0 : __props.value,
        style: normalizeStyle(__props.style)
      }, [
        createElementVNode("span", {
          style: normalizeStyle(widthStyle.value)
        }, null, 4)
      ], 14, _hoisted_1$f);
    };
  }
});
const _hoisted_1$e = { class: "ico ui-icon" };
const _hoisted_2$9 = ["placeholder", "value"];
const _hoisted_3$7 = {
  class: "ui-search-suggest",
  role: "listbox"
};
const _hoisted_4$6 = ["onMousedown"];
const _hoisted_5$4 = {
  key: 0,
  class: "code"
};
const _sfc_main$e = /* @__PURE__ */ defineComponent({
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
        createElementVNode("span", _hoisted_1$e, [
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
        }, null, 40, _hoisted_2$9),
        createElementVNode("div", _hoisted_3$7, [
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
              opt.code ? (openBlock(), createElementBlock("span", _hoisted_5$4, toDisplayString(opt.code), 1)) : createCommentVNode("", true)
            ], 42, _hoisted_4$6);
          }), 128))
        ])
      ], 2);
    };
  }
});
const _hoisted_1$d = ["aria-label", "aria-disabled"];
const _hoisted_2$8 = ["aria-pressed", "disabled", "onClick"];
const _sfc_main$d = /* @__PURE__ */ defineComponent({
  __name: "Segmented",
  props: {
    options: {},
    value: {},
    defaultValue: {},
    size: { default: "md" },
    disabled: { type: Boolean, default: false },
    ariaLabel: {}
  },
  emits: ["change"],
  setup(__props, { emit: __emit }) {
    var _a;
    const props = __props;
    const emit = __emit;
    const isControlled = computed(() => props.value != null);
    const inner = ref(props.defaultValue ?? ((_a = props.options[0]) == null ? void 0 : _a.value));
    const selected = computed(() => isControlled.value ? props.value : inner.value);
    const rootRef = ref(null);
    const thumb = ref({ left: 0, width: 0 });
    function updateThumb() {
      const root = rootRef.value;
      if (!root) return;
      const btns = Array.from(root.querySelectorAll("button"));
      const idx = props.options.findIndex((o) => o.value === selected.value);
      const btn = btns[idx];
      if (btn) thumb.value = { left: btn.offsetLeft, width: btn.offsetWidth };
    }
    let ro = null;
    onMounted(() => {
      updateThumb();
      if (typeof window !== "undefined" && window.ResizeObserver && rootRef.value) {
        ro = new ResizeObserver(() => updateThumb());
        ro.observe(rootRef.value);
      }
      window.addEventListener("resize", updateThumb);
    });
    onBeforeUnmount(() => {
      ro == null ? void 0 : ro.disconnect();
      window.removeEventListener("resize", updateThumb);
    });
    watch(selected, () => nextTick(updateThumb));
    watch(() => props.options, () => nextTick(updateThumb), { deep: true });
    function select(o) {
      if (props.disabled || o.disabled) return;
      if (!isControlled.value) inner.value = o.value;
      emit("change", o.value);
    }
    const cls = computed(() => [
      "ui-segmented",
      props.size !== "md" && `ui-size-${props.size}`
    ]);
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", {
        ref_key: "rootRef",
        ref: rootRef,
        class: normalizeClass(cls.value),
        "aria-label": __props.ariaLabel,
        "aria-disabled": __props.disabled || void 0
      }, [
        createElementVNode("span", {
          class: "thumb",
          style: normalizeStyle({ left: thumb.value.left + "px", width: thumb.value.width + "px" })
        }, null, 4),
        (openBlock(true), createElementBlock(Fragment, null, renderList(__props.options, (o) => {
          return openBlock(), createElementBlock("button", {
            key: String(o.value),
            type: "button",
            "aria-pressed": o.value === selected.value,
            disabled: __props.disabled || o.disabled,
            onClick: ($event) => select(o)
          }, [
            typeof o.label === "object" && o.label !== null ? (openBlock(), createBlock(resolveDynamicComponent(o.label), { key: 0 })) : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
              createTextVNode(toDisplayString(o.label), 1)
            ], 64))
          ], 8, _hoisted_2$8);
        }), 128))
      ], 10, _hoisted_1$d);
    };
  }
});
const _hoisted_1$c = ["data-multiple"];
const _hoisted_2$7 = ["aria-expanded"];
const _hoisted_3$6 = { class: "caret ui-icon" };
const _hoisted_4$5 = {
  class: "ui-select-menu",
  role: "listbox"
};
const _hoisted_5$3 = ["data-val", "aria-selected", "onClick"];
const _hoisted_6$2 = {
  key: 0,
  class: "check ui-icon"
};
const _sfc_main$c = /* @__PURE__ */ defineComponent({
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
          createElementVNode("span", _hoisted_3$6, [
            createVNode(unref(IconCaret))
          ])
        ], 8, _hoisted_2$7),
        createElementVNode("div", _hoisted_4$5, [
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
              __props.multiple ? (openBlock(), createElementBlock("span", _hoisted_6$2, [
                createVNode(unref(IconCheck), { "stroke-width": 2.4 })
              ])) : createCommentVNode("", true)
            ], 10, _hoisted_5$3);
          }), 128))
        ])
      ], 42, _hoisted_1$c);
    };
  }
});
const _hoisted_1$b = ["data-active"];
const _sfc_main$b = /* @__PURE__ */ defineComponent({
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
      }, null, 12, _hoisted_1$b);
    };
  }
});
const _hoisted_1$a = { class: "ui-slider-wrap" };
const _hoisted_2$6 = { class: "ui-slider" };
const _hoisted_3$5 = ["aria-valuemin", "aria-valuemax", "aria-valuenow", "aria-label"];
const _hoisted_4$4 = ["aria-valuemin", "aria-valuemax", "aria-valuenow", "aria-label"];
const _hoisted_5$2 = { class: "ui-slider-vals" };
const _hoisted_6$1 = { class: "s-min" };
const _hoisted_7$1 = { class: "s-max" };
const _sfc_main$a = /* @__PURE__ */ defineComponent({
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
      return openBlock(), createElementBlock("div", _hoisted_1$a, [
        createElementVNode("div", _hoisted_2$6, [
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
            }, null, 44, _hoisted_3$5),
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
            }, null, 44, _hoisted_4$4)
          ], 512)
        ]),
        createElementVNode("div", _hoisted_5$2, [
          createElementVNode("span", _hoisted_6$1, toDisplayString(formatVal(lo.value, __props.format)), 1),
          createElementVNode("span", _hoisted_7$1, toDisplayString(formatVal(hi.value, __props.format)), 1)
        ])
      ]);
    };
  }
});
const _hoisted_1$9 = { class: "ui-stat" };
const _hoisted_2$5 = {
  key: 0,
  class: "label"
};
const _hoisted_3$4 = ["data-num"];
const _hoisted_4$3 = ["data-num"];
const _sfc_main$9 = /* @__PURE__ */ defineComponent({
  __name: "Stat",
  props: {
    label: {},
    value: {},
    prefix: {},
    suffix: {},
    delta: {},
    trend: {}
  },
  setup(__props) {
    const props = __props;
    const trendClass = computed(
      () => props.trend == null ? void 0 : `ui-num--${props.trend}`
    );
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", _hoisted_1$9, [
        __props.label != null ? (openBlock(), createElementBlock("span", _hoisted_2$5, toDisplayString(__props.label), 1)) : createCommentVNode("", true),
        __props.value != null ? (openBlock(), createElementBlock("span", {
          key: 1,
          class: normalizeClass(["value ui-num", trendClass.value]),
          "data-num": __props.trend
        }, toDisplayString(__props.prefix) + toDisplayString(__props.value) + toDisplayString(__props.suffix), 11, _hoisted_3$4)) : createCommentVNode("", true),
        __props.delta != null ? (openBlock(), createElementBlock("span", {
          key: 2,
          class: normalizeClass(["delta", trendClass.value]),
          "data-num": __props.trend
        }, toDisplayString(__props.delta), 11, _hoisted_4$3)) : createCommentVNode("", true)
      ]);
    };
  }
});
const _hoisted_1$8 = { class: "ui-steps" };
const _hoisted_2$4 = ["data-step", "onClick"];
const _hoisted_3$3 = { class: "ui-step-dot" };
const _hoisted_4$2 = { class: "ui-step-text" };
const _hoisted_5$1 = { class: "ui-step-title" };
const _hoisted_6 = {
  key: 0,
  class: "ui-step-desc"
};
const _hoisted_7 = {
  key: 0,
  class: "ui-step-line"
};
const _sfc_main$8 = /* @__PURE__ */ defineComponent({
  __name: "Steps",
  props: {
    steps: {},
    current: { default: void 0 },
    defaultCurrent: { default: 0 },
    clickable: { type: Boolean, default: true }
  },
  emits: ["change"],
  setup(__props, { emit: __emit }) {
    const props = __props;
    const emit = __emit;
    const isControlled = computed(() => props.current != null);
    const inner = ref(props.defaultCurrent);
    const cur = computed(() => isControlled.value ? props.current : inner.value);
    function go(i) {
      if (!props.clickable) return;
      if (!isControlled.value) inner.value = i;
      emit("change", i);
    }
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", _hoisted_1$8, [
        (openBlock(true), createElementBlock(Fragment, null, renderList(__props.steps, (s, i) => {
          return openBlock(), createElementBlock(Fragment, {
            key: `step-${i}`
          }, [
            createElementVNode("div", {
              class: normalizeClass([
                "ui-step",
                i < cur.value && "is-done",
                i === cur.value && "is-current",
                __props.clickable && "is-clickable"
              ]),
              "data-step": i,
              onClick: ($event) => __props.clickable ? go(i) : void 0
            }, [
              createElementVNode("span", _hoisted_3$3, [
                i < cur.value ? (openBlock(), createBlock(unref(IconCheck), {
                  key: 0,
                  "stroke-width": 3
                })) : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
                  createTextVNode(toDisplayString(i + 1), 1)
                ], 64))
              ]),
              createElementVNode("span", _hoisted_4$2, [
                createElementVNode("span", _hoisted_5$1, toDisplayString(s.title), 1),
                s.desc != null ? (openBlock(), createElementBlock("span", _hoisted_6, toDisplayString(s.desc), 1)) : createCommentVNode("", true)
              ])
            ], 10, _hoisted_2$4),
            i < __props.steps.length - 1 ? (openBlock(), createElementBlock("span", _hoisted_7)) : createCommentVNode("", true)
          ], 64);
        }), 128))
      ]);
    };
  }
});
const _hoisted_1$7 = ["aria-checked", "aria-label", "disabled"];
const _sfc_main$7 = /* @__PURE__ */ defineComponent({
  __name: "Switch",
  props: {
    checked: { type: Boolean, default: void 0 },
    defaultChecked: { type: Boolean, default: false },
    size: { default: "md" },
    disabled: { type: Boolean, default: false },
    label: {}
  },
  emits: ["change"],
  setup(__props, { emit: __emit }) {
    const props = __props;
    const emit = __emit;
    const isControlled = computed(() => props.checked !== void 0);
    const inner = ref(props.defaultChecked);
    const on = computed(() => isControlled.value ? props.checked : inner.value);
    const cls = computed(() => [
      "ui-switch",
      props.size !== "md" && `ui-size-${props.size}`
    ]);
    function toggle() {
      if (props.disabled) return;
      const next = !on.value;
      if (!isControlled.value) inner.value = next;
      emit("change", next);
    }
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("button", {
        type: "button",
        role: "switch",
        "aria-checked": on.value,
        "aria-label": __props.label,
        class: normalizeClass(cls.value),
        disabled: __props.disabled,
        onClick: toggle
      }, null, 10, _hoisted_1$7);
    };
  }
});
const _hoisted_1$6 = ["aria-label"];
const _hoisted_2$3 = ["id", "aria-selected", "aria-controls", "tabindex", "onClick"];
const _hoisted_3$2 = ["id", "aria-labelledby", "hidden"];
const _sfc_main$6 = /* @__PURE__ */ defineComponent({
  __name: "Tabs",
  props: {
    items: {},
    value: {},
    defaultValue: {},
    ariaLabel: { default: "标签页" }
  },
  emits: ["change"],
  setup(__props, { emit: __emit }) {
    var _a;
    const props = __props;
    const emit = __emit;
    const isControlled = computed(() => props.value != null);
    const inner = ref(props.defaultValue ?? ((_a = props.items[0]) == null ? void 0 : _a.key) ?? "");
    const selected = computed(() => isControlled.value ? props.value : inner.value);
    const wrapRef = ref(null);
    const scrollRef = ref(null);
    function select(key) {
      if (!isControlled.value) inner.value = key;
      emit("change", key);
    }
    function updateArrows() {
      const scroller = scrollRef.value;
      const wrap = wrapRef.value;
      if (!scroller || !wrap) return;
      const max = scroller.scrollWidth - scroller.clientWidth;
      const x = scroller.scrollLeft;
      const left = wrap.querySelector(".ui-tabs-arrow--left");
      const right = wrap.querySelector(".ui-tabs-arrow--right");
      left == null ? void 0 : left.classList.toggle("is-visible", x > 1);
      right == null ? void 0 : right.classList.toggle("is-visible", x < max - 1);
    }
    function onScroll() {
      updateArrows();
    }
    function onWinResize() {
      updateArrows();
    }
    let ro = null;
    onMounted(() => {
      var _a2;
      updateArrows();
      (_a2 = scrollRef.value) == null ? void 0 : _a2.addEventListener("scroll", onScroll, { passive: true });
      ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(updateArrows) : null;
      ro == null ? void 0 : ro.observe(scrollRef.value);
      window.addEventListener("resize", onWinResize);
    });
    onUnmounted(() => {
      var _a2;
      (_a2 = scrollRef.value) == null ? void 0 : _a2.removeEventListener("scroll", onScroll);
      ro == null ? void 0 : ro.disconnect();
      window.removeEventListener("resize", onWinResize);
    });
    watch(selected, () => {
      var _a2;
      const tab = (_a2 = scrollRef.value) == null ? void 0 : _a2.querySelector(`#tab-${CSS.escape(selected.value)}`);
      tab == null ? void 0 : tab.scrollIntoView({ inline: "nearest", block: "nearest", behavior: "smooth" });
    });
    function onKeyDown(e) {
      var _a2;
      const tabs = props.items;
      const i = tabs.findIndex((t) => t.key === selected.value);
      if (i < 0) return;
      let n = -1;
      if (e.key === "ArrowRight" || e.key === "ArrowDown") n = (i + 1) % tabs.length;
      else if (e.key === "ArrowLeft" || e.key === "ArrowUp") n = (i - 1 + tabs.length) % tabs.length;
      else if (e.key === "Home") n = 0;
      else if (e.key === "End") n = tabs.length - 1;
      else return;
      e.preventDefault();
      const key = tabs[n].key;
      select(key);
      const el = (_a2 = scrollRef.value) == null ? void 0 : _a2.querySelector(`#tab-${CSS.escape(key)}`);
      el == null ? void 0 : el.focus();
    }
    function scrollByStep(dir) {
      const scroller = scrollRef.value;
      if (!scroller) return;
      const step = Math.max(80, scroller.clientWidth * 0.8);
      scroller.scrollBy({ left: dir * step, behavior: "smooth" });
    }
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock(Fragment, null, [
        createElementVNode("div", {
          class: "ui-tabs-wrap",
          ref_key: "wrapRef",
          ref: wrapRef
        }, [
          createElementVNode("button", {
            class: "ui-tabs-arrow ui-tabs-arrow--left",
            "aria-label": "向左滚动标签",
            type: "button",
            onClick: _cache[0] || (_cache[0] = ($event) => scrollByStep(-1))
          }),
          createElementVNode("div", {
            class: "ui-tabs-scroll",
            ref_key: "scrollRef",
            ref: scrollRef
          }, [
            createElementVNode("div", {
              class: "ui-tabs",
              role: "tablist",
              "aria-label": __props.ariaLabel,
              onKeydown: onKeyDown
            }, [
              (openBlock(true), createElementBlock(Fragment, null, renderList(__props.items, (it) => {
                return openBlock(), createElementBlock("button", {
                  key: it.key,
                  role: "tab",
                  id: `tab-${it.key}`,
                  "aria-selected": it.key === selected.value,
                  "aria-controls": `panel-${it.key}`,
                  tabindex: it.key === selected.value ? 0 : -1,
                  onClick: ($event) => select(it.key)
                }, toDisplayString(it.label), 9, _hoisted_2$3);
              }), 128))
            ], 40, _hoisted_1$6)
          ], 512),
          createElementVNode("button", {
            class: "ui-tabs-arrow ui-tabs-arrow--right",
            "aria-label": "向右滚动标签",
            type: "button",
            onClick: _cache[1] || (_cache[1] = ($event) => scrollByStep(1))
          })
        ], 512),
        (openBlock(true), createElementBlock(Fragment, null, renderList(__props.items, (it) => {
          return openBlock(), createElementBlock("div", {
            key: it.key,
            class: "ui-tabpanel",
            id: `panel-${it.key}`,
            role: "tabpanel",
            "aria-labelledby": `tab-${it.key}`,
            hidden: it.key !== selected.value
          }, toDisplayString(it.content), 9, _hoisted_3$2);
        }), 128))
      ], 64);
    };
  }
});
const _hoisted_1$5 = {
  key: 0,
  class: "ui-icon"
};
const _sfc_main$5 = /* @__PURE__ */ defineComponent({
  __name: "Tag",
  props: {
    type: { default: "default" },
    closable: { type: Boolean, default: false },
    color: { default: "" },
    icon: { default: void 0 }
  },
  emits: ["close"],
  setup(__props, { emit: __emit }) {
    const emit = __emit;
    const closeStyle = {
      border: "none",
      background: "transparent",
      color: "currentColor",
      cursor: "pointer",
      display: "inline-flex",
      alignItems: "center",
      padding: 0,
      marginLeft: "2px",
      fontSize: "inherit",
      lineHeight: 1
    };
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("span", {
        class: normalizeClass(["ui-tag", [__props.type !== "default" && `ui-tag--${__props.type}`, __props.closable && "ui-tag--closable"]]),
        style: normalizeStyle(__props.color ? { color: __props.color, borderColor: __props.color } : void 0)
      }, [
        __props.icon != null ? (openBlock(), createElementBlock("span", _hoisted_1$5, [
          (openBlock(), createBlock(resolveDynamicComponent(__props.icon)))
        ])) : createCommentVNode("", true),
        renderSlot(_ctx.$slots, "default"),
        __props.closable ? (openBlock(), createElementBlock("button", {
          key: 1,
          type: "button",
          class: "ui-tag-close",
          "aria-label": "关闭",
          style: closeStyle,
          onClick: _cache[0] || (_cache[0] = ($event) => emit("close"))
        }, [..._cache[1] || (_cache[1] = [
          createElementVNode("span", { "aria-hidden": "true" }, "×", -1)
        ])])) : createCommentVNode("", true)
      ], 6);
    };
  }
});
const _hoisted_1$4 = {
  key: 0,
  class: "ui-icon"
};
const _sfc_main$4 = /* @__PURE__ */ defineComponent({
  __name: "Toast",
  props: {
    show: { type: Boolean, default: false },
    content: { default: "" },
    icon: { default: void 0 },
    style: {}
  },
  setup(__props) {
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", {
        class: normalizeClass(["ui-toast ui-glass", { show: __props.show }]),
        role: "status",
        "aria-live": "polite",
        style: normalizeStyle(__props.style)
      }, [
        __props.icon != null ? (openBlock(), createElementBlock("span", _hoisted_1$4, [
          (openBlock(), createBlock(resolveDynamicComponent(__props.icon)))
        ])) : createCommentVNode("", true),
        renderSlot(_ctx.$slots, "default", {}, () => [
          createTextVNode(toDisplayString(__props.content), 1)
        ])
      ], 6);
    };
  }
});
const _hoisted_1$3 = ["id", "aria-hidden"];
let tipSeq = 0;
function nextTipId() {
  return `tip-${++tipSeq}`;
}
const _sfc_main$3 = /* @__PURE__ */ defineComponent({
  __name: "Tooltip",
  props: {
    content: {},
    variant: { default: "surface" },
    placement: { default: "top" },
    open: { type: Boolean, default: void 0 },
    defaultOpen: { type: Boolean, default: false },
    delay: { default: 0 },
    disabled: { type: Boolean, default: false },
    id: {}
  },
  emits: ["open-change"],
  setup(__props, { emit: __emit }) {
    const props = __props;
    const emit = __emit;
    const tipId = props.id ?? nextTipId();
    const isControlled = computed(() => props.open != null);
    const innerOpen = ref(props.defaultOpen);
    const open = computed(() => isControlled.value ? props.open : innerOpen.value);
    let hideTimer;
    let showTimer;
    function clearTimers() {
      window.clearTimeout(hideTimer);
      window.clearTimeout(showTimer);
    }
    onBeforeUnmount(clearTimers);
    function setOpen(next) {
      if (!isControlled.value) innerOpen.value = next;
      emit("open-change", next);
    }
    function show() {
      if (props.disabled) return;
      clearTimers();
      showTimer = window.setTimeout(() => setOpen(true), props.delay);
    }
    function hide() {
      if (props.disabled) return;
      clearTimers();
      hideTimer = window.setTimeout(() => setOpen(false), 120);
    }
    function onMouseEnter() {
      show();
    }
    function onMouseLeave() {
      hide();
    }
    function onFocusIn() {
      show();
    }
    function onFocusOut(e) {
      const cur = e.currentTarget;
      if (e.relatedTarget && cur.contains(e.relatedTarget)) return;
      hide();
    }
    function onKeyDown(e) {
      if (e.key === "Escape" && open.value) {
        setOpen(false);
        const el = e.currentTarget.querySelector("[aria-describedby]") || e.currentTarget.firstElementChild;
        el == null ? void 0 : el.focus();
      }
    }
    const slots = useSlots();
    const triggerNode = computed(() => {
      var _a;
      const vns = ((_a = slots.default) == null ? void 0 : _a.call(slots)) ?? [];
      const first = vns[0];
      if (!first) return null;
      return cloneVNode(first, { "aria-describedby": tipId });
    });
    const hasContent = computed(() => props.content != null);
    const contentIsNode = computed(
      () => typeof props.content === "object" || typeof props.content === "function"
    );
    const renderContent = () => props.content;
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("span", {
        class: normalizeClass(["ui-tip", [
          __props.variant === "surface" && "ui-tip--surface",
          __props.placement !== "top" && `ui-tip--${__props.placement}`,
          open.value && "is-open"
        ]]),
        onMouseenter: onMouseEnter,
        onMouseleave: onMouseLeave,
        onFocusin: onFocusIn,
        onFocusout: onFocusOut,
        onKeydown: onKeyDown
      }, [
        (openBlock(), createBlock(resolveDynamicComponent(triggerNode.value))),
        createElementVNode("span", {
          class: "bubble",
          role: "tooltip",
          id: unref(tipId),
          "aria-hidden": open.value ? void 0 : true
        }, [
          renderSlot(_ctx.$slots, "content", {}, () => [
            contentIsNode.value ? (openBlock(), createBlock(resolveDynamicComponent(renderContent), { key: 0 })) : hasContent.value ? (openBlock(), createElementBlock(Fragment, { key: 1 }, [
              createTextVNode(toDisplayString(__props.content), 1)
            ], 64)) : createCommentVNode("", true)
          ])
        ], 8, _hoisted_1$3)
      ], 34);
    };
  }
});
const _hoisted_1$2 = ["aria-expanded"];
const _hoisted_2$2 = ["checked", "aria-label"];
const _hoisted_3$1 = { class: "ui-tree-label" };
const _hoisted_4$1 = {
  key: 1,
  class: "ui-tree-count"
};
const _hoisted_5 = {
  key: 0,
  class: "ui-tree-children"
};
const _sfc_main$2 = /* @__PURE__ */ defineComponent({
  __name: "TreeNode",
  props: {
    node: {},
    expanded: {},
    checked: {},
    checkable: { type: Boolean },
    onExpand: { type: Function },
    onCheck: { type: Function }
  },
  setup(__props) {
    const props = __props;
    const hasChildren = computed(() => {
      var _a;
      return !!((_a = props.node.children) == null ? void 0 : _a.length);
    });
    const isExpanded = computed(() => props.expanded.includes(props.node.key));
    const isChecked = computed(() => props.checked.includes(props.node.key));
    function onRowClick(e) {
      if (e.target.closest(".ui-tree-check")) return;
      if (hasChildren.value) props.onExpand(props.node.key);
    }
    function onCaretClick() {
      if (hasChildren.value) props.onExpand(props.node.key);
    }
    function onCheckClick(e) {
      const input = e.target;
      props.onCheck(props.node.key);
      input.checked = isChecked.value;
    }
    return (_ctx, _cache) => {
      const _component_TreeNode = resolveComponent("TreeNode", true);
      return openBlock(), createElementBlock("li", {
        class: normalizeClass([
          "ui-tree-node",
          !hasChildren.value && "ui-tree-leaf",
          !isExpanded.value && "is-collapsed"
        ]),
        role: "treeitem",
        "aria-expanded": hasChildren.value ? isExpanded.value : void 0
      }, [
        createElementVNode("div", {
          class: "ui-tree-row",
          onClick: onRowClick
        }, [
          createElementVNode("span", {
            class: "ui-tree-caret ui-icon",
            onClick: withModifiers(onCaretClick, ["stop"])
          }, [
            createVNode(unref(IconCaret), { "stroke-width": 2.4 })
          ]),
          __props.checkable ? (openBlock(), createElementBlock("input", {
            key: 0,
            type: "checkbox",
            class: "ui-tree-check",
            checked: isChecked.value,
            "aria-label": `选择 ${__props.node.label}`,
            onChange: onCheckClick,
            onClick: _cache[0] || (_cache[0] = withModifiers(() => {
            }, ["stop"]))
          }, null, 40, _hoisted_2$2)) : createCommentVNode("", true),
          createElementVNode("span", _hoisted_3$1, toDisplayString(__props.node.label), 1),
          __props.node.count != null ? (openBlock(), createElementBlock("span", _hoisted_4$1, toDisplayString(__props.node.count), 1)) : createCommentVNode("", true)
        ]),
        hasChildren.value && isExpanded.value ? (openBlock(), createElementBlock("ul", _hoisted_5, [
          (openBlock(true), createElementBlock(Fragment, null, renderList(__props.node.children, (c) => {
            return openBlock(), createBlock(_component_TreeNode, {
              key: c.key,
              node: c,
              expanded: __props.expanded,
              checked: __props.checked,
              checkable: __props.checkable,
              "on-expand": __props.onExpand,
              "on-check": __props.onCheck
            }, null, 8, ["node", "expanded", "checked", "checkable", "on-expand", "on-check"]);
          }), 128))
        ])) : createCommentVNode("", true)
      ], 10, _hoisted_1$2);
    };
  }
});
const _hoisted_1$1 = ["aria-label"];
const _hoisted_2$1 = { class: "ui-tree-children" };
const _sfc_main$1 = /* @__PURE__ */ defineComponent({
  __name: "Tree",
  props: {
    data: {},
    checkable: { type: Boolean, default: true },
    defaultExpandedKeys: {},
    defaultCheckedKeys: { default: () => [] },
    expandedKeys: {},
    checkedKeys: {},
    "aria-label": { default: "树" }
  },
  emits: ["expand", "check"],
  setup(__props, { expose: __expose, emit: __emit }) {
    const props = __props;
    const emit = __emit;
    function collectParentKeys(nodes, acc = []) {
      var _a;
      for (const n of nodes) {
        if ((_a = n.children) == null ? void 0 : _a.length) {
          acc.push(n.key);
          collectParentKeys(n.children, acc);
        }
      }
      return acc;
    }
    const isExpControlled = computed(() => props.expandedKeys != null);
    const isChkControlled = computed(() => props.checkedKeys != null);
    const expanded = ref(
      props.defaultExpandedKeys != null ? props.defaultExpandedKeys.slice() : collectParentKeys(props.data)
    );
    const checked = ref(props.defaultCheckedKeys.slice());
    watch(
      () => props.expandedKeys,
      (v) => {
        if (v) expanded.value = v.slice();
      },
      { deep: true, immediate: true }
    );
    watch(
      () => props.checkedKeys,
      (v) => {
        if (v) checked.value = v.slice();
      },
      { deep: true, immediate: true }
    );
    function toggleExpand(key) {
      const isOpen = expanded.value.includes(key);
      const next = isOpen ? expanded.value.filter((k) => k !== key) : [...expanded.value, key];
      if (!isExpControlled.value) expanded.value = next;
      emit("expand", next, { key, expanded: !isOpen });
    }
    function toggleCheck(key) {
      const isOn = checked.value.includes(key);
      const next = isOn ? checked.value.filter((k) => k !== key) : [...checked.value, key];
      if (!isChkControlled.value) checked.value = next;
      emit("check", next, { key, checked: !isOn });
    }
    __expose({ expandedKeys: expanded, checkedKeys: checked });
    const ariaLabel = computed(() => {
      const p = props;
      return p["aria-label"] ?? p.ariaLabel ?? "树";
    });
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", {
        class: "ui-tree",
        role: "tree",
        "aria-label": ariaLabel.value
      }, [
        createElementVNode("ul", _hoisted_2$1, [
          (openBlock(true), createElementBlock(Fragment, null, renderList(__props.data, (node) => {
            return openBlock(), createBlock(_sfc_main$2, {
              key: node.key,
              node,
              expanded: expanded.value,
              checked: checked.value,
              checkable: __props.checkable,
              "on-expand": toggleExpand,
              "on-check": toggleCheck
            }, null, 8, ["node", "expanded", "checked", "checkable"]);
          }), 128))
        ])
      ], 8, _hoisted_1$1);
    };
  }
});
const _hoisted_1 = ["aria-label"];
const _hoisted_2 = ["data-num"];
const _hoisted_3 = ["data-num"];
const _hoisted_4 = { class: "ui-vtable-meta" };
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "VirtualTable",
  props: {
    rows: {},
    columns: {},
    rowHeight: { default: 33 },
    buffer: { default: 6 },
    ariaLabel: {}
  },
  setup(__props) {
    const props = __props;
    const scrollRef = ref(null);
    const range = ref([0, 0]);
    const total = computed(() => props.rows.length);
    const gridStyle = computed(() => ({
      gridTemplateColumns: props.columns.map((c) => c.width || "1fr").join(" ")
    }));
    function computeRange(scrollTop, clientHeight, t, rh, buf) {
      const ch = clientHeight || 320;
      const start = Math.floor(scrollTop / rh);
      const vis = Math.ceil(ch / rh) + buf * 2;
      const s = Math.max(0, start - buf);
      const e = Math.min(t, s + vis);
      return [s, e];
    }
    function recompute() {
      const el = scrollRef.value;
      if (!el) return;
      range.value = computeRange(el.scrollTop, el.clientHeight, total.value, props.rowHeight, props.buffer);
    }
    const windowRows = computed(() => {
      const [s, e] = range.value;
      const out = [];
      const end = Math.min(e, props.rows.length);
      for (let i = s; i < end; i++) out.push(i);
      return out;
    });
    watch(() => [props.rows.length, props.rowHeight, props.buffer], recompute);
    onMounted(() => {
      recompute();
      window.addEventListener("resize", recompute);
    });
    onBeforeUnmount(() => window.removeEventListener("resize", recompute));
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock(Fragment, null, [
        createElementVNode("div", {
          ref_key: "scrollRef",
          ref: scrollRef,
          class: "ui-vtable",
          "aria-label": __props.ariaLabel,
          onScroll: recompute
        }, [
          createElementVNode("div", {
            class: "ui-vtable-head",
            style: normalizeStyle(gridStyle.value)
          }, [
            (openBlock(true), createElementBlock(Fragment, null, renderList(__props.columns, (col) => {
              return openBlock(), createElementBlock("span", {
                key: col.key,
                class: normalizeClass(col.sticky && "sticky-col"),
                "data-num": col.numeric || void 0
              }, toDisplayString(col.title), 11, _hoisted_2);
            }), 128))
          ], 4),
          createElementVNode("div", {
            class: "ui-vtable-viewport",
            style: normalizeStyle({ height: total.value * __props.rowHeight + "px" })
          }, [
            (openBlock(true), createElementBlock(Fragment, null, renderList(windowRows.value, (i) => {
              return openBlock(), createElementBlock("div", {
                key: i,
                class: "ui-vtable-row",
                style: normalizeStyle({ ...gridStyle.value, transform: `translateY(${i * __props.rowHeight}px)` })
              }, [
                (openBlock(true), createElementBlock(Fragment, null, renderList(__props.columns, (col) => {
                  return openBlock(), createElementBlock("span", {
                    key: col.key,
                    class: normalizeClass([
                      col.sticky && "sticky-col",
                      col.numeric && "ui-num",
                      col.trend && col.trend(__props.rows[i]) && `ui-num--${col.trend(__props.rows[i])}`
                    ]),
                    "data-num": col.numeric || void 0
                  }, toDisplayString(__props.rows[i][col.key]), 11, _hoisted_3);
                }), 128))
              ], 4);
            }), 128))
          ], 4)
        ], 40, _hoisted_1),
        createElementVNode("div", _hoisted_4, "渲染 " + toDisplayString(range.value[1] - range.value[0]) + " 行 / 共 " + toDisplayString(total.value) + " 行", 1)
      ], 64);
    };
  }
});
const state$1 = reactive({
  show: false,
  content: "",
  icon: void 0
});
let mountEl$1 = null;
let timer$1 = null;
function ensureMount$1() {
  if (mountEl$1) return;
  mountEl$1 = document.createElement("div");
  document.body.appendChild(mountEl$1);
  const app = createApp({
    render: () => h(_sfc_main$4, {
      show: state$1.show,
      content: state$1.content,
      icon: state$1.icon
    })
  });
  app.mount(mountEl$1);
}
function toast(content, options) {
  const duration = (options == null ? void 0 : options.duration) ?? 2400;
  state$1.content = content;
  state$1.icon = options == null ? void 0 : options.icon;
  ensureMount$1();
  state$1.show = true;
  if (timer$1) clearTimeout(timer$1);
  if (duration > 0) {
    timer$1 = setTimeout(() => {
      state$1.show = false;
    }, duration);
  }
}
const state = reactive({
  show: false,
  content: "",
  type: "info"
});
let mountEl = null;
let timer = null;
function ensureMount() {
  if (mountEl) return;
  mountEl = document.createElement("div");
  document.body.appendChild(mountEl);
  const app = createApp({
    render: () => h(_sfc_main$j, {
      show: state.show,
      type: state.type,
      content: state.content
    })
  });
  app.mount(mountEl);
}
function showMessage(content, type = "info", duration = 2600) {
  state.content = content;
  state.type = type;
  ensureMount();
  state.show = true;
  if (timer) clearTimeout(timer);
  if (duration > 0) {
    timer = setTimeout(() => {
      state.show = false;
    }, duration);
  }
}
const EMPTY = { brand: "", up: "", down: "", text: "", grid: "", bg: "" };
function uniChartTheme() {
  if (typeof document === "undefined") return EMPTY;
  const cs = getComputedStyle(document.documentElement);
  const g = (n) => cs.getPropertyValue(n).trim();
  return {
    brand: g("--ui-color-brand"),
    up: g("--ui-color-up"),
    down: g("--ui-color-down"),
    text: g("--ui-text-muted"),
    grid: g("--ui-border"),
    bg: g("--ui-bg-elevated")
  };
}
function useChartTheme() {
  const theme = ref(uniChartTheme());
  let obs = null;
  onMounted(() => {
    if (typeof document === "undefined" || typeof MutationObserver === "undefined") return;
    theme.value = uniChartTheme();
    obs = new MutationObserver(() => {
      theme.value = uniChartTheme();
    });
    obs.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme", "data-mkt", "style"]
    });
  });
  onBeforeUnmount(() => {
    obs == null ? void 0 : obs.disconnect();
    obs = null;
  });
  return theme;
}
export {
  _sfc_main$w as Accordion,
  _sfc_main$v as Avatar,
  _sfc_main$u as Badge,
  _sfc_main$t as Breadcrumb,
  _sfc_main$s as Button,
  _sfc_main$x as Carousel,
  _sfc_main$r as ContextMenu,
  _sfc_main$q as DataTable,
  _sfc_main$p as DatePicker,
  _sfc_main$o as Dialog,
  _sfc_main$n as Drawer,
  _sfc_main$m as Empty,
  _sfc_main$l as Form,
  _sfc_main$k as Input,
  _sfc_main$j as Message,
  _sfc_main$i as NumberInput,
  _sfc_main$h as Pagination,
  _sfc_main$g as Popover,
  _sfc_main$f as Progress,
  _sfc_main$e as Search,
  _sfc_main$d as Segmented,
  _sfc_main$c as Select,
  _sfc_main$b as Skeleton,
  _sfc_main$a as Slider,
  _sfc_main$9 as Stat,
  _sfc_main$8 as Steps,
  _sfc_main$7 as Switch,
  _sfc_main$6 as Tabs,
  _sfc_main$5 as Tag,
  _sfc_main$4 as Toast,
  _sfc_main$3 as Tooltip,
  _sfc_main$1 as Tree,
  _sfc_main$2 as TreeNode,
  _sfc_main as VirtualTable,
  showMessage,
  toast,
  uniChartTheme,
  useChartTheme
};
//# sourceMappingURL=vue.js.map
