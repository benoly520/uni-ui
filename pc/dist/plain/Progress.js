import { createEl, effect, stringify } from "plain";
import { cx } from "./_shared.js";
function Progress(props) {
  const value = () => props.value ?? 0;
  const max = () => props.max ?? 100;
  const indeterminate = () => props.indeterminate ?? false;
  const ariaNow = () => indeterminate() ? void 0 : value();
  {
    const __f1 = document.createDocumentFragment();
    const __el2 = createEl("div", __f1);
    effect(() => {
      const __v = props.id;
      if (__v == null) __el2.removeAttribute("id");
      else __el2.id = __v;
    });
    effect(() => {
      __el2.className = stringify(cx("ui-progress", indeterminate() && "ui-progress--indeterminate", props.className));
    });
    __el2.setAttribute("role", "progressbar");
    effect(() => {
      const __v = 0;
      __el2.setAttribute("aria-valuemin", stringify(__v));
    });
    effect(() => {
      const __v = max();
      if (__v === false || __v == null) __el2.removeAttribute("aria-valuemax");
      else __el2.setAttribute("aria-valuemax", stringify(__v));
    });
    effect(() => {
      const __v = ariaNow();
      if (__v === false || __v == null) __el2.removeAttribute("aria-valuenow");
      else __el2.setAttribute("aria-valuenow", stringify(__v));
    });
    effect(() => {
      const __s = props.style;
      if (typeof __s === "string") __el2.setAttribute("style", __s);
      else Object.assign(__el2.style, __s);
    });
    const __el3 = createEl("span", __el2);
    effect(() => {
      const __s = indeterminate() ? {} : {
        width: Math.max(
          0,
          Math.min(100, Number(value()) / (Number(max()) || 1) * 100)
        ) + "%"
      };
      if (typeof __s === "string") __el3.setAttribute("style", __s);
      else Object.assign(__el3.style, __s);
    });
    __el2.appendChild(__el3);
    __f1.appendChild(__el2);
    return __f1;
  }
}
export {
  Progress
};
//# sourceMappingURL=Progress.js.map
