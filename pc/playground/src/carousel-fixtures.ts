/** 轮播演示用的内联 SVG 图片：无外链、无网络依赖，离线预览同样可见。 */
function slide(hex: string, label: string): string {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="450">` +
    `<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1">` +
    `<stop offset="0" stop-color="${hex}"/><stop offset="1" stop-color="#1c1c1e"/>` +
    `</linearGradient></defs><rect width="800" height="450" fill="url(#g)"/>` +
    `<text x="50%" y="50%" fill="#ffffff" font-family="sans-serif" font-size="84" ` +
    `font-weight="600" text-anchor="middle" dominant-baseline="middle">${label}</text></svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

/** 三端演示共用的图片数据，保证用例描述与视觉完全一致。 */
export const carouselItems = [
  { src: slide('#0a84ff', 'uni-ui 01'), alt: '第一张：品牌蓝', title: '品牌蓝' },
  { src: slide('#00c896', 'uni-ui 02'), alt: '第二张：翡翠绿', title: '翡翠绿' },
  { src: slide('#a855f7', 'uni-ui 03'), alt: '第三张：紫菀', title: '紫菀' },
];
