import { jsxs, jsx } from "react/jsx-runtime";
import React, { forwardRef, useState, useId, useRef, useEffect, useCallback } from "react";
import { cx } from "../utils/cx.js";
const Tooltip = forwardRef(function Tooltip2({
  content,
  variant = "surface",
  placement = "top",
  open: openProp,
  defaultOpen = false,
  onOpenChange,
  delay = 0,
  disabled = false,
  id,
  className,
  style,
  children
}, ref) {
  const isControlled = openProp != null;
  const [innerOpen, setInnerOpen] = useState(defaultOpen);
  const open = isControlled ? openProp : innerOpen;
  const autoId = useId();
  const tipId = id ?? autoId;
  const hideTimer = useRef(void 0);
  const showTimer = useRef(void 0);
  useEffect(() => () => {
    window.clearTimeout(hideTimer.current);
    window.clearTimeout(showTimer.current);
  }, []);
  const setOpen = useCallback(
    (next) => {
      if (!isControlled) setInnerOpen(next);
      onOpenChange == null ? void 0 : onOpenChange(next);
    },
    [isControlled, onOpenChange]
  );
  const clearTimers = () => {
    window.clearTimeout(hideTimer.current);
    window.clearTimeout(showTimer.current);
  };
  const show = useCallback(() => {
    if (disabled) return;
    clearTimers();
    showTimer.current = window.setTimeout(() => setOpen(true), delay);
  }, [disabled, delay, setOpen]);
  const hide = useCallback(() => {
    if (disabled) return;
    clearTimers();
    hideTimer.current = window.setTimeout(() => setOpen(false), 120);
  }, [disabled, setOpen]);
  const onMouseEnter = () => show();
  const onMouseLeave = () => hide();
  const onFocusIn = () => show();
  const onFocusOut = (e) => {
    if (e.currentTarget.contains(e.relatedTarget)) return;
    hide();
  };
  const onKeyDown = (e) => {
    if (e.key === "Escape" && open) {
      setOpen(false);
      const t = e.currentTarget.querySelector("[aria-describedby]") || e.currentTarget.firstElementChild;
      t == null ? void 0 : t.focus();
    }
  };
  const trigger = (() => {
    if (!children || typeof children !== "object" || Array.isArray(children)) return children;
    try {
      return React.cloneElement(children, {
        "aria-describedby": tipId
      });
    } catch {
      return children;
    }
  })();
  return /* @__PURE__ */ jsxs(
    "span",
    {
      ref,
      className: cx(
        "ui-tip",
        variant === "surface" && "ui-tip--surface",
        placement !== "top" && `ui-tip--${placement}`,
        open && "is-open",
        className
      ),
      style,
      onMouseEnter: disabled ? void 0 : onMouseEnter,
      onMouseLeave: disabled ? void 0 : onMouseLeave,
      onFocus: disabled ? void 0 : onFocusIn,
      onBlur: disabled ? void 0 : onFocusOut,
      onKeyDown: disabled ? void 0 : onKeyDown,
      children: [
        trigger,
        /* @__PURE__ */ jsx(
          "span",
          {
            className: "bubble",
            role: "tooltip",
            id: tipId,
            "aria-hidden": open ? void 0 : true,
            children: content
          }
        )
      ]
    }
  );
});
export {
  Tooltip
};
//# sourceMappingURL=Tooltip.js.map
