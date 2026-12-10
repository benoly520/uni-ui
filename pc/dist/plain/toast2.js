import { signal, mount } from "plain";
import { Toast } from "./Toast.js";
let container = null;
const showS = signal(false);
const contentS = signal("");
const iconS = signal(void 0);
let timer = null;
function ensureMount() {
  if (container) return;
  container = document.createElement("div");
  document.body.appendChild(container);
  mount(
    container,
    () => Toast({
      get show() {
        return showS();
      },
      get content() {
        return contentS();
      },
      get icon() {
        return iconS();
      }
    })
  );
}
function toast(content, options) {
  const duration = (options == null ? void 0 : options.duration) ?? 2400;
  contentS.set(content);
  iconS.set(options == null ? void 0 : options.icon);
  ensureMount();
  showS.set(true);
  if (timer) clearTimeout(timer);
  if (duration > 0) timer = setTimeout(() => showS.set(false), duration);
}
export {
  toast
};
//# sourceMappingURL=toast2.js.map
