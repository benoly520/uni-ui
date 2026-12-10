import { signal, createEl, effect, stringify, __ref, insert } from "plain";
import { cx } from "./_shared.js";
let tipSeq = 0;
function Tooltip(props) {
  const variant = () => props.variant ?? "surface";
  const placement = () => props.placement ?? "top";
  const isControlled = () => props.open != null;
  const inner = signal(!!(props.defaultOpen ?? false));
  const shown = () => isControlled() ? !!props.open : inner();
  const delay = () => props.delay ?? 0;
  const disabled = () => props.disabled ?? false;
  const defaultTipId = "tip-" + ++tipSeq;
  const tipId = () => props.id || defaultTipId;
  const setOpen = (v) => {
    var _a;
    if (disabled()) return;
    if (!isControlled()) inner.set(v);
    (_a = props.onOpenChange) == null ? void 0 : _a.call(props, v);
  };
  let showTimer;
  let hideTimer;
  const clearTimers = () => {
    if (showTimer) window.clearTimeout(showTimer);
    if (hideTimer) window.clearTimeout(hideTimer);
  };
  const show = () => {
    if (disabled()) return;
    clearTimers();
    showTimer = window.setTimeout(() => setOpen(true), Number(delay()));
  };
  const hide = () => {
    clearTimers();
    hideTimer = window.setTimeout(() => setOpen(false), 120);
  };
  let rootEl = null;
  let detach = null;
  const refCb = (el) => {
    rootEl = el;
    const trigger = el.firstElementChild;
    effect(() => {
      const off = disabled();
      if (detach) {
        detach();
        detach = null;
      }
      if (off || !trigger) return;
      trigger.setAttribute("aria-describedby", tipId());
      const onFocusIn = () => show();
      const onFocusOut = (e) => {
        if (el.contains(e.relatedTarget)) return;
        hide();
      };
      el.addEventListener("focusin", onFocusIn);
      el.addEventListener("focusout", onFocusOut);
      detach = () => {
        trigger.removeAttribute("aria-describedby");
        el.removeEventListener("focusin", onFocusIn);
        el.removeEventListener("focusout", onFocusOut);
        rootEl = null;
      };
    });
    return () => {
      clearTimers();
      if (detach) {
        detach();
        detach = null;
      }
      rootEl = null;
    };
  };
  {
    const __f1 = document.createDocumentFragment();
    const __el2 = createEl("span", __f1);
    effect(() => {
      __el2.className = stringify(cx(
        "ui-tip",
        variant() === "surface" && "ui-tip--surface",
        placement() !== "top" && "ui-tip--" + placement(),
        shown() && "is-open",
        // 契约 tooltip.api.md：className 透传到根 span（此前漏接，导致外部布局类失效）
        props.className
      ));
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
    const __el3 = createEl("span", __el2);
    __el3.setAttribute("class", "bubble");
    __el3.setAttribute("role", "tooltip");
    effect(() => {
      const __v = tipId();
      if (__v == null) __el3.removeAttribute("id");
      else __el3.id = __v;
    });
    effect(() => {
      const __v = !shown();
      if (__v === false || __v == null) __el3.removeAttribute("aria-hidden");
      else __el3.setAttribute("aria-hidden", stringify(__v));
    });
    insert(__el3, () => props.content);
    __el2.appendChild(__el3);
    __f1.appendChild(__el2);
    return __f1;
  }
}
export {
  Tooltip
};
//# sourceMappingURL=Tooltip.js.map
