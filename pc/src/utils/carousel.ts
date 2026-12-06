export interface CarouselItem {
  src: string;
  alt?: string;
  title?: string;
}

export interface CarouselOptions {
  items: CarouselItem[];
  index?: number;
  defaultIndex?: number;
  loop?: boolean;
  autoplay?: boolean;
  interval?: number;
  ariaLabel?: string;
}

/** 将索引约束到有效范围，空数据统一返回零。 */
export function carouselIndex(index: number, count: number, loop = false): number {
  if (!count || !Number.isFinite(index)) return 0;
  const value = Math.trunc(index);
  return loop ? ((value % count) + count) % count : Math.max(0, Math.min(value, count - 1));
}

/** 无效间隔回退到三秒，避免忙循环。 */
export function carouselInterval(interval = 3000): number {
  return Number.isFinite(interval) && interval > 0 ? interval : 3000;
}

/** 是否偏好减少动态效果；SSR 与无 matchMedia 环境安全降级为 false。 */
export function carouselReducedMotion(): boolean {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/** 获取键盘目标索引；不处理组合快捷键。 */
export function carouselKey(event: { key: string; altKey: boolean; ctrlKey: boolean;
  metaKey: boolean }, index: number, count: number): number | undefined {
  if (event.altKey || event.ctrlKey || event.metaKey) return;
  if (event.key === 'ArrowLeft') return index - 1;
  if (event.key === 'ArrowRight') return index + 1;
  if (event.key === 'Home') return 0;
  if (event.key === 'End') return count - 1;
}
