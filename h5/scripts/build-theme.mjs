import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import postcss from 'postcss';
import pxtorem from 'postcss-pxtorem';
import { pxtoremOptions } from '../postcss.config.mjs';

// 默认产物：dist/theme.css = 1x CSS px（375 基准），可直接消费或由宿主转换。
// 可选产物：dist/theme.rem.css = rem（rootValue 37.5），供标准 flexible 项目。
// 组件 JS 不携带样式，消费方按需 import 其中一份。
const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const input = resolve(root, 'theme.css');
const pxOutput = resolve(root, 'dist/theme.css');
const remOutput = resolve(root, 'dist/theme.rem.css');

try {
  const css = await readFile(input, 'utf8');

  const remResult = await postcss([pxtorem(pxtoremOptions)]).process(css, {
    from: input,
    to: remOutput,
  });

  await mkdir(dirname(pxOutput), { recursive: true });
  await writeFile(pxOutput, css, 'utf8');
  await writeFile(remOutput, remResult.css, 'utf8');
  console.log('[h5] theme.css -> dist/theme.css（1x px）+ dist/theme.rem.css（rem）');
} catch (error) {
  console.error('[h5] 构建 theme.css 失败', error);
  process.exitCode = 1;
}
