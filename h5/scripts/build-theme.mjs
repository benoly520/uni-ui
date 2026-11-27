import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import postcss from 'postcss';
import pxtorem from 'postcss-pxtorem';
import { SOURCE_SCALE, pxtoremOptions } from '../postcss.config.mjs';

// 将根目录 theme.css（750 设计稿、2 倍 px）编译为两份产物：
//   dist/theme.css     → rem，配合标准 html font-size = 视口/10 使用；
//   dist/theme.px.css  → 1x CSS px，供宿主自定义 rem/vw/固定尺寸方案使用。
// 组件 JS 不携带样式，消费方按需 import 其中一份。
const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const input = resolve(root, 'theme.css');
const remOutput = resolve(root, 'dist/theme.css');
const pxOutput = resolve(root, 'dist/theme.px.css');

/**
 * 将源码中的 2 倍设计 px 还原为 1x CSS px。
 * 1px 发丝线保持不变，避免在低 dpr 设备上被缩到不可见。
 */
const toCssPx = {
  postcssPlugin: 'h5-to-css-px',
  Once(root) {
    root.walkDecls((decl) => {
      decl.value = decl.value.replace(/(-?\d*\.?\d+)px/g, (match, raw) => {
        const value = Number(raw);
        if (Math.abs(value) < 2) return match;
        return `${Number((value / SOURCE_SCALE).toFixed(5))}px`;
      });
    });
  },
};

try {
  const css = await readFile(input, 'utf8');

  const remResult = await postcss([pxtorem(pxtoremOptions)]).process(css, {
    from: input,
    to: remOutput,
  });
  const pxResult = await postcss([toCssPx]).process(css, {
    from: input,
    to: pxOutput,
  });

  await mkdir(dirname(remOutput), { recursive: true });
  await writeFile(remOutput, remResult.css, 'utf8');
  await writeFile(pxOutput, pxResult.css, 'utf8');
  console.log('[h5] theme.css -> dist/theme.css（rem）+ dist/theme.px.css（1x px）');
} catch (error) {
  console.error('[h5] 构建 theme.css 失败', error);
  process.exitCode = 1;
}
