import { jsxs, jsx } from "react/jsx-runtime";
function Svg({ strokeWidth, children }) {
  return /* @__PURE__ */ jsx(
    "svg",
    {
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth,
      strokeLinecap: "round",
      strokeLinejoin: "round",
      children
    }
  );
}
const IconCaret = ({ strokeWidth = 2 } = {}) => /* @__PURE__ */ jsx(Svg, { strokeWidth, children: /* @__PURE__ */ jsx("path", { d: "M6 9l6 6 6-6" }) });
const IconCheck = ({ strokeWidth = 2 } = {}) => /* @__PURE__ */ jsx(Svg, { strokeWidth, children: /* @__PURE__ */ jsx("path", { d: "M20 6L9 17l-5-5" }) });
const IconChevronLeft = ({ strokeWidth = 2 } = {}) => /* @__PURE__ */ jsx(Svg, { strokeWidth, children: /* @__PURE__ */ jsx("path", { d: "M15 18l-6-6 6-6" }) });
const IconChevronRight = ({ strokeWidth = 2 } = {}) => /* @__PURE__ */ jsx(Svg, { strokeWidth, children: /* @__PURE__ */ jsx("path", { d: "M9 18l6-6-6-6" }) });
const IconSearch = ({ strokeWidth = 2 } = {}) => /* @__PURE__ */ jsxs(Svg, { strokeWidth, children: [
  /* @__PURE__ */ jsx("circle", { cx: 11, cy: 11, r: 7 }),
  /* @__PURE__ */ jsx("path", { d: "M21 21l-4.3-4.3" })
] });
const IconCalendar = ({ strokeWidth = 2 } = {}) => /* @__PURE__ */ jsxs(Svg, { strokeWidth, children: [
  /* @__PURE__ */ jsx("rect", { x: 3, y: 4, width: 18, height: 17, rx: 2 }),
  /* @__PURE__ */ jsx("path", { d: "M3 9h18M8 2v4M16 2v4" })
] });
const IconTable = ({ strokeWidth = 2 } = {}) => /* @__PURE__ */ jsxs(Svg, { strokeWidth, children: [
  /* @__PURE__ */ jsx("path", { d: "M12 3v18" }),
  /* @__PURE__ */ jsx("rect", { width: 18, height: 18, x: 3, y: 3, rx: 2 }),
  /* @__PURE__ */ jsx("path", { d: "M3 9h18" }),
  /* @__PURE__ */ jsx("path", { d: "M3 15h18" })
] });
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
