import { createEl, effect, stringify, when, insert, place, __component } from "plain";
import { cx } from "./_shared.js";
import { IconTable } from "./icons.js";
function Empty(props) {
  {
    const __f1 = document.createDocumentFragment();
    const __el2 = createEl("div", __f1);
    effect(() => {
      const __v = props.id;
      if (__v == null) __el2.removeAttribute("id");
      else __el2.id = __v;
    });
    effect(() => {
      __el2.className = stringify(cx("ui-empty", props.className));
    });
    effect(() => {
      const __s = props.style;
      if (typeof __s === "string") __el2.setAttribute("style", __s);
      else Object.assign(__el2.style, __s);
    });
    const __el3 = createEl("span", __el2);
    __el3.setAttribute("class", "ico ui-icon");
    when(__el3, () => props.icon != null, () => {
      const __f4 = document.createDocumentFragment();
      insert(__f4, () => props.icon);
      return __f4;
    }, () => {
      const __f5 = document.createDocumentFragment();
      const __props6 = {};
      place(__f5, __component(() => IconTable(__props6)));
      return __f5;
    });
    __el2.appendChild(__el3);
    when(__el2, () => props.description != null, () => {
      const __f7 = document.createDocumentFragment();
      const __el8 = createEl("span", __f7);
      __el8.setAttribute("class", "ui-label");
      insert(__el8, () => props.description);
      __f7.appendChild(__el8);
      return __f7;
    }, null);
    insert(__el2, () => {
      var _a;
      return (_a = props.children) == null ? void 0 : _a.call(props);
    });
    __f1.appendChild(__el2);
    return __f1;
  }
}
export {
  Empty
};
//# sourceMappingURL=Empty.js.map
