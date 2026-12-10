import { cx as cx$1 } from "../utils/cx.js";
const cx = cx$1;
function boolAttr(b) {
  return b ? "" : void 0;
}
function mergeStyle(base, extra) {
  if (!extra || typeof extra === "string") return base;
  return { ...base, ...extra };
}
export {
  boolAttr,
  cx,
  mergeStyle
};
//# sourceMappingURL=_shared.js.map
