import { jsx } from "react/jsx-runtime";
import { forwardRef } from "react";
import { cx } from "../utils/cx.js";
function toSize(v) {
  if (v == null) return void 0;
  return typeof v === "number" ? `${v}px` : v;
}
const Skeleton = forwardRef(function Skeleton2({ shape = "rect", width, height, active = true, className, style }, ref) {
  const shapeStyle = {};
  if (shape === "circle") {
    const size = toSize(width ?? height ?? 40);
    shapeStyle.width = size;
    shapeStyle.height = size ?? toSize(height ?? 40);
    shapeStyle.borderRadius = "50%";
  } else if (shape === "text") {
    if (height != null) shapeStyle.height = toSize(height);
    else if (!(style == null ? void 0 : style.height)) shapeStyle.height = "14px";
    if (width != null) shapeStyle.width = toSize(width);
  } else {
    if (width != null) shapeStyle.width = toSize(width);
    if (height != null) shapeStyle.height = toSize(height);
  }
  return /* @__PURE__ */ jsx(
    "div",
    {
      ref,
      className: cx("ui-skeleton", className),
      role: "presentation",
      "aria-hidden": !active ? void 0 : void 0,
      "data-active": active ? "true" : "false",
      style: { ...shapeStyle, ...style }
    }
  );
});
export {
  Skeleton
};
//# sourceMappingURL=Skeleton.js.map
