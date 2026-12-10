import { jsx, jsxs } from "react/jsx-runtime";
import { forwardRef, useState, useRef, useCallback, useEffect, useLayoutEffect } from "react";
import { cx } from "../utils/cx.js";
const ContextMenu = forwardRef(
  function ContextMenu2({
    items,
    targetRef,
    open,
    defaultOpen = false,
    onOpenChange,
    onSelect,
    "aria-label": ariaLabel = "操作菜单",
    className,
    style
  }, ref) {
    const isControlled = open != null;
    const [innerOpen, setInnerOpen] = useState(defaultOpen);
    const isOpen = isControlled ? open : innerOpen;
    const [pos, setPos] = useState({ x: 0, y: 0 });
    const menuRef = useRef(null);
    const setOpen = useCallback(
      (next) => {
        if (!isControlled) setInnerOpen(next);
        onOpenChange == null ? void 0 : onOpenChange(next);
      },
      [isControlled, onOpenChange]
    );
    const openAt = useCallback(
      (x, y) => {
        setPos({ x, y });
        setOpen(true);
      },
      [setOpen]
    );
    useEffect(() => {
      const target = targetRef.current;
      if (!target) return;
      const onCtx = (e) => {
        e.preventDefault();
        openAt(e.clientX, e.clientY);
      };
      target.addEventListener("contextmenu", onCtx);
      return () => target.removeEventListener("contextmenu", onCtx);
    }, [targetRef, openAt]);
    useEffect(() => {
      if (!isOpen) return;
      const onDoc = (e) => {
        if (menuRef.current && !menuRef.current.contains(e.target)) setOpen(false);
      };
      const onKey = (e) => {
        if (e.key === "Escape") setOpen(false);
      };
      document.addEventListener("mousedown", onDoc);
      document.addEventListener("keydown", onKey);
      return () => {
        document.removeEventListener("mousedown", onDoc);
        document.removeEventListener("keydown", onKey);
      };
    }, [isOpen, setOpen]);
    useLayoutEffect(() => {
      if (!isOpen || !menuRef.current) return;
      const r = menuRef.current.getBoundingClientRect();
      let px = pos.x;
      let py = pos.y;
      if (px + r.width > window.innerWidth) px = px - r.width;
      if (py + r.height > window.innerHeight) py = py - r.height;
      if (px !== pos.x || py !== pos.y) setPos({ x: px, y: py });
    }, [isOpen, pos, items]);
    return /* @__PURE__ */ jsx(
      "div",
      {
        ref: (node) => {
          menuRef.current = node;
          if (typeof ref === "function") ref(node);
          else if (ref) ref.current = node;
        },
        className: cx("ui-contextmenu", isOpen && "is-open", className),
        role: "menu",
        "aria-label": ariaLabel,
        style: { ...style, left: `${pos.x}px`, top: `${pos.y}px` },
        children: items.map(
          (it) => it.separator ? /* @__PURE__ */ jsx("div", { className: "ui-contextmenu-sep" }, it.key) : /* @__PURE__ */ jsxs(
            "div",
            {
              className: cx("ui-contextmenu-item", it.danger && "is-danger"),
              role: "menuitem",
              "data-key": it.key,
              onClick: () => {
                onSelect == null ? void 0 : onSelect(it.key);
                setOpen(false);
              },
              children: [
                /* @__PURE__ */ jsx("span", { children: it.label }),
                it.shortcut != null && /* @__PURE__ */ jsx("span", { className: "ui-contextmenu-shortcut", children: it.shortcut })
              ]
            },
            it.key
          )
        )
      }
    );
  }
);
export {
  ContextMenu
};
//# sourceMappingURL=ContextMenu.js.map
