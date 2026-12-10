import { signal, createEl, effect, stringify, each, when, place, __component, insert } from "plain";
import { cx } from "./_shared.js";
import { IconCheck } from "./icons.js";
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
export {
  Steps
};
//# sourceMappingURL=Steps.js.map
