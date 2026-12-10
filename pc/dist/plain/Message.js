import { createEl, effect, stringify, insert } from "plain";
import { cx } from "./_shared.js";
function Message(props) {
  const show = () => props.show ?? false;
  const type = () => props.type ?? "info";
  {
    const __f1 = document.createDocumentFragment();
    const __el2 = createEl("div", __f1);
    effect(() => {
      const __v = props.id;
      if (__v == null) __el2.removeAttribute("id");
      else __el2.id = __v;
    });
    effect(() => {
      __el2.className = stringify(cx("ui-message", "ui-message--" + type(), show() && "show", props.className));
    });
    __el2.setAttribute("role", "status");
    __el2.setAttribute("aria-live", "polite");
    effect(() => {
      const __s = props.style;
      if (typeof __s === "string") __el2.setAttribute("style", __s);
      else Object.assign(__el2.style, __s);
    });
    const __el3 = createEl("span", __el2);
    __el3.setAttribute("class", "dot");
    __el2.appendChild(__el3);
    const __el4 = createEl("span", __el2);
    __el4.setAttribute("class", "msg-text");
    insert(__el4, () => {
      var _a;
      return ((_a = props.children) == null ? void 0 : _a.call(props)) ?? props.content;
    });
    __el2.appendChild(__el4);
    __f1.appendChild(__el2);
    return __f1;
  }
}
export {
  Message
};
//# sourceMappingURL=Message.js.map
