import { c as cx } from "./cx-DjYnfFVy.js";
function toNode(value) {
  return typeof value === "string" || typeof value === "number" ? document.createTextNode(String(value)) : value;
}
function contentNodes(content) {
  if (content == null) return [];
  const items = Array.isArray(content) ? content : [content];
  const nodes = [];
  for (const item of items) {
    if (item == null) continue;
    nodes.push(toNode(item));
  }
  return nodes;
}
function createButton(options = {}) {
  if (typeof document === "undefined") {
    throw new Error("createButton 需要在浏览器 DOM 环境中调用");
  }
  let current = options;
  let destroyed = false;
  const el = document.createElement("button");
  function render() {
    const variant = current.variant ?? "primary";
    const size = current.size ?? "medium";
    const block = current.block ?? false;
    const round = current.round ?? false;
    const loading = current.loading ?? false;
    const disabled = current.disabled ?? false;
    const type = current.type ?? "button";
    const isDisabled = disabled || loading;
    el.className = cx(
      "h5-btn",
      `h5-btn--${variant}`,
      size !== "medium" && `h5-btn--${size}`,
      block && "h5-btn--block",
      round && "h5-btn--round",
      loading && "h5-btn--loading",
      current.className
    );
    el.type = type;
    el.disabled = isDisabled;
    if (loading) el.setAttribute("aria-busy", "true");
    else el.removeAttribute("aria-busy");
    if (current.id != null) el.id = current.id;
    else el.removeAttribute("id");
    const nodes = [];
    if (loading) {
      const spinner = document.createElement("span");
      spinner.className = "h5-btn__spinner";
      spinner.setAttribute("aria-hidden", "true");
      nodes.push(spinner);
    } else if (current.icon != null) {
      const icon = document.createElement("span");
      icon.className = "h5-btn__icon";
      icon.append(toNode(current.icon));
      nodes.push(icon);
    }
    nodes.push(...contentNodes(current.children));
    el.replaceChildren(...nodes);
  }
  function handleClick(event) {
    var _a;
    if (el.disabled || current.loading) return;
    (_a = current.onClick) == null ? void 0 : _a.call(current, event);
  }
  el.addEventListener("click", handleClick);
  render();
  return {
    el,
    update(next) {
      if (destroyed) return;
      current = { ...current, ...next };
      render();
    },
    destroy() {
      if (destroyed) return;
      destroyed = true;
      el.removeEventListener("click", handleClick);
      el.remove();
    }
  };
}
export {
  createButton
};
//# sourceMappingURL=vanilla.js.map
