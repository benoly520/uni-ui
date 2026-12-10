import { signal, createEl, __ref, effect, stringify, place, __component, insert, each } from "plain";
import { cx, boolAttr } from "./_shared.js";
import { IconCalendar, IconChevronLeft, IconChevronRight } from "./icons.js";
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
  const range = () => props.range ?? false;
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
  const rangeSel = signal(range() ? get() ?? [null, null] : null);
  const dataRange = () => range() ? "" : void 0;
  const setVal = (v) => {
    var _a;
    if (!isControlled()) inner.set(v);
    (_a = props.onChange) == null ? void 0 : _a.call(props, v);
  };
  const triggerText = () => {
    if (range()) {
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
    if (!range()) {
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
  const popAria = () => range() ? "选择日期区间" : "选择日期";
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
    const sel = () => range() ? rangeSel() : get();
    const isStart = () => range() && sel()[0] === v();
    const isEnd = () => range() && sel()[1] === v();
    const inRange = () => {
      if (!range()) return false;
      const s = sel()[0];
      const e = sel()[1];
      return !!s && !!e && parse(s) < d() && d() < parse(e);
    };
    const isSingle = () => !range() && get() === v();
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
        if (range()) rangeSel.set(get() || [null, null]);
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
      if (range()) setVal([fmt(/* @__PURE__ */ new Date()), fmt(/* @__PURE__ */ new Date())]);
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
      if (range()) rangeSel.set([null, null]);
    });
    __el25.appendChild(document.createTextNode("\n            清除\n          "));
    __el23.appendChild(__el25);
    __el9.appendChild(__el23);
    __el4.appendChild(__el9);
    __f3.appendChild(__el4);
    return __f3;
  }
}
export {
  DatePicker
};
//# sourceMappingURL=DatePicker.js.map
