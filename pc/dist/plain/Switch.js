import { signal, createEl, effect, stringify } from "plain";
import { cx } from "./_shared.js";
function Switch(props) {
  const isControlled = () => props.checked != null;
  const size = () => props.size ?? "md";
  const disabled = () => props.disabled ?? false;
  const inner = signal(!!(props.defaultChecked ?? false));
  const on = () => isControlled() ? !!props.checked : inner();
  {
    const __f1 = document.createDocumentFragment();
    const __el2 = createEl("button", __f1);
    effect(() => {
      const __v = props.id;
      if (__v == null) __el2.removeAttribute("id");
      else __el2.id = __v;
    });
    __el2.setAttribute("type", "button");
    __el2.setAttribute("role", "switch");
    effect(() => {
      __el2.className = stringify(cx("ui-switch", size() !== "md" && "ui-size-" + size(), props.className));
    });
    effect(() => {
      const __v = on() ? "true" : "false";
      if (__v === false || __v == null) __el2.removeAttribute("aria-checked");
      else __el2.setAttribute("aria-checked", stringify(__v));
    });
    effect(() => {
      const __v = props.label;
      if (__v === false || __v == null) __el2.removeAttribute("aria-label");
      else __el2.setAttribute("aria-label", stringify(__v));
    });
    effect(() => {
      __el2.disabled = disabled();
    });
    effect(() => {
      const __s = props.style;
      if (typeof __s === "string") __el2.setAttribute("style", __s);
      else Object.assign(__el2.style, __s);
    });
    __el2.addEventListener("click", () => {
      var _a;
      if (disabled()) return;
      const next = !on();
      if (!isControlled()) inner.set(next);
      (_a = props.onChange) == null ? void 0 : _a.call(props, next);
    });
    __f1.appendChild(__el2);
    return __f1;
  }
}
export {
  Switch
};
//# sourceMappingURL=Switch.js.map
