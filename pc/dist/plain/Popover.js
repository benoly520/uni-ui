import { signal, createEl, effect, stringify, __ref, insert } from "plain";
import { cx, boolAttr } from "./_shared.js";
let popSeq = 0;
function Popover(props) {
  const isControlled = () => props.open != null;
  const inner = signal(!!(props.defaultOpen ?? false));
  const shown = () => isControlled() ? !!props.open : inner();
  const defaultPopId = "pop-" + ++popSeq;
  const popId = () => props.id || defaultPopId;
  const ariaLabel = () => props.ariaLabel ?? "Popover";
  const setOpen = (v) => {
    var _a;
    if (!isControlled()) inner.set(v);
    (_a = props.onOpenChange) == null ? void 0 : _a.call(props, v);
  };
  let hideTimer;
  const show = () => {
    if (hideTimer) window.clearTimeout(hideTimer);
    setOpen(true);
  };
  const hide = () => {
    if (hideTimer) window.clearTimeout(hideTimer);
    hideTimer = window.setTimeout(() => setOpen(false), 120);
  };
  let rootEl = null;
  const refCb = (el) => {
    rootEl = el;
    const first = el.firstElementChild;
    const trigger = (first == null ? void 0 : first.classList.contains("ui-popover-panel")) ? null : first;
    const ariaEffect = effect(() => {
      if (!trigger) return;
      trigger.setAttribute("aria-controls", popId());
      trigger.setAttribute("aria-expanded", shown() ? "true" : "false");
    });
    if (trigger) {
      const onClick = () => setOpen(!shown());
      const onFocusIn = () => show();
      const onFocusOut = (e) => {
        if (el.contains(e.relatedTarget)) return;
        hide();
      };
      trigger.addEventListener("click", onClick);
      el.addEventListener("focusin", onFocusIn);
      el.addEventListener("focusout", onFocusOut);
      return () => {
        window.clearTimeout(hideTimer);
        ariaEffect.dispose();
        trigger.removeEventListener("click", onClick);
        el.removeEventListener("focusin", onFocusIn);
        el.removeEventListener("focusout", onFocusOut);
        rootEl = null;
      };
    }
    return () => {
      window.clearTimeout(hideTimer);
      ariaEffect.dispose();
      rootEl = null;
    };
  };
  {
    const __f1 = document.createDocumentFragment();
    const __el2 = createEl("div", __f1);
    effect(() => {
      __el2.className = stringify(cx("ui-popover", props.className));
    });
    effect(() => {
      const __s = props.style;
      if (typeof __s === "string") __el2.setAttribute("style", __s);
      else Object.assign(__el2.style, __s);
    });
    __el2.addEventListener("mouseenter", show);
    __el2.addEventListener("mouseleave", hide);
    __el2.addEventListener("keydown", (e) => {
      var _a, _b;
      if (e.key === "Escape" && shown()) {
        setOpen(false);
        (_b = (_a = rootEl == null ? void 0 : rootEl.firstElementChild) == null ? void 0 : _a.focus) == null ? void 0 : _b.call(_a);
      }
    });
    __ref(__el2, refCb);
    insert(__el2, () => {
      var _a;
      return (_a = props.children) == null ? void 0 : _a.call(props);
    });
    const __el3 = createEl("div", __el2);
    __el3.setAttribute("class", "ui-popover-panel");
    effect(() => {
      const __v = popId();
      if (__v == null) __el3.removeAttribute("id");
      else __el3.id = __v;
    });
    __el3.setAttribute("role", "dialog");
    effect(() => {
      const __v = ariaLabel();
      if (__v === false || __v == null) __el3.removeAttribute("aria-label");
      else __el3.setAttribute("aria-label", stringify(__v));
    });
    effect(() => {
      const __v = boolAttr(!shown());
      if (__v === false || __v == null) __el3.removeAttribute("hidden");
      else __el3.setAttribute("hidden", stringify(__v));
    });
    insert(__el3, () => props.content);
    __el2.appendChild(__el3);
    __f1.appendChild(__el2);
    return __f1;
  }
}
export {
  Popover
};
//# sourceMappingURL=Popover.js.map
