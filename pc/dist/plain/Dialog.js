import { signal, createEl, effect, stringify, __ref, when, insert } from "plain";
import { cx } from "./_shared.js";
const FOCUSABLE = 'a[href],button:not([disabled]),textarea,input,select,[tabindex]:not([tabindex="-1"])';
function Dialog(props) {
  const isControlled = () => props.open != null;
  const inner = signal(!!(props.defaultOpen ?? false));
  const isOpen = () => isControlled() ? !!props.open : inner();
  const closeOnOverlay = () => props.closeOnOverlay ?? true;
  const closeOnEsc = () => props.closeOnEsc ?? true;
  const onOpenChange = props.onOpenChange;
  const setOpen = (v) => {
    if (!isControlled()) inner.set(v);
    onOpenChange == null ? void 0 : onOpenChange(v);
  };
  let overlayEl = null;
  const applyInert = () => {
    const el = overlayEl;
    if (!el) return;
    if (isOpen()) {
      el.removeAttribute("inert");
      el.setAttribute("aria-hidden", "false");
    } else {
      el.setAttribute("inert", "");
      el.setAttribute("aria-hidden", "true");
    }
  };
  const refCb = (el) => {
    overlayEl = el;
    const onKey = (e) => {
      if (closeOnEsc() && e.key === "Escape" && isOpen()) {
        e.preventDefault();
        setOpen(false);
        return;
      }
      if (e.key !== "Tab" || !isOpen()) return;
      const f = Array.from(el.querySelectorAll(FOCUSABLE)).filter((node) => !node.matches(":disabled"));
      if (!f.length) return;
      const first = f[0];
      const last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    el.addEventListener("keydown", onKey);
    const focusEffect = effect(syncFocus);
    return () => {
      focusEffect.dispose();
      el.removeEventListener("keydown", onKey);
      overlayEl = null;
    };
  };
  let lastFocus = null;
  const syncFocus = () => {
    var _a;
    const open = isOpen();
    applyInert();
    if (open) {
      lastFocus = document.activeElement;
      requestAnimationFrame(() => {
        var _a2;
        const el = overlayEl;
        if (!isOpen() || !(el == null ? void 0 : el.isConnected)) return;
        const f = Array.from(el.querySelectorAll(FOCUSABLE)).filter((node) => !node.matches(":disabled"));
        (_a2 = f[0] ?? el.querySelector('[role="dialog"]')) == null ? void 0 : _a2.focus();
      });
    } else {
      (_a = lastFocus == null ? void 0 : lastFocus.focus) == null ? void 0 : _a.call(lastFocus);
      lastFocus = null;
    }
  };
  const dialogLabel = () => props.ariaLabel || (typeof props.title === "string" ? props.title : "对话框");
  {
    const __f1 = document.createDocumentFragment();
    const __el2 = createEl("div", __f1);
    effect(() => {
      const __v = props.glass === false ? "off" : void 0;
      if (__v === false || __v == null) __el2.removeAttribute("data-glass");
      else __el2.setAttribute("data-glass", stringify(__v));
    });
    effect(() => {
      const __v = props.id;
      if (__v == null) __el2.removeAttribute("id");
      else __el2.id = __v;
    });
    __ref(__el2, refCb);
    effect(() => {
      __el2.className = stringify(cx("ui-overlay", isOpen() && "show"));
    });
    __el2.setAttribute("role", "presentation");
    effect(() => {
      const __v = !isOpen();
      if (__v === false || __v == null) __el2.removeAttribute("aria-hidden");
      else __el2.setAttribute("aria-hidden", stringify(__v));
    });
    __el2.addEventListener("mousedown", (e) => {
      if (closeOnOverlay() && e.target === e.currentTarget) setOpen(false);
    });
    const __el3 = createEl("div", __el2);
    effect(() => {
      __el3.className = stringify(cx("ui-dialog", "ui-glass", props.className));
    });
    effect(() => {
      const __s = props.style;
      if (typeof __s === "string") __el3.setAttribute("style", __s);
      else Object.assign(__el3.style, __s);
    });
    __el3.setAttribute("role", "dialog");
    effect(() => {
      const __v = -1;
      __el3.tabIndex = __v;
    });
    __el3.setAttribute("aria-modal", "true");
    effect(() => {
      const __v = dialogLabel();
      if (__v === false || __v == null) __el3.removeAttribute("aria-label");
      else __el3.setAttribute("aria-label", stringify(__v));
    });
    when(__el3, () => props.title != null, () => {
      const __f4 = document.createDocumentFragment();
      const __el5 = createEl("h3", __f4);
      insert(__el5, () => props.title);
      __f4.appendChild(__el5);
      return __f4;
    }, null);
    const __el6 = createEl("div", __el3);
    insert(__el6, () => {
      var _a;
      return (_a = props.children) == null ? void 0 : _a.call(props);
    });
    __el3.appendChild(__el6);
    when(__el3, () => props.footer != null, () => {
      const __f7 = document.createDocumentFragment();
      const __el8 = createEl("div", __f7);
      __el8.setAttribute("class", "ui-dialog-actions");
      insert(__el8, () => props.footer);
      __f7.appendChild(__el8);
      return __f7;
    }, null);
    __el2.appendChild(__el3);
    __f1.appendChild(__el2);
    return __f1;
  }
}
export {
  Dialog
};
//# sourceMappingURL=Dialog.js.map
