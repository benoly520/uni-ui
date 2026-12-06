import { describe, expect, it, vi } from 'vitest';
import { mount, fire } from './helpers';
import * as react from '../src/react/index';
import * as vue from '../src/vue/index';
import * as plain from '../src/plain/index';
import {
  carouselIndex,
  carouselInterval,
  carouselKey,
  carouselReducedMotion,
} from '../src/utils/carousel';

const items = [
  { src: 'data:image/svg+xml,<svg/>', alt: '图一' },
  { src: 'data:image/svg+xml,<svg/>', alt: '图二' },
  { src: 'data:image/svg+xml,<svg/>', alt: '图三' },
];

describe('Carousel 共享工具', () => {
  it('索引归一化区分循环与边界钳制', () => {
    expect(carouselIndex(-1, 3)).toBe(0);
    expect(carouselIndex(9, 3)).toBe(2);
    expect(carouselIndex(-1, 3, true)).toBe(2);
    expect(carouselIndex(3, 3, true)).toBe(0);
    expect(carouselIndex(0, 0)).toBe(0);
  });

  it('无效间隔回退三秒，键盘仅接管无修饰的方向与首尾键', () => {
    expect(carouselInterval(0)).toBe(3000);
    expect(carouselInterval(1500)).toBe(1500);
    const key = (key: string, altKey = false) => ({ key, altKey, ctrlKey: false, metaKey: false });
    expect(carouselKey(key('ArrowLeft'), 2, 3)).toBe(1);
    expect(carouselKey(key('ArrowRight', true), 1, 3)).toBeUndefined();
    expect(carouselKey(key('Home'), 1, 3)).toBe(0);
    expect(carouselKey(key('End'), 0, 3)).toBe(2);
  });

  it('无 matchMedia 环境安全降级', () => {
    expect(carouselReducedMotion()).toBe(false);
  });
});

describe.each([
  ['react', react],
  ['vue', vue],
  ['plain', plain],
])('Carousel 三端行为 · %s', (framework, components) => {
  it('渲染全部幻灯片并只展示当前项', async () => {
    const view = await mount(framework, components.Carousel, { items, loop: false });
    const root = view.host.querySelector('.ui-carousel')!;
    const slides = root.querySelectorAll('.ui-carousel-slide');
    expect(slides).toHaveLength(3);
    expect(root.querySelectorAll('.ui-carousel-dot')).toHaveLength(3);
    expect(slides[0].hasAttribute('hidden')).toBe(false);
    expect(slides[1].hasAttribute('hidden')).toBe(true);
    expect(root.querySelector('.ui-carousel-prev')!.hasAttribute('disabled')).toBe(true);
    expect(root.querySelector('.ui-carousel-next')!.hasAttribute('disabled')).toBe(false);
  });

  it('点击下一张触发 onChange 并更新圆点状态', async () => {
    const onChange = vi.fn();
    const view = await mount(framework, components.Carousel, { items, onChange });
    const root = view.host.querySelector('.ui-carousel')!;
    await fire(framework, root.querySelector('.ui-carousel-next')!);
    expect(onChange).toHaveBeenCalledWith(1);
    const dots = root.querySelectorAll('.ui-carousel-dot');
    expect(dots[0].getAttribute('aria-current')).toBe('false');
    expect(dots[1].getAttribute('aria-current')).toBe('true');
    expect(root.querySelectorAll('.ui-carousel-slide')[1].hasAttribute('hidden')).toBe(false);
  });

  it('键盘方向与首尾键可导航，受控值不被内部改写', async () => {
    const onChange = vi.fn();
    const view = await mount(framework, components.Carousel, { items, index: 1, onChange });
    const root = view.host.querySelector('.ui-carousel')!;
    await fire(framework, root, 'keydown', { key: 'ArrowRight' });
    expect(onChange).toHaveBeenLastCalledWith(2);
    await fire(framework, root, 'keydown', { key: 'Home' });
    expect(onChange).toHaveBeenLastCalledWith(0);
    // 受控：仍显示 index=1，不因交互自行跳转
    expect(root.querySelectorAll('.ui-carousel-slide')[1].hasAttribute('hidden')).toBe(false);
  });

  it('空数据渲染空态并禁用箭头', async () => {
    const view = await mount(framework, components.Carousel, { items: [] });
    const root = view.host.querySelector('.ui-carousel')!;
    expect(root.querySelector('.ui-carousel-empty')!.textContent).toContain('暂无图片');
    expect(root.querySelector('.ui-carousel-prev')!.hasAttribute('disabled')).toBe(true);
    expect(root.querySelector('.ui-carousel-next')!.hasAttribute('disabled')).toBe(true);
    expect(root.querySelector('.ui-carousel-dots')!.children).toHaveLength(0);
  });
});
