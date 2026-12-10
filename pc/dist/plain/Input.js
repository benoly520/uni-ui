import { signal, when, createEl, effect, insert, stringify } from "plain";
import { cx } from "./_shared.js";
function Input(props) {
  const isControlled = () => props.value != null;
  const size = () => props.size ?? "md";
  const disabled = () => props.disabled ?? false;
  const error = () => props.error ?? false;
  const inner = signal(
    props.value != null ? String(props.value) : props.defaultValue != null ? String(props.defaultValue) : ""
  );
  const cur = () => isControlled() ? String(props.value) : inner();
  const prefix = () => props.prefix;
  const suffix = () => props.suffix;
  const showWrap = () => prefix() != null || suffix() != null;
  const onInput = (e) => {
    var _a;
    const v = e.target.value;
    if (!isControlled()) inner.set(v);
    (_a = props.onChange) == null ? void 0 : _a.call(props, v, e);
  };
  {
    const __f1 = document.createDocumentFragment();
    when(__f1, () => showWrap(), () => {
      const __f2 = document.createDocumentFragment();
      const __el3 = createEl("span", __f2);
      __el3.setAttribute("class", "ui-input-wrap");
      effect(() => {
        const __s = props.style;
        if (typeof __s === "string") __el3.setAttribute("style", __s);
        else Object.assign(__el3.style, __s);
      });
      when(__el3, () => prefix() != null, () => {
        const __f4 = document.createDocumentFragment();
        const __el5 = createEl("span", __f4);
        __el5.setAttribute("class", "ui-icon");
        __el5.setAttribute("aria-hidden", "true");
        insert(__el5, () => prefix());
        __f4.appendChild(__el5);
        return __f4;
      }, null);
      const __el6 = createEl("input", __el3);
      effect(() => {
        __el6.className = stringify(cx("ui-input", size() !== "md" && "ui-size-" + size(), error() && "ui-input--error"));
      });
      effect(() => {
        const __v = props.type ?? "text";
        if (__v == null) __el6.removeAttribute("type");
        else __el6.type = __v;
      });
      effect(() => {
        const __v = cur();
        if (__v == null) __el6.removeAttribute("value");
        else __el6.value = __v;
      });
      effect(() => {
        const __v = props.placeholder;
        if (__v == null) __el6.removeAttribute("placeholder");
        else __el6.placeholder = __v;
      });
      effect(() => {
        const __v = props.name;
        if (__v == null) __el6.removeAttribute("name");
        else __el6.name = __v;
      });
      effect(() => {
        const __v = props.id;
        if (__v == null) __el6.removeAttribute("id");
        else __el6.id = __v;
      });
      effect(() => {
        __el6.disabled = disabled();
      });
      effect(() => {
        const __v = error() || void 0;
        if (__v === false || __v == null) __el6.removeAttribute("aria-invalid");
        else __el6.setAttribute("aria-invalid", stringify(__v));
      });
      effect(() => {
        const __v = props["aria-label"];
        if (__v === false || __v == null) __el6.removeAttribute("aria-label");
        else __el6.setAttribute("aria-label", stringify(__v));
      });
      __el6.addEventListener("input", onInput);
      __el3.appendChild(__el6);
      when(__el3, () => suffix() != null, () => {
        const __f7 = document.createDocumentFragment();
        const __el8 = createEl("span", __f7);
        __el8.setAttribute("class", "ui-icon");
        __el8.setAttribute("aria-hidden", "true");
        insert(__el8, () => suffix());
        __f7.appendChild(__el8);
        return __f7;
      }, null);
      __f2.appendChild(__el3);
      return __f2;
    }, () => {
      const __f9 = document.createDocumentFragment();
      const __el10 = createEl("input", __f9);
      effect(() => {
        __el10.className = stringify(cx(
          "ui-input",
          size() !== "md" && "ui-size-" + size(),
          error() && "ui-input--error",
          props.className
        ));
      });
      effect(() => {
        const __s = props.style;
        if (typeof __s === "string") __el10.setAttribute("style", __s);
        else Object.assign(__el10.style, __s);
      });
      effect(() => {
        const __v = props.type ?? "text";
        if (__v == null) __el10.removeAttribute("type");
        else __el10.type = __v;
      });
      effect(() => {
        const __v = cur();
        if (__v == null) __el10.removeAttribute("value");
        else __el10.value = __v;
      });
      effect(() => {
        const __v = props.placeholder;
        if (__v == null) __el10.removeAttribute("placeholder");
        else __el10.placeholder = __v;
      });
      effect(() => {
        const __v = props.name;
        if (__v == null) __el10.removeAttribute("name");
        else __el10.name = __v;
      });
      effect(() => {
        const __v = props.id;
        if (__v == null) __el10.removeAttribute("id");
        else __el10.id = __v;
      });
      effect(() => {
        const __v = props.maxLength;
        if (__v == null) __el10.removeAttribute("maxlength");
        else __el10.maxLength = __v;
      });
      effect(() => {
        __el10.disabled = disabled();
      });
      effect(() => {
        const __v = error() || void 0;
        if (__v === false || __v == null) __el10.removeAttribute("aria-invalid");
        else __el10.setAttribute("aria-invalid", stringify(__v));
      });
      effect(() => {
        const __v = props["aria-label"];
        if (__v === false || __v == null) __el10.removeAttribute("aria-label");
        else __el10.setAttribute("aria-label", stringify(__v));
      });
      __el10.addEventListener("input", onInput);
      __f9.appendChild(__el10);
      return __f9;
    });
    return __f1;
  }
}
export {
  Input
};
//# sourceMappingURL=Input.js.map
