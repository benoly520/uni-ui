import { createEl, effect, stringify, when, insert } from "plain";
import { cx, mergeStyle } from "./_shared.js";
const SIZE_PX = { xs: 24, sm: 28, md: 32, lg: 40 };
function Avatar(props) {
  const tone = () => props.tone ?? "brand";
  const sizePx = () => {
    const sz = props.size ?? "md";
    return typeof sz === "number" ? sz : SIZE_PX[sz] ?? 32;
  };
  {
    const __f1 = document.createDocumentFragment();
    const __el2 = createEl("span", __f1);
    effect(() => {
      const __v = props.id;
      if (__v == null) __el2.removeAttribute("id");
      else __el2.id = __v;
    });
    effect(() => {
      __el2.className = stringify(cx("ui-avatar", props.className));
    });
    effect(() => {
      const __v = props["aria-label"];
      if (__v === false || __v == null) __el2.removeAttribute("aria-label");
      else __el2.setAttribute("aria-label", stringify(__v));
    });
    effect(() => {
      const __s = mergeStyle(
        {
          width: sizePx() + "px",
          height: sizePx() + "px",
          fontSize: Math.round(sizePx() * 0.4) + "px",
          background: "var(--ui-color-" + tone() + ")"
        },
        props.style
      );
      if (typeof __s === "string") __el2.setAttribute("style", __s);
      else Object.assign(__el2.style, __s);
    });
    when(__el2, () => props.src, () => {
      const __f3 = document.createDocumentFragment();
      const __el4 = createEl("img", __f3);
      __el4.setAttribute("class", "ui-avatar-img");
      effect(() => {
        const __v = props.src;
        if (__v == null) __el4.removeAttribute("src");
        else __el4.src = __v;
      });
      effect(() => {
        const __v = props.alt ?? "";
        if (__v == null) __el4.removeAttribute("alt");
        else __el4.alt = __v;
      });
      effect(() => {
        const __s = {
          width: "100%",
          height: "100%",
          borderRadius: "50%",
          objectFit: "cover"
        };
        if (typeof __s === "string") __el4.setAttribute("style", __s);
        else Object.assign(__el4.style, __s);
      });
      __f3.appendChild(__el4);
      return __f3;
    }, () => {
      const __f5 = document.createDocumentFragment();
      when(__f5, () => props.icon != null, () => {
        const __f6 = document.createDocumentFragment();
        const __el7 = createEl("span", __f6);
        __el7.setAttribute("class", "ui-icon");
        insert(__el7, () => props.icon);
        __f6.appendChild(__el7);
        return __f6;
      }, null);
      when(__f5, () => props.text != null, () => {
        const __f8 = document.createDocumentFragment();
        insert(__f8, () => document.createTextNode(String(props.text)));
        return __f8;
      }, null);
      return __f5;
    });
    __f1.appendChild(__el2);
    return __f1;
  }
}
export {
  Avatar
};
//# sourceMappingURL=Avatar.js.map
