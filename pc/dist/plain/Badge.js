import { createEl, effect, stringify, when, insert } from "plain";
import { cx, mergeStyle } from "./_shared.js";
function Badge(props) {
  const tone = () => props.tone ?? "brand";
  const dot = () => props.dot ?? false;
  const maxVal = () => props.max ?? 99;
  const showZero = () => props.showZero ?? false;
  const countVal = () => props.count;
  const hidden = () => {
    const c = countVal();
    return c != null && c === 0 && !showZero();
  };
  const content = () => {
    var _a;
    const c = countVal();
    return c != null ? c > maxVal() ? maxVal() + "+" : "" + c : (_a = props.children) == null ? void 0 : _a.call(props);
  };
  {
    const __f1 = document.createDocumentFragment();
    const __el2 = createEl("span", __f1);
    effect(() => {
      const __v = props.id;
      if (__v == null) __el2.removeAttribute("id");
      else __el2.id = __v;
    });
    effect(() => {
      __el2.className = stringify(cx("ui-badge", props.className));
    });
    effect(() => {
      const __s = mergeStyle(
        {
          background: "var(--ui-color-" + tone() + "-soft, var(--ui-color-brand-soft))",
          color: "var(--ui-color-" + tone() + ", var(--ui-color-brand))",
          display: hidden() ? "none" : ""
        },
        props.style
      );
      if (typeof __s === "string") __el2.setAttribute("style", __s);
      else Object.assign(__el2.style, __s);
    });
    when(__el2, () => dot(), () => {
      const __f3 = document.createDocumentFragment();
      const __el4 = createEl("span", __f3);
      __el4.setAttribute("class", "ui-badge-dot");
      effect(() => {
        const __s = {
          width: "8px",
          height: "8px",
          borderRadius: "50%",
          background: "currentColor",
          flex: "none"
        };
        if (typeof __s === "string") __el4.setAttribute("style", __s);
        else Object.assign(__el4.style, __s);
      });
      __f3.appendChild(__el4);
      return __f3;
    }, null);
    insert(__el2, () => content());
    __f1.appendChild(__el2);
    return __f1;
  }
}
export {
  Badge
};
//# sourceMappingURL=Badge.js.map
