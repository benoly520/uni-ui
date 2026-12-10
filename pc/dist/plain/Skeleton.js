import { createEl, effect, stringify } from "plain";
import { cx, mergeStyle } from "./_shared.js";
function toSize(v) {
  return v == null ? void 0 : typeof v === "number" ? v + "px" : v;
}
function shapeStyleOf(shape, width, height) {
  const s = {};
  const w = toSize(width);
  const h = toSize(height);
  if (shape === "circle") {
    s.width = w ?? h ?? "40px";
    s.height = h ?? w ?? "40px";
    s.borderRadius = "50%";
  } else if (shape === "text") {
    s.height = h ?? "14px";
    if (w) s.width = w;
  } else {
    if (w) s.width = w;
    if (h) s.height = h;
  }
  return s;
}
function Skeleton(props) {
  const shape = () => props.shape ?? "rect";
  const active = () => props.active ?? true;
  {
    const __f1 = document.createDocumentFragment();
    const __el2 = createEl("div", __f1);
    effect(() => {
      const __v = props.id;
      if (__v == null) __el2.removeAttribute("id");
      else __el2.id = __v;
    });
    effect(() => {
      __el2.className = stringify(cx("ui-skeleton", props.className));
    });
    __el2.setAttribute("role", "presentation");
    effect(() => {
      const __v = active() ? "true" : "false";
      if (__v === false || __v == null) __el2.removeAttribute("data-active");
      else __el2.setAttribute("data-active", stringify(__v));
    });
    effect(() => {
      const __s = mergeStyle(
        shapeStyleOf(shape(), props.width, props.height),
        props.style
      );
      if (typeof __s === "string") __el2.setAttribute("style", __s);
      else Object.assign(__el2.style, __s);
    });
    __f1.appendChild(__el2);
    return __f1;
  }
}
export {
  Skeleton
};
//# sourceMappingURL=Skeleton.js.map
