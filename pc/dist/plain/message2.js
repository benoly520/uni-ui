import { signal, mount } from "plain";
import { Message } from "./Message.js";
let container = null;
const showS = signal(false);
const contentS = signal("");
const typeS = signal("info");
let timer = null;
function ensureMount() {
  if (container) return;
  container = document.createElement("div");
  document.body.appendChild(container);
  mount(
    container,
    () => Message({
      get show() {
        return showS();
      },
      get type() {
        return typeS();
      },
      get content() {
        return contentS();
      }
    })
  );
}
function showMessage(text, type = "info", duration = 2600) {
  contentS.set(text);
  typeS.set(type);
  ensureMount();
  showS.set(true);
  if (timer) clearTimeout(timer);
  if (duration > 0) timer = setTimeout(() => showS.set(false), duration);
}
export {
  showMessage
};
//# sourceMappingURL=message2.js.map
