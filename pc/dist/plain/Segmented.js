import { signal, effect, createEl, __ref, stringify, each, insert } from "plain";
import { cx } from "./_shared.js";
function Segmented(props) {
  var _a;
  const isControlled = () => props.value != null;
  const size = () => props.size ?? "md";
  const disabled = () => props.disabled ?? false;
  const ariaLabel = () => props["aria-label"];
  const opts = () => props.options || [];
  const inner = signal(
    isControlled() ? props.value : props.defaultValue != null ? props.defaultValue : (_a = opts()[0]) == null ? void 0 : _a.value
  );
  const selected = () => isControlled() ? props.value : inner();
  let rootEl = null;
  const moveThumb = () => {
    const idx = opts().findIndex((o) => o.value === selected());
    const el = rootEl;
    if (!el) return;
    requestAnimationFrame(() => {
      const b = el.children[idx + 1] ?? null;
      const thumb = el.querySelector(".thumb");
      if (b && thumb) {
        thumb.style.left = b.offsetLeft + "px";
        thumb.style.width = b.offsetWidth + "px";
      }
    });
  };
  effect(moveThumb);
  const select = (o) => {
    var _a2;
    if (disabled() || o.disabled) return;
    if (!isControlled()) inner.set(o.value);
    (_a2 = props.onChange) == null ? void 0 : _a2.call(props, o.value);
  };
  {
    const __f1 = document.createDocumentFragment();
    const __el2 = createEl("div", __f1);
    effect(() => {
      const __v = props.id;
      if (__v == null) __el2.removeAttribute("id");
      else __el2.id = __v;
    });
    __ref(__el2, (el) => {
      rootEl = el;
      moveThumb();
      const onResize = () => moveThumb();
      window.addEventListener("resize", onResize);
      return () => {
        window.removeEventListener("resize", onResize);
        rootEl = null;
      };
    });
    effect(() => {
      __el2.className = stringify(cx("ui-segmented", size() !== "md" && "ui-size-" + size(), props.className));
    });
    effect(() => {
      const __v = ariaLabel();
      if (__v === false || __v == null) __el2.removeAttribute("aria-label");
      else __el2.setAttribute("aria-label", stringify(__v));
    });
    effect(() => {
      const __v = disabled() || void 0;
      if (__v === false || __v == null) __el2.removeAttribute("aria-disabled");
      else __el2.setAttribute("aria-disabled", stringify(__v));
    });
    effect(() => {
      const __s = props.style;
      if (typeof __s === "string") __el2.setAttribute("style", __s);
      else Object.assign(__el2.style, __s);
    });
    const __el3 = createEl("span", __el2);
    __el3.setAttribute("class", "thumb");
    __el2.appendChild(__el3);
    each(__el2, () => opts(), (git, idx) => {
      const o = git;
      const __f4 = document.createDocumentFragment();
      const __el5 = createEl("button", __f4);
      __el5.setAttribute("type", "button");
      effect(() => {
        const __v = selected() === o.value ? "true" : "false";
        if (__v === false || __v == null) __el5.removeAttribute("aria-pressed");
        else __el5.setAttribute("aria-pressed", stringify(__v));
      });
      effect(() => {
        __el5.disabled = disabled() || !!o.disabled;
      });
      __el5.addEventListener("click", () => select(o));
      insert(__el5, () => o.label);
      __f4.appendChild(__el5);
      return __f4;
    });
    __f1.appendChild(__el2);
    return __f1;
  }
}
export {
  Segmented
};
//# sourceMappingURL=Segmented.js.map
