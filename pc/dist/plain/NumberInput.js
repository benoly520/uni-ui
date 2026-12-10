import { signal, createEl, effect, stringify, when, insert } from "plain";
import { cx } from "./_shared.js";
function escapeRe(s) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
function NumberInput(props) {
  const min = () => props.min ?? -Infinity;
  const max = () => props.max ?? Infinity;
  const step = () => props.step ?? 1;
  const precision = () => props.precision ?? 0;
  const prefix = () => props.prefix;
  const suffix = () => props.suffix;
  const isControlled = () => props.value != null;
  const inner = signal(
    props.value != null ? Number(props.value) : Number(props.defaultValue ?? 0)
  );
  const draft = signal(null);
  const current = () => isControlled() ? Number(props.value) : inner();
  const clamp = (n) => Math.min(Number(max()), Math.max(Number(min()), n));
  const parse = (s) => {
    const pp = prefix() ?? "";
    const ss = suffix() ?? "";
    const cleaned = String(s).replace(new RegExp(escapeRe(pp) + "|" + escapeRe(ss), "g"), "").replace(/,/g, "").trim();
    const num = parseFloat(cleaned);
    return isNaN(num) ? null : num;
  };
  const commit = (n) => {
    var _a;
    const c = clamp(n);
    if (!isControlled()) inner.set(c);
    (_a = props.onChange) == null ? void 0 : _a.call(props, c);
    draft.set(null);
  };
  const display = () => draft() != null ? draft() : (prefix() ?? "") + current().toLocaleString("en-US", {
    minimumFractionDigits: Number(precision()),
    maximumFractionDigits: Number(precision())
  }) + (suffix() ?? "");
  const stepBy = (dir) => commit(clamp(current() + dir * Number(step())));
  const dataNum = (v) => String(v);
  {
    const __f1 = document.createDocumentFragment();
    const __el2 = createEl("div", __f1);
    effect(() => {
      const __v = props.id;
      if (__v == null) __el2.removeAttribute("id");
      else __el2.id = __v;
    });
    effect(() => {
      __el2.className = stringify(cx("ui-number", props.className));
    });
    effect(() => {
      const __v = min() !== -Infinity ? dataNum(min()) : void 0;
      if (__v === false || __v == null) __el2.removeAttribute("data-min");
      else __el2.setAttribute("data-min", stringify(__v));
    });
    effect(() => {
      const __v = max() !== Infinity ? dataNum(max()) : void 0;
      if (__v === false || __v == null) __el2.removeAttribute("data-max");
      else __el2.setAttribute("data-max", stringify(__v));
    });
    effect(() => {
      const __v = dataNum(step());
      if (__v === false || __v == null) __el2.removeAttribute("data-step");
      else __el2.setAttribute("data-step", stringify(__v));
    });
    effect(() => {
      const __v = dataNum(precision());
      if (__v === false || __v == null) __el2.removeAttribute("data-precision");
      else __el2.setAttribute("data-precision", stringify(__v));
    });
    effect(() => {
      const __v = prefix();
      if (__v === false || __v == null) __el2.removeAttribute("data-prefix");
      else __el2.setAttribute("data-prefix", stringify(__v));
    });
    effect(() => {
      const __v = suffix();
      if (__v === false || __v == null) __el2.removeAttribute("data-suffix");
      else __el2.setAttribute("data-suffix", stringify(__v));
    });
    effect(() => {
      const __v = props["aria-label"];
      if (__v === false || __v == null) __el2.removeAttribute("aria-label");
      else __el2.setAttribute("aria-label", stringify(__v));
    });
    effect(() => {
      const __s = props.style;
      if (typeof __s === "string") __el2.setAttribute("style", __s);
      else Object.assign(__el2.style, __s);
    });
    when(__el2, () => prefix() != null, () => {
      const __f3 = document.createDocumentFragment();
      const __el4 = createEl("span", __f3);
      __el4.setAttribute("class", "ui-number-prefix");
      insert(__el4, () => prefix());
      __f3.appendChild(__el4);
      return __f3;
    }, null);
    const __el5 = createEl("button", __el2);
    __el5.setAttribute("type", "button");
    __el5.setAttribute("class", "ui-number-step");
    __el5.setAttribute("data-step", "down");
    __el5.setAttribute("aria-label", "减少");
    __el5.addEventListener("click", () => stepBy(-1));
    __el5.appendChild(document.createTextNode("\n        −\n      "));
    __el2.appendChild(__el5);
    const __el6 = createEl("input", __el2);
    __el6.setAttribute("class", "ui-number-input");
    __el6.setAttribute("inputmode", "decimal");
    effect(() => {
      const __v = props["aria-label"];
      if (__v === false || __v == null) __el6.removeAttribute("aria-label");
      else __el6.setAttribute("aria-label", stringify(__v));
    });
    effect(() => {
      const __v = display();
      if (__v == null) __el6.removeAttribute("value");
      else __el6.value = __v;
    });
    __el6.addEventListener("input", (e) => draft.set(e.target.value));
    __el6.addEventListener("blur", (e) => {
      const v = parse(e.target.value);
      if (v != null) commit(v);
      else if (draft() != null) commit(current());
    });
    __el6.addEventListener("keydown", (e) => {
      if (e.key === "Enter") e.target.blur();
    });
    __el2.appendChild(__el6);
    const __el7 = createEl("button", __el2);
    __el7.setAttribute("type", "button");
    __el7.setAttribute("class", "ui-number-step");
    __el7.setAttribute("data-step", "up");
    __el7.setAttribute("aria-label", "增加");
    __el7.addEventListener("click", () => stepBy(1));
    __el7.appendChild(document.createTextNode("\n        +\n      "));
    __el2.appendChild(__el7);
    when(__el2, () => suffix() != null, () => {
      const __f8 = document.createDocumentFragment();
      const __el9 = createEl("span", __f8);
      __el9.setAttribute("class", "ui-number-suffix");
      insert(__el9, () => suffix());
      __f8.appendChild(__el9);
      return __f8;
    }, null);
    __f1.appendChild(__el2);
    return __f1;
  }
}
export {
  NumberInput
};
//# sourceMappingURL=NumberInput.js.map
