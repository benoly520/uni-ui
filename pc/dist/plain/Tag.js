import { createEl, effect, stringify, when, insert } from "plain";
import { cx } from "./_shared.js";
const CLOSE_STYLE = {
  border: "none",
  background: "transparent",
  color: "currentColor",
  cursor: "pointer",
  display: "inline-flex",
  alignItems: "center",
  padding: "0",
  marginLeft: "2px",
  fontSize: "inherit",
  lineHeight: "1"
};
function tagStyle(color, style) {
  if (color) return { color, borderColor: color, ...style || {} };
  return style;
}
function Tag(props) {
  const type = () => props.type ?? "default";
  const closable = () => props.closable ?? false;
  {
    const __f1 = document.createDocumentFragment();
    const __el2 = createEl("span", __f1);
    effect(() => {
      const __v = props.id;
      if (__v == null) __el2.removeAttribute("id");
      else __el2.id = __v;
    });
    effect(() => {
      __el2.className = stringify(cx(
        "ui-tag",
        type() !== "default" && "ui-tag--" + type(),
        closable() && "ui-tag--closable",
        props.className
      ));
    });
    effect(() => {
      const __s = tagStyle(props.color, props.style);
      if (typeof __s === "string") __el2.setAttribute("style", __s);
      else Object.assign(__el2.style, __s);
    });
    when(__el2, () => props.icon != null, () => {
      const __f3 = document.createDocumentFragment();
      const __el4 = createEl("span", __f3);
      __el4.setAttribute("class", "ui-icon");
      insert(__el4, () => props.icon);
      __f3.appendChild(__el4);
      return __f3;
    }, null);
    insert(__el2, () => {
      var _a;
      return (_a = props.children) == null ? void 0 : _a.call(props);
    });
    when(__el2, () => closable(), () => {
      const __f5 = document.createDocumentFragment();
      const __el6 = createEl("button", __f5);
      __el6.setAttribute("type", "button");
      __el6.setAttribute("class", "ui-tag-close");
      __el6.setAttribute("aria-label", "关闭");
      effect(() => {
        const __s = CLOSE_STYLE;
        if (typeof __s === "string") __el6.setAttribute("style", __s);
        else Object.assign(__el6.style, __s);
      });
      __el6.addEventListener("click", () => {
        var _a;
        return (_a = props.onClose) == null ? void 0 : _a.call(props);
      });
      const __el7 = createEl("span", __el6);
      __el7.setAttribute("aria-hidden", "true");
      __el7.appendChild(document.createTextNode("×"));
      __el6.appendChild(__el7);
      __f5.appendChild(__el6);
      return __f5;
    }, null);
    __f1.appendChild(__el2);
    return __f1;
  }
}
export {
  Tag
};
//# sourceMappingURL=Tag.js.map
