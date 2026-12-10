import { jsx, jsxs } from "react/jsx-runtime";
import { forwardRef, useState, useMemo, useCallback } from "react";
import { cx } from "../utils/cx.js";
import { IconCaret } from "./icons.js";
function parentKeys(nodes, acc = []) {
  var _a;
  for (const n of nodes) {
    if ((_a = n.children) == null ? void 0 : _a.length) {
      acc.push(n.key);
      parentKeys(n.children, acc);
    }
  }
  return acc;
}
const Tree = forwardRef(function Tree2({
  data,
  checkable = true,
  defaultExpandedKeys,
  defaultCheckedKeys,
  expandedKeys,
  checkedKeys,
  onExpand,
  onCheck,
  className,
  style,
  "aria-label": ariaLabel = "树"
}, ref) {
  const isExpControlled = expandedKeys != null;
  const isChkControlled = checkedKeys != null;
  const [expandedInner, setExpandedInner] = useState(
    () => defaultExpandedKeys ?? parentKeys(data)
  );
  const [checkedInner, setCheckedInner] = useState(
    () => defaultCheckedKeys ?? []
  );
  const expanded = isExpControlled ? expandedKeys : expandedInner;
  const checked = isChkControlled ? checkedKeys : checkedInner;
  const expandedSet = useMemo(() => new Set(expanded), [expanded]);
  const checkedSet = useMemo(() => new Set(checked), [checked]);
  const toggleExpand = useCallback(
    (key) => {
      const isOpen = expandedSet.has(key);
      const next = isOpen ? expanded.filter((k) => k !== key) : [...expanded, key];
      if (!isExpControlled) setExpandedInner(next);
      onExpand == null ? void 0 : onExpand(next, { key, expanded: !isOpen });
    },
    [expanded, expandedSet, isExpControlled, onExpand]
  );
  const toggleCheck = useCallback(
    (key) => {
      const isOn = checkedSet.has(key);
      const next = isOn ? checked.filter((k) => k !== key) : [...checked, key];
      if (!isChkControlled) setCheckedInner(next);
      onCheck == null ? void 0 : onCheck(next, { key, checked: !isOn });
    },
    [checked, checkedSet, isChkControlled, onCheck]
  );
  const renderNode = (node) => {
    var _a;
    const hasChildren = !!((_a = node.children) == null ? void 0 : _a.length);
    const isOpen = expandedSet.has(node.key);
    const isOn = checkedSet.has(node.key);
    return /* @__PURE__ */ jsxs(
      "li",
      {
        className: cx(
          "ui-tree-node",
          !hasChildren && "ui-tree-leaf",
          !isOpen && "is-collapsed"
        ),
        role: "treeitem",
        "aria-expanded": hasChildren ? isOpen : void 0,
        children: [
          /* @__PURE__ */ jsxs(
            "div",
            {
              className: "ui-tree-row",
              onClick: (e) => {
                if (e.target.closest(".ui-tree-check")) return;
                if (hasChildren) toggleExpand(node.key);
              },
              children: [
                /* @__PURE__ */ jsx(
                  "span",
                  {
                    className: "ui-tree-caret ui-icon",
                    onClick: (e) => {
                      e.stopPropagation();
                      if (hasChildren) toggleExpand(node.key);
                    },
                    children: /* @__PURE__ */ jsx(IconCaret, { strokeWidth: 2.4 })
                  }
                ),
                checkable && /* @__PURE__ */ jsx(
                  "input",
                  {
                    type: "checkbox",
                    className: "ui-tree-check",
                    checked: isOn,
                    "aria-label": `选择 ${node.label}`,
                    onChange: () => toggleCheck(node.key),
                    onClick: (e) => e.stopPropagation()
                  }
                ),
                /* @__PURE__ */ jsx("span", { className: "ui-tree-label", children: node.label }),
                node.count != null && /* @__PURE__ */ jsx("span", { className: "ui-tree-count", children: node.count })
              ]
            }
          ),
          hasChildren && isOpen && /* @__PURE__ */ jsx("ul", { className: "ui-tree-children", children: node.children.map(renderNode) })
        ]
      },
      node.key
    );
  };
  return /* @__PURE__ */ jsx("div", { className: cx("ui-tree", className), style, ref, role: "tree", "aria-label": ariaLabel, children: /* @__PURE__ */ jsx("ul", { className: "ui-tree-children", children: data.map(renderNode) }) });
});
export {
  Tree
};
//# sourceMappingURL=Tree.js.map
