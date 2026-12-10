import { signal, createEl, effect, stringify, each, insert } from "plain";
import { cx } from "./_shared.js";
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
export {
  Pagination
};
//# sourceMappingURL=Pagination.js.map
