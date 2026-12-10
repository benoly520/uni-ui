import { place, __component, createEl, effect, stringify, insert } from "plain";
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
export {
  IconCalendar,
  IconCaret,
  IconCheck,
  IconChevronLeft,
  IconChevronRight,
  IconSearch,
  IconTable
};
//# sourceMappingURL=icons.js.map
