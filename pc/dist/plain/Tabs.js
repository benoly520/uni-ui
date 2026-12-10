import { signal, effect, createEl, stringify, __ref, each, insert } from "plain";
import { cx, boolAttr } from "./_shared.js";
function Tabs(props) {
  var _a;
  const itemsArr = () => props.items || [];
  const isControlled = () => props.value != null;
  const inner = signal(
    props.defaultValue ?? ((_a = itemsArr()[0]) == null ? void 0 : _a.key) ?? ""
  );
  const selected = () => isControlled() ? props.value : inner();
  const ariaLabel = () => props.ariaLabel ?? "标签页";
  const select = (key) => {
    var _a2;
    if (!isControlled()) inner.set(key);
    (_a2 = props.onChange) == null ? void 0 : _a2.call(props, key);
  };
  let scrollerEl = null;
  const updateArrows = (scroller) => {
    var _a2, _b;
    if (!scroller) return;
    const max = scroller.scrollWidth - scroller.clientWidth;
    const x = scroller.scrollLeft;
    const left = (_a2 = scroller.parentElement) == null ? void 0 : _a2.querySelector(
      ".ui-tabs-arrow--left"
    );
    const right = (_b = scroller.parentElement) == null ? void 0 : _b.querySelector(
      ".ui-tabs-arrow--right"
    );
    left == null ? void 0 : left.classList.toggle("is-visible", x > 1);
    right == null ? void 0 : right.classList.toggle("is-visible", x < max - 1);
  };
  const onScroll = (e) => {
    updateArrows(e.currentTarget || scrollerEl);
  };
  const refScroller = (el) => {
    scrollerEl = el;
    const refresh = () => updateArrows(el);
    const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(refresh) : null;
    ro == null ? void 0 : ro.observe(el);
    window.addEventListener("resize", refresh);
    requestAnimationFrame(refresh);
    return () => {
      ro == null ? void 0 : ro.disconnect();
      window.removeEventListener("resize", refresh);
      scrollerEl = null;
    };
  };
  effect(() => {
    void itemsArr();
    requestAnimationFrame(() => updateArrows(scrollerEl));
  });
  effect(() => {
    const key = selected();
    requestAnimationFrame(() => {
      const tab = document.querySelector(`#tab-${CSS.escape(key)}`);
      tab == null ? void 0 : tab.scrollIntoView({ inline: "nearest", block: "nearest", behavior: "smooth" });
    });
  });
  const onKeyDown = (e) => {
    const tabs = itemsArr();
    const i = tabs.findIndex((t) => t.key === selected());
    if (i < 0) return;
    let n = -1;
    if (e.key === "ArrowRight" || e.key === "ArrowDown") n = (i + 1) % tabs.length;
    else if (e.key === "ArrowLeft" || e.key === "ArrowUp") n = (i - 1 + tabs.length) % tabs.length;
    else if (e.key === "Home") n = 0;
    else if (e.key === "End") n = tabs.length - 1;
    else return;
    e.preventDefault();
    const k = tabs[n].key;
    select(k);
    requestAnimationFrame(() => {
      const el = document.querySelector(`#tab-${CSS.escape(k)}`);
      el == null ? void 0 : el.focus();
    });
  };
  const scrollByStep = (dir) => {
    requestAnimationFrame(() => {
      const scroller = scrollerEl;
      if (!scroller) return;
      const step = Math.max(80, scroller.clientWidth * 0.8);
      scroller.scrollBy({ left: dir * step, behavior: "smooth" });
    });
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
      __el2.className = stringify(cx("ui-tabs-wrap", props.className));
    });
    effect(() => {
      const __s = props.style;
      if (typeof __s === "string") __el2.setAttribute("style", __s);
      else Object.assign(__el2.style, __s);
    });
    const __el3 = createEl("button", __el2);
    __el3.setAttribute("class", "ui-tabs-arrow ui-tabs-arrow--left");
    __el3.setAttribute("aria-label", "向左滚动标签");
    __el3.setAttribute("type", "button");
    __el3.addEventListener("click", () => scrollByStep(-1));
    __el2.appendChild(__el3);
    const __el4 = createEl("div", __el2);
    __el4.setAttribute("class", "ui-tabs-scroll");
    __ref(__el4, refScroller);
    __el4.addEventListener("scroll", onScroll);
    const __el5 = createEl("div", __el4);
    __el5.setAttribute("class", "ui-tabs");
    __el5.setAttribute("role", "tablist");
    effect(() => {
      const __v = ariaLabel();
      if (__v === false || __v == null) __el5.removeAttribute("aria-label");
      else __el5.setAttribute("aria-label", stringify(__v));
    });
    __el5.addEventListener("keydown", onKeyDown);
    each(__el5, () => itemsArr(), (it) => {
      const active = () => it.key === selected();
      const __f6 = document.createDocumentFragment();
      const __el7 = createEl("button", __f6);
      __el7.setAttribute("role", "tab");
      effect(() => {
        const __v = `tab-${it.key}`;
        if (__v == null) __el7.removeAttribute("id");
        else __el7.id = __v;
      });
      effect(() => {
        const __v = active() ? "true" : "false";
        if (__v === false || __v == null) __el7.removeAttribute("aria-selected");
        else __el7.setAttribute("aria-selected", stringify(__v));
      });
      effect(() => {
        const __v = `panel-${it.key}`;
        if (__v === false || __v == null) __el7.removeAttribute("aria-controls");
        else __el7.setAttribute("aria-controls", stringify(__v));
      });
      effect(() => {
        const __v = active() ? 0 : -1;
        if (__v == null) __el7.removeAttribute("tabindex");
        else __el7.tabIndex = __v;
      });
      __el7.addEventListener("click", () => select(it.key));
      insert(__el7, () => it.label);
      __f6.appendChild(__el7);
      return __f6;
    });
    __el4.appendChild(__el5);
    __el2.appendChild(__el4);
    const __el8 = createEl("button", __el2);
    __el8.setAttribute("class", "ui-tabs-arrow ui-tabs-arrow--right");
    __el8.setAttribute("aria-label", "向右滚动标签");
    __el8.setAttribute("type", "button");
    __el8.addEventListener("click", () => scrollByStep(1));
    __el2.appendChild(__el8);
    __f1.appendChild(__el2);
    each(__f1, () => itemsArr(), (it) => {
      const active = () => it.key === selected();
      const __f9 = document.createDocumentFragment();
      const __el10 = createEl("div", __f9);
      __el10.setAttribute("class", "ui-tabpanel");
      effect(() => {
        const __v = `panel-${it.key}`;
        if (__v == null) __el10.removeAttribute("id");
        else __el10.id = __v;
      });
      __el10.setAttribute("role", "tabpanel");
      effect(() => {
        const __v = `tab-${it.key}`;
        if (__v === false || __v == null) __el10.removeAttribute("aria-labelledby");
        else __el10.setAttribute("aria-labelledby", stringify(__v));
      });
      effect(() => {
        const __v = boolAttr(!active());
        if (__v === false || __v == null) __el10.removeAttribute("hidden");
        else __el10.setAttribute("hidden", stringify(__v));
      });
      insert(__el10, () => it.content);
      __f9.appendChild(__el10);
      return __f9;
    });
    return __f1;
  }
}
export {
  Tabs
};
//# sourceMappingURL=Tabs.js.map
