import assert from 'node:assert/strict';
import { test } from 'node:test';
import { JSDOM } from 'jsdom';

const dom = new JSDOM('<!doctype html><html><body></body></html>');
for (const key of ['window', 'document', 'Node', 'Element', 'HTMLElement', 'Event', 'MouseEvent']) {
  globalThis[key] = dom.window[key];
}

const { createButton } = await import('../../dist/vanilla.js');

/** 创建并挂载按钮，返回 controller；测试结束调用 destroy 清理。 */
function mount(options) {
  const button = createButton(options);
  document.body.append(button.el);
  return button;
}

test('Vanilla Button: 默认 primary / medium，type=button，class 顺序固定', () => {
  const view = mount({ children: '确定' });
  try {
    assert.equal(view.el.className, 'h5-btn h5-btn--primary');
    assert.equal(view.el.type, 'button');
    assert.equal(view.el.disabled, false);
    assert.equal(view.el.getAttribute('aria-busy'), null);
    assert.equal(view.el.textContent, '确定');
  } finally {
    view.destroy();
  }
});

test('Vanilla Button: variant / size / block / round 输出对应 class', () => {
  const view = mount({
    children: '删除',
    variant: 'danger',
    size: 'large',
    block: true,
    round: true,
  });
  try {
    assert.equal(
      view.el.className,
      'h5-btn h5-btn--danger h5-btn--large h5-btn--block h5-btn--round',
    );
  } finally {
    view.destroy();
  }
});

test('Vanilla Button: 点击触发 onClick', () => {
  let clicks = 0;
  const view = mount({ children: '提交', onClick: () => (clicks += 1) });
  try {
    view.el.click();
    assert.equal(clicks, 1);
  } finally {
    view.destroy();
  }
});

test('Vanilla Button: disabled 使用原生 disabled 且不派发点击', () => {
  let clicks = 0;
  const view = mount({
    children: '禁用',
    disabled: true,
    onClick: () => (clicks += 1),
  });
  try {
    assert.equal(view.el.disabled, true);
    view.el.click();
    assert.equal(clicks, 0);
  } finally {
    view.destroy();
  }
});

test('Vanilla Button: loading 输出 spinner / disabled / aria-busy，不渲染 icon', () => {
  let clicks = 0;
  const view = mount({
    children: '提交中',
    loading: true,
    icon: '＋',
    onClick: () => (clicks += 1),
  });
  try {
    assert.equal(view.el.disabled, true);
    assert.equal(view.el.getAttribute('aria-busy'), 'true');
    assert.equal(view.el.className, 'h5-btn h5-btn--primary h5-btn--loading');
    assert.ok(view.el.querySelector('.h5-btn__spinner'));
    assert.equal(view.el.querySelector('.h5-btn__icon'), null);
    view.el.click();
    assert.equal(clicks, 0);
  } finally {
    view.destroy();
  }
});

test('Vanilla Button: icon 支持字符串与 DOM 节点，并位于文本前', () => {
  const textIcon = mount({ children: '新建', icon: '＋' });
  try {
    const icon = textIcon.el.querySelector('.h5-btn__icon');
    assert.ok(icon);
    assert.equal(icon.textContent, '＋');
    assert.equal(textIcon.el.firstElementChild, icon);
  } finally {
    textIcon.destroy();
  }

  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  const nodeIcon = mount({ children: '新建', icon: svg });
  try {
    const icon = nodeIcon.el.querySelector('.h5-btn__icon');
    assert.ok(icon);
    assert.equal(icon.firstElementChild, svg);
  } finally {
    nodeIcon.destroy();
  }
});

test('Vanilla Button: children 支持字符串、数字、DOM 节点与数组', () => {
  const strong = document.createElement('strong');
  strong.textContent = '重要';
  const view = mount({ children: ['前缀', 1, strong] });
  try {
    assert.equal(view.el.textContent, '前缀1重要');
    assert.equal(view.el.querySelector('strong'), strong);
  } finally {
    view.destroy();
  }
});

test('Vanilla Button: update 合并选项并重新渲染', () => {
  const view = mount({ children: '保存' });
  try {
    view.update({
      variant: 'danger',
      size: 'large',
      block: true,
      round: true,
      loading: true,
      icon: '＋',
      children: '删除中',
    });
    assert.equal(
      view.el.className,
      'h5-btn h5-btn--danger h5-btn--large h5-btn--block h5-btn--round h5-btn--loading',
    );
    assert.equal(view.el.disabled, true);
    assert.equal(view.el.getAttribute('aria-busy'), 'true');
    assert.ok(view.el.querySelector('.h5-btn__spinner'));
    assert.equal(view.el.querySelector('.h5-btn__icon'), null);
    assert.equal(view.el.textContent, '删除中');

    view.update({ loading: false, icon: '＋', children: '删除' });
    assert.equal(
      view.el.className,
      'h5-btn h5-btn--danger h5-btn--large h5-btn--block h5-btn--round',
    );
    assert.equal(view.el.disabled, false);
    assert.equal(view.el.getAttribute('aria-busy'), null);
    assert.ok(view.el.querySelector('.h5-btn__icon'));
    assert.equal(view.el.textContent, '＋删除');

    view.update({ id: 'save', className: 'custom' });
    assert.equal(view.el.id, 'save');
    assert.equal(
      view.el.className,
      'h5-btn h5-btn--danger h5-btn--large h5-btn--block h5-btn--round custom',
    );

    view.update({ id: undefined, className: undefined });
    assert.equal(view.el.hasAttribute('id'), false);
    assert.equal(
      view.el.className,
      'h5-btn h5-btn--danger h5-btn--large h5-btn--block h5-btn--round',
    );
  } finally {
    view.destroy();
  }
});

test('Vanilla Button: update 后使用最新的 onClick', () => {
  let first = 0;
  let second = 0;
  const view = mount({ children: '切换', onClick: () => (first += 1) });
  try {
    view.el.click();
    view.update({ onClick: () => (second += 1) });
    view.el.click();
    assert.equal(first, 1);
    assert.equal(second, 1);
  } finally {
    view.destroy();
  }
});

test('Vanilla Button: destroy 移除节点与监听，且幂等', () => {
  let clicks = 0;
  const view = mount({ children: '销毁', onClick: () => (clicks += 1) });
  view.destroy();
  assert.equal(view.el.isConnected, false);
  view.el.click();
  assert.equal(clicks, 0);

  view.destroy();
  view.update({ children: '更新' });
  assert.equal(view.el.textContent, '销毁');
});
