import { defineComponent, computed, ref, watch, onBeforeUnmount, openBlock, createElementBlock, createElementVNode, withModifiers, createVNode, unref, toDisplayString, Fragment, renderList, normalizeClass } from "vue";
import { IconCalendar, IconChevronLeft, IconChevronRight } from "./icons.js";
const _hoisted_1 = ["data-range"];
const _hoisted_2 = ["aria-expanded", "aria-label"];
const _hoisted_3 = { class: "ui-icon" };
const _hoisted_4 = { class: "dp-text" };
const _hoisted_5 = ["aria-label", "hidden"];
const _hoisted_6 = { class: "dp-head" };
const _hoisted_7 = { class: "ui-icon" };
const _hoisted_8 = { class: "dp-title" };
const _hoisted_9 = { class: "ui-icon" };
const _hoisted_10 = { class: "dp-grid" };
const _hoisted_11 = ["data-disabled", "data-date", "onClick"];
const _sfc_main = /* @__PURE__ */ defineComponent({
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
          createElementVNode("span", _hoisted_3, [
            createVNode(unref(IconCalendar))
          ]),
          createElementVNode("span", _hoisted_4, toDisplayString(triggerText.value), 1)
        ], 8, _hoisted_2),
        createElementVNode("div", {
          class: "ui-datepicker-pop",
          role: "dialog",
          "aria-label": popAria.value,
          hidden: !open.value
        }, [
          createElementVNode("div", _hoisted_6, [
            createElementVNode("button", {
              type: "button",
              class: "dp-nav",
              "data-nav": "prev",
              "aria-label": "上个月",
              onClick: _cache[0] || (_cache[0] = ($event) => view.value = new Date(view.value.getFullYear(), view.value.getMonth() - 1, 1))
            }, [
              createElementVNode("span", _hoisted_7, [
                createVNode(unref(IconChevronLeft), { "stroke-width": 2.4 })
              ])
            ]),
            createElementVNode("span", _hoisted_8, toDisplayString(view.value.getFullYear()) + "年" + toDisplayString(view.value.getMonth() + 1) + "月", 1),
            createElementVNode("button", {
              type: "button",
              class: "dp-nav",
              "data-nav": "next",
              "aria-label": "下个月",
              onClick: _cache[1] || (_cache[1] = ($event) => view.value = new Date(view.value.getFullYear(), view.value.getMonth() + 1, 1))
            }, [
              createElementVNode("span", _hoisted_9, [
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
        ], 8, _hoisted_5)
      ], 8, _hoisted_1);
    };
  }
});
export {
  _sfc_main as default
};
//# sourceMappingURL=DatePicker.vue.js.map
