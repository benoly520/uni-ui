import { describe, expect, it, vi } from 'vitest';
import { fire, interact, mount } from './helpers';

/** 验证浮层、表单与通知的状态契约。 */
export function feedbackContract(framework: string, components: any) {
  describe(`${framework} 表单与反馈`, () => {
    for (const closeBy of ['outside', 'escape']) {
      it(`右键菜单初始打开可由 ${closeBy} 请求关闭，卸载后不再响应`, async () => {
        const onOpenChange = vi.fn();
        const view = await mount(framework, components.ContextMenu, {
          open: true, items: [{ key: 'copy', label: '复制' }], onOpenChange,
          targetRef: { current: null, value: null },
        });
        const menu = view.host.querySelector('[role="menu"]')!;
        await fire(framework, menu, 'mousedown');
        expect(onOpenChange).not.toHaveBeenCalled();
        const close = () => closeBy === 'outside'
          ? fire(framework, document.body, 'mousedown')
          : fire(framework, document.body, 'keydown', { key: 'Escape' });
        await close();
        expect(onOpenChange.mock.calls).toEqual([[false]]);
        expect(menu.classList.contains('is-open')).toBe(true);
        view.unmount();
        onOpenChange.mockClear();
        await close();
        expect(onOpenChange).not.toHaveBeenCalled();
      });
    }

    it('右键目标打开菜单并设置坐标，卸载移除目标监听', async () => {
      const target = document.createElement('div');
      document.body.append(target);
      const onOpenChange = vi.fn();
      const view = await mount(framework, components.ContextMenu, {
        items: [{ key: 'copy', label: '复制' }], onOpenChange,
        target, targetRef: { current: target, value: target },
      });
      const event = new MouseEvent('contextmenu', {
        bubbles: true, cancelable: true, clientX: 40, clientY: 60,
      });
      await interact(framework, () => { target.dispatchEvent(event); });
      expect(event.defaultPrevented).toBe(true);
      const menu = view.host.querySelector<HTMLElement>('[role="menu"]')!;
      expect(menu.classList.contains('is-open')).toBe(true);
      expect(menu.style.left).toBe('40px');
      expect(menu.style.top).toBe('60px');
      view.unmount();
      onOpenChange.mockClear();
      const after = new MouseEvent('contextmenu', { bubbles: true, cancelable: true });
      await interact(framework, () => { target.dispatchEvent(after); });
      expect(after.defaultPrevented).toBe(false);
      expect(onOpenChange).not.toHaveBeenCalled();
    });

    it('右键菜单边缘定位保持可见，关闭后重开使用新坐标', async () => {
      const target = document.createElement('div');
      document.body.append(target);
      const view = await mount(framework, components.ContextMenu, {
        items: [{ key: 'copy', label: '复制' }],
        target, targetRef: { current: target, value: target },
      });
      const menu = view.host.querySelector<HTMLElement>('[role="menu"]')!;
      const rect = vi.spyOn(menu, 'getBoundingClientRect').mockReturnValue({
        x: 0, y: 0, left: 0, top: 0, right: 160, bottom: 100, width: 160, height: 100,
        toJSON: () => ({}),
      });
      try {
        await fire(framework, target, 'contextmenu', { clientX: window.innerWidth - 2, clientY: window.innerHeight - 2 });
        await vi.waitFor(() => {
          expect(parseFloat(menu.style.left) + 160).toBeLessThanOrEqual(window.innerWidth);
          expect(parseFloat(menu.style.top) + 100).toBeLessThanOrEqual(window.innerHeight);
          expect(parseFloat(menu.style.left)).toBeGreaterThanOrEqual(0);
          expect(parseFloat(menu.style.top)).toBeGreaterThanOrEqual(0);
        });
        await fire(framework, document.body, 'keydown', { key: 'Escape' });
        expect(menu.classList.contains('is-open')).toBe(false);
        await fire(framework, target, 'contextmenu', { clientX: 20, clientY: 30 });
        expect(menu.classList.contains('is-open')).toBe(true);
        expect(menu.style.left).toBe('20px');
        expect(menu.style.top).toBe('30px');
      } finally {
        rect.mockRestore();
      }
    });

    it('两个右键菜单内部操作只关闭外部实例，卸载不影响另一实例', async () => {
      const props = { defaultOpen: true, items: [{ key: 'copy', label: '复制' }], targetRef: { current: null, value: null } };
      const first = await mount(framework, components.ContextMenu, props);
      const second = await mount(framework, components.ContextMenu, props);
      const menu = (host: HTMLElement) => host.querySelector('[role="menu"]')!;
      await fire(framework, menu(second.host), 'mousedown');
      expect(menu(first.host).classList.contains('is-open')).toBe(false);
      expect(menu(second.host).classList.contains('is-open')).toBe(true);
      first.unmount();
      await fire(framework, document.body, 'keydown', { key: 'Escape' });
      expect(menu(second.host).classList.contains('is-open')).toBe(false);
    });

    it('右键菜单先通知命令再请求关闭，分隔线不是菜单项', async () => {
      const calls: unknown[] = [];
      const view = await mount(framework, components.ContextMenu, {
        defaultOpen: true,
        targetRef: { current: null, value: null },
        items: [{ key: 'copy', label: '复制', shortcut: 'Ctrl+C' },
          { key: 'sep', separator: true }, { key: 'remove', label: '删除', danger: true }],
        onSelect: (key: string) => calls.push(['select', key]),
        onOpenChange: (open: boolean) => calls.push(['open', open]),
      });
      expect(view.host.querySelectorAll('[role="menuitem"]')).toHaveLength(2);
      expect(view.host.querySelector('.ui-contextmenu-shortcut')!.textContent).toBe('Ctrl+C');
      await fire(framework, view.host.querySelector('[data-key="remove"]')!);
      expect(calls).toEqual([['select', 'remove'], ['open', false]]);
      expect(view.host.querySelector('[role="menu"]')!.classList.contains('is-open')).toBe(false);
    });

    for (const name of ['Popover', 'Tooltip']) {
      const selector = name === 'Popover' ? '.ui-popover' : '.ui-tip';
      const shown = (host: HTMLElement) => name === 'Popover'
        ? !host.querySelector<HTMLElement>('.ui-popover-panel')!.hidden
        : host.querySelector('.ui-tip')!.classList.contains('is-open');
      const hover = (root: Element, enter: boolean) => fire(framework, root,
        framework === 'react' ? (enter ? 'mouseover' : 'mouseout') : (enter ? 'mouseenter' : 'mouseleave'));

      it(`${name} 非受控默认打开`, async () => {
        const view = await mount(framework, components[name], { defaultOpen: true, content: '提示' });
        expect(shown(view.host)).toBe(true);
      });

      it(`${name} 延迟关闭可取消并遵守显示延迟`, async () => {
        vi.useFakeTimers();
        try {
          const view = await mount(framework, components[name], { content: '提示', delay: 200 });
          const root = view.host.querySelector(selector)!;
          await hover(root, true);
          if (name === 'Tooltip') {
            await interact(framework, () => vi.advanceTimersByTime(199));
            expect(shown(view.host)).toBe(false);
            await interact(framework, () => vi.advanceTimersByTime(1));
          }
          expect(shown(view.host)).toBe(true);
          await hover(root, false);
          await interact(framework, () => vi.advanceTimersByTime(119));
          expect(shown(view.host)).toBe(true);
          await hover(root, true);
          await interact(framework, () => vi.advanceTimersByTime(250));
          expect(shown(view.host)).toBe(true);
          await hover(root, false);
          await interact(framework, () => vi.advanceTimersByTime(120));
          expect(shown(view.host)).toBe(false);
        } finally {
          vi.useRealTimers();
        }
      });

      it(`${name} 受控触发只请求开态，父级回灌才显示`, async () => {
        vi.useFakeTimers();
        try {
          const onOpenChange = vi.fn();
          const view = await mount(framework, components[name], { open: false, content: '提示', onOpenChange });
          await hover(view.host.querySelector(selector)!, true);
          await interact(framework, () => vi.advanceTimersByTime(1));
          expect(onOpenChange).toHaveBeenCalledWith(true);
          expect(shown(view.host)).toBe(false);
          await view.update({ open: true });
          expect(shown(view.host)).toBe(true);
        } finally {
          vi.useRealTimers();
        }
      });

      it(`${name} 卸载取消待执行的显隐通知`, async () => {
        vi.useFakeTimers();
        try {
          const onOpenChange = vi.fn();
          const view = await mount(framework, components[name], { content: '提示', delay: 200, onOpenChange });
          const root = view.host.querySelector(selector)!;
          await hover(root, true);
          if (name === 'Popover') await hover(root, false);
          onOpenChange.mockClear();
          view.unmount();
          await interact(framework, () => vi.advanceTimersByTime(500));
          expect(onOpenChange).not.toHaveBeenCalled();
        } finally {
          vi.useRealTimers();
        }
      });
    }

    for (const name of ['Dialog', 'Drawer']) {
      it(`${name} glass=false 在蒙板输出 data-glass=off，默认不输出`, async () => {
        const view = await mount(framework, components[name], { open: true, glass: false });
        const overlay = view.host.querySelector('.ui-overlay, .ui-drawer-overlay')!;
        expect(overlay.getAttribute('data-glass')).toBe('off');
        await view.update({ glass: true });
        expect(overlay.hasAttribute('data-glass')).toBe(false);
      });

      it(`${name} 跳过禁用项并循环焦点，关闭恢复触发器`, async () => {
        const trigger = document.createElement('button');
        document.body.append(trigger);
        trigger.focus();
        const view = await mount(framework, components[name], { open: false, showClose: false });
        const panel = view.host.querySelector('[role="dialog"]')!;
        panel.insertAdjacentHTML('beforeend', '<input disabled><button data-first>首项</button><button data-last>末项</button><input disabled>');
        const first = panel.querySelector<HTMLElement>('[data-first]')!;
        const last = panel.querySelector<HTMLElement>('[data-last]')!;
        await view.update({ open: true });
        await vi.waitFor(() => expect(document.activeElement).toBe(first));
        await fire(framework, first, 'keydown', { key: 'Tab', shiftKey: true });
        expect(document.activeElement).toBe(last);
        await fire(framework, last, 'keydown', { key: 'Tab' });
        expect(document.activeElement).toBe(first);
        await view.update({ open: false });
        expect(document.activeElement).toBe(trigger);
      });

      it(`${name} 空面板仍可接收焦点`, async () => {
        const view = await mount(framework, components[name], { open: true, showClose: false });
        await vi.waitFor(() => expect(view.host.contains(document.activeElement)).toBe(true));
      });

      it(`${name} 快速关闭后延迟任务不抢回焦点`, async () => {
        const frames = new Map<number, FrameRequestCallback>();
        let nextId = 0;
        const raf = vi.spyOn(window, 'requestAnimationFrame').mockImplementation((callback) => {
          frames.set(++nextId, callback);
          return nextId;
        });
        const cancel = vi.spyOn(window, 'cancelAnimationFrame').mockImplementation((id) => {
          frames.delete(id);
        });
        try {
          const trigger = document.createElement('button');
          document.body.append(trigger);
          trigger.focus();
          const view = await mount(framework, components[name], { open: false });
          view.host.querySelector('[role="dialog"]')!
            .insertAdjacentHTML('beforeend', '<button>面板按钮</button>');
          await view.update({ open: true });
          await view.update({ open: false });
          await interact(framework, () => frames.forEach((callback) => callback(0)));
          expect(document.activeElement).toBe(trigger);
        } finally {
          raf.mockRestore();
          cancel.mockRestore();
        }
      });

      it(`${name} 遮罩精确命中与 Escape 请求受控关闭`, async () => {
        const onOpenChange = vi.fn();
        const view = await mount(framework, components[name], {
          open: true, onOpenChange, closeOnOverlay: true,
        });
        const overlay = view.host.querySelector('[role="presentation"]')!;
        const panel = view.host.querySelector('[role="dialog"]')!;
        await fire(framework, panel, 'mousedown');
        expect(onOpenChange).not.toHaveBeenCalled();
        await fire(framework, overlay, 'mousedown');
        expect(onOpenChange.mock.calls).toEqual([[false]]);
        expect(overlay.getAttribute('aria-hidden')).toBe('false');
        await fire(framework, panel, 'keydown', { key: 'Escape' });
        expect(onOpenChange.mock.calls).toEqual([[false], [false]]);
        await view.update({ open: false });
        await fire(framework, panel, 'keydown', { key: 'Escape' });
        expect(onOpenChange).toHaveBeenCalledTimes(2);
        expect(overlay.hasAttribute('inert')).toBe(true);
      });

      it(`${name} 可禁止遮罩关闭`, async () => {
        const onOpenChange = vi.fn();
        const view = await mount(framework, components[name], {
          open: true, onOpenChange, closeOnOverlay: false,
        });
        await fire(framework, view.host.querySelector('[role="presentation"]')!, 'mousedown');
        expect(onOpenChange).not.toHaveBeenCalled();
      });

      it(`${name} 受控关闭移出无障碍树`, async () => {
        const view = await mount(framework, components[name], { open: true });
        const overlay = document.body.querySelector('[role="presentation"]')!;
        expect(overlay.getAttribute('aria-hidden')).toBe('false');
        await view.update({ open: false });
        expect(overlay.getAttribute('aria-hidden')).toBe('true');
      });
    }

    for (const name of ['Toast', 'Message']) {
      it(`${name} 显隐状态及可访问通知角色`, async () => {
        const view = await mount(framework, components[name], { show: true, content: '通知' });
        const node = view.host.querySelector('[role="status"]')!;
        expect(node.classList.contains('show')).toBe(true);
        expect(node.getAttribute('aria-live')).toBe('polite');
        await view.update({ show: false });
        expect(node.classList.contains('show')).toBe(false);
      });
    }

    it('非蒙板组件不接受 glass 属性，不输出 data-glass', async () => {
      for (const [name, props] of [
        ['Button', {}],
        ['Input', { value: '' }],
      ] as const) {
        // React 把未知 prop 透传到 DOM，传字符串避免 non-boolean attribute 警告
        const view = await mount(framework, components[name], { ...props, glass: 'off' });
        expect(view.host.querySelector('[data-glass]')).toBeNull();
        view.unmount();
      }
    });

    it('Form 必填校验阻止无效提交', async () => {
      const onSubmit = vi.fn();
      const view = await mount(framework, components.Form, {
        fields: [{ name: 'name', label: '姓名', rules: [{ required: true, message: '请填写姓名' }] }],
        onSubmit,
      });
      await fire(framework, view.host.querySelector('form')!, 'submit');
      expect(onSubmit).not.toHaveBeenCalled();
      expect(view.host.textContent).toContain('请填写姓名');
    });

    it('Form 合法默认值提交', async () => {
      const onSubmit = vi.fn();
      const view = await mount(framework, components.Form, {
        fields: [{ name: 'name', label: '姓名', defaultValue: '小明' }], onSubmit,
      });
      await fire(framework, view.host.querySelector('form')!, 'submit');
      expect(onSubmit).toHaveBeenCalledWith({ name: '小明' });
    });

    it('Tooltip 受控关闭隐藏内容', async () => {
      const view = await mount(framework, components.Tooltip, { open: true, content: '帮助' });
      expect(view.host.querySelector('[role="tooltip"]')).not.toBeNull();
      await view.update({ open: false });
      const tooltip = view.host.querySelector('[role="tooltip"]');
      expect(!tooltip || tooltip.hasAttribute('hidden')
        || tooltip.getAttribute('aria-hidden') === 'true').toBe(true);
    });
  });
}
