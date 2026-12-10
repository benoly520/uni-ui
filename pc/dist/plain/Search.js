import { signal, createEl, __ref, effect, stringify, place, __component, when, each, insert } from "plain";
import { cx } from "./_shared.js";
import { IconSearch } from "./icons.js";
function Search(props) {
  const isControlled = () => props.value != null;
  const inner = signal(
    props.value != null ? String(props.value) : props.defaultValue != null ? String(props.defaultValue) : ""
  );
  const cur = () => isControlled() ? String(props.value) : inner();
  const open = signal(false);
  const active = signal(-1);
  const visible = () => {
    const q = cur().trim().toLowerCase();
    const opts = props.options || [];
    if (!q) return opts;
    return opts.filter(
      (o) => o.label.toLowerCase().includes(q) || (o.code || "").toLowerCase().includes(q)
    );
  };
  const select = (o) => {
    var _a, _b;
    if (!isControlled()) inner.set(o.label);
    (_a = props.onChange) == null ? void 0 : _a.call(props, o.label);
    (_b = props.onSelect) == null ? void 0 : _b.call(props, o);
    open.set(false);
    active.set(-1);
  };
  const handleKey = (e) => {
    const items = visible();
    if (e.key === "ArrowDown") {
      active.set(Math.min(items.length - 1, active() + 1));
      e.preventDefault();
    } else if (e.key === "ArrowUp") {
      active.set(Math.max(0, active() - 1));
      e.preventDefault();
    } else if (e.key === "Enter") {
      const o = items[active()];
      if (o) select(o);
    } else if (e.key === "Escape") {
      open.set(false);
      active.set(-1);
    }
  };
  const refRoot = (el) => {
    const onClick = (event) => {
      if (el.contains(event.target)) return;
      open.set(false);
      active.set(-1);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  };
  {
    const __f1 = document.createDocumentFragment();
    const __el2 = createEl("div", __f1);
    __ref(__el2, refRoot);
    effect(() => {
      const __v = props.id;
      if (__v == null) __el2.removeAttribute("id");
      else __el2.id = __v;
    });
    effect(() => {
      __el2.className = stringify(cx("ui-search", open() && "open", props.className));
    });
    effect(() => {
      const __s = props.style;
      if (typeof __s === "string") __el2.setAttribute("style", __s);
      else Object.assign(__el2.style, __s);
    });
    const __el3 = createEl("span", __el2);
    __el3.setAttribute("class", "ico ui-icon");
    const __props4 = {};
    place(__el3, __component(() => IconSearch(__props4)));
    __el2.appendChild(__el3);
    const __el5 = createEl("input", __el2);
    __el5.setAttribute("class", "ui-search-input");
    effect(() => {
      const __v = props.placeholder ?? "搜索…";
      if (__v == null) __el5.removeAttribute("placeholder");
      else __el5.placeholder = __v;
    });
    __el5.setAttribute("aria-label", "全局搜索");
    effect(() => {
      const __v = cur();
      if (__v == null) __el5.removeAttribute("value");
      else __el5.value = __v;
    });
    __el5.addEventListener("focus", () => {
      open.set(true);
    });
    __el5.addEventListener("input", (e) => {
      var _a;
      const v = e.target.value;
      if (!isControlled()) inner.set(v);
      (_a = props.onChange) == null ? void 0 : _a.call(props, v);
      open.set(true);
      active.set(-1);
    });
    __el5.addEventListener("keydown", handleKey);
    __el2.appendChild(__el5);
    when(__el2, () => open(), () => {
      const __f6 = document.createDocumentFragment();
      const __el7 = createEl("div", __f6);
      __el7.setAttribute("class", "ui-search-suggest");
      __el7.setAttribute("role", "listbox");
      each(__el7, () => visible(), (git, i) => {
        const o = git;
        const isAct = () => active() === i;
        const __f8 = document.createDocumentFragment();
        const __el9 = createEl("div", __f8);
        effect(() => {
          __el9.className = stringify(cx("opt", isAct() && "active"));
        });
        __el9.setAttribute("role", "option");
        __el9.addEventListener("mousedown", (e) => {
          e.preventDefault();
          select(o);
        });
        const __el10 = createEl("span", __el9);
        insert(__el10, () => o.label);
        __el9.appendChild(__el10);
        when(__el9, () => o.tag, () => {
          const __f11 = document.createDocumentFragment();
          const __el12 = createEl("span", __f11);
          effect(() => {
            __el12.className = stringify(cx("ui-tag", o.tag.variant && "ui-tag--" + o.tag.variant));
          });
          insert(__el12, () => o.tag.text);
          __f11.appendChild(__el12);
          return __f11;
        }, null);
        when(__el9, () => o.code, () => {
          const __f13 = document.createDocumentFragment();
          const __el14 = createEl("span", __f13);
          __el14.setAttribute("class", "code");
          insert(__el14, () => o.code);
          __f13.appendChild(__el14);
          return __f13;
        }, null);
        __f8.appendChild(__el9);
        return __f8;
      });
      __f6.appendChild(__el7);
      return __f6;
    }, () => {
      const __f15 = document.createDocumentFragment();
      insert(__f15, () => null);
      return __f15;
    });
    __f1.appendChild(__el2);
    return __f1;
  }
}
export {
  Search
};
//# sourceMappingURL=Search.js.map
