import { createElement } from "react";
import { createRoot } from "../node_modules/.pnpm/react-dom@18.3.1_react@18.3.1/node_modules/react-dom/client.js";
import { Toast } from "./Toast.js";
let container = null;
let root = null;
let timer = null;
function ensureMount() {
  if (!container) {
    container = document.createElement("div");
    document.body.appendChild(container);
    root = createRoot(container);
  }
  return root;
}
function render(show, content, icon) {
  ensureMount().render(
    createElement(Toast, { show, content, icon })
  );
}
function toast(content, options) {
  const duration = (options == null ? void 0 : options.duration) ?? 2400;
  render(true, content, options == null ? void 0 : options.icon);
  if (timer) clearTimeout(timer);
  if (duration > 0) {
    timer = setTimeout(() => render(false, content, options == null ? void 0 : options.icon), duration);
  }
}
export {
  toast
};
//# sourceMappingURL=toast2.js.map
