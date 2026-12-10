import { signal, createEl, effect, __ref, stringify, each, insert } from "plain";
import { cx } from "./_shared.js";
function VirtualTable(props) {
  const total = () => props.rows.length;
  const range = signal([0, 0]);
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
    range.set([s, e]);
  };
  const windowIndices = () => {
    const [s, e] = range();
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
    insert(__el16, () => range()[1] - range()[0]);
    __el16.appendChild(document.createTextNode(" 行 / 共 "));
    insert(__el16, () => total());
    __el16.appendChild(document.createTextNode(" 行"));
    __f10.appendChild(__el16);
    return __f10;
  }
}
export {
  VirtualTable
};
//# sourceMappingURL=VirtualTable.js.map
