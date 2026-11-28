import pxtorem from 'postcss-pxtorem';

// 设计基准：375px 设计稿，源码与默认产物均为 1x CSS px。
// 构建额外生成 rem 产物时 rootValue = 37.5（1rem = 37.5px = 视口/10 @375）。
// 说明：
//   - minPixelValue: 2 → 1px 发丝线保留 px；
//   - mediaQuery: false → 媒体查询内的 px 不做转换；
//   - playground 自身布局样式保持 px。
export const DESIGN_WIDTH = 375;
export const ROOT_VALUE = 37.5;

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
