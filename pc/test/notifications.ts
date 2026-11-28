import { act } from 'react';
import { nextTick } from 'vue';
import { expect, it, vi } from 'vitest';

/** 在框架刷新边界内执行命令式通知。 */
export function notificationContract(framework: string, components: any) {
  it(`${framework} 命令式通知复用容器并按最新计时器关闭`, async () => {
    vi.useFakeTimers();
    /** 刷新命令式入口触发的视图更新。 */
    async function run(action: () => void) {
      if (framework === 'react') await act(async () => { action(); });
      else {
        action();
        await nextTick();
      }
    }
    try {
      await run(() => {
        components.toast('第一次', { duration: 100 });
        components.showMessage('消息', 'success', 100);
      });
      expect(document.querySelector('.ui-toast')!.textContent).toContain('第一次');
      expect(document.querySelector('.ui-message--success')!.textContent).toContain('消息');
      await run(() => { vi.advanceTimersByTime(50); });
      await run(() => components.toast('第二次', { duration: 100 }));
      expect(document.querySelectorAll('.ui-toast')).toHaveLength(1);
      expect(document.querySelector('.ui-toast')!.textContent).toContain('第二次');
      await run(() => { vi.advanceTimersByTime(50); });
      expect(document.querySelector('.ui-toast')!.classList.contains('show')).toBe(true);
      expect(document.querySelector('.ui-message')!.classList.contains('show')).toBe(false);
      await run(() => { vi.advanceTimersByTime(50); });
      expect(document.querySelector('.ui-toast')!.classList.contains('show')).toBe(false);
    } finally {
      vi.clearAllTimers();
      vi.useRealTimers();
      document.body.replaceChildren();
    }
  });
}
