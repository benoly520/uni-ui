import { signal, createEl, effect, stringify, insert } from "plain";
import { cx } from "./_shared.js";
function Slider(props) {
  const min = () => Number(props.min ?? 0);
  const max = () => Number(props.max ?? 100);
  const step = () => Number(props.step ?? 1);
  const isControlled = () => props.value != null;
  const fmt = () => props.format ?? "num";
  const minLabel = () => props.minLabel ?? "最小值";
  const maxLabel = () => props.maxLabel ?? "最大值";
  const dv = () => isControlled() ? props.value : props.defaultValue != null ? props.defaultValue : [min(), max()];
  const loInner = signal(Math.min(dv()[0], dv()[1]));
  const hiInner = signal(Math.max(dv()[0], dv()[1]));
  const lo = () => isControlled() ? Math.min(props.value[0], props.value[1]) : loInner();
  const hi = () => isControlled() ? Math.max(props.value[0], props.value[1]) : hiInner();
  const pct = (v) => (v - min()) / (max() - min() || 1) * 100;
  const decimalsOf = (n) => {
    const s = String(n);
    const i = s.indexOf(".");
    return i < 0 ? 0 : s.length - i - 1;
  };
  const snapStep = (v, floor, ceil, s) => {
    const st = s || 1;
    const snapped = floor + Math.round((v - floor) / st) * st;
    const d = Math.max(decimalsOf(floor), decimalsOf(st));
    const val = d > 0 ? Number(snapped.toFixed(d)) : snapped;
    return Math.min(ceil, Math.max(floor, val));
  };
  const fmtVal = (v) => {
    const f = fmt();
    if (typeof f === "function") return f(v);
    if (f === "pct") return (v >= 0 ? "+" : "") + v.toFixed(1) + "%";
    return String(v);
  };
  const setHandle = (handle, nv) => {
    var _a;
    nv = Math.min(max(), Math.max(min(), nv));
    let next;
    if (handle === 0) {
      const n = Math.min(nv, hi());
      if (!isControlled()) loInner.set(n);
      next = [n, hi()];
    } else {
      const n = Math.max(nv, lo());
      if (!isControlled()) hiInner.set(n);
      next = [lo(), n];
    }
    (_a = props.onChange) == null ? void 0 : _a.call(props, next);
  };
  const startDrag = (handle) => (e) => {
    e.preventDefault();
    const track = e.currentTarget.parentElement;
    const move = (ev) => {
      const rect = track.getBoundingClientRect();
      const ratio = Math.min(1, Math.max(0, (ev.clientX - rect.left) / rect.width));
      let nv = min() + ratio * (max() - min());
      nv = snapStep(nv, min(), max(), step());
      setHandle(handle, nv);
    };
    const up = () => {
      document.removeEventListener("pointermove", move);
      document.removeEventListener("pointerup", up);
    };
    document.addEventListener("pointermove", move);
    document.addEventListener("pointerup", up);
  };
  const onKey = (handle) => (e) => {
    const k = e.key;
    let nv;
    if (k === "ArrowLeft" || k === "ArrowDown") nv = (handle === 0 ? lo() : hi()) - step();
    else if (k === "ArrowRight" || k === "ArrowUp") nv = (handle === 0 ? lo() : hi()) + step();
    else if (k === "Home") nv = min();
    else if (k === "End") nv = max();
    else return;
    e.preventDefault();
    setHandle(handle, nv);
  };
  {
    const __f1 = document.createDocumentFragment();
    const __el2 = createEl("div", __f1);
    effect(() => {
      const __v = props.id;
      if (__v == null) __el2.removeAttribute("id");
      else __el2.id = __v;
    });
    effect(() => {
      __el2.className = stringify(cx("ui-slider-wrap", props.className));
    });
    effect(() => {
      const __s = props.style;
      if (typeof __s === "string") __el2.setAttribute("style", __s);
      else Object.assign(__el2.style, __s);
    });
    const __el3 = createEl("div", __el2);
    __el3.setAttribute("class", "ui-slider");
    const __el4 = createEl("div", __el3);
    __el4.setAttribute("class", "ui-slider-track");
    const __el5 = createEl("div", __el4);
    __el5.setAttribute("class", "ui-slider-fill");
    effect(() => {
      const __s = {
        left: pct(lo()) + "%",
        width: pct(hi()) - pct(lo()) + "%"
      };
      if (typeof __s === "string") __el5.setAttribute("style", __s);
      else Object.assign(__el5.style, __s);
    });
    __el4.appendChild(__el5);
    const __el6 = createEl("div", __el4);
    __el6.setAttribute("class", "ui-slider-thumb");
    effect(() => {
      const __v = 0;
      __el6.setAttribute("data-handle", stringify(__v));
    });
    effect(() => {
      const __v = 0;
      __el6.tabIndex = __v;
    });
    __el6.setAttribute("role", "slider");
    effect(() => {
      const __v = min();
      if (__v === false || __v == null) __el6.removeAttribute("aria-valuemin");
      else __el6.setAttribute("aria-valuemin", stringify(__v));
    });
    effect(() => {
      const __v = max();
      if (__v === false || __v == null) __el6.removeAttribute("aria-valuemax");
      else __el6.setAttribute("aria-valuemax", stringify(__v));
    });
    effect(() => {
      const __v = lo();
      if (__v === false || __v == null) __el6.removeAttribute("aria-valuenow");
      else __el6.setAttribute("aria-valuenow", stringify(__v));
    });
    effect(() => {
      const __v = minLabel();
      if (__v === false || __v == null) __el6.removeAttribute("aria-label");
      else __el6.setAttribute("aria-label", stringify(__v));
    });
    effect(() => {
      const __s = { left: pct(lo()) + "%" };
      if (typeof __s === "string") __el6.setAttribute("style", __s);
      else Object.assign(__el6.style, __s);
    });
    __el6.addEventListener("pointerdown", startDrag(0));
    __el6.addEventListener("keydown", onKey(0));
    __el4.appendChild(__el6);
    const __el7 = createEl("div", __el4);
    __el7.setAttribute("class", "ui-slider-thumb");
    effect(() => {
      const __v = 1;
      __el7.setAttribute("data-handle", stringify(__v));
    });
    effect(() => {
      const __v = 0;
      __el7.tabIndex = __v;
    });
    __el7.setAttribute("role", "slider");
    effect(() => {
      const __v = min();
      if (__v === false || __v == null) __el7.removeAttribute("aria-valuemin");
      else __el7.setAttribute("aria-valuemin", stringify(__v));
    });
    effect(() => {
      const __v = max();
      if (__v === false || __v == null) __el7.removeAttribute("aria-valuemax");
      else __el7.setAttribute("aria-valuemax", stringify(__v));
    });
    effect(() => {
      const __v = hi();
      if (__v === false || __v == null) __el7.removeAttribute("aria-valuenow");
      else __el7.setAttribute("aria-valuenow", stringify(__v));
    });
    effect(() => {
      const __v = maxLabel();
      if (__v === false || __v == null) __el7.removeAttribute("aria-label");
      else __el7.setAttribute("aria-label", stringify(__v));
    });
    effect(() => {
      const __s = { left: pct(hi()) + "%" };
      if (typeof __s === "string") __el7.setAttribute("style", __s);
      else Object.assign(__el7.style, __s);
    });
    __el7.addEventListener("pointerdown", startDrag(1));
    __el7.addEventListener("keydown", onKey(1));
    __el4.appendChild(__el7);
    __el3.appendChild(__el4);
    __el2.appendChild(__el3);
    const __el8 = createEl("div", __el2);
    __el8.setAttribute("class", "ui-slider-vals");
    const __el9 = createEl("span", __el8);
    __el9.setAttribute("class", "s-min");
    insert(__el9, () => fmtVal(lo()));
    __el8.appendChild(__el9);
    const __el10 = createEl("span", __el8);
    __el10.setAttribute("class", "s-max");
    insert(__el10, () => fmtVal(hi()));
    __el8.appendChild(__el10);
    __el2.appendChild(__el8);
    __f1.appendChild(__el2);
    return __f1;
  }
}
export {
  Slider
};
//# sourceMappingURL=Slider.js.map
