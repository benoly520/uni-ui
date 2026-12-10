import { jsxs, jsx } from "react/jsx-runtime";
import { forwardRef, useState, useRef, useEffect, useCallback } from "react";
import { cx } from "../utils/cx.js";
function formatVal(v, fmt) {
  if (typeof fmt === "function") return fmt(v);
  if (fmt === "pct") return (v >= 0 ? "+" : "") + v.toFixed(1) + "%";
  return String(v);
}
function decimalsOf(n) {
  const s = String(n);
  const i = s.indexOf(".");
  return i < 0 ? 0 : s.length - i - 1;
}
function clampStep(v, min, max, step) {
  const s = step || 1;
  const snapped = min + Math.round((v - min) / s) * s;
  const d = Math.max(decimalsOf(min), decimalsOf(s));
  const val = d > 0 ? Number(snapped.toFixed(d)) : snapped;
  return Math.min(max, Math.max(min, val));
}
const Slider = forwardRef(function Slider2({
  min = 0,
  max = 100,
  step = 1,
  value,
  defaultValue,
  format = "num",
  onChange,
  className,
  style,
  minLabel = "最小值",
  maxLabel = "最大值"
}, ref) {
  const isControlled = value != null;
  const [inner, setInner] = useState(
    () => defaultValue ?? [min, max]
  );
  const lo = isControlled ? Math.min(value[0], value[1]) : inner[0];
  const hi = isControlled ? Math.max(value[0], value[1]) : inner[1];
  const dragCleanupRef = useRef(null);
  useEffect(() => () => {
    var _a;
    return (_a = dragCleanupRef.current) == null ? void 0 : _a.call(dragCleanupRef);
  }, []);
  const trackRef = useRef(null);
  const range = max - min || 1;
  const commit = useCallback(
    (next) => {
      if (!isControlled) setInner(next);
      onChange == null ? void 0 : onChange(next);
    },
    [isControlled, onChange]
  );
  const pct = useCallback((v) => (v - min) / range * 100, [min, range]);
  const valFromX = useCallback(
    (clientX) => {
      const r = trackRef.current.getBoundingClientRect();
      let p = (clientX - r.left) / r.width;
      p = Math.min(1, Math.max(0, p));
      return clampStep(min + p * range, min, max, step);
    },
    [min, max, range, step]
  );
  const startDrag = (handle) => (e) => {
    e.preventDefault();
    const move = (ev) => {
      const v = valFromX(ev.clientX);
      const next = handle === 0 ? [Math.min(v, hi), hi] : [lo, Math.max(v, lo)];
      commit(next);
    };
    const cleanup = () => {
      document.removeEventListener("pointermove", move);
      document.removeEventListener("pointerup", cleanup);
      dragCleanupRef.current = null;
    };
    dragCleanupRef.current = cleanup;
    document.addEventListener("pointermove", move);
    document.addEventListener("pointerup", cleanup);
  };
  const onKey = (handle) => (e) => {
    let d = 0;
    if (e.key === "ArrowLeft" || e.key === "ArrowDown") d = -step;
    else if (e.key === "ArrowRight" || e.key === "ArrowUp") d = step;
    else if (e.key === "Home") d = handle === 0 ? min - lo : min - hi;
    else if (e.key === "End") d = handle === 0 ? max - lo : max - hi;
    else return;
    e.preventDefault();
    const next = handle === 0 ? [Math.min(Math.max(min, lo + d), hi), hi] : [lo, Math.max(Math.min(max, hi + d), lo)];
    commit(next);
  };
  const pLo = pct(lo);
  const pHi = pct(hi);
  return /* @__PURE__ */ jsxs("div", { className: cx("ui-slider-wrap", className), style, ref, children: [
    /* @__PURE__ */ jsx("div", { className: "ui-slider", children: /* @__PURE__ */ jsxs("div", { className: "ui-slider-track", ref: trackRef, children: [
      /* @__PURE__ */ jsx(
        "div",
        {
          className: "ui-slider-fill",
          style: { left: `${pLo}%`, width: `${pHi - pLo}%` }
        }
      ),
      /* @__PURE__ */ jsx(
        "div",
        {
          className: "ui-slider-thumb",
          "data-handle": "0",
          tabIndex: 0,
          role: "slider",
          "aria-valuemin": min,
          "aria-valuemax": max,
          "aria-valuenow": lo,
          "aria-label": minLabel,
          style: { left: `${pLo}%` },
          onPointerDown: startDrag(0),
          onKeyDown: onKey(0)
        }
      ),
      /* @__PURE__ */ jsx(
        "div",
        {
          className: "ui-slider-thumb",
          "data-handle": "1",
          tabIndex: 0,
          role: "slider",
          "aria-valuemin": min,
          "aria-valuemax": max,
          "aria-valuenow": hi,
          "aria-label": maxLabel,
          style: { left: `${pHi}%` },
          onPointerDown: startDrag(1),
          onKeyDown: onKey(1)
        }
      )
    ] }) }),
    /* @__PURE__ */ jsxs("div", { className: "ui-slider-vals", children: [
      /* @__PURE__ */ jsx("span", { className: "s-min", children: formatVal(lo, format) }),
      /* @__PURE__ */ jsx("span", { className: "s-max", children: formatVal(hi, format) })
    ] })
  ] });
});
export {
  Slider
};
//# sourceMappingURL=Slider.js.map
