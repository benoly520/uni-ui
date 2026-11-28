import { act, createElement } from 'react';
import { createApp, h, nextTick } from 'vue';
import { createRoot } from 'react-dom/client';
import { expect, it, vi } from 'vitest';

/** 验证主题读取、响应式更新与观察器释放。 */
export function themeContract(framework: string, api: any) {
  it(`${framework} 图表主题读取 CSS token 并跟随变更`, async () => {
    const host = document.createElement('div');
    document.body.append(host);
    const element = document.documentElement;
    const original = element.getAttribute('style');
    const disconnect = vi.spyOn(MutationObserver.prototype, 'disconnect');
    let dispose = () => {};
    try {
      element.style.setProperty('--ui-color-brand', '#123456');
      expect(api.uniChartTheme().brand).toBe('#123456');
      if (framework === 'react') {
        /** 将主题变化呈现为用户可观察的文本。 */
        function Probe() {
          const theme = api.useChartTheme();
          return createElement('span', null, theme.brand);
        }
        const root = createRoot(host);
        dispose = () => act(() => root.unmount());
        await act(async () => root.render(createElement(Probe)));
        expect(host.textContent).toBe('#123456');
        await act(async () => {
          element.style.setProperty('--ui-color-brand', '#654321');
          await Promise.resolve();
        });
      } else {
        const app = createApp({
          setup() {
            const theme = api.useChartTheme();
            return () => h('span', theme.value.brand);
          },
        });
        dispose = () => app.unmount();
        app.mount(host);
        expect(host.textContent).toBe('#123456');
        element.style.setProperty('--ui-color-brand', '#654321');
        await Promise.resolve();
        await nextTick();
      }
      expect(host.textContent).toBe('#654321');
      dispose();
      dispose = () => {};
      expect(disconnect).toHaveBeenCalledTimes(1);
    } finally {
      dispose();
      disconnect.mockRestore();
      if (original === null) element.removeAttribute('style');
      else element.setAttribute('style', original);
      host.remove();
    }
  });
}
