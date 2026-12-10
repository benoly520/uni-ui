function carouselIndex(index, count, loop = false) {
  if (!count || !Number.isFinite(index)) return 0;
  const value = Math.trunc(index);
  return loop ? (value % count + count) % count : Math.max(0, Math.min(value, count - 1));
}
function carouselInterval(interval = 3e3) {
  return Number.isFinite(interval) && interval > 0 ? interval : 3e3;
}
function carouselReducedMotion() {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
function carouselKey(event, index, count) {
  if (event.altKey || event.ctrlKey || event.metaKey) return;
  if (event.key === "ArrowLeft") return index - 1;
  if (event.key === "ArrowRight") return index + 1;
  if (event.key === "Home") return 0;
  if (event.key === "End") return count - 1;
}
export {
  carouselIndex,
  carouselInterval,
  carouselKey,
  carouselReducedMotion
};
//# sourceMappingURL=carousel.js.map
