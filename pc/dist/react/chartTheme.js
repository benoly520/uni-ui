import { useState, useEffect } from "react";
const EMPTY = { brand: "", up: "", down: "", text: "", grid: "", bg: "" };
function uniChartTheme() {
  if (typeof document === "undefined") return EMPTY;
  const cs = getComputedStyle(document.documentElement);
  const g = (n) => cs.getPropertyValue(n).trim();
  return {
    brand: g("--ui-color-brand"),
    up: g("--ui-color-up"),
    down: g("--ui-color-down"),
    text: g("--ui-text-muted"),
    grid: g("--ui-border"),
    bg: g("--ui-bg-elevated")
  };
}
function useChartTheme() {
  const [theme, setTheme] = useState(() => uniChartTheme());
  useEffect(() => {
    if (typeof document === "undefined" || typeof MutationObserver === "undefined") return;
    setTheme(uniChartTheme());
    const obs = new MutationObserver(() => setTheme(uniChartTheme()));
    obs.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme", "data-mkt", "style"]
    });
    return () => obs.disconnect();
  }, []);
  return theme;
}
export {
  uniChartTheme,
  useChartTheme
};
//# sourceMappingURL=chartTheme.js.map
