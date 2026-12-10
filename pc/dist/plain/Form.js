import { signal, createEl, effect, stringify, when, insert, each } from "plain";
import { cx } from "./_shared.js";
function validateField(field, value) {
  const v = (value ?? "").trim();
  for (const rule of field.rules ?? []) {
    if (rule.required && !v) return rule.message ?? "必填";
    if (rule.pattern && !rule.pattern.test(v)) return rule.message ?? "格式不正确";
    if (rule.min != null && field.type === "number" && !(Number(v) > rule.min))
      return rule.message ?? `需大于 ${rule.min}`;
  }
  return "";
}
function Form(props) {
  const fieldsArr = () => props.fields || [];
  const grid = () => props.grid ?? true;
  const submitText = () => props.submitText ?? "提交";
  const initValues = () => Object.fromEntries(fieldsArr().map((f) => [f.name, f.defaultValue ?? ""]));
  const values = signal(initValues());
  const errors = signal({});
  const fid = (name) => {
    const p = props.idPrefix;
    return p ? p + "-" + name : name;
  };
  const setVal = (name, e) => {
    const v = e.target.value;
    values.set({ ...values(), [name]: v });
  };
  const handleSubmit = (e) => {
    var _a;
    e.preventDefault();
    const nextErrors = {};
    for (const f of fieldsArr()) {
      const msg = validateField(f, values()[f.name] ?? "");
      if (msg) nextErrors[f.name] = msg;
    }
    errors.set(nextErrors);
    if (Object.keys(nextErrors).length === 0) (_a = props.onSubmit) == null ? void 0 : _a.call(props, values());
  };
  const rowMap = () => {
    const __f1 = document.createDocumentFragment();
    each(__f1, () => fieldsArr(), (f) => {
      const err = () => errors()[f.name];
      const __f2 = document.createDocumentFragment();
      const __el3 = createEl("div", __f2);
      effect(() => {
        __el3.className = stringify(cx("ui-form-row", err() && "ui-form-item--error"));
      });
      const __el4 = createEl("label", __el3);
      __el4.setAttribute("class", "ui-label");
      insert(__el4, () => f.label);
      const __el5 = createEl("input", __el4);
      effect(() => {
        __el5.className = stringify(cx("ui-input", err() && "ui-input--error"));
      });
      effect(() => {
        const __v = fid(f.name);
        if (__v == null) __el5.removeAttribute("id");
        else __el5.id = __v;
      });
      effect(() => {
        const __v = f.name;
        if (__v == null) __el5.removeAttribute("name");
        else __el5.name = __v;
      });
      effect(() => {
        const __v = f.type ?? "text";
        if (__v == null) __el5.removeAttribute("type");
        else __el5.type = __v;
      });
      effect(() => {
        const __v = f.placeholder;
        if (__v == null) __el5.removeAttribute("placeholder");
        else __el5.placeholder = __v;
      });
      effect(() => {
        const __v = values()[f.name] ?? "";
        if (__v == null) __el5.removeAttribute("value");
        else __el5.value = __v;
      });
      __el5.addEventListener("change", (e) => setVal(f.name, e));
      __el4.appendChild(__el5);
      __el3.appendChild(__el4);
      const __el6 = createEl("div", __el3);
      __el6.setAttribute("class", "ui-form-error");
      effect(() => {
        const __v = f.name;
        if (__v === false || __v == null) __el6.removeAttribute("data-for");
        else __el6.setAttribute("data-for", stringify(__v));
      });
      insert(__el6, () => err() ?? "");
      __el3.appendChild(__el6);
      __f2.appendChild(__el3);
      return __f2;
    });
    return __f1;
  };
  {
    const __f12 = document.createDocumentFragment();
    const __el13 = createEl("form", __f12);
    effect(() => {
      const __v = props.id;
      if (__v == null) __el13.removeAttribute("id");
      else __el13.id = __v;
    });
    effect(() => {
      __el13.className = stringify(cx("ui-form", props.className));
    });
    effect(() => {
      const __s = props.style;
      if (typeof __s === "string") __el13.setAttribute("style", __s);
      else Object.assign(__el13.style, __s);
    });
    __el13.setAttribute("novalidate", "");
    __el13.addEventListener("submit", handleSubmit);
    when(__el13, () => grid(), () => {
      const __f14 = document.createDocumentFragment();
      const __el15 = createEl("div", __f14);
      __el15.setAttribute("class", "ui-form-grid");
      insert(__el15, () => rowMap());
      __f14.appendChild(__el15);
      return __f14;
    }, () => {
      const __f16 = document.createDocumentFragment();
      insert(__f16, () => rowMap());
      return __f16;
    });
    const __el17 = createEl("div", __el13);
    __el17.setAttribute("class", "row");
    const __el18 = createEl("button", __el17);
    __el18.setAttribute("type", "submit");
    __el18.setAttribute("class", "ui-btn ui-btn--primary");
    insert(__el18, () => submitText());
    __el17.appendChild(__el18);
    __el13.appendChild(__el17);
    __f12.appendChild(__el13);
    return __f12;
  }
}
export {
  Form
};
//# sourceMappingURL=Form.js.map
