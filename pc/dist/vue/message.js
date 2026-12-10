import { reactive, createApp, h } from "vue";
import _sfc_main from "./Message.vue.js";
const state = reactive({
  show: false,
  content: "",
  type: "info"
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
      type: state.type,
      content: state.content
    })
  });
  app.mount(mountEl);
}
function showMessage(content, type = "info", duration = 2600) {
  state.content = content;
  state.type = type;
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
  showMessage
};
//# sourceMappingURL=message.js.map
