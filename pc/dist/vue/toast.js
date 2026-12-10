import { reactive, createApp, h } from "vue";
import _sfc_main from "./Toast.vue.js";
const state = reactive({
  show: false,
  content: "",
  icon: void 0
});
let mountEl = null;
let timer = null;
function ensureMount() {
  if (mountEl) return;
  mountEl = document.createElement("div");
  document.body.appendChild(mountEl);
  const app = createApp({
    render: () => h(_sfc_main, {
      show: state.show,
      content: state.content,
      icon: state.icon
    })
  });
  app.mount(mountEl);
}
function toast(content, options) {
  const duration = (options == null ? void 0 : options.duration) ?? 2400;
  state.content = content;
  state.icon = options == null ? void 0 : options.icon;
  ensureMount();
  state.show = true;
  if (timer) clearTimeout(timer);
  if (duration > 0) {
    timer = setTimeout(() => {
      state.show = false;
    }, duration);
  }
}
export {
  toast
};
//# sourceMappingURL=toast.js.map
