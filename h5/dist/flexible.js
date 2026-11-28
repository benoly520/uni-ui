function setupRem(options = {}) {
  if (typeof window === "undefined" || typeof document === "undefined") {
    return () => {
    };
  }
  const { designWidth = 375, rootValue = 37.5, maxWidth = 750 } = options;
  const root = document.documentElement;
  const apply = () => {
    const viewportWidth = root.clientWidth || window.innerWidth || designWidth;
    const width = Math.min(viewportWidth, maxWidth);
    root.style.fontSize = `${width / designWidth * rootValue}px`;
  };
  apply();
  window.addEventListener("resize", apply);
  window.addEventListener("orientationchange", apply);
  window.addEventListener("pageshow", apply);
  return () => {
    window.removeEventListener("resize", apply);
    window.removeEventListener("orientationchange", apply);
    window.removeEventListener("pageshow", apply);
  };
}
export {
  setupRem
};
//# sourceMappingURL=flexible.js.map
