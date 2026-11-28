import { createButton, type ButtonOptions } from 'uni-ui-h5/vanilla';

/** 演示用加号图标：与 React / Vue 端一致的 24×24 viewBox + currentColor SVG。 */
function plusIcon(): SVGSVGElement {
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('viewBox', '0 0 24 24');
  svg.setAttribute('aria-hidden', 'true');

  const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
  path.setAttribute('d', 'M12 5v14M5 12h14');
  path.setAttribute('fill', 'none');
  path.setAttribute('stroke', 'currentColor');
  path.setAttribute('stroke-width', '2');
  path.setAttribute('stroke-linecap', 'round');
  svg.append(path);
  return svg;
}

/** 创建并追加一个 Vanilla Button；Playground 页面不卸载，忽略 controller。 */
function addButton(parent: HTMLElement, options: ButtonOptions): void {
  parent.append(createButton(options).el);
}

/** Vanilla 端用例，顺序与 cases.ts 的 buttonCases 一一对应。 */
export function mountVanillaCase(stage: HTMLElement, index: number): void {
  if (index === 0) {
    const row = document.createElement('div');
    row.className = 'pg-row';
    addButton(row, { children: '确定' });
    addButton(row, { variant: 'secondary', children: '次要' });
    addButton(row, { variant: 'outline', children: '描边' });
    addButton(row, { variant: 'ghost', children: '文字' });
    addButton(row, { variant: 'danger', children: '删除' });
    stage.append(row);
    return;
  }

  if (index === 1) {
    const row = document.createElement('div');
    row.className = 'pg-row';
    addButton(row, { size: 'large', children: '大号' });
    addButton(row, { children: '默认' });
    addButton(row, { size: 'small', children: '小号' });
    stage.append(row);
    return;
  }

  if (index === 2) {
    const stack = document.createElement('div');
    stack.className = 'pg-stack';
    addButton(stack, { block: true, children: '通栏按钮' });

    const row = document.createElement('div');
    row.className = 'pg-row';
    addButton(row, { round: true, children: '胶囊' });
    addButton(row, { round: true, variant: 'outline', children: '胶囊描边' });
    stack.append(row);
    stage.append(stack);
    return;
  }

  if (index === 3) {
    const row = document.createElement('div');
    row.className = 'pg-row';
    addButton(row, { loading: true, children: '提交中' });
    addButton(row, { disabled: true, children: '禁用' });
    addButton(row, { variant: 'secondary', icon: plusIcon(), children: '带图标' });
    stage.append(row);
  }
}
