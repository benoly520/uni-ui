import { createEl, effect, stringify, when, insert } from "plain";
import { cx } from "./_shared.js";
import { resolveButtonVariant } from "../utils/button.js";
function Button(props) {
  const resolvedVariant = () => resolveButtonVariant(props.variant, props.intent, props.appearance);
  const size = () => props.size ?? "md";
  const pill = () => props.pill ?? false;
  const loading = () => props.loading ?? false;
  const type = () => props.type ?? "button";
  const isDisabled = () => (props.disabled ?? false) || loading();
  {
    const __f1 = document.createDocumentFragment();
    const __el2 = createEl("button", __f1);
    effect(() => {
      const __v = props.id;
      if (__v == null) __el2.removeAttribute("id");
      else __el2.id = __v;
    });
    effect(() => {
      __el2.className = stringify(cx(
        "ui-btn",
        "ui-btn--" + resolvedVariant(),
        size() !== "md" && "ui-size-" + size(),
        pill() && "ui-btn--pill",
        loading() && "ui-btn--loading",
        props.className
      ));
    });
    effect(() => {
      const __v = type();
      if (__v == null) __el2.removeAttribute("type");
      else __el2.type = __v;
    });
    effect(() => {
      __el2.disabled = isDisabled();
    });
    effect(() => {
      const __v = loading() || void 0;
      if (__v === false || __v == null) __el2.removeAttribute("aria-busy");
      else __el2.setAttribute("aria-busy", stringify(__v));
    });
    effect(() => {
      const __s = props.style;
      if (typeof __s === "string") __el2.setAttribute("style", __s);
      else Object.assign(__el2.style, __s);
    });
    __el2.addEventListener("click", (e) => {
      var _a;
      if (!isDisabled()) (_a = props.onClick) == null ? void 0 : _a.call(props, e);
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
      return (_a = props.children) == null ? void 0 : _a.call(props);
    });
    __f1.appendChild(__el2);
    return __f1;
  }
}
export {
  Button
};
//# sourceMappingURL=Button.js.map
