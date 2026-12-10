import { defineComponent, h } from "vue";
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
export {
  IconCalendar,
  IconCaret,
  IconCheck,
  IconChevronLeft,
  IconChevronRight,
  IconSearch,
  IconTable
};
//# sourceMappingURL=icons.js.map
