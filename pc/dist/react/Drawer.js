import { jsx, jsxs } from "react/jsx-runtime";
import { forwardRef, useRef, useEffect } from "react";
import { cx } from "../utils/cx.js";
const FOCUSABLE = 'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])';
const Drawer = forwardRef(function Drawer2({
  glass,
  open,
  onOpenChange,
  side = "right",
  title,
  subtitle,
  showClose = true,
  ariaLabel,
  closeOnOverlay = true,
  className,
  style,
  children
}, ref) {
  const overlayRef = useRef(null);
  const lastFocus = useRef(null);
  const focusables = () => {
    var _a;
    return Array.from(
      ((_a = overlayRef.current) == null ? void 0 : _a.querySelectorAll(FOCUSABLE)) ?? []
    ).filter((el) => !el.hasAttribute("disabled"));
  };
  useEffect(() => {
    var _a, _b;
    const overlay = overlayRef.current;
    if (!overlay) return;
    if (open) {
      lastFocus.current = document.activeElement;
      overlay.removeAttribute("inert");
      overlay.setAttribute("aria-hidden", "false");
      const id = requestAnimationFrame(() => {
        var _a2;
        const f = focusables();
        (_a2 = f[0] ?? overlay.querySelector('[role="dialog"]')) == null ? void 0 : _a2.focus();
      });
      return () => cancelAnimationFrame(id);
    } else {
      overlay.setAttribute("inert", "");
      overlay.setAttribute("aria-hidden", "true");
      (_b = (_a = lastFocus.current) == null ? void 0 : _a.focus) == null ? void 0 : _b.call(_a);
    }
  }, [open]);
  const onKeyDown = (e) => {
    if (e.key !== "Tab") return;
    const f = focusables();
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
  const onOverlayClick = (e) => {
    if (closeOnOverlay && e.target === overlayRef.current) onOpenChange == null ? void 0 : onOpenChange(false);
  };
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === "Escape") onOpenChange == null ? void 0 : onOpenChange(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, onOpenChange]);
  return /* @__PURE__ */ jsx(
    "div",
    {
      "data-glass": glass === false ? "off" : void 0,
      ref: (node) => {
        overlayRef.current = node;
        if (typeof ref === "function") ref(node);
        else if (ref) ref.current = node;
      },
      className: cx("ui-drawer-overlay", open && "show"),
      role: "presentation",
      "aria-hidden": open ? void 0 : true,
      onMouseDown: onOverlayClick,
      onKeyDown,
      children: /* @__PURE__ */ jsxs(
        "aside",
        {
          className: cx("ui-drawer", "ui-glass", side !== "right" && `ui-drawer--${side}`, className),
          style,
          role: "dialog",
          tabIndex: -1,
          "aria-modal": "true",
          "aria-label": ariaLabel ?? (typeof title === "string" ? title : "抽屉"),
          children: [
            (title != null || showClose) && /* @__PURE__ */ jsxs("header", { children: [
              /* @__PURE__ */ jsxs("div", { children: [
                title != null && /* @__PURE__ */ jsx("div", { className: "ui-drawer-title", children: title }),
                subtitle != null && /* @__PURE__ */ jsx("div", { className: "ui-label", children: subtitle })
              ] }),
              showClose && /* @__PURE__ */ jsx(
                "button",
                {
                  className: "ui-btn ui-btn--ghost ui-size-sm",
                  "aria-label": "关闭",
                  type: "button",
                  onClick: () => onOpenChange == null ? void 0 : onOpenChange(false),
                  children: "✕"
                }
              )
            ] }),
            /* @__PURE__ */ jsx("div", { className: "body", children })
          ]
        }
      )
    }
  );
});
export {
  Drawer
};
//# sourceMappingURL=Drawer.js.map
