import { signal, effect, createEl, __ref, stringify, each, when, insert } from "plain";
import { cx, mergeStyle } from "./_shared.js";
function ContextMenu(props) {
  const items = () => props.items || [];
  const isControlled = () => props.open != null;
  const inner = signal(!!(props.defaultOpen ?? false));
  const shown = () => isControlled() ? !!props.open : inner();
  const pos = signal({ x: 0, y: 0 });
  const ariaLabel = () => props["aria-label"] ?? "操作菜单";
  const setOpen = (v) => {
    var _a;
    if (!isControlled()) inner.set(v);
    (_a = props.onOpenChange) == null ? void 0 : _a.call(props, v);
  };
  const close = () => setOpen(false);
  const getTarget = () => {
    const t = props.target;
    if (!t) return null;
    if (t.current) return t.current;
    if (typeof t === "function") return t();
    return t;
  };
  let rootEl = null;
  const fixEdge = () => {
    requestAnimationFrame(() => {
      const menu = rootEl;
      if (!menu) return;
      const r = menu.getBoundingClientRect();
      const p = pos();
      let x = p.x;
      let y = p.y;
      if (x + r.width > window.innerWidth) x = window.innerWidth - r.width - 8;
      if (y + r.height > window.innerHeight) y = window.innerHeight - r.height - 8;
      if (x !== p.x || y !== p.y) pos.set({ x, y });
    });
  };
  effect(() => {
    if (shown()) fixEdge();
  });
  const onDoc = (e) => {
    if (!shown()) return;
    if (rootEl && rootEl.contains(e.target)) return;
    close();
  };
  const onKey = (e) => {
    if (e.key === "Escape" && shown()) close();
  };
  const refCb = (el) => {
    rootEl = el;
    document.addEventListener("mousedown", onDoc);
    document.addEventListener("keydown", onKey);
    const t = getTarget();
    if (t && t.addEventListener) {
      const onCtx = (e) => {
        e.preventDefault();
        pos.set({ x: e.clientX, y: e.clientY });
        setOpen(true);
      };
      t.addEventListener("contextmenu", onCtx);
      return () => {
        t.removeEventListener("contextmenu", onCtx);
        document.removeEventListener("mousedown", onDoc);
        document.removeEventListener("keydown", onKey);
        rootEl = null;
      };
    }
    return () => {
      document.removeEventListener("mousedown", onDoc);
      document.removeEventListener("keydown", onKey);
      rootEl = null;
    };
  };
  {
    const __f1 = document.createDocumentFragment();
    const __el2 = createEl("div", __f1);
    effect(() => {
      const __v = props.id;
      if (__v == null) __el2.removeAttribute("id");
      else __el2.id = __v;
    });
    __ref(__el2, refCb);
    effect(() => {
      __el2.className = stringify(cx("ui-contextmenu", shown() && "is-open", props.className));
    });
    __el2.setAttribute("role", "menu");
    effect(() => {
      const __v = ariaLabel();
      if (__v === false || __v == null) __el2.removeAttribute("aria-label");
      else __el2.setAttribute("aria-label", stringify(__v));
    });
    effect(() => {
      const __s = mergeStyle(
        { left: pos().x + "px", top: pos().y + "px" },
        props.style
      );
      if (typeof __s === "string") __el2.setAttribute("style", __s);
      else Object.assign(__el2.style, __s);
    });
    each(__el2, () => items(), (it) => {
      const __f3 = document.createDocumentFragment();
      when(__f3, () => it.separator, () => {
        const __f4 = document.createDocumentFragment();
        const __el5 = createEl("div", __f4);
        __el5.setAttribute("class", "ui-contextmenu-sep");
        __f4.appendChild(__el5);
        return __f4;
      }, () => {
        const __f6 = document.createDocumentFragment();
        const __el7 = createEl("div", __f6);
        effect(() => {
          __el7.className = stringify(cx("ui-contextmenu-item", it.danger && "is-danger"));
        });
        __el7.setAttribute("role", "menuitem");
        effect(() => {
          const __v = it.key;
          if (__v === false || __v == null) __el7.removeAttribute("data-key");
          else __el7.setAttribute("data-key", stringify(__v));
        });
        __el7.addEventListener("click", () => {
          var _a;
          (_a = props.onSelect) == null ? void 0 : _a.call(props, it.key);
          close();
        });
        const __el8 = createEl("span", __el7);
        insert(__el8, () => it.label);
        __el7.appendChild(__el8);
        when(__el7, () => it.shortcut != null, () => {
          const __f9 = document.createDocumentFragment();
          const __el10 = createEl("span", __f9);
          __el10.setAttribute("class", "ui-contextmenu-shortcut");
          insert(__el10, () => it.shortcut);
          __f9.appendChild(__el10);
          return __f9;
        }, null);
        __f6.appendChild(__el7);
        return __f6;
      });
      return __f3;
    });
    __f1.appendChild(__el2);
    return __f1;
  }
}
export {
  ContextMenu
};
//# sourceMappingURL=ContextMenu.js.map
