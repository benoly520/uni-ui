import { signal, effect, onCleanup, createEl, stringify, each, when, place, __component, insert, __ref, mount } from "plain";
import { c as cx$1 } from "./cx-pO2J0QXL.js";
import { c as carouselReducedMotion, a as carouselInterval, b as carouselKey, d as carouselIndex } from "./carousel-hS0bryc3.js";
const cx = cx$1;
function boolAttr(b) {
  return b ? "" : void 0;
}
function mergeStyle(base, extra) {
  if (!extra || typeof extra === "string") return base;
  return { ...base, ...extra };
}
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
  let timer2;
  function stop() {
    if (timer2 !== void 0) clearInterval(timer2);
    timer2 = void 0;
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
    timer2 = setInterval(() => select(index + 1), carouselInterval(props.interval));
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
function Svg(props) {
  {
    const __f1 = document.createDocumentFragment();
    const __el2 = createEl("svg", __f1);
    __el2.setAttribute("viewBox", "0 0 24 24");
    __el2.setAttribute("fill", "none");
    __el2.setAttribute("stroke", "currentColor");
    effect(() => {
      const __v = props.strokeWidth ?? 2;
      if (__v === false || __v == null) __el2.removeAttribute("stroke-width");
      else __el2.setAttribute("stroke-width", stringify(__v));
    });
    __el2.setAttribute("stroke-linecap", "round");
    __el2.setAttribute("stroke-linejoin", "round");
    insert(__el2, () => {
      var _a;
      return (_a = props.children) == null ? void 0 : _a.call(props);
    });
    __f1.appendChild(__el2);
    return __f1;
  }
}
function IconCaret(props) {
  {
    const __f3 = document.createDocumentFragment();
    const __props4 = { get strokeWidth() {
      return props.strokeWidth;
    }, children: () => {
      const __cf = document.createDocumentFragment();
      const __el5 = createEl("path", __cf);
      __el5.setAttribute("d", "M6 9l6 6 6-6");
      __cf.appendChild(__el5);
      return __cf;
    } };
    place(__f3, __component(() => Svg(__props4)));
    return __f3;
  }
}
function IconCheck(props) {
  {
    const __f6 = document.createDocumentFragment();
    const __props7 = { get strokeWidth() {
      return props.strokeWidth;
    }, children: () => {
      const __cf = document.createDocumentFragment();
      const __el8 = createEl("path", __cf);
      __el8.setAttribute("d", "M20 6L9 17l-5-5");
      __cf.appendChild(__el8);
      return __cf;
    } };
    place(__f6, __component(() => Svg(__props7)));
    return __f6;
  }
}
function IconChevronLeft(props) {
  {
    const __f9 = document.createDocumentFragment();
    const __props10 = { get strokeWidth() {
      return props.strokeWidth;
    }, children: () => {
      const __cf = document.createDocumentFragment();
      const __el11 = createEl("path", __cf);
      __el11.setAttribute("d", "M15 18l-6-6 6-6");
      __cf.appendChild(__el11);
      return __cf;
    } };
    place(__f9, __component(() => Svg(__props10)));
    return __f9;
  }
}
function IconChevronRight(props) {
  {
    const __f12 = document.createDocumentFragment();
    const __props13 = { get strokeWidth() {
      return props.strokeWidth;
    }, children: () => {
      const __cf = document.createDocumentFragment();
      const __el14 = createEl("path", __cf);
      __el14.setAttribute("d", "M9 18l6-6-6-6");
      __cf.appendChild(__el14);
      return __cf;
    } };
    place(__f12, __component(() => Svg(__props13)));
    return __f12;
  }
}
function IconSearch(props) {
  {
    const __f15 = document.createDocumentFragment();
    const __props16 = { get strokeWidth() {
      return props.strokeWidth;
    }, children: () => {
      const __cf = document.createDocumentFragment();
      const __el17 = createEl("circle", __cf);
      __el17.setAttribute("cx", "11");
      __el17.setAttribute("cy", "11");
      __el17.setAttribute("r", "7");
      __cf.appendChild(__el17);
      const __el18 = createEl("path", __cf);
      __el18.setAttribute("d", "M21 21l-4.3-4.3");
      __cf.appendChild(__el18);
      return __cf;
    } };
    place(__f15, __component(() => Svg(__props16)));
    return __f15;
  }
}
function IconCalendar(props) {
  {
    const __f19 = document.createDocumentFragment();
    const __props20 = { get strokeWidth() {
      return props.strokeWidth;
    }, children: () => {
      const __cf = document.createDocumentFragment();
      const __el21 = createEl("rect", __cf);
      __el21.setAttribute("x", "3");
      __el21.setAttribute("y", "4");
      __el21.setAttribute("width", "18");
      __el21.setAttribute("height", "17");
      __el21.setAttribute("rx", "2");
      __cf.appendChild(__el21);
      const __el22 = createEl("path", __cf);
      __el22.setAttribute("d", "M3 9h18M8 2v4M16 2v4");
      __cf.appendChild(__el22);
      return __cf;
    } };
    place(__f19, __component(() => Svg(__props20)));
    return __f19;
  }
}
function IconTable(props) {
  {
    const __f23 = document.createDocumentFragment();
    const __props24 = { get strokeWidth() {
      return props.strokeWidth;
    }, children: () => {
      const __cf = document.createDocumentFragment();
      const __el25 = createEl("path", __cf);
      __el25.setAttribute("d", "M12 3v18");
      __cf.appendChild(__el25);
      const __el26 = createEl("rect", __cf);
      __el26.setAttribute("width", "18");
      __el26.setAttribute("height", "18");
      __el26.setAttribute("x", "3");
      __el26.setAttribute("y", "3");
      __el26.setAttribute("rx", "2");
      __cf.appendChild(__el26);
      const __el27 = createEl("path", __cf);
      __el27.setAttribute("d", "M3 9h18");
      __cf.appendChild(__el27);
      const __el28 = createEl("path", __cf);
      __el28.setAttribute("d", "M3 15h18");
      __cf.appendChild(__el28);
      return __cf;
    } };
    place(__f23, __component(() => Svg(__props24)));
    return __f23;
  }
}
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
function Badge(props) {
  const tone = () => props.tone ?? "brand";
  const dot = () => props.dot ?? false;
  const maxVal = () => props.max ?? 99;
  const showZero = () => props.showZero ?? false;
  const countVal = () => props.count;
  const hidden = () => {
    const c = countVal();
    return c != null && c === 0 && !showZero();
  };
  const content = () => {
    var _a;
    const c = countVal();
    return c != null ? c > maxVal() ? maxVal() + "+" : "" + c : (_a = props.children) == null ? void 0 : _a.call(props);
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
      __el2.className = stringify(cx("ui-badge", props.className));
    });
    effect(() => {
      const __s = mergeStyle(
        {
          background: "var(--ui-color-" + tone() + "-soft, var(--ui-color-brand-soft))",
          color: "var(--ui-color-" + tone() + ", var(--ui-color-brand))",
          display: hidden() ? "none" : ""
        },
        props.style
      );
      if (typeof __s === "string") __el2.setAttribute("style", __s);
      else Object.assign(__el2.style, __s);
    });
    when(__el2, () => dot(), () => {
      const __f3 = document.createDocumentFragment();
      const __el4 = createEl("span", __f3);
      __el4.setAttribute("class", "ui-badge-dot");
      effect(() => {
        const __s = {
          width: "8px",
          height: "8px",
          borderRadius: "50%",
          background: "currentColor",
          flex: "none"
        };
        if (typeof __s === "string") __el4.setAttribute("style", __s);
        else Object.assign(__el4.style, __s);
      });
      __f3.appendChild(__el4);
      return __f3;
    }, null);
    insert(__el2, () => content());
    __f1.appendChild(__el2);
    return __f1;
  }
}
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
const VARIANT_INTENT = {
  primary: "brand",
  default: "neutral",
  ghost: "neutral",
  outline: "neutral",
  danger: "danger"
};
const VARIANT_APPEARANCE = {
  primary: "solid",
  default: "solid",
  ghost: "ghost",
  outline: "outline",
  danger: "solid"
};
function defaultAppearance(intent) {
  return intent === "danger" ? "outline" : "solid";
}
function Button(props) {
  const variant = () => props.variant ?? "default";
  const legacy = () => props.intent === void 0 && props.appearance === void 0;
  const resolvedIntent = () => props.intent ?? VARIANT_INTENT[variant()];
  const resolvedAppearance = () => {
    if (props.appearance !== void 0) return props.appearance;
    if (props.intent !== void 0) return defaultAppearance(resolvedIntent());
    return VARIANT_APPEARANCE[variant()];
  };
  const size = () => props.size ?? "md";
  const pill = () => props.pill ?? false;
  const loading = () => props.loading ?? false;
  const type = () => props.type ?? "button";
  const isDisabled = () => (props.disabled ?? false) || loading();
  {
    const __f1 = document.createDocumentFragment();
    const __el2 = createEl("button", __f1);
    effect(() => {
      const __v = props.id;
      if (__v == null) __el2.removeAttribute("id");
      else __el2.id = __v;
    });
    effect(() => {
      __el2.className = stringify(cx(
        "ui-btn",
        legacy() ? "ui-btn--" + variant() : "ui-btn--intent-" + resolvedIntent(),
        !legacy() && "ui-btn--appearance-" + resolvedAppearance(),
        size() !== "md" && "ui-size-" + size(),
        pill() && "ui-btn--pill",
        loading() && "ui-btn--loading",
        props.className
      ));
    });
    effect(() => {
      const __v = type();
      if (__v == null) __el2.removeAttribute("type");
      else __el2.type = __v;
    });
    effect(() => {
      __el2.disabled = isDisabled();
    });
    effect(() => {
      const __v = loading() || void 0;
      if (__v === false || __v == null) __el2.removeAttribute("aria-busy");
      else __el2.setAttribute("aria-busy", stringify(__v));
    });
    effect(() => {
      const __s = props.style;
      if (typeof __s === "string") __el2.setAttribute("style", __s);
      else Object.assign(__el2.style, __s);
    });
    __el2.addEventListener("click", (e) => {
      var _a;
      if (!isDisabled()) (_a = props.onClick) == null ? void 0 : _a.call(props, e);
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
    __f1.appendChild(__el2);
    return __f1;
  }
}
function ContextMenu(props) {
  const items = () => props.items || [];
  const isControlled = () => props.open != null;
  const inner = signal(!!(props.defaultOpen ?? false));
  const shown = () => isControlled() ? !!props.open : inner();
  const pos = signal({ x: 0, y: 0 });
  const ariaLabel = () => props["aria-label"] ?? "操作菜单";
  const setOpen = (v) => {
    var _a;
    if (!isControlled()) inner.set(v);
    (_a = props.onOpenChange) == null ? void 0 : _a.call(props, v);
  };
  const close = () => setOpen(false);
  const getTarget = () => {
    const t = props.target;
    if (!t) return null;
    if (t.current) return t.current;
    if (typeof t === "function") return t();
    return t;
  };
  let rootEl = null;
  const fixEdge = () => {
    requestAnimationFrame(() => {
      const menu = rootEl;
      if (!menu) return;
      const r = menu.getBoundingClientRect();
      const p = pos();
      let x = p.x;
      let y = p.y;
      if (x + r.width > window.innerWidth) x = window.innerWidth - r.width - 8;
      if (y + r.height > window.innerHeight) y = window.innerHeight - r.height - 8;
      if (x !== p.x || y !== p.y) pos.set({ x, y });
    });
  };
  effect(() => {
    if (shown()) fixEdge();
  });
  const onDoc = (e) => {
    if (!shown()) return;
    if (rootEl && rootEl.contains(e.target)) return;
    close();
  };
  const onKey = (e) => {
    if (e.key === "Escape" && shown()) close();
  };
  const refCb = (el) => {
    rootEl = el;
    document.addEventListener("mousedown", onDoc);
    document.addEventListener("keydown", onKey);
    const t = getTarget();
    if (t && t.addEventListener) {
      const onCtx = (e) => {
        e.preventDefault();
        pos.set({ x: e.clientX, y: e.clientY });
        setOpen(true);
      };
      t.addEventListener("contextmenu", onCtx);
      return () => {
        t.removeEventListener("contextmenu", onCtx);
        document.removeEventListener("mousedown", onDoc);
        document.removeEventListener("keydown", onKey);
        rootEl = null;
      };
    }
    return () => {
      document.removeEventListener("mousedown", onDoc);
      document.removeEventListener("keydown", onKey);
      rootEl = null;
    };
  };
  {
    const __f1 = document.createDocumentFragment();
    const __el2 = createEl("div", __f1);
    effect(() => {
      const __v = props.id;
      if (__v == null) __el2.removeAttribute("id");
      else __el2.id = __v;
    });
    __ref(__el2, refCb);
    effect(() => {
      __el2.className = stringify(cx("ui-contextmenu", shown() && "is-open", props.className));
    });
    __el2.setAttribute("role", "menu");
    effect(() => {
      const __v = ariaLabel();
      if (__v === false || __v == null) __el2.removeAttribute("aria-label");
      else __el2.setAttribute("aria-label", stringify(__v));
    });
    effect(() => {
      const __s = mergeStyle(
        { left: pos().x + "px", top: pos().y + "px" },
        props.style
      );
      if (typeof __s === "string") __el2.setAttribute("style", __s);
      else Object.assign(__el2.style, __s);
    });
    each(__el2, () => items(), (it) => {
      const __f3 = document.createDocumentFragment();
      when(__f3, () => it.separator, () => {
        const __f4 = document.createDocumentFragment();
        const __el5 = createEl("div", __f4);
        __el5.setAttribute("class", "ui-contextmenu-sep");
        __f4.appendChild(__el5);
        return __f4;
      }, () => {
        const __f6 = document.createDocumentFragment();
        const __el7 = createEl("div", __f6);
        effect(() => {
          __el7.className = stringify(cx("ui-contextmenu-item", it.danger && "is-danger"));
        });
        __el7.setAttribute("role", "menuitem");
        effect(() => {
          const __v = it.key;
          if (__v === false || __v == null) __el7.removeAttribute("data-key");
          else __el7.setAttribute("data-key", stringify(__v));
        });
        __el7.addEventListener("click", () => {
          var _a;
          (_a = props.onSelect) == null ? void 0 : _a.call(props, it.key);
          close();
        });
        const __el8 = createEl("span", __el7);
        insert(__el8, () => it.label);
        __el7.appendChild(__el8);
        when(__el7, () => it.shortcut != null, () => {
          const __f9 = document.createDocumentFragment();
          const __el10 = createEl("span", __f9);
          __el10.setAttribute("class", "ui-contextmenu-shortcut");
          insert(__el10, () => it.shortcut);
          __f9.appendChild(__el10);
          return __f9;
        }, null);
        __f6.appendChild(__el7);
        return __f6;
      });
      return __f3;
    });
    __f1.appendChild(__el2);
    return __f1;
  }
}
function sortRows(rows, key, dir, numeric) {
  const sign = dir === "asc" ? 1 : -1;
  return rows.map((r, i) => ({ r, i })).sort((a, b) => {
    const va = a.r[key];
    const vb = b.r[key];
    if (numeric) {
      const na = parseFloat(String(va).replace(/[+,%\s]/g, ""));
      const nb = parseFloat(String(vb).replace(/[+,%\s]/g, ""));
      if (na < nb) return -1 * sign;
      if (na > nb) return 1 * sign;
    } else {
      const sa = String(va);
      const sb = String(vb);
      if (sa < sb) return -1 * sign;
      if (sa > sb) return 1 * sign;
    }
    return a.i - b.i;
  }).map((x) => x.r);
}
function DataTable(props) {
  const compact = () => props.compact ?? false;
  const selectable = () => props.selectable ?? false;
  const rowKey = () => props.rowKey ?? "id";
  const isSortControlled = () => props.sortKey != null;
  const sortInner = signal({
    key: props.defaultSortKey,
    dir: props.defaultSortDir || "asc"
  });
  const curSort = () => isSortControlled() ? { key: props.sortKey, dir: props.sortDir || "asc" } : sortInner();
  const isSelControlled = () => props.selectedKeys != null;
  const selInner = signal([]);
  const selected = () => isSelControlled() ? props.selectedKeys : selInner();
  const selectedSet = () => new Set(selected());
  const dataRows = () => props.data;
  const columnsArr = () => props.columns;
  const displayed = () => {
    const s = curSort();
    if (!s.key) return dataRows();
    const col = columnsArr().find((c) => c.key === s.key);
    return sortRows(dataRows(), s.key, s.dir, !!(col == null ? void 0 : col.numeric));
  };
  const handleSort = (col) => {
    var _a;
    if (!col.sortable) return;
    const cur = curSort();
    const isSorted = cur.key === col.key;
    const asc = !isSorted || cur.dir === "desc";
    const nextDir = asc ? "asc" : "desc";
    if (!isSortControlled()) sortInner.set({ key: col.key, dir: nextDir });
    (_a = props.onSort) == null ? void 0 : _a.call(props, col.key, nextDir);
  };
  const commitSel = (next) => {
    var _a;
    if (!isSelControlled()) selInner.set(next);
    (_a = props.onSelect) == null ? void 0 : _a.call(props, next);
  };
  const toggleRow = (key) => {
    const s = selectedSet();
    const next = s.has(key) ? selected().filter((k) => k !== key) : [...selected(), key];
    commitSel(next);
  };
  const allChecked = () => {
    const d = displayed();
    return d.length > 0 && d.every((r) => selectedSet().has(r[rowKey()]));
  };
  const toggleAll = () => {
    if (allChecked()) {
      const removeKeys = new Set(displayed().map((r) => r[rowKey()]));
      commitSel(selected().filter((k) => !removeKeys.has(k)));
    } else {
      const add = displayed().map((r) => r[rowKey()]);
      commitSel(Array.from(/* @__PURE__ */ new Set([...selected(), ...add])));
    }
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
      __el2.className = stringify(cx(
        "ui-table",
        compact() && "ui-table--compact",
        selectable() && "ui-table--selectable",
        props.className
      ));
    });
    effect(() => {
      const __s = props.style;
      if (typeof __s === "string") __el2.setAttribute("style", __s);
      else Object.assign(__el2.style, __s);
    });
    const __el3 = createEl("table", __el2);
    const __el4 = createEl("thead", __el3);
    const __el5 = createEl("tr", __el4);
    when(__el5, () => selectable(), () => {
      const __f6 = document.createDocumentFragment();
      const __el7 = createEl("th", __f6);
      __el7.setAttribute("class", "col-check");
      const __el8 = createEl("input", __el7);
      __el8.setAttribute("type", "checkbox");
      __el8.setAttribute("class", "row-check-all");
      __el8.setAttribute("aria-label", "全选");
      effect(() => {
        __el8.checked = allChecked();
      });
      __el8.addEventListener("change", (e) => {
        toggleAll();
        e.target.checked = allChecked();
      });
      __el7.appendChild(__el8);
      __f6.appendChild(__el7);
      return __f6;
    }, null);
    each(__el5, () => columnsArr(), (col) => {
      const isSorted = () => curSort().key === col.key;
      const __f9 = document.createDocumentFragment();
      const __el10 = createEl("th", __f9);
      effect(() => {
        __el10.className = stringify(cx(
          col.sticky && "sticky-col",
          col.sortable && "ui-th--sortable",
          isSorted() && "is-sorted"
        ));
      });
      effect(() => {
        const __v = col.key;
        if (__v === false || __v == null) __el10.removeAttribute("data-key");
        else __el10.setAttribute("data-key", stringify(__v));
      });
      effect(() => {
        const __v = col.numeric || void 0;
        if (__v === false || __v == null) __el10.removeAttribute("data-num");
        else __el10.setAttribute("data-num", stringify(__v));
      });
      effect(() => {
        const __v = isSorted() ? curSort().dir : void 0;
        if (__v === false || __v == null) __el10.removeAttribute("data-dir");
        else __el10.setAttribute("data-dir", stringify(__v));
      });
      __el10.addEventListener("click", () => handleSort(col));
      insert(__el10, () => col.title);
      when(__el10, () => col.sortable, () => {
        const __f11 = document.createDocumentFragment();
        const __el12 = createEl("span", __f11);
        __el12.setAttribute("class", "arrow");
        __el12.appendChild(document.createTextNode("▾"));
        __f11.appendChild(__el12);
        return __f11;
      }, null);
      __f9.appendChild(__el10);
      return __f9;
    });
    __el4.appendChild(__el5);
    __el3.appendChild(__el4);
    const __el13 = createEl("tbody", __el3);
    each(__el13, () => displayed(), (row, ri) => {
      const key = row[rowKey()];
      const isSel = () => selectedSet().has(key);
      const __f14 = document.createDocumentFragment();
      const __el15 = createEl("tr", __f14);
      effect(() => {
        __el15.className = stringify(cx(isSel() && "is-selected"));
      });
      effect(() => {
        const __v = isSel() || void 0;
        if (__v === false || __v == null) __el15.removeAttribute("aria-selected");
        else __el15.setAttribute("aria-selected", stringify(__v));
      });
      __el15.addEventListener("click", (e) => {
        if (selectable() && e.target.closest(".col-check")) return;
        if (selectable()) toggleRow(key);
      });
      when(__el15, () => selectable(), () => {
        const __f16 = document.createDocumentFragment();
        const __el17 = createEl("td", __f16);
        __el17.setAttribute("class", "col-check");
        const __el18 = createEl("input", __el17);
        __el18.setAttribute("type", "checkbox");
        __el18.setAttribute("class", "row-check");
        __el18.setAttribute("aria-label", "选择");
        effect(() => {
          __el18.checked = isSel();
        });
        __el18.addEventListener("change", (e) => {
          toggleRow(key);
          e.target.checked = isSel();
        });
        __el18.addEventListener("click", (e) => e.stopPropagation());
        __el17.appendChild(__el18);
        __f16.appendChild(__el17);
        return __f16;
      }, null);
      each(__el15, () => columnsArr(), (col) => {
        const __f19 = document.createDocumentFragment();
        const __el20 = createEl("td", __f19);
        effect(() => {
          __el20.className = stringify(cx(col.sticky && "sticky-col", col.numeric && "ui-num"));
        });
        effect(() => {
          const __v = col.numeric || void 0;
          if (__v === false || __v == null) __el20.removeAttribute("data-num");
          else __el20.setAttribute("data-num", stringify(__v));
        });
        when(__el20, () => col.render, () => {
          const __f21 = document.createDocumentFragment();
          insert(__f21, () => col.render(row, ri));
          return __f21;
        }, () => {
          const __f22 = document.createDocumentFragment();
          insert(__f22, () => row[col.key]);
          return __f22;
        });
        __f19.appendChild(__el20);
        return __f19;
      });
      __f14.appendChild(__el15);
      return __f14;
    });
    __el3.appendChild(__el13);
    __el2.appendChild(__el3);
    __f1.appendChild(__el2);
    return __f1;
  }
}
const WEEK = ["一", "二", "三", "四", "五", "六", "日"];
const pad = (n) => String(n).padStart(2, "0");
const fmt = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const parse = (s) => {
  if (!s) return null;
  const [y, m, d] = String(s).split("-").map(Number);
  if ([y, m, d].some((x) => isNaN(x))) return null;
  return new Date(y, m - 1, d);
};
const startOfMonth = (d) => d ? new Date(d.getFullYear(), d.getMonth(), 1) : /* @__PURE__ */ new Date();
function DatePicker(props) {
  const range2 = () => props.range ?? false;
  const isControlled = () => props.value !== void 0;
  const placeholder = () => props.placeholder;
  const ariaLabel = () => props["aria-label"];
  const inner = signal(
    isControlled() ? props.value : props.defaultValue != null ? props.defaultValue : null
  );
  const get = () => isControlled() ? props.value : inner();
  const selectedMonth = () => {
    const value = get();
    const start = Array.isArray(value) ? value[0] : value;
    return startOfMonth(parse(start));
  };
  const open = signal(false);
  const view = signal(selectedMonth());
  const rangeSel = signal(range2() ? get() ?? [null, null] : null);
  const dataRange = () => range2() ? "" : void 0;
  const setVal = (v) => {
    var _a;
    if (!isControlled()) inner.set(v);
    (_a = props.onChange) == null ? void 0 : _a.call(props, v);
  };
  const triggerText = () => {
    if (range2()) {
      const [s, e] = get() || [null, null];
      const a = s ? fmt(parse(s)) : "";
      const b = e ? fmt(parse(e)) : "";
      if (a && b) return `${a} ~ ${b}`;
      if (a) return a;
      return placeholder() || "选择日期区间";
    }
    const v = get();
    return v ? fmt(parse(v)) : placeholder() || "选择日期";
  };
  const pick = (d) => {
    const v = fmt(d);
    if (!range2()) {
      setVal(v);
      open.set(false);
      return;
    }
    const cur = rangeSel() || [null, null];
    let ns;
    if (!cur[0] || cur[0] && cur[1]) ns = [v, null];
    else {
      const start = parse(cur[0]);
      ns = start && d >= start ? [cur[0], v] : [v, cur[0]];
    }
    rangeSel.set(ns);
    if (ns[0] && ns[1]) {
      setVal(ns);
      open.set(false);
    }
  };
  const titleText = () => `${view().getFullYear()}年${view().getMonth() + 1}月`;
  const popAria = () => range2() ? "选择日期区间" : "选择日期";
  const cells = () => {
    const ym = view();
    const year = ym.getFullYear();
    const month = ym.getMonth();
    const first = new Date(year, month, 1);
    const lead = (first.getDay() + 6) % 7;
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const prevDays = new Date(year, month, 0).getDate();
    const arr = [];
    for (let i = 0; i < lead; i++) {
      const day = prevDays - lead + 1 + i;
      arr.push({ d: new Date(year, month - 1, day), out: true, label: day });
    }
    for (let d = 1; d <= daysInMonth; d++)
      arr.push({ d: new Date(year, month, d), out: false, label: d });
    return arr;
  };
  const renderCell = (c) => {
    const d = () => c.d;
    const out = () => c.out;
    const label = () => c.label;
    const v = () => fmt(d());
    const today = () => fmt(/* @__PURE__ */ new Date());
    const isToday = () => v() === today();
    const sel = () => range2() ? rangeSel() : get();
    const isStart = () => range2() && sel()[0] === v();
    const isEnd = () => range2() && sel()[1] === v();
    const inRange = () => {
      if (!range2()) return false;
      const s = sel()[0];
      const e = sel()[1];
      return !!s && !!e && parse(s) < d() && d() < parse(e);
    };
    const isSingle = () => !range2() && get() === v();
    const cls = () => {
      if (out()) return "dp-cell is-out";
      return cx(
        "dp-cell",
        isToday() && "is-today",
        isSingle() && "is-selected",
        isStart() && "is-selected is-start",
        isEnd() && "is-selected is-end",
        inRange() && "in-range"
      );
    };
    {
      const __f1 = document.createDocumentFragment();
      const __el2 = createEl("div", __f1);
      effect(() => {
        __el2.className = stringify(cls());
      });
      effect(() => {
        const __v = out() ? void 0 : v();
        if (__v === false || __v == null) __el2.removeAttribute("data-date");
        else __el2.setAttribute("data-date", stringify(__v));
      });
      effect(() => {
        const __v = out() ? "1" : void 0;
        if (__v === false || __v == null) __el2.removeAttribute("data-disabled");
        else __el2.setAttribute("data-disabled", stringify(__v));
      });
      __el2.addEventListener("click", () => {
        if (!out()) pick(d());
      });
      insert(__el2, () => "" + label());
      __f1.appendChild(__el2);
      return __f1;
    }
  };
  const refRoot = (el) => {
    const onDoc = (event) => {
      if (!el.contains(event.target)) open.set(false);
    };
    document.addEventListener("mousedown", onDoc);
    return () => document.removeEventListener("mousedown", onDoc);
  };
  {
    const __f3 = document.createDocumentFragment();
    const __el4 = createEl("div", __f3);
    __ref(__el4, refRoot);
    effect(() => {
      const __v = props.id;
      if (__v == null) __el4.removeAttribute("id");
      else __el4.id = __v;
    });
    effect(() => {
      __el4.className = stringify(cx("ui-datepicker", props.className));
    });
    effect(() => {
      const __v = dataRange();
      if (__v === false || __v == null) __el4.removeAttribute("data-range");
      else __el4.setAttribute("data-range", stringify(__v));
    });
    effect(() => {
      const __s = props.style;
      if (typeof __s === "string") __el4.setAttribute("style", __s);
      else Object.assign(__el4.style, __s);
    });
    const __el5 = createEl("button", __el4);
    __el5.setAttribute("type", "button");
    __el5.setAttribute("class", "ui-datepicker-trigger ui-input");
    __el5.setAttribute("aria-haspopup", "dialog");
    effect(() => {
      const __v = open() ? "true" : "false";
      if (__v === false || __v == null) __el5.removeAttribute("aria-expanded");
      else __el5.setAttribute("aria-expanded", stringify(__v));
    });
    effect(() => {
      const __v = ariaLabel() || popAria();
      if (__v === false || __v == null) __el5.removeAttribute("aria-label");
      else __el5.setAttribute("aria-label", stringify(__v));
    });
    __el5.addEventListener("click", (e) => {
      e.stopPropagation();
      if (!open()) {
        if (range2()) rangeSel.set(get() || [null, null]);
        view.set(selectedMonth());
      }
      open.set(!open());
    });
    const __el6 = createEl("span", __el5);
    __el6.setAttribute("class", "ui-icon");
    const __props7 = {};
    place(__el6, __component(() => IconCalendar(__props7)));
    __el5.appendChild(__el6);
    const __el8 = createEl("span", __el5);
    __el8.setAttribute("class", "dp-text");
    insert(__el8, () => triggerText());
    __el5.appendChild(__el8);
    __el4.appendChild(__el5);
    const __el9 = createEl("div", __el4);
    __el9.setAttribute("class", "ui-datepicker-pop");
    __el9.setAttribute("role", "dialog");
    effect(() => {
      const __v = popAria();
      if (__v === false || __v == null) __el9.removeAttribute("aria-label");
      else __el9.setAttribute("aria-label", stringify(__v));
    });
    effect(() => {
      const __v = boolAttr(!open());
      if (__v === false || __v == null) __el9.removeAttribute("hidden");
      else __el9.setAttribute("hidden", stringify(__v));
    });
    const __el10 = createEl("div", __el9);
    __el10.setAttribute("class", "dp-head");
    const __el11 = createEl("button", __el10);
    __el11.setAttribute("type", "button");
    __el11.setAttribute("class", "dp-nav");
    __el11.setAttribute("data-nav", "prev");
    __el11.setAttribute("aria-label", "上个月");
    __el11.addEventListener("click", () => view.set(new Date(view().getFullYear(), view().getMonth() - 1, 1)));
    const __el12 = createEl("span", __el11);
    __el12.setAttribute("class", "ui-icon");
    const __props13 = { get strokeWidth() {
      return 2.4;
    } };
    place(__el12, __component(() => IconChevronLeft(__props13)));
    __el11.appendChild(__el12);
    __el10.appendChild(__el11);
    const __el14 = createEl("span", __el10);
    __el14.setAttribute("class", "dp-title");
    insert(__el14, () => titleText());
    __el10.appendChild(__el14);
    const __el15 = createEl("button", __el10);
    __el15.setAttribute("type", "button");
    __el15.setAttribute("class", "dp-nav");
    __el15.setAttribute("data-nav", "next");
    __el15.setAttribute("aria-label", "下个月");
    __el15.addEventListener("click", () => view.set(new Date(view().getFullYear(), view().getMonth() + 1, 1)));
    const __el16 = createEl("span", __el15);
    __el16.setAttribute("class", "ui-icon");
    const __props17 = { get strokeWidth() {
      return 2.4;
    } };
    place(__el16, __component(() => IconChevronRight(__props17)));
    __el15.appendChild(__el16);
    __el10.appendChild(__el15);
    __el9.appendChild(__el10);
    const __el18 = createEl("div", __el9);
    __el18.setAttribute("class", "dp-week");
    each(__el18, () => WEEK, (w) => {
      const __f19 = document.createDocumentFragment();
      const __el20 = createEl("span", __f19);
      insert(__el20, () => w);
      __f19.appendChild(__el20);
      return __f19;
    });
    __el9.appendChild(__el18);
    const __el21 = createEl("div", __el9);
    __el21.setAttribute("class", "dp-grid");
    each(__el21, () => cells(), (gc) => {
      const __f22 = document.createDocumentFragment();
      insert(__f22, () => renderCell(gc));
      return __f22;
    });
    __el9.appendChild(__el21);
    const __el23 = createEl("div", __el9);
    __el23.setAttribute("class", "dp-foot");
    const __el24 = createEl("button", __el23);
    __el24.setAttribute("type", "button");
    __el24.setAttribute("class", "ui-btn ui-btn--ghost ui-size-sm");
    __el24.setAttribute("data-act", "today");
    __el24.addEventListener("click", () => {
      if (range2()) setVal([fmt(/* @__PURE__ */ new Date()), fmt(/* @__PURE__ */ new Date())]);
      else setVal(fmt(/* @__PURE__ */ new Date()));
      open.set(false);
    });
    __el24.appendChild(document.createTextNode("\n            今天\n          "));
    __el23.appendChild(__el24);
    const __el25 = createEl("button", __el23);
    __el25.setAttribute("type", "button");
    __el25.setAttribute("class", "ui-btn ui-btn--primary ui-size-sm");
    __el25.setAttribute("data-act", "clear");
    __el25.addEventListener("click", () => {
      setVal(null);
      if (range2()) rangeSel.set([null, null]);
    });
    __el25.appendChild(document.createTextNode("\n            清除\n          "));
    __el23.appendChild(__el25);
    __el9.appendChild(__el23);
    __el4.appendChild(__el9);
    __f3.appendChild(__el4);
    return __f3;
  }
}
const FOCUSABLE$1 = 'a[href],button:not([disabled]),textarea,input,select,[tabindex]:not([tabindex="-1"])';
function Dialog(props) {
  const isControlled = () => props.open != null;
  const inner = signal(!!(props.defaultOpen ?? false));
  const isOpen = () => isControlled() ? !!props.open : inner();
  const closeOnOverlay = () => props.closeOnOverlay ?? true;
  const closeOnEsc = () => props.closeOnEsc ?? true;
  const onOpenChange = props.onOpenChange;
  const setOpen = (v) => {
    if (!isControlled()) inner.set(v);
    onOpenChange == null ? void 0 : onOpenChange(v);
  };
  let overlayEl = null;
  const applyInert = () => {
    const el = overlayEl;
    if (!el) return;
    if (isOpen()) {
      el.removeAttribute("inert");
      el.setAttribute("aria-hidden", "false");
    } else {
      el.setAttribute("inert", "");
      el.setAttribute("aria-hidden", "true");
    }
  };
  const refCb = (el) => {
    overlayEl = el;
    const onKey = (e) => {
      if (closeOnEsc() && e.key === "Escape" && isOpen()) {
        e.preventDefault();
        setOpen(false);
        return;
      }
      if (e.key !== "Tab" || !isOpen()) return;
      const f = Array.from(el.querySelectorAll(FOCUSABLE$1)).filter((node) => !node.matches(":disabled"));
      if (!f.length) return;
      const first = f[0];
      const last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    el.addEventListener("keydown", onKey);
    const focusEffect = effect(syncFocus);
    return () => {
      focusEffect.dispose();
      el.removeEventListener("keydown", onKey);
      overlayEl = null;
    };
  };
  let lastFocus = null;
  const syncFocus = () => {
    var _a;
    const open = isOpen();
    applyInert();
    if (open) {
      lastFocus = document.activeElement;
      requestAnimationFrame(() => {
        var _a2;
        const el = overlayEl;
        if (!isOpen() || !(el == null ? void 0 : el.isConnected)) return;
        const f = Array.from(el.querySelectorAll(FOCUSABLE$1)).filter((node) => !node.matches(":disabled"));
        (_a2 = f[0] ?? el.querySelector('[role="dialog"]')) == null ? void 0 : _a2.focus();
      });
    } else {
      (_a = lastFocus == null ? void 0 : lastFocus.focus) == null ? void 0 : _a.call(lastFocus);
      lastFocus = null;
    }
  };
  const dialogLabel = () => props.ariaLabel || (typeof props.title === "string" ? props.title : "对话框");
  {
    const __f1 = document.createDocumentFragment();
    const __el2 = createEl("div", __f1);
    effect(() => {
      const __v = props.glass === false ? "off" : void 0;
      if (__v === false || __v == null) __el2.removeAttribute("data-glass");
      else __el2.setAttribute("data-glass", stringify(__v));
    });
    effect(() => {
      const __v = props.id;
      if (__v == null) __el2.removeAttribute("id");
      else __el2.id = __v;
    });
    __ref(__el2, refCb);
    effect(() => {
      __el2.className = stringify(cx("ui-overlay", isOpen() && "show"));
    });
    __el2.setAttribute("role", "presentation");
    effect(() => {
      const __v = !isOpen();
      if (__v === false || __v == null) __el2.removeAttribute("aria-hidden");
      else __el2.setAttribute("aria-hidden", stringify(__v));
    });
    __el2.addEventListener("mousedown", (e) => {
      if (closeOnOverlay() && e.target === e.currentTarget) setOpen(false);
    });
    const __el3 = createEl("div", __el2);
    effect(() => {
      __el3.className = stringify(cx("ui-dialog", "ui-glass", props.className));
    });
    effect(() => {
      const __s = props.style;
      if (typeof __s === "string") __el3.setAttribute("style", __s);
      else Object.assign(__el3.style, __s);
    });
    __el3.setAttribute("role", "dialog");
    effect(() => {
      const __v = -1;
      __el3.tabIndex = __v;
    });
    __el3.setAttribute("aria-modal", "true");
    effect(() => {
      const __v = dialogLabel();
      if (__v === false || __v == null) __el3.removeAttribute("aria-label");
      else __el3.setAttribute("aria-label", stringify(__v));
    });
    when(__el3, () => props.title != null, () => {
      const __f4 = document.createDocumentFragment();
      const __el5 = createEl("h3", __f4);
      insert(__el5, () => props.title);
      __f4.appendChild(__el5);
      return __f4;
    }, null);
    const __el6 = createEl("div", __el3);
    insert(__el6, () => {
      var _a;
      return (_a = props.children) == null ? void 0 : _a.call(props);
    });
    __el3.appendChild(__el6);
    when(__el3, () => props.footer != null, () => {
      const __f7 = document.createDocumentFragment();
      const __el8 = createEl("div", __f7);
      __el8.setAttribute("class", "ui-dialog-actions");
      insert(__el8, () => props.footer);
      __f7.appendChild(__el8);
      return __f7;
    }, null);
    __el2.appendChild(__el3);
    __f1.appendChild(__el2);
    return __f1;
  }
}
const FOCUSABLE = 'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])';
function Drawer(props) {
  const isControlled = () => props.open != null;
  const inner = signal(!!(props.defaultOpen ?? false));
  const isOpen = () => isControlled() ? !!props.open : inner();
  const closeOnOverlay = () => props.closeOnOverlay ?? true;
  const closeOnEsc = () => props.closeOnEsc ?? true;
  const side = () => props.side ?? props.placement ?? "right";
  const showClose = () => props.showClose ?? true;
  const onOpenChange = props.onOpenChange;
  const setOpen = (v) => {
    if (!isControlled()) inner.set(v);
    onOpenChange == null ? void 0 : onOpenChange(v);
  };
  let overlayEl = null;
  const applyInert = () => {
    const el = overlayEl;
    if (!el) return;
    if (isOpen()) {
      el.removeAttribute("inert");
      el.setAttribute("aria-hidden", "false");
    } else {
      el.setAttribute("inert", "");
      el.setAttribute("aria-hidden", "true");
    }
  };
  const onKeyDown = (e) => {
    if (closeOnEsc() && e.key === "Escape" && isOpen()) {
      e.preventDefault();
      setOpen(false);
      return;
    }
    if (e.key !== "Tab" || !isOpen()) return;
    const el = overlayEl;
    if (!el) return;
    const f = Array.from(el.querySelectorAll(FOCUSABLE)).filter((node) => !node.matches(":disabled"));
    if (!f.length) return;
    const first = f[0];
    const last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  };
  const refCb = (el) => {
    overlayEl = el;
    el.addEventListener("keydown", onKeyDown);
    const focusEffect = effect(syncFocus);
    return () => {
      focusEffect.dispose();
      el.removeEventListener("keydown", onKeyDown);
      overlayEl = null;
    };
  };
  let lastFocus = null;
  const syncFocus = () => {
    var _a;
    const open = isOpen();
    applyInert();
    if (!open) {
      (_a = lastFocus == null ? void 0 : lastFocus.focus) == null ? void 0 : _a.call(lastFocus);
      lastFocus = null;
      return;
    }
    lastFocus = document.activeElement;
    requestAnimationFrame(() => {
      var _a2;
      const el = overlayEl;
      if (!isOpen() || !(el == null ? void 0 : el.isConnected)) return;
      const f = Array.from(el.querySelectorAll(FOCUSABLE)).filter((node) => !node.matches(":disabled"));
      (_a2 = f[0] ?? el.querySelector('[role="dialog"]')) == null ? void 0 : _a2.focus();
    });
  };
  const dialogLabel = () => props.ariaLabel || (typeof props.title === "string" ? props.title : "抽屉");
  {
    const __f1 = document.createDocumentFragment();
    const __el2 = createEl("div", __f1);
    effect(() => {
      const __v = props.glass === false ? "off" : void 0;
      if (__v === false || __v == null) __el2.removeAttribute("data-glass");
      else __el2.setAttribute("data-glass", stringify(__v));
    });
    effect(() => {
      const __v = props.id;
      if (__v == null) __el2.removeAttribute("id");
      else __el2.id = __v;
    });
    __ref(__el2, refCb);
    effect(() => {
      __el2.className = stringify(cx("ui-drawer-overlay", isOpen() && "show"));
    });
    __el2.setAttribute("role", "presentation");
    effect(() => {
      const __v = !isOpen();
      if (__v === false || __v == null) __el2.removeAttribute("aria-hidden");
      else __el2.setAttribute("aria-hidden", stringify(__v));
    });
    __el2.addEventListener("mousedown", (e) => {
      if (closeOnOverlay() && e.target === e.currentTarget) setOpen(false);
    });
    const __el3 = createEl("aside", __el2);
    effect(() => {
      __el3.className = stringify(cx(
        "ui-drawer",
        "ui-glass",
        side() !== "right" && "ui-drawer--" + side(),
        props.className
      ));
    });
    effect(() => {
      const __s = props.style;
      if (typeof __s === "string") __el3.setAttribute("style", __s);
      else Object.assign(__el3.style, __s);
    });
    __el3.setAttribute("role", "dialog");
    effect(() => {
      const __v = -1;
      __el3.tabIndex = __v;
    });
    __el3.setAttribute("aria-modal", "true");
    effect(() => {
      const __v = dialogLabel();
      if (__v === false || __v == null) __el3.removeAttribute("aria-label");
      else __el3.setAttribute("aria-label", stringify(__v));
    });
    when(__el3, () => props.title != null || showClose(), () => {
      const __f4 = document.createDocumentFragment();
      const __el5 = createEl("header", __f4);
      const __el6 = createEl("div", __el5);
      when(__el6, () => props.title != null, () => {
        const __f7 = document.createDocumentFragment();
        const __el8 = createEl("div", __f7);
        __el8.setAttribute("class", "ui-drawer-title");
        insert(__el8, () => props.title);
        __f7.appendChild(__el8);
        return __f7;
      }, null);
      when(__el6, () => props.subtitle != null, () => {
        const __f9 = document.createDocumentFragment();
        const __el10 = createEl("div", __f9);
        __el10.setAttribute("class", "ui-label");
        insert(__el10, () => props.subtitle);
        __f9.appendChild(__el10);
        return __f9;
      }, null);
      __el5.appendChild(__el6);
      when(__el5, () => showClose(), () => {
        const __f11 = document.createDocumentFragment();
        const __el12 = createEl("button", __f11);
        __el12.setAttribute("class", "ui-btn ui-btn--ghost ui-size-sm");
        __el12.setAttribute("aria-label", "关闭");
        __el12.setAttribute("type", "button");
        __el12.addEventListener("click", () => setOpen(false));
        __el12.appendChild(document.createTextNode("\n                ✕\n              "));
        __f11.appendChild(__el12);
        return __f11;
      }, null);
      __f4.appendChild(__el5);
      return __f4;
    }, null);
    const __el13 = createEl("div", __el3);
    __el13.setAttribute("class", "body");
    insert(__el13, () => {
      var _a;
      return (_a = props.children) == null ? void 0 : _a.call(props);
    });
    __el3.appendChild(__el13);
    __el2.appendChild(__el3);
    __f1.appendChild(__el2);
    return __f1;
  }
}
function Empty(props) {
  {
    const __f1 = document.createDocumentFragment();
    const __el2 = createEl("div", __f1);
    effect(() => {
      const __v = props.id;
      if (__v == null) __el2.removeAttribute("id");
      else __el2.id = __v;
    });
    effect(() => {
      __el2.className = stringify(cx("ui-empty", props.className));
    });
    effect(() => {
      const __s = props.style;
      if (typeof __s === "string") __el2.setAttribute("style", __s);
      else Object.assign(__el2.style, __s);
    });
    const __el3 = createEl("span", __el2);
    __el3.setAttribute("class", "ico ui-icon");
    when(__el3, () => props.icon != null, () => {
      const __f4 = document.createDocumentFragment();
      insert(__f4, () => props.icon);
      return __f4;
    }, () => {
      const __f5 = document.createDocumentFragment();
      const __props6 = {};
      place(__f5, __component(() => IconTable(__props6)));
      return __f5;
    });
    __el2.appendChild(__el3);
    when(__el2, () => props.description != null, () => {
      const __f7 = document.createDocumentFragment();
      const __el8 = createEl("span", __f7);
      __el8.setAttribute("class", "ui-label");
      insert(__el8, () => props.description);
      __f7.appendChild(__el8);
      return __f7;
    }, null);
    insert(__el2, () => {
      var _a;
      return (_a = props.children) == null ? void 0 : _a.call(props);
    });
    __f1.appendChild(__el2);
    return __f1;
  }
}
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
function Message(props) {
  const show = () => props.show ?? false;
  const type = () => props.type ?? "info";
  {
    const __f1 = document.createDocumentFragment();
    const __el2 = createEl("div", __f1);
    effect(() => {
      const __v = props.id;
      if (__v == null) __el2.removeAttribute("id");
      else __el2.id = __v;
    });
    effect(() => {
      __el2.className = stringify(cx("ui-message", "ui-message--" + type(), show() && "show", props.className));
    });
    __el2.setAttribute("role", "status");
    __el2.setAttribute("aria-live", "polite");
    effect(() => {
      const __s = props.style;
      if (typeof __s === "string") __el2.setAttribute("style", __s);
      else Object.assign(__el2.style, __s);
    });
    const __el3 = createEl("span", __el2);
    __el3.setAttribute("class", "dot");
    __el2.appendChild(__el3);
    const __el4 = createEl("span", __el2);
    __el4.setAttribute("class", "msg-text");
    insert(__el4, () => {
      var _a;
      return ((_a = props.children) == null ? void 0 : _a.call(props)) ?? props.content;
    });
    __el2.appendChild(__el4);
    __f1.appendChild(__el2);
    return __f1;
  }
}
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
  const parse2 = (s) => {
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
      const v = parse2(e.target.value);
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
function range(start, end) {
  const a = [];
  for (let i = start; i <= end; i++) a.push(i);
  return a;
}
function getPages(current, totalPages, sibling) {
  const totalNumbers = sibling * 2 + 5;
  if (totalPages <= totalNumbers) return range(1, totalPages);
  const left = Math.max(2, current - sibling);
  const right = Math.min(totalPages - 1, current + sibling);
  const showLeft = left > 2;
  const showRight = right < totalPages - 1;
  const pages = [1];
  if (showLeft) pages.push("...");
  for (let i = left; i <= right; i++) pages.push(i);
  if (showRight) pages.push("...");
  pages.push(totalPages);
  return pages;
}
function Pagination(props) {
  const isControlled = () => props.page != null;
  const inner = signal(Number(props.defaultPage ?? 1));
  const cur = () => Math.min(totalPages(), Math.max(1, isControlled() ? Number(props.page) : inner()));
  const totalPages = () => Math.max(1, Math.ceil(Number(props.total) / Number(props.pageSize ?? 10)));
  const sibling = () => Number(props.siblingCount ?? 1);
  const ariaLabel = () => props["aria-label"] ?? "分页";
  const go = (p) => {
    var _a;
    const tp = totalPages();
    const next = Math.min(tp, Math.max(1, p));
    if (next === cur()) return;
    if (!isControlled()) inner.set(next);
    (_a = props.onChange) == null ? void 0 : _a.call(props, next);
  };
  {
    const __f1 = document.createDocumentFragment();
    const __el2 = createEl("nav", __f1);
    effect(() => {
      const __v = props.id;
      if (__v == null) __el2.removeAttribute("id");
      else __el2.id = __v;
    });
    effect(() => {
      __el2.className = stringify(cx("ui-pagination", props.className));
    });
    __el2.setAttribute("role", "navigation");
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
    const __el3 = createEl("button", __el2);
    __el3.setAttribute("type", "button");
    __el3.setAttribute("aria-label", "上一页");
    effect(() => {
      const __v = true;
      __el3.setAttribute("data-prev", stringify(__v));
    });
    effect(() => {
      __el3.disabled = cur() <= 1;
    });
    __el3.addEventListener("click", () => go(cur() - 1));
    __el3.appendChild(document.createTextNode("\n        ‹\n      "));
    __el2.appendChild(__el3);
    each(__el2, () => getPages(cur(), totalPages(), sibling()), (git) => {
      const it = git;
      if (String(it) === "...") {
        const __f4 = document.createDocumentFragment();
        const __el5 = createEl("button", __f4);
        __el5.setAttribute("class", "ui-pagination--ellipsis");
        __el5.setAttribute("type", "button");
        effect(() => {
          __el5.disabled = true;
        });
        __el5.setAttribute("aria-label", "更多页");
        __el5.appendChild(document.createTextNode("\n              …\n            "));
        __f4.appendChild(__el5);
        return __f4;
      }
      const p = Number(it);
      const ariaCurrent = () => p === cur() ? "page" : void 0;
      const __f6 = document.createDocumentFragment();
      const __el7 = createEl("button", __f6);
      __el7.setAttribute("type", "button");
      effect(() => {
        __el7.className = stringify(cx(p === cur() && "is-active"));
      });
      effect(() => {
        const __v = ariaCurrent();
        if (__v === false || __v == null) __el7.removeAttribute("aria-current");
        else __el7.setAttribute("aria-current", stringify(__v));
      });
      __el7.addEventListener("click", () => go(p));
      insert(__el7, () => "" + p);
      __f6.appendChild(__el7);
      return __f6;
    });
    const __el8 = createEl("button", __el2);
    __el8.setAttribute("type", "button");
    __el8.setAttribute("aria-label", "下一页");
    effect(() => {
      const __v = true;
      __el8.setAttribute("data-next", stringify(__v));
    });
    effect(() => {
      __el8.disabled = cur() >= totalPages();
    });
    __el8.addEventListener("click", () => go(cur() + 1));
    __el8.appendChild(document.createTextNode("\n        ›\n      "));
    __el2.appendChild(__el8);
    __f1.appendChild(__el2);
    return __f1;
  }
}
let popSeq = 0;
function Popover(props) {
  const isControlled = () => props.open != null;
  const inner = signal(!!(props.defaultOpen ?? false));
  const shown = () => isControlled() ? !!props.open : inner();
  const defaultPopId = "pop-" + ++popSeq;
  const popId = () => props.id || defaultPopId;
  const ariaLabel = () => props.ariaLabel ?? "Popover";
  const setOpen = (v) => {
    var _a;
    if (!isControlled()) inner.set(v);
    (_a = props.onOpenChange) == null ? void 0 : _a.call(props, v);
  };
  let hideTimer;
  const show = () => {
    if (hideTimer) window.clearTimeout(hideTimer);
    setOpen(true);
  };
  const hide = () => {
    if (hideTimer) window.clearTimeout(hideTimer);
    hideTimer = window.setTimeout(() => setOpen(false), 120);
  };
  let rootEl = null;
  const refCb = (el) => {
    rootEl = el;
    const first = el.firstElementChild;
    const trigger = (first == null ? void 0 : first.classList.contains("ui-popover-panel")) ? null : first;
    const ariaEffect = effect(() => {
      if (!trigger) return;
      trigger.setAttribute("aria-controls", popId());
      trigger.setAttribute("aria-expanded", shown() ? "true" : "false");
    });
    if (trigger) {
      const onClick = () => setOpen(!shown());
      const onFocusIn = () => show();
      const onFocusOut = (e) => {
        if (el.contains(e.relatedTarget)) return;
        hide();
      };
      trigger.addEventListener("click", onClick);
      el.addEventListener("focusin", onFocusIn);
      el.addEventListener("focusout", onFocusOut);
      return () => {
        window.clearTimeout(hideTimer);
        ariaEffect.dispose();
        trigger.removeEventListener("click", onClick);
        el.removeEventListener("focusin", onFocusIn);
        el.removeEventListener("focusout", onFocusOut);
        rootEl = null;
      };
    }
    return () => {
      window.clearTimeout(hideTimer);
      ariaEffect.dispose();
      rootEl = null;
    };
  };
  {
    const __f1 = document.createDocumentFragment();
    const __el2 = createEl("div", __f1);
    effect(() => {
      __el2.className = stringify(cx("ui-popover", props.className));
    });
    effect(() => {
      const __s = props.style;
      if (typeof __s === "string") __el2.setAttribute("style", __s);
      else Object.assign(__el2.style, __s);
    });
    __el2.addEventListener("mouseenter", show);
    __el2.addEventListener("mouseleave", hide);
    __el2.addEventListener("keydown", (e) => {
      var _a, _b;
      if (e.key === "Escape" && shown()) {
        setOpen(false);
        (_b = (_a = rootEl == null ? void 0 : rootEl.firstElementChild) == null ? void 0 : _a.focus) == null ? void 0 : _b.call(_a);
      }
    });
    __ref(__el2, refCb);
    insert(__el2, () => {
      var _a;
      return (_a = props.children) == null ? void 0 : _a.call(props);
    });
    const __el3 = createEl("div", __el2);
    __el3.setAttribute("class", "ui-popover-panel");
    effect(() => {
      const __v = popId();
      if (__v == null) __el3.removeAttribute("id");
      else __el3.id = __v;
    });
    __el3.setAttribute("role", "dialog");
    effect(() => {
      const __v = ariaLabel();
      if (__v === false || __v == null) __el3.removeAttribute("aria-label");
      else __el3.setAttribute("aria-label", stringify(__v));
    });
    effect(() => {
      const __v = boolAttr(!shown());
      if (__v === false || __v == null) __el3.removeAttribute("hidden");
      else __el3.setAttribute("hidden", stringify(__v));
    });
    insert(__el3, () => props.content);
    __el2.appendChild(__el3);
    __f1.appendChild(__el2);
    return __f1;
  }
}
function Progress(props) {
  const value = () => props.value ?? 0;
  const max = () => props.max ?? 100;
  const indeterminate = () => props.indeterminate ?? false;
  const ariaNow = () => indeterminate() ? void 0 : value();
  {
    const __f1 = document.createDocumentFragment();
    const __el2 = createEl("div", __f1);
    effect(() => {
      const __v = props.id;
      if (__v == null) __el2.removeAttribute("id");
      else __el2.id = __v;
    });
    effect(() => {
      __el2.className = stringify(cx("ui-progress", indeterminate() && "ui-progress--indeterminate", props.className));
    });
    __el2.setAttribute("role", "progressbar");
    effect(() => {
      const __v = 0;
      __el2.setAttribute("aria-valuemin", stringify(__v));
    });
    effect(() => {
      const __v = max();
      if (__v === false || __v == null) __el2.removeAttribute("aria-valuemax");
      else __el2.setAttribute("aria-valuemax", stringify(__v));
    });
    effect(() => {
      const __v = ariaNow();
      if (__v === false || __v == null) __el2.removeAttribute("aria-valuenow");
      else __el2.setAttribute("aria-valuenow", stringify(__v));
    });
    effect(() => {
      const __s = props.style;
      if (typeof __s === "string") __el2.setAttribute("style", __s);
      else Object.assign(__el2.style, __s);
    });
    const __el3 = createEl("span", __el2);
    effect(() => {
      const __s = indeterminate() ? {} : {
        width: Math.max(
          0,
          Math.min(100, Number(value()) / (Number(max()) || 1) * 100)
        ) + "%"
      };
      if (typeof __s === "string") __el3.setAttribute("style", __s);
      else Object.assign(__el3.style, __s);
    });
    __el2.appendChild(__el3);
    __f1.appendChild(__el2);
    return __f1;
  }
}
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
function Segmented(props) {
  var _a;
  const isControlled = () => props.value != null;
  const size = () => props.size ?? "md";
  const disabled = () => props.disabled ?? false;
  const ariaLabel = () => props["aria-label"];
  const opts = () => props.options || [];
  const inner = signal(
    isControlled() ? props.value : props.defaultValue != null ? props.defaultValue : (_a = opts()[0]) == null ? void 0 : _a.value
  );
  const selected = () => isControlled() ? props.value : inner();
  let rootEl = null;
  const moveThumb = () => {
    const idx = opts().findIndex((o) => o.value === selected());
    const el = rootEl;
    if (!el) return;
    requestAnimationFrame(() => {
      const b = el.children[idx + 1] ?? null;
      const thumb = el.querySelector(".thumb");
      if (b && thumb) {
        thumb.style.left = b.offsetLeft + "px";
        thumb.style.width = b.offsetWidth + "px";
      }
    });
  };
  effect(moveThumb);
  const select = (o) => {
    var _a2;
    if (disabled() || o.disabled) return;
    if (!isControlled()) inner.set(o.value);
    (_a2 = props.onChange) == null ? void 0 : _a2.call(props, o.value);
  };
  {
    const __f1 = document.createDocumentFragment();
    const __el2 = createEl("div", __f1);
    effect(() => {
      const __v = props.id;
      if (__v == null) __el2.removeAttribute("id");
      else __el2.id = __v;
    });
    __ref(__el2, (el) => {
      rootEl = el;
      moveThumb();
      const onResize = () => moveThumb();
      window.addEventListener("resize", onResize);
      return () => {
        window.removeEventListener("resize", onResize);
        rootEl = null;
      };
    });
    effect(() => {
      __el2.className = stringify(cx("ui-segmented", size() !== "md" && "ui-size-" + size(), props.className));
    });
    effect(() => {
      const __v = ariaLabel();
      if (__v === false || __v == null) __el2.removeAttribute("aria-label");
      else __el2.setAttribute("aria-label", stringify(__v));
    });
    effect(() => {
      const __v = disabled() || void 0;
      if (__v === false || __v == null) __el2.removeAttribute("aria-disabled");
      else __el2.setAttribute("aria-disabled", stringify(__v));
    });
    effect(() => {
      const __s = props.style;
      if (typeof __s === "string") __el2.setAttribute("style", __s);
      else Object.assign(__el2.style, __s);
    });
    const __el3 = createEl("span", __el2);
    __el3.setAttribute("class", "thumb");
    __el2.appendChild(__el3);
    each(__el2, () => opts(), (git, idx) => {
      const o = git;
      const __f4 = document.createDocumentFragment();
      const __el5 = createEl("button", __f4);
      __el5.setAttribute("type", "button");
      effect(() => {
        const __v = selected() === o.value ? "true" : "false";
        if (__v === false || __v == null) __el5.removeAttribute("aria-pressed");
        else __el5.setAttribute("aria-pressed", stringify(__v));
      });
      effect(() => {
        __el5.disabled = disabled() || !!o.disabled;
      });
      __el5.addEventListener("click", () => select(o));
      insert(__el5, () => o.label);
      __f4.appendChild(__el5);
      return __f4;
    });
    __f1.appendChild(__el2);
    return __f1;
  }
}
function Select(props) {
  const toArr = (v) => v == null ? [] : Array.isArray(v) ? [...v] : [v];
  const isControlled = () => props.value != null;
  const inner = signal(
    isControlled() ? toArr(props.value) : props.defaultValue != null ? toArr(props.defaultValue) : []
  );
  const selected = () => isControlled() ? toArr(props.value) : inner();
  const open = signal(false);
  const query = signal("");
  const isMulti = () => !!props.multiple;
  const searchable = () => props.searchable ?? false;
  const placeholder = () => props.placeholder ?? "请选择";
  const ariaLabel = () => props["aria-label"];
  const opts = () => props.options || [];
  const labelText = () => {
    const sel = selected();
    const o = opts() || [];
    if (!sel.length) return placeholder();
    const labels = sel.map((v) => (o.find((x) => x.value === v) || {}).label).filter(Boolean);
    return isMulti() ? labels.join("、") : labels[0] ?? placeholder();
  };
  const filtered = () => {
    const q = query().trim().toLowerCase();
    const o = opts() || [];
    if (!searchable() || !q) return o;
    return o.filter(
      (x) => x.label.toLowerCase().includes(q) || x.value.toLowerCase().includes(q)
    );
  };
  const onOptionClick = (o) => {
    var _a, _b;
    if (o.disabled) return;
    if (isMulti()) {
      const set = new Set(selected());
      if (set.has(o.value)) set.delete(o.value);
      else set.add(o.value);
      const next = [...set];
      if (!isControlled()) inner.set(next);
      const selOpts = (opts() || []).filter((x) => next.includes(x.value));
      (_a = props.onChange) == null ? void 0 : _a.call(props, next, selOpts);
    } else {
      const next = [o.value];
      if (!isControlled()) inner.set(next);
      (_b = props.onChange) == null ? void 0 : _b.call(props, o.value, o);
      open.set(false);
    }
  };
  let rootEl = null;
  const onDocClick = (e) => {
    if (!open()) return;
    if (rootEl && rootEl.contains(e.target)) return;
    open.set(false);
  };
  const onDocKey = (e) => {
    var _a;
    if (e.key !== "Escape" || !open() || !(rootEl == null ? void 0 : rootEl.contains(e.target))) return;
    open.set(false);
    (_a = rootEl.querySelector(".ui-select-trigger")) == null ? void 0 : _a.focus();
  };
  const refRoot = (el) => {
    rootEl = el;
    document.addEventListener("click", onDocClick);
    document.addEventListener("keydown", onDocKey);
    return () => {
      document.removeEventListener("click", onDocClick);
      document.removeEventListener("keydown", onDocKey);
      rootEl = null;
    };
  };
  {
    const __f1 = document.createDocumentFragment();
    const __el2 = createEl("div", __f1);
    effect(() => {
      const __v = props.id;
      if (__v == null) __el2.removeAttribute("id");
      else __el2.id = __v;
    });
    __ref(__el2, refRoot);
    effect(() => {
      __el2.className = stringify(cx("ui-select", open() && "open", props.className));
    });
    effect(() => {
      const __v = isMulti() || void 0;
      if (__v === false || __v == null) __el2.removeAttribute("data-multiple");
      else __el2.setAttribute("data-multiple", stringify(__v));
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
    const __el3 = createEl("button", __el2);
    __el3.setAttribute("type", "button");
    __el3.setAttribute("class", "ui-select-trigger");
    __el3.setAttribute("aria-haspopup", "listbox");
    effect(() => {
      const __v = open() ? "true" : "false";
      if (__v === false || __v == null) __el3.removeAttribute("aria-expanded");
      else __el3.setAttribute("aria-expanded", stringify(__v));
    });
    __el3.addEventListener("click", (e) => {
      e.stopPropagation();
      open.set(!open());
    });
    const __el4 = createEl("span", __el3);
    __el4.setAttribute("class", "ui-select-value");
    insert(__el4, () => labelText());
    __el3.appendChild(__el4);
    const __el5 = createEl("span", __el3);
    __el5.setAttribute("class", "caret ui-icon");
    const __props6 = {};
    place(__el5, __component(() => IconCaret(__props6)));
    __el3.appendChild(__el5);
    __el2.appendChild(__el3);
    const __el7 = createEl("div", __el2);
    __el7.setAttribute("class", "ui-select-menu");
    __el7.setAttribute("role", "listbox");
    when(__el7, () => searchable(), () => {
      const __f8 = document.createDocumentFragment();
      const __el9 = createEl("input", __f8);
      __el9.setAttribute("class", "ui-select-search");
      __el9.setAttribute("placeholder", "搜索…");
      effect(() => {
        const __v = query();
        if (__v == null) __el9.removeAttribute("value");
        else __el9.value = __v;
      });
      __el9.addEventListener("input", (e) => query.set(e.target.value));
      __f8.appendChild(__el9);
      return __f8;
    }, null);
    each(__el7, () => filtered(), (git) => {
      const o = git;
      const isSel = () => selected().includes(o.value);
      const __f10 = document.createDocumentFragment();
      const __el11 = createEl("div", __f10);
      effect(() => {
        __el11.className = stringify(cx("ui-select-option", isMulti() && "multi"));
      });
      __el11.setAttribute("role", "option");
      effect(() => {
        const __v = o.value;
        if (__v === false || __v == null) __el11.removeAttribute("data-val");
        else __el11.setAttribute("data-val", stringify(__v));
      });
      effect(() => {
        const __v = isSel() ? "true" : "false";
        if (__v === false || __v == null) __el11.removeAttribute("aria-selected");
        else __el11.setAttribute("aria-selected", stringify(__v));
      });
      __el11.addEventListener("click", (e) => {
        e.stopPropagation();
        onOptionClick(o);
      });
      insert(__el11, () => o.label);
      when(__el11, () => isMulti(), () => {
        const __f12 = document.createDocumentFragment();
        const __el13 = createEl("span", __f12);
        __el13.setAttribute("class", "check ui-icon");
        const __props14 = { get strokeWidth() {
          return 2.4;
        } };
        place(__el13, __component(() => IconCheck(__props14)));
        __f12.appendChild(__el13);
        return __f12;
      }, null);
      __f10.appendChild(__el11);
      return __f10;
    });
    __el2.appendChild(__el7);
    __f1.appendChild(__el2);
    return __f1;
  }
}
function toSize(v) {
  return v == null ? void 0 : typeof v === "number" ? v + "px" : v;
}
function shapeStyleOf(shape, width, height) {
  const s = {};
  const w = toSize(width);
  const h = toSize(height);
  if (shape === "circle") {
    s.width = w ?? h ?? "40px";
    s.height = h ?? w ?? "40px";
    s.borderRadius = "50%";
  } else if (shape === "text") {
    s.height = h ?? "14px";
    if (w) s.width = w;
  } else {
    if (w) s.width = w;
    if (h) s.height = h;
  }
  return s;
}
function Skeleton(props) {
  const shape = () => props.shape ?? "rect";
  const active = () => props.active ?? true;
  {
    const __f1 = document.createDocumentFragment();
    const __el2 = createEl("div", __f1);
    effect(() => {
      const __v = props.id;
      if (__v == null) __el2.removeAttribute("id");
      else __el2.id = __v;
    });
    effect(() => {
      __el2.className = stringify(cx("ui-skeleton", props.className));
    });
    __el2.setAttribute("role", "presentation");
    effect(() => {
      const __v = active() ? "true" : "false";
      if (__v === false || __v == null) __el2.removeAttribute("data-active");
      else __el2.setAttribute("data-active", stringify(__v));
    });
    effect(() => {
      const __s = mergeStyle(
        shapeStyleOf(shape(), props.width, props.height),
        props.style
      );
      if (typeof __s === "string") __el2.setAttribute("style", __s);
      else Object.assign(__el2.style, __s);
    });
    __f1.appendChild(__el2);
    return __f1;
  }
}
function Slider(props) {
  const min = () => Number(props.min ?? 0);
  const max = () => Number(props.max ?? 100);
  const step = () => Number(props.step ?? 1);
  const isControlled = () => props.value != null;
  const fmt2 = () => props.format ?? "num";
  const minLabel = () => props.minLabel ?? "最小值";
  const maxLabel = () => props.maxLabel ?? "最大值";
  const dv = () => isControlled() ? props.value : props.defaultValue != null ? props.defaultValue : [min(), max()];
  const loInner = signal(Math.min(dv()[0], dv()[1]));
  const hiInner = signal(Math.max(dv()[0], dv()[1]));
  const lo = () => isControlled() ? Math.min(props.value[0], props.value[1]) : loInner();
  const hi = () => isControlled() ? Math.max(props.value[0], props.value[1]) : hiInner();
  const pct = (v) => (v - min()) / (max() - min() || 1) * 100;
  const decimalsOf = (n) => {
    const s = String(n);
    const i = s.indexOf(".");
    return i < 0 ? 0 : s.length - i - 1;
  };
  const snapStep = (v, floor, ceil, s) => {
    const st = s || 1;
    const snapped = floor + Math.round((v - floor) / st) * st;
    const d = Math.max(decimalsOf(floor), decimalsOf(st));
    const val = d > 0 ? Number(snapped.toFixed(d)) : snapped;
    return Math.min(ceil, Math.max(floor, val));
  };
  const fmtVal = (v) => {
    const f = fmt2();
    if (typeof f === "function") return f(v);
    if (f === "pct") return (v >= 0 ? "+" : "") + v.toFixed(1) + "%";
    return String(v);
  };
  const setHandle = (handle, nv) => {
    var _a;
    nv = Math.min(max(), Math.max(min(), nv));
    let next;
    if (handle === 0) {
      const n = Math.min(nv, hi());
      if (!isControlled()) loInner.set(n);
      next = [n, hi()];
    } else {
      const n = Math.max(nv, lo());
      if (!isControlled()) hiInner.set(n);
      next = [lo(), n];
    }
    (_a = props.onChange) == null ? void 0 : _a.call(props, next);
  };
  const startDrag = (handle) => (e) => {
    e.preventDefault();
    const track = e.currentTarget.parentElement;
    const move = (ev) => {
      const rect = track.getBoundingClientRect();
      const ratio = Math.min(1, Math.max(0, (ev.clientX - rect.left) / rect.width));
      let nv = min() + ratio * (max() - min());
      nv = snapStep(nv, min(), max(), step());
      setHandle(handle, nv);
    };
    const up = () => {
      document.removeEventListener("pointermove", move);
      document.removeEventListener("pointerup", up);
    };
    document.addEventListener("pointermove", move);
    document.addEventListener("pointerup", up);
  };
  const onKey = (handle) => (e) => {
    const k = e.key;
    let nv;
    if (k === "ArrowLeft" || k === "ArrowDown") nv = (handle === 0 ? lo() : hi()) - step();
    else if (k === "ArrowRight" || k === "ArrowUp") nv = (handle === 0 ? lo() : hi()) + step();
    else if (k === "Home") nv = min();
    else if (k === "End") nv = max();
    else return;
    e.preventDefault();
    setHandle(handle, nv);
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
      __el2.className = stringify(cx("ui-slider-wrap", props.className));
    });
    effect(() => {
      const __s = props.style;
      if (typeof __s === "string") __el2.setAttribute("style", __s);
      else Object.assign(__el2.style, __s);
    });
    const __el3 = createEl("div", __el2);
    __el3.setAttribute("class", "ui-slider");
    const __el4 = createEl("div", __el3);
    __el4.setAttribute("class", "ui-slider-track");
    const __el5 = createEl("div", __el4);
    __el5.setAttribute("class", "ui-slider-fill");
    effect(() => {
      const __s = {
        left: pct(lo()) + "%",
        width: pct(hi()) - pct(lo()) + "%"
      };
      if (typeof __s === "string") __el5.setAttribute("style", __s);
      else Object.assign(__el5.style, __s);
    });
    __el4.appendChild(__el5);
    const __el6 = createEl("div", __el4);
    __el6.setAttribute("class", "ui-slider-thumb");
    effect(() => {
      const __v = 0;
      __el6.setAttribute("data-handle", stringify(__v));
    });
    effect(() => {
      const __v = 0;
      __el6.tabIndex = __v;
    });
    __el6.setAttribute("role", "slider");
    effect(() => {
      const __v = min();
      if (__v === false || __v == null) __el6.removeAttribute("aria-valuemin");
      else __el6.setAttribute("aria-valuemin", stringify(__v));
    });
    effect(() => {
      const __v = max();
      if (__v === false || __v == null) __el6.removeAttribute("aria-valuemax");
      else __el6.setAttribute("aria-valuemax", stringify(__v));
    });
    effect(() => {
      const __v = lo();
      if (__v === false || __v == null) __el6.removeAttribute("aria-valuenow");
      else __el6.setAttribute("aria-valuenow", stringify(__v));
    });
    effect(() => {
      const __v = minLabel();
      if (__v === false || __v == null) __el6.removeAttribute("aria-label");
      else __el6.setAttribute("aria-label", stringify(__v));
    });
    effect(() => {
      const __s = { left: pct(lo()) + "%" };
      if (typeof __s === "string") __el6.setAttribute("style", __s);
      else Object.assign(__el6.style, __s);
    });
    __el6.addEventListener("pointerdown", startDrag(0));
    __el6.addEventListener("keydown", onKey(0));
    __el4.appendChild(__el6);
    const __el7 = createEl("div", __el4);
    __el7.setAttribute("class", "ui-slider-thumb");
    effect(() => {
      const __v = 1;
      __el7.setAttribute("data-handle", stringify(__v));
    });
    effect(() => {
      const __v = 0;
      __el7.tabIndex = __v;
    });
    __el7.setAttribute("role", "slider");
    effect(() => {
      const __v = min();
      if (__v === false || __v == null) __el7.removeAttribute("aria-valuemin");
      else __el7.setAttribute("aria-valuemin", stringify(__v));
    });
    effect(() => {
      const __v = max();
      if (__v === false || __v == null) __el7.removeAttribute("aria-valuemax");
      else __el7.setAttribute("aria-valuemax", stringify(__v));
    });
    effect(() => {
      const __v = hi();
      if (__v === false || __v == null) __el7.removeAttribute("aria-valuenow");
      else __el7.setAttribute("aria-valuenow", stringify(__v));
    });
    effect(() => {
      const __v = maxLabel();
      if (__v === false || __v == null) __el7.removeAttribute("aria-label");
      else __el7.setAttribute("aria-label", stringify(__v));
    });
    effect(() => {
      const __s = { left: pct(hi()) + "%" };
      if (typeof __s === "string") __el7.setAttribute("style", __s);
      else Object.assign(__el7.style, __s);
    });
    __el7.addEventListener("pointerdown", startDrag(1));
    __el7.addEventListener("keydown", onKey(1));
    __el4.appendChild(__el7);
    __el3.appendChild(__el4);
    __el2.appendChild(__el3);
    const __el8 = createEl("div", __el2);
    __el8.setAttribute("class", "ui-slider-vals");
    const __el9 = createEl("span", __el8);
    __el9.setAttribute("class", "s-min");
    insert(__el9, () => fmtVal(lo()));
    __el8.appendChild(__el9);
    const __el10 = createEl("span", __el8);
    __el10.setAttribute("class", "s-max");
    insert(__el10, () => fmtVal(hi()));
    __el8.appendChild(__el10);
    __el2.appendChild(__el8);
    __f1.appendChild(__el2);
    return __f1;
  }
}
function Stat(props) {
  const label = () => props.label;
  const value = () => props.value;
  const prefix = () => props.prefix;
  const suffix = () => props.suffix;
  const delta = () => props.delta;
  const trend = () => props.trend;
  {
    const __f1 = document.createDocumentFragment();
    const __el2 = createEl("div", __f1);
    effect(() => {
      const __v = props.id;
      if (__v == null) __el2.removeAttribute("id");
      else __el2.id = __v;
    });
    effect(() => {
      __el2.className = stringify(cx("ui-stat", props.className));
    });
    effect(() => {
      const __s = props.style;
      if (typeof __s === "string") __el2.setAttribute("style", __s);
      else Object.assign(__el2.style, __s);
    });
    when(__el2, () => label() != null, () => {
      const __f3 = document.createDocumentFragment();
      const __el4 = createEl("span", __f3);
      __el4.setAttribute("class", "label");
      insert(__el4, () => String(label()));
      __f3.appendChild(__el4);
      return __f3;
    }, null);
    when(__el2, () => value() != null, () => {
      const __f5 = document.createDocumentFragment();
      const __el6 = createEl("span", __f5);
      effect(() => {
        __el6.className = stringify(cx("value", "ui-num", trend() && "ui-num--" + trend()));
      });
      effect(() => {
        const __v = trend();
        if (__v === false || __v == null) __el6.removeAttribute("data-num");
        else __el6.setAttribute("data-num", stringify(__v));
      });
      insert(__el6, () => (prefix() ?? "") + String(value()) + (suffix() ?? ""));
      __f5.appendChild(__el6);
      return __f5;
    }, null);
    when(__el2, () => delta() != null, () => {
      const __f7 = document.createDocumentFragment();
      const __el8 = createEl("span", __f7);
      effect(() => {
        __el8.className = stringify(cx("delta", trend() && "ui-num--" + trend()));
      });
      effect(() => {
        const __v = trend();
        if (__v === false || __v == null) __el8.removeAttribute("data-num");
        else __el8.setAttribute("data-num", stringify(__v));
      });
      insert(__el8, () => String(delta()));
      __f7.appendChild(__el8);
      return __f7;
    }, null);
    __f1.appendChild(__el2);
    return __f1;
  }
}
function Steps(props) {
  const isControlled = () => props.current != null;
  const clickable = () => props.clickable ?? true;
  const inner = signal(Number(props.defaultCurrent ?? 0));
  const cur = () => isControlled() ? Number(props.current) : inner();
  const stepsArr = () => props.steps || [];
  const seq = () => {
    const steps = stepsArr();
    const out = [];
    steps.forEach((_, i) => {
      out.push({ line: false, index: i });
      if (i < steps.length - 1) out.push({ line: true, index: i });
    });
    return out;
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
      __el2.className = stringify(cx("ui-steps", props.className));
    });
    effect(() => {
      const __s = props.style;
      if (typeof __s === "string") __el2.setAttribute("style", __s);
      else Object.assign(__el2.style, __s);
    });
    each(__el2, () => seq(), (git) => {
      const __f3 = document.createDocumentFragment();
      when(__f3, () => git.line, () => {
        const __f4 = document.createDocumentFragment();
        const __el5 = createEl("span", __f4);
        __el5.setAttribute("class", "ui-step-line");
        __f4.appendChild(__el5);
        return __f4;
      }, () => {
        const __f6 = document.createDocumentFragment();
        const __el7 = createEl("div", __f6);
        effect(() => {
          __el7.className = stringify(cx(
            "ui-step",
            git.index < cur() && "is-done",
            git.index === cur() && "is-current",
            clickable() && "is-clickable"
          ));
        });
        effect(() => {
          const __v = git.index;
          if (__v === false || __v == null) __el7.removeAttribute("data-step");
          else __el7.setAttribute("data-step", stringify(__v));
        });
        __el7.addEventListener("click", () => {
          var _a;
          if (!clickable()) return;
          if (!isControlled()) inner.set(git.index);
          (_a = props.onChange) == null ? void 0 : _a.call(props, git.index);
        });
        const __el8 = createEl("span", __el7);
        __el8.setAttribute("class", "ui-step-dot");
        when(__el8, () => git.index < cur(), () => {
          const __f9 = document.createDocumentFragment();
          const __props10 = { get strokeWidth() {
            return 3;
          } };
          place(__f9, __component(() => IconCheck(__props10)));
          return __f9;
        }, () => {
          const __f11 = document.createDocumentFragment();
          insert(__f11, () => "" + (git.index + 1));
          return __f11;
        });
        __el7.appendChild(__el8);
        const __el12 = createEl("span", __el7);
        __el12.setAttribute("class", "ui-step-text");
        const __el13 = createEl("span", __el12);
        __el13.setAttribute("class", "ui-step-title");
        insert(__el13, () => stepsArr()[git.index].title);
        __el12.appendChild(__el13);
        when(__el12, () => stepsArr()[git.index].desc != null, () => {
          const __f14 = document.createDocumentFragment();
          const __el15 = createEl("span", __f14);
          __el15.setAttribute("class", "ui-step-desc");
          insert(__el15, () => stepsArr()[git.index].desc);
          __f14.appendChild(__el15);
          return __f14;
        }, null);
        __el7.appendChild(__el12);
        __f6.appendChild(__el7);
        return __f6;
      });
      return __f3;
    });
    __f1.appendChild(__el2);
    return __f1;
  }
}
function Switch(props) {
  const isControlled = () => props.checked != null;
  const size = () => props.size ?? "md";
  const disabled = () => props.disabled ?? false;
  const inner = signal(!!(props.defaultChecked ?? false));
  const on = () => isControlled() ? !!props.checked : inner();
  {
    const __f1 = document.createDocumentFragment();
    const __el2 = createEl("button", __f1);
    effect(() => {
      const __v = props.id;
      if (__v == null) __el2.removeAttribute("id");
      else __el2.id = __v;
    });
    __el2.setAttribute("type", "button");
    __el2.setAttribute("role", "switch");
    effect(() => {
      __el2.className = stringify(cx("ui-switch", size() !== "md" && "ui-size-" + size(), props.className));
    });
    effect(() => {
      const __v = on() ? "true" : "false";
      if (__v === false || __v == null) __el2.removeAttribute("aria-checked");
      else __el2.setAttribute("aria-checked", stringify(__v));
    });
    effect(() => {
      const __v = props.label;
      if (__v === false || __v == null) __el2.removeAttribute("aria-label");
      else __el2.setAttribute("aria-label", stringify(__v));
    });
    effect(() => {
      __el2.disabled = disabled();
    });
    effect(() => {
      const __s = props.style;
      if (typeof __s === "string") __el2.setAttribute("style", __s);
      else Object.assign(__el2.style, __s);
    });
    __el2.addEventListener("click", () => {
      var _a;
      if (disabled()) return;
      const next = !on();
      if (!isControlled()) inner.set(next);
      (_a = props.onChange) == null ? void 0 : _a.call(props, next);
    });
    __f1.appendChild(__el2);
    return __f1;
  }
}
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
function Toast(props) {
  const show = () => props.show ?? false;
  {
    const __f1 = document.createDocumentFragment();
    const __el2 = createEl("div", __f1);
    effect(() => {
      const __v = props.id;
      if (__v == null) __el2.removeAttribute("id");
      else __el2.id = __v;
    });
    effect(() => {
      __el2.className = stringify(cx("ui-toast", "ui-glass", show() && "show", props.className));
    });
    __el2.setAttribute("role", "status");
    __el2.setAttribute("aria-live", "polite");
    effect(() => {
      const __s = props.style;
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
      return ((_a = props.children) == null ? void 0 : _a.call(props)) ?? props.content;
    });
    __f1.appendChild(__el2);
    return __f1;
  }
}
let tipSeq = 0;
function Tooltip(props) {
  const variant = () => props.variant ?? "surface";
  const placement = () => props.placement ?? "top";
  const isControlled = () => props.open != null;
  const inner = signal(!!(props.defaultOpen ?? false));
  const shown = () => isControlled() ? !!props.open : inner();
  const delay = () => props.delay ?? 0;
  const disabled = () => props.disabled ?? false;
  const defaultTipId = "tip-" + ++tipSeq;
  const tipId = () => props.id || defaultTipId;
  const setOpen = (v) => {
    var _a;
    if (disabled()) return;
    if (!isControlled()) inner.set(v);
    (_a = props.onOpenChange) == null ? void 0 : _a.call(props, v);
  };
  let showTimer;
  let hideTimer;
  const clearTimers = () => {
    if (showTimer) window.clearTimeout(showTimer);
    if (hideTimer) window.clearTimeout(hideTimer);
  };
  const show = () => {
    if (disabled()) return;
    clearTimers();
    showTimer = window.setTimeout(() => setOpen(true), Number(delay()));
  };
  const hide = () => {
    clearTimers();
    hideTimer = window.setTimeout(() => setOpen(false), 120);
  };
  let rootEl = null;
  let detach = null;
  const refCb = (el) => {
    rootEl = el;
    const trigger = el.firstElementChild;
    effect(() => {
      const off = disabled();
      if (detach) {
        detach();
        detach = null;
      }
      if (off || !trigger) return;
      trigger.setAttribute("aria-describedby", tipId());
      const onFocusIn = () => show();
      const onFocusOut = (e) => {
        if (el.contains(e.relatedTarget)) return;
        hide();
      };
      el.addEventListener("focusin", onFocusIn);
      el.addEventListener("focusout", onFocusOut);
      detach = () => {
        trigger.removeAttribute("aria-describedby");
        el.removeEventListener("focusin", onFocusIn);
        el.removeEventListener("focusout", onFocusOut);
        rootEl = null;
      };
    });
    return () => {
      clearTimers();
      if (detach) {
        detach();
        detach = null;
      }
      rootEl = null;
    };
  };
  {
    const __f1 = document.createDocumentFragment();
    const __el2 = createEl("span", __f1);
    effect(() => {
      __el2.className = stringify(cx(
        "ui-tip",
        variant() === "surface" && "ui-tip--surface",
        placement() !== "top" && "ui-tip--" + placement(),
        shown() && "is-open",
        // 契约 tooltip.api.md：className 透传到根 span（此前漏接，导致外部布局类失效）
        props.className
      ));
    });
    effect(() => {
      const __s = props.style;
      if (typeof __s === "string") __el2.setAttribute("style", __s);
      else Object.assign(__el2.style, __s);
    });
    __el2.addEventListener("mouseenter", show);
    __el2.addEventListener("mouseleave", hide);
    __el2.addEventListener("keydown", (e) => {
      var _a, _b;
      if (e.key === "Escape" && shown()) {
        setOpen(false);
        (_b = (_a = rootEl == null ? void 0 : rootEl.firstElementChild) == null ? void 0 : _a.focus) == null ? void 0 : _b.call(_a);
      }
    });
    __ref(__el2, refCb);
    insert(__el2, () => {
      var _a;
      return (_a = props.children) == null ? void 0 : _a.call(props);
    });
    const __el3 = createEl("span", __el2);
    __el3.setAttribute("class", "bubble");
    __el3.setAttribute("role", "tooltip");
    effect(() => {
      const __v = tipId();
      if (__v == null) __el3.removeAttribute("id");
      else __el3.id = __v;
    });
    effect(() => {
      const __v = !shown();
      if (__v === false || __v == null) __el3.removeAttribute("aria-hidden");
      else __el3.setAttribute("aria-hidden", stringify(__v));
    });
    insert(__el3, () => props.content);
    __el2.appendChild(__el3);
    __f1.appendChild(__el2);
    return __f1;
  }
}
function allParentKeys(nodes, acc = []) {
  (nodes || []).forEach((n) => {
    if (n.children && n.children.length) {
      acc.push(n.key);
      allParentKeys(n.children, acc);
    }
  });
  return acc;
}
function Tree(props) {
  const checkable = () => props.checkable ?? true;
  const expControlled = () => props.expandedKeys != null;
  const chkControlled = () => props.checkedKeys != null;
  const expInner = signal(
    expControlled() ? [...props.expandedKeys] : props.defaultExpandedKeys != null ? [...props.defaultExpandedKeys] : allParentKeys(props.data)
  );
  const expSet = () => new Set(expControlled() ? props.expandedKeys || [] : expInner());
  const chkInner = signal(
    chkControlled() ? [...props.checkedKeys] : props.defaultCheckedKeys != null ? [...props.defaultCheckedKeys] : []
  );
  const chkSet = () => new Set(chkControlled() ? props.checkedKeys || [] : chkInner());
  const toggleExpand = (node) => {
    var _a;
    const set = new Set(expSet());
    const wasOpen = set.has(node.key);
    if (wasOpen) set.delete(node.key);
    else set.add(node.key);
    if (!expControlled()) expInner.set([...set]);
    (_a = props.onExpand) == null ? void 0 : _a.call(props, [...set], { key: node.key, expanded: !wasOpen });
  };
  const toggleCheck = (node) => {
    var _a;
    const set = new Set(chkSet());
    const wasOn = set.has(node.key);
    if (wasOn) set.delete(node.key);
    else set.add(node.key);
    if (!chkControlled()) chkInner.set([...set]);
    (_a = props.onCheck) == null ? void 0 : _a.call(props, [...set], { key: node.key, checked: !wasOn });
  };
  const renderNode = (node) => {
    const label = () => node.label;
    const key = () => node.key;
    const count = () => node.count;
    const children = () => node.children;
    const hasChildren = () => !!(children() && children().length);
    const isOpen = () => expSet().has(key());
    const isOn = () => chkSet().has(key());
    const ariaExpanded = () => !hasChildren() ? void 0 : isOpen() ? "true" : "false";
    {
      const __f1 = document.createDocumentFragment();
      const __el2 = createEl("li", __f1);
      effect(() => {
        __el2.className = stringify(cx("ui-tree-node", !hasChildren() && "ui-tree-leaf", !isOpen() && "is-collapsed"));
      });
      __el2.setAttribute("role", "treeitem");
      effect(() => {
        const __v = ariaExpanded();
        if (__v === false || __v == null) __el2.removeAttribute("aria-expanded");
        else __el2.setAttribute("aria-expanded", stringify(__v));
      });
      const __el3 = createEl("div", __el2);
      __el3.setAttribute("class", "ui-tree-row");
      __el3.addEventListener("click", (e) => {
        if (e.target.closest(".ui-tree-check")) return;
        if (hasChildren()) toggleExpand(node);
      });
      const __el4 = createEl("span", __el3);
      __el4.setAttribute("class", "ui-tree-caret ui-icon");
      __el4.addEventListener("click", (e) => {
        e.stopPropagation();
        if (hasChildren()) toggleExpand(node);
      });
      const __props5 = { get strokeWidth() {
        return 2.4;
      } };
      place(__el4, __component(() => IconCaret(__props5)));
      __el3.appendChild(__el4);
      when(__el3, () => checkable(), () => {
        const __f6 = document.createDocumentFragment();
        const __el7 = createEl("input", __f6);
        __el7.setAttribute("class", "ui-tree-check");
        __el7.setAttribute("type", "checkbox");
        effect(() => {
          __el7.checked = isOn();
        });
        effect(() => {
          const __v = "选择 " + label();
          if (__v === false || __v == null) __el7.removeAttribute("aria-label");
          else __el7.setAttribute("aria-label", stringify(__v));
        });
        __el7.addEventListener("click", (e) => e.stopPropagation());
        __el7.addEventListener("change", (e) => {
          toggleCheck(node);
          e.target.checked = isOn();
        });
        __f6.appendChild(__el7);
        return __f6;
      }, null);
      const __el8 = createEl("span", __el3);
      __el8.setAttribute("class", "ui-tree-label");
      insert(__el8, () => label());
      __el3.appendChild(__el8);
      when(__el3, () => count() != null, () => {
        const __f9 = document.createDocumentFragment();
        const __el10 = createEl("span", __f9);
        __el10.setAttribute("class", "ui-tree-count");
        insert(__el10, () => "" + count());
        __f9.appendChild(__el10);
        return __f9;
      }, null);
      __el2.appendChild(__el3);
      when(__el2, () => hasChildren() && isOpen(), () => {
        const __f11 = document.createDocumentFragment();
        const __el12 = createEl("ul", __f11);
        __el12.setAttribute("class", "ui-tree-children");
        each(__el12, () => children() || [], (gc) => {
          const __f13 = document.createDocumentFragment();
          insert(__f13, () => renderNode(gc));
          return __f13;
        });
        __f11.appendChild(__el12);
        return __f11;
      }, null);
      __f1.appendChild(__el2);
      return __f1;
    }
  };
  const ariaLabel = () => props["aria-label"] ?? "树";
  {
    const __f14 = document.createDocumentFragment();
    const __el15 = createEl("div", __f14);
    effect(() => {
      const __v = props.id;
      if (__v == null) __el15.removeAttribute("id");
      else __el15.id = __v;
    });
    effect(() => {
      __el15.className = stringify(cx("ui-tree", props.className));
    });
    __el15.setAttribute("role", "tree");
    effect(() => {
      const __v = ariaLabel();
      if (__v === false || __v == null) __el15.removeAttribute("aria-label");
      else __el15.setAttribute("aria-label", stringify(__v));
    });
    effect(() => {
      const __s = props.style;
      if (typeof __s === "string") __el15.setAttribute("style", __s);
      else Object.assign(__el15.style, __s);
    });
    const __el16 = createEl("ul", __el15);
    __el16.setAttribute("class", "ui-tree-children");
    each(__el16, () => props.data, (gn) => {
      const __f17 = document.createDocumentFragment();
      insert(__f17, () => renderNode(gn));
      return __f17;
    });
    __el15.appendChild(__el16);
    __f14.appendChild(__el15);
    return __f14;
  }
}
function VirtualTable(props) {
  const total = () => props.rows.length;
  const range2 = signal([0, 0]);
  const gridStyle = () => {
    const cols = props.columns;
    return { gridTemplateColumns: cols.map((c) => c.width || "1fr").join(" ") };
  };
  const recompute = (scrollTop, clientHeight) => {
    const ch = clientHeight || 320;
    const t = total();
    const rh = Number(props.rowHeight ?? 33);
    const buf = Number(props.buffer ?? 6);
    const start = Math.floor(scrollTop / rh);
    const vis = Math.ceil(ch / rh) + buf * 2;
    const s = Math.max(0, start - buf);
    const e = Math.min(t, s + vis);
    range2.set([s, e]);
  };
  const windowIndices = () => {
    const [s, e] = range2();
    const out = [];
    for (let i = s; i < Math.min(e, total()); i++) out.push(i);
    return out;
  };
  const refVt = (el) => {
    const onResize = () => recompute(el.scrollTop, el.clientHeight);
    const windowEffect = effect(onResize);
    window.addEventListener("resize", onResize);
    return () => {
      windowEffect.dispose();
      window.removeEventListener("resize", onResize);
    };
  };
  const renderRows = () => {
    const __f1 = document.createDocumentFragment();
    each(__f1, () => windowIndices(), (i) => {
      const row = () => props.rows[i];
      const rh = () => Number(props.rowHeight ?? 33);
      const __f2 = document.createDocumentFragment();
      const __el3 = createEl("div", __f2);
      __el3.setAttribute("class", "ui-vtable-row");
      effect(() => {
        const __s = { ...gridStyle(), transform: `translateY(${i * rh()}px)` };
        if (typeof __s === "string") __el3.setAttribute("style", __s);
        else Object.assign(__el3.style, __s);
      });
      each(__el3, () => props.columns, (col) => {
        const trend = () => {
          var _a;
          return row() ? (_a = col.trend) == null ? void 0 : _a.call(col, row()) : void 0;
        };
        const __f4 = document.createDocumentFragment();
        const __el5 = createEl("span", __f4);
        effect(() => {
          __el5.className = stringify(cx(
            col.sticky && "sticky-col",
            col.numeric && "ui-num",
            trend() && `ui-num--${trend()}`
          ));
        });
        effect(() => {
          const __v = col.numeric || void 0;
          if (__v === false || __v == null) __el5.removeAttribute("data-num");
          else __el5.setAttribute("data-num", stringify(__v));
        });
        insert(__el5, () => {
          var _a;
          return (_a = row()) == null ? void 0 : _a[col.key];
        });
        __f4.appendChild(__el5);
        return __f4;
      });
      __f2.appendChild(__el3);
      return __f2;
    }, (i) => i);
    return __f1;
  };
  const ariaLabel = () => props.ariaLabel;
  {
    const __f10 = document.createDocumentFragment();
    const __el11 = createEl("div", __f10);
    effect(() => {
      const __v = props.id;
      if (__v == null) __el11.removeAttribute("id");
      else __el11.id = __v;
    });
    __ref(__el11, refVt);
    effect(() => {
      __el11.className = stringify(cx("ui-vtable", props.className));
    });
    effect(() => {
      const __s = props.style;
      if (typeof __s === "string") __el11.setAttribute("style", __s);
      else Object.assign(__el11.style, __s);
    });
    effect(() => {
      const __v = ariaLabel();
      if (__v === false || __v == null) __el11.removeAttribute("aria-label");
      else __el11.setAttribute("aria-label", stringify(__v));
    });
    __el11.addEventListener("scroll", (e) => {
      const el = e.currentTarget;
      recompute(el.scrollTop, el.clientHeight);
    });
    const __el12 = createEl("div", __el11);
    __el12.setAttribute("class", "ui-vtable-head");
    effect(() => {
      const __s = gridStyle();
      if (typeof __s === "string") __el12.setAttribute("style", __s);
      else Object.assign(__el12.style, __s);
    });
    each(__el12, () => props.columns, (col) => {
      const __f13 = document.createDocumentFragment();
      const __el14 = createEl("span", __f13);
      effect(() => {
        __el14.className = stringify(cx(col.sticky && "sticky-col"));
      });
      effect(() => {
        const __v = col.numeric || void 0;
        if (__v === false || __v == null) __el14.removeAttribute("data-num");
        else __el14.setAttribute("data-num", stringify(__v));
      });
      insert(__el14, () => col.title);
      __f13.appendChild(__el14);
      return __f13;
    });
    __el11.appendChild(__el12);
    const __el15 = createEl("div", __el11);
    __el15.setAttribute("class", "ui-vtable-viewport");
    effect(() => {
      const __s = { height: `${total() * Number(props.rowHeight ?? 33)}px` };
      if (typeof __s === "string") __el15.setAttribute("style", __s);
      else Object.assign(__el15.style, __s);
    });
    insert(__el15, () => renderRows());
    __el11.appendChild(__el15);
    __f10.appendChild(__el11);
    const __el16 = createEl("div", __f10);
    __el16.setAttribute("class", "ui-vtable-meta");
    __el16.appendChild(document.createTextNode("渲染 "));
    insert(__el16, () => range2()[1] - range2()[0]);
    __el16.appendChild(document.createTextNode(" 行 / 共 "));
    insert(__el16, () => total());
    __el16.appendChild(document.createTextNode(" 行"));
    __f10.appendChild(__el16);
    return __f10;
  }
}
let container$1 = null;
const showS$1 = signal(false);
const contentS$1 = signal("");
const iconS = signal(void 0);
let timer$1 = null;
function ensureMount$1() {
  if (container$1) return;
  container$1 = document.createElement("div");
  document.body.appendChild(container$1);
  mount(
    container$1,
    () => Toast({
      get show() {
        return showS$1();
      },
      get content() {
        return contentS$1();
      },
      get icon() {
        return iconS();
      }
    })
  );
}
function toast(content, options) {
  const duration = (options == null ? void 0 : options.duration) ?? 2400;
  contentS$1.set(content);
  iconS.set(options == null ? void 0 : options.icon);
  ensureMount$1();
  showS$1.set(true);
  if (timer$1) clearTimeout(timer$1);
  if (duration > 0) timer$1 = setTimeout(() => showS$1.set(false), duration);
}
let container = null;
const showS = signal(false);
const contentS = signal("");
const typeS = signal("info");
let timer = null;
function ensureMount() {
  if (container) return;
  container = document.createElement("div");
  document.body.appendChild(container);
  mount(
    container,
    () => Message({
      get show() {
        return showS();
      },
      get type() {
        return typeS();
      },
      get content() {
        return contentS();
      }
    })
  );
}
function showMessage(text, type = "info", duration = 2600) {
  contentS.set(text);
  typeS.set(type);
  ensureMount();
  showS.set(true);
  if (timer) clearTimeout(timer);
  if (duration > 0) timer = setTimeout(() => showS.set(false), duration);
}
export {
  Accordion,
  Avatar,
  Badge,
  Breadcrumb,
  Button,
  Carousel,
  ContextMenu,
  DataTable,
  DatePicker,
  Dialog,
  Drawer,
  Empty,
  Form,
  Input,
  Message,
  NumberInput,
  Pagination,
  Popover,
  Progress,
  Search,
  Segmented,
  Select,
  Skeleton,
  Slider,
  Stat,
  Steps,
  Switch,
  Tabs,
  Tag,
  Toast,
  Tooltip,
  Tree,
  VirtualTable,
  showMessage,
  toast
};
//# sourceMappingURL=plain.js.map
