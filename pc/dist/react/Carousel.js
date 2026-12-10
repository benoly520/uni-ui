import { jsxs, jsx } from "react/jsx-runtime";
import { useState, useEffect } from "react";
import { carouselIndex, carouselReducedMotion, carouselInterval, carouselKey } from "../utils/carousel.js";
function Carousel(props) {
  const { items, loop = true, autoplay = false } = props;
  const [inner, setInner] = useState(props.defaultIndex ?? 0);
  const [hover, setHover] = useState(false);
  const [focus, setFocus] = useState(false);
  const current = carouselIndex(props.index ?? inner, items.length);
  function select(index) {
    var _a;
    const next = carouselIndex(index, items.length, loop);
    if (!items.length || next === current) return;
    if (props.index === void 0) setInner(next);
    (_a = props.onChange) == null ? void 0 : _a.call(props, next);
  }
  useEffect(() => {
    if (!autoplay || hover || focus || carouselReducedMotion() || items.length < 2 || !loop && current === items.length - 1) return;
    const timer = setInterval(() => select(current + 1), carouselInterval(props.interval));
    return () => clearInterval(timer);
  }, [
    autoplay,
    hover,
    focus,
    items.length,
    loop,
    current,
    props.interval,
    props.onChange,
    props.index
  ]);
  return /* @__PURE__ */ jsxs(
    "div",
    {
      className: ["ui-carousel", props.className].filter(Boolean).join(" "),
      id: props.id,
      style: props.style,
      role: "region",
      "aria-roledescription": "轮播图",
      "aria-label": props.ariaLabel ?? "图片轮播",
      tabIndex: 0,
      onMouseEnter: () => setHover(true),
      onMouseLeave: () => setHover(false),
      onFocus: () => setFocus(true),
      onBlur: (event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setFocus(false);
      },
      onKeyDown: (event) => {
        const next = carouselKey(event, current, items.length);
        if (next !== void 0) {
          event.preventDefault();
          select(next);
        }
      },
      children: [
        /* @__PURE__ */ jsxs("div", { className: "ui-carousel-viewport", "aria-live": autoplay && !hover && !focus ? "off" : "polite", children: [
          items.map((item, i) => /* @__PURE__ */ jsx(
            "div",
            {
              className: "ui-carousel-slide",
              hidden: i !== current,
              role: "group",
              "aria-roledescription": "幻灯片",
              "aria-label": `${i + 1} / ${items.length}`,
              children: /* @__PURE__ */ jsx(
                "img",
                {
                  className: "ui-carousel-image",
                  src: item.src,
                  alt: item.alt ?? "",
                  title: item.title
                }
              )
            },
            i
          )),
          !items.length && /* @__PURE__ */ jsx("div", { className: "ui-carousel-empty", children: "暂无图片" })
        ] }),
        /* @__PURE__ */ jsx(
          "button",
          {
            type: "button",
            className: "ui-carousel-prev",
            "aria-label": "上一张",
            disabled: items.length < 2 || !loop && current === 0,
            onClick: () => select(current - 1),
            children: "‹"
          }
        ),
        /* @__PURE__ */ jsx(
          "button",
          {
            type: "button",
            className: "ui-carousel-next",
            "aria-label": "下一张",
            disabled: items.length < 2 || !loop && current === items.length - 1,
            onClick: () => select(current + 1),
            children: "›"
          }
        ),
        /* @__PURE__ */ jsx("div", { className: "ui-carousel-dots", role: "group", "aria-label": "选择图片", children: items.map((_, i) => /* @__PURE__ */ jsx(
          "button",
          {
            type: "button",
            className: "ui-carousel-dot",
            "aria-label": `第 ${i + 1} 张`,
            "aria-current": i === current ? "true" : "false",
            onClick: () => select(i)
          },
          i
        )) })
      ]
    }
  );
}
export {
  Carousel
};
//# sourceMappingURL=Carousel.js.map
