import { createEl, effect, stringify, each, when, insert } from "plain";
import { cx } from "./_shared.js";
function Breadcrumb(props) {
  const separator = () => props.separator ?? "/";
  const ariaLabel = () => props["aria-label"] ?? "路径导航";
  const itemsArr = () => props.items || [];
  {
    const __f1 = document.createDocumentFragment();
    const __el2 = createEl("nav", __f1);
    effect(() => {
      const __v = props.id;
      if (__v == null) __el2.removeAttribute("id");
      else __el2.id = __v;
    });
    effect(() => {
      __el2.className = stringify(cx("ui-breadcrumb", props.className));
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
    each(__el2, () => itemsArr(), (git, i) => {
      const it = git;
      const last = i === itemsArr().length - 1;
      const __f3 = document.createDocumentFragment();
      when(__f3, () => last, () => {
        const __f4 = document.createDocumentFragment();
        const __el5 = createEl("span", __f4);
        __el5.setAttribute("class", "current");
        __el5.setAttribute("aria-current", "page");
        insert(__el5, () => it.label);
        __f4.appendChild(__el5);
        return __f4;
      }, () => {
        const __f6 = document.createDocumentFragment();
        when(__f6, () => it.href, () => {
          const __f7 = document.createDocumentFragment();
          const __el8 = createEl("a", __f7);
          effect(() => {
            const __v = it.href;
            if (__v == null) __el8.removeAttribute("href");
            else __el8.href = __v;
          });
          insert(__el8, () => it.label);
          __f7.appendChild(__el8);
          return __f7;
        }, () => {
          const __f9 = document.createDocumentFragment();
          const __el10 = createEl("span", __f9);
          insert(__el10, () => it.label);
          __f9.appendChild(__el10);
          return __f9;
        });
        const __el11 = createEl("span", __f6);
        __el11.setAttribute("class", "sep");
        insert(__el11, () => separator());
        __f6.appendChild(__el11);
        return __f6;
      });
      return __f3;
    });
    __f1.appendChild(__el2);
    return __f1;
  }
}
export {
  Breadcrumb
};
//# sourceMappingURL=Breadcrumb.js.map
