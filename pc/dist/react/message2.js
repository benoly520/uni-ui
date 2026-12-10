import { createElement } from "react";
import { createRoot } from "../node_modules/.pnpm/react-dom@18.3.1_react@18.3.1/node_modules/react-dom/client.js";
import { Message } from "./Message.js";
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
function render(show, text, type) {
  ensureMount().render(createElement(Message, { show, type, content: text }));
}
function showMessage(text, type = "info", duration = 2600) {
  render(true, text, type);
  if (timer) clearTimeout(timer);
  if (duration > 0) {
    timer = setTimeout(() => render(false, text, type), duration);
  }
}
export {
  showMessage
};
//# sourceMappingURL=message2.js.map
