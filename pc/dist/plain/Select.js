import { signal, createEl, effect, __ref, stringify, insert, place, __component, when, each } from "plain";
import { cx } from "./_shared.js";
import { IconCaret, IconCheck } from "./icons.js";
function Select(props) {
  const toArr = (v) => v == null ? [] : Array.isArray(v) ? [...v] : [v];
  const isControlled = () => props.value != null;
  const inner = signal(
    isControlled() ? toArr(props.value) : props.defaultValue != null ? toArr(props.defaultValue) : []
  );
  const selected = () => isControlled() ? toArr(props.value) : inner();
  const open = signal(false);
  const query = signal("");
  const isMulti = () => !!props.multiple;
  const searchable = () => props.searchable ?? false;
  const placeholder = () => props.placeholder ?? "请选择";
  const ariaLabel = () => props["aria-label"];
  const opts = () => props.options || [];
  const labelText = () => {
    const sel = selected();
    const o = opts() || [];
    if (!sel.length) return placeholder();
    const labels = sel.map((v) => (o.find((x) => x.value === v) || {}).label).filter(Boolean);
    return isMulti() ? labels.join("、") : labels[0] ?? placeholder();
  };
  const filtered = () => {
    const q = query().trim().toLowerCase();
    const o = opts() || [];
    if (!searchable() || !q) return o;
    return o.filter(
      (x) => x.label.toLowerCase().includes(q) || x.value.toLowerCase().includes(q)
    );
  };
  const onOptionClick = (o) => {
    var _a, _b;
    if (o.disabled) return;
    if (isMulti()) {
      const set = new Set(selected());
      if (set.has(o.value)) set.delete(o.value);
      else set.add(o.value);
      const next = [...set];
      if (!isControlled()) inner.set(next);
      const selOpts = (opts() || []).filter((x) => next.includes(x.value));
      (_a = props.onChange) == null ? void 0 : _a.call(props, next, selOpts);
    } else {
      const next = [o.value];
      if (!isControlled()) inner.set(next);
      (_b = props.onChange) == null ? void 0 : _b.call(props, o.value, o);
      open.set(false);
    }
  };
  let rootEl = null;
  const onDocClick = (e) => {
    if (!open()) return;
    if (rootEl && rootEl.contains(e.target)) return;
    open.set(false);
  };
  const onDocKey = (e) => {
    var _a;
    if (e.key !== "Escape" || !open() || !(rootEl == null ? void 0 : rootEl.contains(e.target))) return;
    open.set(false);
    (_a = rootEl.querySelector(".ui-select-trigger")) == null ? void 0 : _a.focus();
  };
  const refRoot = (el) => {
    rootEl = el;
    document.addEventListener("click", onDocClick);
    document.addEventListener("keydown", onDocKey);
    return () => {
      document.removeEventListener("click", onDocClick);
      document.removeEventListener("keydown", onDocKey);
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
    __ref(__el2, refRoot);
    effect(() => {
      __el2.className = stringify(cx("ui-select", open() && "open", props.className));
    });
    effect(() => {
      const __v = isMulti() || void 0;
      if (__v === false || __v == null) __el2.removeAttribute("data-multiple");
      else __el2.setAttribute("data-multiple", stringify(__v));
    });
    effect(() => {
      const __v = ariaLabel();
      if (__v === false || __v == null) __el2.removeAttribute("aria-label");
      else __el2.setAttribute("aria-label", stringify(__v));
    });
    effect(() => {
      const __s = props.style;
      if (typeof __s === "string") __el2.setAttribute("style", __s);
      else Object.assign(__el2.style, __s);
    });
    const __el3 = createEl("button", __el2);
    __el3.setAttribute("type", "button");
    __el3.setAttribute("class", "ui-select-trigger");
    __el3.setAttribute("aria-haspopup", "listbox");
    effect(() => {
      const __v = open() ? "true" : "false";
      if (__v === false || __v == null) __el3.removeAttribute("aria-expanded");
      else __el3.setAttribute("aria-expanded", stringify(__v));
    });
    __el3.addEventListener("click", (e) => {
      e.stopPropagation();
      open.set(!open());
    });
    const __el4 = createEl("span", __el3);
    __el4.setAttribute("class", "ui-select-value");
    insert(__el4, () => labelText());
    __el3.appendChild(__el4);
    const __el5 = createEl("span", __el3);
    __el5.setAttribute("class", "caret ui-icon");
    const __props6 = {};
    place(__el5, __component(() => IconCaret(__props6)));
    __el3.appendChild(__el5);
    __el2.appendChild(__el3);
    const __el7 = createEl("div", __el2);
    __el7.setAttribute("class", "ui-select-menu");
    __el7.setAttribute("role", "listbox");
    when(__el7, () => searchable(), () => {
      const __f8 = document.createDocumentFragment();
      const __el9 = createEl("input", __f8);
      __el9.setAttribute("class", "ui-select-search");
      __el9.setAttribute("placeholder", "搜索…");
      effect(() => {
        const __v = query();
        if (__v == null) __el9.removeAttribute("value");
        else __el9.value = __v;
      });
      __el9.addEventListener("input", (e) => query.set(e.target.value));
      __f8.appendChild(__el9);
      return __f8;
    }, null);
    each(__el7, () => filtered(), (git) => {
      const o = git;
      const isSel = () => selected().includes(o.value);
      const __f10 = document.createDocumentFragment();
      const __el11 = createEl("div", __f10);
      effect(() => {
        __el11.className = stringify(cx("ui-select-option", isMulti() && "multi"));
      });
      __el11.setAttribute("role", "option");
      effect(() => {
        const __v = o.value;
        if (__v === false || __v == null) __el11.removeAttribute("data-val");
        else __el11.setAttribute("data-val", stringify(__v));
      });
      effect(() => {
        const __v = isSel() ? "true" : "false";
        if (__v === false || __v == null) __el11.removeAttribute("aria-selected");
        else __el11.setAttribute("aria-selected", stringify(__v));
      });
      __el11.addEventListener("click", (e) => {
        e.stopPropagation();
        onOptionClick(o);
      });
      insert(__el11, () => o.label);
      when(__el11, () => isMulti(), () => {
        const __f12 = document.createDocumentFragment();
        const __el13 = createEl("span", __f12);
        __el13.setAttribute("class", "check ui-icon");
        const __props14 = { get strokeWidth() {
          return 2.4;
        } };
        place(__el13, __component(() => IconCheck(__props14)));
        __f12.appendChild(__el13);
        return __f12;
      }, null);
      __f10.appendChild(__el11);
      return __f10;
    });
    __el2.appendChild(__el7);
    __f1.appendChild(__el2);
    return __f1;
  }
}
export {
  Select
};
//# sourceMappingURL=Select.js.map
