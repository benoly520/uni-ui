import pxtorem from 'postcss-pxtorem';

// 移动端适配基准：
//   · 设计稿宽度 750px，theme.css 使用 2 倍 px；
//   · 构建生成 rem 时 rootValue = 75（1rem = 75 设计 px = 37.5 CSS px @375 视口）；
//   · 构建同时生成 1x px 版本（源码 px ÷ 2），供宿主自定义适配方案使用。
// 说明：
//   - minPixelValue: 2 → 1px 发丝线在两份产物中都保留 px；
//   - mediaQuery: false → 媒体查询内的 px 不做转换（断点仍按物理像素书写）；
//   - playground 自身布局样式保持 px。
export const DESIGN_WIDTH = 750;
export const ROOT_VALUE = 75;
// 源码 px 相对 1x CSS px 的倍数。
export const SOURCE_SCALE = 2;

export const pxtoremOptions = {
  rootValue: ROOT_VALUE,
  unitPrecision: 5,
  propList: ['*'],
  selectorBlackList: ['h5-no-rem'],
  minPixelValue: 2,
  mediaQuery: false,
  exclude: /(node_modules|\/playground\/)/i,
};

export default {
  plugins: [pxtorem(pxtoremOptions)],
};
