import { signal, createEl, effect, stringify, __ref, when, insert } from "plain";
import { cx } from "./_shared.js";
const FOCUSABLE = 'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])';
function Drawer(props) {
  const isControlled = () => props.open != null;
  const inner = signal(!!(props.defaultOpen ?? false));
  const isOpen = () => isControlled() ? !!props.open : inner();
  const closeOnOverlay = () => props.closeOnOverlay ?? true;
  const closeOnEsc = () => props.closeOnEsc ?? true;
  const side = () => props.side ?? props.placement ?? "right";
  const showClose = () => props.showClose ?? true;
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
  const onKeyDown = (e) => {
    if (closeOnEsc() && e.key === "Escape" && isOpen()) {
      e.preventDefault();
      setOpen(false);
      return;
    }
    if (e.key !== "Tab" || !isOpen()) return;
    const el = overlayEl;
    if (!el) return;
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
  const refCb = (el) => {
    overlayEl = el;
    el.addEventListener("keydown", onKeyDown);
    const focusEffect = effect(syncFocus);
    return () => {
      focusEffect.dispose();
      el.removeEventListener("keydown", onKeyDown);
      overlayEl = null;
    };
  };
  let lastFocus = null;
  const syncFocus = () => {
    var _a;
    const open = isOpen();
    applyInert();
    if (!open) {
      (_a = lastFocus == null ? void 0 : lastFocus.focus) == null ? void 0 : _a.call(lastFocus);
      lastFocus = null;
      return;
    }
    lastFocus = document.activeElement;
    requestAnimationFrame(() => {
      var _a2;
      const el = overlayEl;
      if (!isOpen() || !(el == null ? void 0 : el.isConnected)) return;
      const f = Array.from(el.querySelectorAll(FOCUSABLE)).filter((node) => !node.matches(":disabled"));
      (_a2 = f[0] ?? el.querySelector('[role="dialog"]')) == null ? void 0 : _a2.focus();
    });
  };
  const dialogLabel = () => props.ariaLabel || (typeof props.title === "string" ? props.title : "抽屉");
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
      __el2.className = stringify(cx("ui-drawer-overlay", isOpen() && "show"));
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
    const __el3 = createEl("aside", __el2);
    effect(() => {
      __el3.className = stringify(cx(
        "ui-drawer",
        "ui-glass",
        side() !== "right" && "ui-drawer--" + side(),
        props.className
      ));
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
    when(__el3, () => props.title != null || showClose(), () => {
      const __f4 = document.createDocumentFragment();
      const __el5 = createEl("header", __f4);
      const __el6 = createEl("div", __el5);
      when(__el6, () => props.title != null, () => {
        const __f7 = document.createDocumentFragment();
        const __el8 = createEl("div", __f7);
        __el8.setAttribute("class", "ui-drawer-title");
        insert(__el8, () => props.title);
        __f7.appendChild(__el8);
        return __f7;
      }, null);
      when(__el6, () => props.subtitle != null, () => {
        const __f9 = document.createDocumentFragment();
        const __el10 = createEl("div", __f9);
        __el10.setAttribute("class", "ui-label");
        insert(__el10, () => props.subtitle);
        __f9.appendChild(__el10);
        return __f9;
      }, null);
      __el5.appendChild(__el6);
      when(__el5, () => showClose(), () => {
        const __f11 = document.createDocumentFragment();
        const __el12 = createEl("button", __f11);
        __el12.setAttribute("class", "ui-btn ui-btn--ghost ui-size-sm");
        __el12.setAttribute("aria-label", "关闭");
        __el12.setAttribute("type", "button");
        __el12.addEventListener("click", () => setOpen(false));
        __el12.appendChild(document.createTextNode("\n                ✕\n              "));
        __f11.appendChild(__el12);
        return __f11;
      }, null);
      __f4.appendChild(__el5);
      return __f4;
    }, null);
    const __el13 = createEl("div", __el3);
    __el13.setAttribute("class", "body");
    insert(__el13, () => {
      var _a;
      return (_a = props.children) == null ? void 0 : _a.call(props);
    });
    __el3.appendChild(__el13);
    __el2.appendChild(__el3);
    __f1.appendChild(__el2);
    return __f1;
  }
}
export {
  Drawer
};
//# sourceMappingURL=Drawer.js.map
