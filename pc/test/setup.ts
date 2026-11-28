import { vi } from 'vitest';

Object.assign(globalThis, { IS_REACT_ACT_ENVIRONMENT: true });

/** 为无真实布局的 DOM 环境提供尺寸观察接口。 */
class TestResizeObserver {
  /** 组件挂载时不模拟真实布局变化。 */
  observe() {}
  /** 解除观察。 */
  unobserve() {}
  /** 清理观察器。 */
  disconnect() {}
}

vi.stubGlobal('ResizeObserver', TestResizeObserver);
HTMLElement.prototype.scrollIntoView = vi.fn();
HTMLElement.prototype.scrollTo = vi.fn();
