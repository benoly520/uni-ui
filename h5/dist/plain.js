import { createEl, effect, stringify, when, insert } from "plain";
import { c as cx$1 } from "./cx-DjYnfFVy.js";
const cx = cx$1;
function Button(props) {
  const variant = () => props.variant ?? "primary";
  const size = () => props.size ?? "medium";
  const block = () => props.block ?? false;
  const round = () => props.round ?? false;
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
        "h5-btn",
        "h5-btn--" + variant(),
        size() !== "medium" && "h5-btn--" + size(),
        block() && "h5-btn--block",
        round() && "h5-btn--round",
        loading() && "h5-btn--loading",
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
    __el2.addEventListener("click", (event) => {
      var _a;
      if (!isDisabled()) (_a = props.onClick) == null ? void 0 : _a.call(props, event);
    });
    when(__el2, () => loading(), () => {
      const __f3 = document.createDocumentFragment();
      const __el4 = createEl("span", __f3);
      __el4.setAttribute("class", "h5-btn__spinner");
      __el4.setAttribute("aria-hidden", "true");
      __f3.appendChild(__el4);
      return __f3;
    }, () => {
      const __f5 = document.createDocumentFragment();
      when(__f5, () => props.icon != null, () => {
        const __f6 = document.createDocumentFragment();
        const __el7 = createEl("span", __f6);
        __el7.setAttribute("class", "h5-btn__icon");
        insert(__el7, () => props.icon);
        __f6.appendChild(__el7);
        return __f6;
      }, null);
      return __f5;
    });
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
//# sourceMappingURL=plain.js.map
