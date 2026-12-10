import { jsxs, jsx } from "react/jsx-runtime";
import React, { forwardRef, useState, useId, useRef, useEffect, useCallback } from "react";
import { cx } from "../utils/cx.js";
const Popover = forwardRef(function Popover2({
  content,
  open: openProp,
  defaultOpen = false,
  onOpenChange,
  ariaLabel = "Popover",
  id,
  className,
  style,
  children
}, ref) {
  const isControlled = openProp != null;
  const [innerOpen, setInnerOpen] = useState(defaultOpen);
  const open = isControlled ? openProp : innerOpen;
  const autoId = useId();
  const popId = id ?? autoId;
  useRef(null);
  const hideTimer = useRef(void 0);
  useEffect(() => () => window.clearTimeout(hideTimer.current), []);
  const setOpen = useCallback(
    (next) => {
      if (!isControlled) setInnerOpen(next);
      onOpenChange == null ? void 0 : onOpenChange(next);
    },
    [isControlled, onOpenChange]
  );
  const show = useCallback(() => {
    window.clearTimeout(hideTimer.current);
    setOpen(true);
  }, [setOpen]);
  const hide = useCallback(() => {
    window.clearTimeout(hideTimer.current);
    hideTimer.current = window.setTimeout(() => setOpen(false), 120);
  }, [setOpen]);
  const onRootEnter = () => show();
  const onRootLeave = () => hide();
  const onFocusIn = () => show();
  const onFocusOut = (e) => {
    if (e.currentTarget.contains(e.relatedTarget)) return;
    hide();
  };
  const onKeyDown = (e) => {
    if (e.key === "Escape" && open) {
      setOpen(false);
      const t = e.currentTarget.querySelector("[aria-controls]") || e.currentTarget.firstElementChild;
      t == null ? void 0 : t.focus();
    }
  };
  const trigger = (() => {
    if (!children || typeof children !== "object" || Array.isArray(children)) return children;
    try {
      const child = children;
      const prevOnClick = child.props.onClick;
      return React.cloneElement(child, {
        "aria-expanded": open,
        "aria-controls": popId,
        onClick: (e) => {
          prevOnClick == null ? void 0 : prevOnClick(e);
          setOpen(!open);
        }
      });
    } catch {
      return children;
    }
  })();
  return /* @__PURE__ */ jsxs(
    "div",
    {
      ref,
      className: cx("ui-popover", className),
      style,
      onMouseEnter: onRootEnter,
      onMouseLeave: onRootLeave,
      onFocus: onFocusIn,
      onBlur: onFocusOut,
      onKeyDown,
      children: [
        trigger,
        /* @__PURE__ */ jsx(
          "div",
          {
            className: "ui-popover-panel",
            id: popId,
            role: "dialog",
            "aria-label": ariaLabel,
            hidden: !open,
            children: content
          }
        )
      ]
    }
  );
});
export {
  Popover
};
//# sourceMappingURL=Popover.js.map
