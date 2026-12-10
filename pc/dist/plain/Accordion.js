import { signal, createEl, effect, __ref, stringify, each, insert, when, place, __component } from "plain";
import { cx } from "./_shared.js";
import { IconCaret } from "./icons.js";
let accSeq = 0;
function Accordion(props) {
  const itemsArr = () => props.items || [];
  const isControlled = () => props.activeKeys != null;
  const uid = "acc-" + ++accSeq;
  const inner = signal(
    props.defaultActiveKeys != null ? [...props.defaultActiveKeys] : []
  );
  const openSet = () => new Set(isControlled() ? props.activeKeys || [] : inner());
  const toggle = (key) => {
    var _a;
    const set = new Set(openSet());
    if (set.has(key)) set.delete(key);
    else set.add(key);
    if (!isControlled()) inner.set([...set]);
    (_a = props.onChange) == null ? void 0 : _a.call(props, [...set]);
  };
  let accEl = null;
  const refRoot = (el) => {
    accEl = el;
  };
  {
    const __f1 = document.createDocumentFragment();
    const __el2 = createEl("div", __f1);
    effect(() => {
      const __v = props.id || uid;
      if (__v == null) __el2.removeAttribute("id");
      else __el2.id = __v;
    });
    __ref(__el2, refRoot);
    effect(() => {
      __el2.className = stringify(cx("ui-accordion", props.className));
    });
    effect(() => {
      const __s = props.style;
      if (typeof __s === "string") __el2.setAttribute("style", __s);
      else Object.assign(__el2.style, __s);
    });
    each(__el2, () => itemsArr(), (item) => {
      const isOpen = () => openSet().has(item.key);
      effect(() => {
        const open = isOpen();
        requestAnimationFrame(() => {
          const panel = accEl == null ? void 0 : accEl.querySelector(
            '[data-key="' + item.key + '"] .ui-accordion-panel'
          );
          if (panel) panel.style.maxHeight = open ? panel.scrollHeight + "px" : "0px";
        });
      });
      const __f3 = document.createDocumentFragment();
      const __el4 = createEl("div", __f3);
      effect(() => {
        __el4.className = stringify(cx("ui-accordion-item", isOpen() && "is-open"));
      });
      effect(() => {
        const __v = item.key;
        if (__v === false || __v == null) __el4.removeAttribute("data-key");
        else __el4.setAttribute("data-key", stringify(__v));
      });
      const __el5 = createEl("button", __el4);
      __el5.setAttribute("type", "button");
      __el5.setAttribute("class", "ui-accordion-header");
      effect(() => {
        const __v = isOpen();
        if (__v === false || __v == null) __el5.removeAttribute("aria-expanded");
        else __el5.setAttribute("aria-expanded", stringify(__v));
      });
      __el5.addEventListener("click", () => toggle(item.key));
      const __el6 = createEl("span", __el5);
      insert(__el6, () => item.title);
      __el5.appendChild(__el6);
      when(__el5, () => item.badge != null, () => {
        const __f7 = document.createDocumentFragment();
        const __el8 = createEl("span", __f7);
        __el8.setAttribute("class", "ui-accordion-badge");
        insert(__el8, () => item.badge);
        __f7.appendChild(__el8);
        return __f7;
      }, null);
      const __el9 = createEl("span", __el5);
      __el9.setAttribute("class", "ui-accordion-caret ui-icon");
      const __props10 = { get strokeWidth() {
        return 2.4;
      } };
      place(__el9, __component(() => IconCaret(__props10)));
      __el5.appendChild(__el9);
      __el4.appendChild(__el5);
      const __el11 = createEl("div", __el4);
      __el11.setAttribute("class", "ui-accordion-panel");
      const __el12 = createEl("div", __el11);
      __el12.setAttribute("class", "ui-accordion-panel-inner");
      insert(__el12, () => item.content);
      __el11.appendChild(__el12);
      __el4.appendChild(__el11);
      __f3.appendChild(__el4);
      return __f3;
    });
    __f1.appendChild(__el2);
    return __f1;
  }
}
export {
  Accordion
};
//# sourceMappingURL=Accordion.js.map
