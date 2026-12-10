import { signal, effect, onCleanup, createEl, stringify, each, when } from "plain";
import { cx, boolAttr } from "./_shared.js";
import { carouselReducedMotion, carouselInterval, carouselKey, carouselIndex } from "../utils/carousel.js";
function Carousel(props) {
  const inner = signal(props.defaultIndex ?? 0);
  const hover = signal(false);
  const focus = signal(false);
  const current = () => carouselIndex(props.index ?? inner(), props.items.length);
  function select(index) {
    var _a;
    const next = carouselIndex(index, props.items.length, props.loop ?? true);
    if (!props.items.length || next === current()) return;
    if (props.index === void 0) inner.set(next);
    (_a = props.onChange) == null ? void 0 : _a.call(props, next);
  }
  let timer;
  function stop() {
    if (timer !== void 0) clearInterval(timer);
    timer = void 0;
  }
  function blur(event) {
    if (!event.currentTarget.contains(event.relatedTarget)) {
      focus.set(false);
    }
  }
  function focusIn() {
    focus.set(true);
  }
  effect(() => {
    stop();
    const index = current();
    if (!props.autoplay || hover() || focus() || carouselReducedMotion() || props.items.length < 2 || props.loop === false && index === props.items.length - 1) return;
    timer = setInterval(() => select(index + 1), carouselInterval(props.interval));
  });
  onCleanup(stop);
  {
    const __f1 = document.createDocumentFragment();
    const __el2 = createEl("div", __f1);
    effect(() => {
      __el2.className = stringify(cx("ui-carousel", props.className));
    });
    effect(() => {
      const __v = props.id;
      if (__v == null) __el2.removeAttribute("id");
      else __el2.id = __v;
    });
    effect(() => {
      const __s = props.style;
      if (typeof __s === "string") __el2.setAttribute("style", __s);
      else Object.assign(__el2.style, __s);
    });
    __el2.setAttribute("role", "region");
    __el2.setAttribute("aria-roledescription", "轮播图");
    effect(() => {
      const __v = props.ariaLabel ?? "图片轮播";
      if (__v === false || __v == null) __el2.removeAttribute("aria-label");
      else __el2.setAttribute("aria-label", stringify(__v));
    });
    effect(() => {
      const __v = 0;
      __el2.tabIndex = __v;
    });
    __el2.addEventListener("mouseenter", () => hover.set(true));
    __el2.addEventListener("mouseleave", () => hover.set(false));
    __el2.addEventListener("focus", focusIn);
    __el2.addEventListener("blur", blur);
    __el2.addEventListener("keydown", (event) => {
      const next = carouselKey(event, current(), props.items.length);
      if (next !== void 0) {
        event.preventDefault();
        select(next);
      }
    });
    const __el3 = createEl("div", __el2);
    __el3.setAttribute("class", "ui-carousel-viewport");
    effect(() => {
      const __v = props.autoplay && !hover() && !focus() ? "off" : "polite";
      if (__v === false || __v == null) __el3.removeAttribute("aria-live");
      else __el3.setAttribute("aria-live", stringify(__v));
    });
    each(__el3, () => props.items, (item, i) => {
      const __f4 = document.createDocumentFragment();
      const __el5 = createEl("div", __f4);
      __el5.setAttribute("class", "ui-carousel-slide");
      effect(() => {
        const __v = boolAttr(i !== current());
        if (__v === false || __v == null) __el5.removeAttribute("hidden");
        else __el5.setAttribute("hidden", stringify(__v));
      });
      __el5.setAttribute("role", "group");
      __el5.setAttribute("aria-roledescription", "幻灯片");
      effect(() => {
        const __v = `${i + 1} / ${props.items.length}`;
        if (__v === false || __v == null) __el5.removeAttribute("aria-label");
        else __el5.setAttribute("aria-label", stringify(__v));
      });
      const __el6 = createEl("img", __el5);
      __el6.setAttribute("class", "ui-carousel-image");
      effect(() => {
        const __v = item.src;
        if (__v == null) __el6.removeAttribute("src");
        else __el6.src = __v;
      });
      effect(() => {
        const __v = item.alt ?? "";
        if (__v == null) __el6.removeAttribute("alt");
        else __el6.alt = __v;
      });
      effect(() => {
        const __v = item.title;
        if (__v == null) __el6.removeAttribute("title");
        else __el6.title = __v;
      });
      __el5.appendChild(__el6);
      __f4.appendChild(__el5);
      return __f4;
    });
    when(__el3, () => !props.items.length, () => {
      const __f7 = document.createDocumentFragment();
      const __el8 = createEl("div", __f7);
      __el8.setAttribute("class", "ui-carousel-empty");
      __el8.appendChild(document.createTextNode("暂无图片"));
      __f7.appendChild(__el8);
      return __f7;
    }, null);
    __el2.appendChild(__el3);
    const __el9 = createEl("button", __el2);
    __el9.setAttribute("type", "button");
    __el9.setAttribute("class", "ui-carousel-prev");
    __el9.setAttribute("aria-label", "上一张");
    effect(() => {
      __el9.disabled = props.items.length < 2 || props.loop === false && current() === 0;
    });
    __el9.addEventListener("click", () => select(current() - 1));
    __el9.addEventListener("focus", focusIn);
    __el9.addEventListener("blur", blur);
    __el9.appendChild(document.createTextNode("‹"));
    __el2.appendChild(__el9);
    const __el10 = createEl("button", __el2);
    __el10.setAttribute("type", "button");
    __el10.setAttribute("class", "ui-carousel-next");
    __el10.setAttribute("aria-label", "下一张");
    effect(() => {
      __el10.disabled = props.items.length < 2 || props.loop === false && current() === props.items.length - 1;
    });
    __el10.addEventListener("click", () => select(current() + 1));
    __el10.addEventListener("focus", focusIn);
    __el10.addEventListener("blur", blur);
    __el10.appendChild(document.createTextNode("›"));
    __el2.appendChild(__el10);
    const __el11 = createEl("div", __el2);
    __el11.setAttribute("class", "ui-carousel-dots");
    __el11.setAttribute("role", "group");
    __el11.setAttribute("aria-label", "选择图片");
    each(__el11, () => props.items, (_, i) => {
      const __f12 = document.createDocumentFragment();
      const __el13 = createEl("button", __f12);
      __el13.setAttribute("type", "button");
      __el13.setAttribute("class", "ui-carousel-dot");
      effect(() => {
        const __v = `第 ${i + 1} 张`;
        if (__v === false || __v == null) __el13.removeAttribute("aria-label");
        else __el13.setAttribute("aria-label", stringify(__v));
      });
      effect(() => {
        const __v = i === current() ? "true" : "false";
        if (__v === false || __v == null) __el13.removeAttribute("aria-current");
        else __el13.setAttribute("aria-current", stringify(__v));
      });
      __el13.addEventListener("click", () => select(i));
      __el13.addEventListener("focus", focusIn);
      __el13.addEventListener("blur", blur);
      __f12.appendChild(__el13);
      return __f12;
    });
    __el2.appendChild(__el11);
    __f1.appendChild(__el2);
    return __f1;
  }
}
export {
  Carousel
};
//# sourceMappingURL=Carousel.js.map
