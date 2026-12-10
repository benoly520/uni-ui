import { createEl, effect, stringify, when, insert } from "plain";
import { cx } from "./_shared.js";
function Stat(props) {
  const label = () => props.label;
  const value = () => props.value;
  const prefix = () => props.prefix;
  const suffix = () => props.suffix;
  const delta = () => props.delta;
  const trend = () => props.trend;
  {
    const __f1 = document.createDocumentFragment();
    const __el2 = createEl("div", __f1);
    effect(() => {
      const __v = props.id;
      if (__v == null) __el2.removeAttribute("id");
      else __el2.id = __v;
    });
    effect(() => {
      __el2.className = stringify(cx("ui-stat", props.className));
    });
    effect(() => {
      const __s = props.style;
      if (typeof __s === "string") __el2.setAttribute("style", __s);
      else Object.assign(__el2.style, __s);
    });
    when(__el2, () => label() != null, () => {
      const __f3 = document.createDocumentFragment();
      const __el4 = createEl("span", __f3);
      __el4.setAttribute("class", "label");
      insert(__el4, () => String(label()));
      __f3.appendChild(__el4);
      return __f3;
    }, null);
    when(__el2, () => value() != null, () => {
      const __f5 = document.createDocumentFragment();
      const __el6 = createEl("span", __f5);
      effect(() => {
        __el6.className = stringify(cx("value", "ui-num", trend() && "ui-num--" + trend()));
      });
      effect(() => {
        const __v = trend();
        if (__v === false || __v == null) __el6.removeAttribute("data-num");
        else __el6.setAttribute("data-num", stringify(__v));
      });
      insert(__el6, () => (prefix() ?? "") + String(value()) + (suffix() ?? ""));
      __f5.appendChild(__el6);
      return __f5;
    }, null);
    when(__el2, () => delta() != null, () => {
      const __f7 = document.createDocumentFragment();
      const __el8 = createEl("span", __f7);
      effect(() => {
        __el8.className = stringify(cx("delta", trend() && "ui-num--" + trend()));
      });
      effect(() => {
        const __v = trend();
        if (__v === false || __v == null) __el8.removeAttribute("data-num");
        else __el8.setAttribute("data-num", stringify(__v));
      });
      insert(__el8, () => String(delta()));
      __f7.appendChild(__el8);
      return __f7;
    }, null);
    __f1.appendChild(__el2);
    return __f1;
  }
}
export {
  Stat
};
//# sourceMappingURL=Stat.js.map
