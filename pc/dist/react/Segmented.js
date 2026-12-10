import { jsxs, jsx } from "react/jsx-runtime";
import { forwardRef, useState, useRef, useCallback, useLayoutEffect } from "react";
import { cx } from "../utils/cx.js";
const Segmented = forwardRef(function Segmented2({
  options,
  value,
  defaultValue,
  onChange,
  size = "md",
  disabled = false,
  "aria-label": ariaLabel,
  className,
  style
}, ref) {
  const isControlled = value != null;
  const [inner, setInner] = useState(
    () => {
      var _a;
      return defaultValue ?? ((_a = options[0]) == null ? void 0 : _a.value);
    }
  );
  const selected = isControlled ? value : inner;
  const rootRef = useRef(null);
  const [thumb, setThumb] = useState({
    left: 0,
    width: 0
  });
  const updateThumb = useCallback(() => {
    const root = rootRef.current;
    if (!root) return;
    const btns = Array.from(root.querySelectorAll("button"));
    const idx = options.findIndex((o) => o.value === selected);
    const btn = btns[idx];
    if (btn) setThumb({ left: btn.offsetLeft, width: btn.offsetWidth });
  }, [options, selected]);
  useLayoutEffect(() => {
    updateThumb();
    const onResize = () => updateThumb();
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [updateThumb]);
  const select = (o) => {
    if (disabled || o.disabled) return;
    if (!isControlled) setInner(o.value);
    onChange == null ? void 0 : onChange(o.value);
  };
  return /* @__PURE__ */ jsxs(
    "div",
    {
      ref: (node) => {
        rootRef.current = node;
        if (typeof ref === "function") ref(node);
        else if (ref) ref.current = node;
      },
      className: cx("ui-segmented", size !== "md" && `ui-size-${size}`, className),
      "aria-label": ariaLabel,
      "aria-disabled": disabled || void 0,
      style,
      children: [
        /* @__PURE__ */ jsx(
          "span",
          {
            className: "thumb",
            style: { left: `${thumb.left}px`, width: `${thumb.width}px` }
          }
        ),
        options.map((o) => /* @__PURE__ */ jsx(
          "button",
          {
            type: "button",
            "aria-pressed": o.value === selected,
            disabled: disabled || o.disabled,
            onClick: () => select(o),
            children: o.label
          },
          String(o.value)
        ))
      ]
    }
  );
});
export {
  Segmented
};
//# sourceMappingURL=Segmented.js.map
