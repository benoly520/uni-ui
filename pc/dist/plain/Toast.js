import { createEl, effect, stringify, when, insert } from "plain";
import { cx } from "./_shared.js";
function Toast(props) {
  const show = () => props.show ?? false;
  {
    const __f1 = document.createDocumentFragment();
    const __el2 = createEl("div", __f1);
    effect(() => {
      const __v = props.id;
      if (__v == null) __el2.removeAttribute("id");
      else __el2.id = __v;
    });
    effect(() => {
      __el2.className = stringify(cx("ui-toast", "ui-glass", show() && "show", props.className));
    });
    __el2.setAttribute("role", "status");
    __el2.setAttribute("aria-live", "polite");
    effect(() => {
      const __s = props.style;
      if (typeof __s === "string") __el2.setAttribute("style", __s);
      else Object.assign(__el2.style, __s);
    });
    when(__el2, () => props.icon != null, () => {
      const __f3 = document.createDocumentFragment();
      const __el4 = createEl("span", __f3);
      __el4.setAttribute("class", "ui-icon");
      insert(__el4, () => props.icon);
      __f3.appendChild(__el4);
      return __f3;
    }, null);
    insert(__el2, () => {
      var _a;
      return ((_a = props.children) == null ? void 0 : _a.call(props)) ?? props.content;
    });
    __f1.appendChild(__el2);
    return __f1;
  }
}
export {
  Toast
};
//# sourceMappingURL=Toast.js.map
