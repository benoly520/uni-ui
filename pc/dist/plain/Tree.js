import { signal, createEl, effect, stringify, each, insert, place, __component, when } from "plain";
import { cx } from "./_shared.js";
import { IconCaret } from "./icons.js";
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
export {
  Tree
};
//# sourceMappingURL=Tree.js.map
