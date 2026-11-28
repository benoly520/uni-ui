import { describe, expect, it, vi } from 'vitest';
import { fire, interact, mount, typeInput } from './helpers';

/** 验证下拉多选、禁用选项与受控状态。 */
export function selectContract(framework: string, components: any) {
  describe(`${framework} 下拉选择专项`, () => {
    const options = [
      { value: 'a', label: 'Alpha' },
      { value: 'b', label: 'Beta' },
      { value: 'c', label: 'Gamma', disabled: true },
    ];
    it('同键选项替换后使用最新标签、禁用状态和回调对象', async () => {
      const onChange = vi.fn();
      const view = await mount(framework, components.Select, { options, value: 'a', onChange });
      const trigger = view.host.querySelector('.ui-select-trigger')!;
      await fire(framework, trigger);
      const updated = [{ value: 'a', label: '新版 Alpha' }, { value: 'b', label: '新版 Beta', disabled: true }];
      await view.update({ options: updated });
      expect(trigger.textContent).toContain('新版 Alpha');
      expect(view.host.querySelector('[data-val="b"]')!.textContent).toContain('新版 Beta');
      expect(view.host.querySelector('[data-val="c"]')).toBeNull();
      await fire(framework, view.host.querySelector('[data-val="b"]')!);
      expect(onChange).not.toHaveBeenCalled();
      const enabled = { value: 'b', label: '可选 Beta' };
      await view.update({ options: [updated[0], enabled] });
      await fire(framework, view.host.querySelector('[data-val="b"]')!);
      expect(onChange).toHaveBeenLastCalledWith('b', enabled);
    });

    it('关闭 searchable 后恢复完整选项，不继续应用隐藏的查询', async () => {
      const view = await mount(framework, components.Select, { options, searchable: true });
      await fire(framework, view.host.querySelector('.ui-select-trigger')!);
      await typeInput(framework, view.host.querySelector<HTMLInputElement>('.ui-select-search')!, 'Beta');
      expect(view.host.querySelectorAll('[role="option"]')).toHaveLength(1);
      await view.update({ searchable: false });
      expect(view.host.querySelector('.ui-select-search')).toBeNull();
      expect(view.host.querySelectorAll('[role="option"]')).toHaveLength(3);
    });

    it('搜索忽略首尾空白，清空恢复全部选项且实例互不污染', async () => {
      const first = await mount(framework, components.Select, { options, searchable: true });
      const second = await mount(framework, components.Select, { options, searchable: true });
      await fire(framework, first.host.querySelector('.ui-select-trigger')!);
      const input = first.host.querySelector<HTMLInputElement>('.ui-select-search')!;
      await typeInput(framework, input, '  BeTA  ');
      expect(first.host.querySelectorAll('[role="option"]')).toHaveLength(1);
      expect(first.host.querySelector('[role="option"]')!.textContent).toContain('Beta');
      expect(second.host.querySelectorAll('[role="option"]')).toHaveLength(3);
      await typeInput(framework, input, '');
      expect(first.host.querySelectorAll('[role="option"]')).toHaveLength(3);
    });

    it('搜索框 Escape 关闭后焦点回到触发器', async () => {
      const view = await mount(framework, components.Select, { options, searchable: true });
      const trigger = view.host.querySelector<HTMLButtonElement>('.ui-select-trigger')!;
      await fire(framework, trigger);
      const input = view.host.querySelector<HTMLInputElement>('.ui-select-search')!;
      await interact(framework, () => input.focus());
      await fire(framework, input, 'keydown', { key: 'Escape' });
      expect(trigger.getAttribute('aria-expanded')).toBe('false');
      expect(document.activeElement).toBe(trigger);
    });

    it('卸载移除实例注册的文档监听', async () => {
      const add = vi.spyOn(document, 'addEventListener');
      const remove = vi.spyOn(document, 'removeEventListener');
      try {
        const view = await mount(framework, components.Select, { options });
        await fire(framework, view.host.querySelector('.ui-select-trigger')!);
        const listeners = add.mock.calls.filter(([name]) => name === 'click' || name === 'keydown');
        expect(listeners.length).toBeGreaterThan(0);
        view.unmount();
        for (const [name, callback] of listeners) {
          expect(remove.mock.calls.some(([removed, fn]) => removed === name && fn === callback)).toBe(true);
        }
      } finally {
        add.mockRestore();
        remove.mockRestore();
      }
    });

    it('多选动态增删选项更新标签与回调对象，不自动提交选择', async () => {
      const onChange = vi.fn();
      const view = await mount(framework, components.Select, {
        options, multiple: true, value: ['a', 'b'], onChange,
      });
      const trigger = view.host.querySelector('.ui-select-trigger')!;
      await fire(framework, trigger);
      const beta = { value: 'b', label: '新 Beta', disabled: true };
      const delta = { value: 'd', label: 'Delta' };
      await view.update({ options: [beta, delta], value: ['b'] });
      expect(trigger.textContent).toContain('新 Beta');
      expect(trigger.textContent).not.toContain('Alpha');
      expect(view.host.querySelector('[data-val="a"]')).toBeNull();
      expect(onChange).not.toHaveBeenCalled();
      await fire(framework, view.host.querySelector('[data-val="b"]')!);
      expect(onChange).not.toHaveBeenCalled();
      await fire(framework, view.host.querySelector('[data-val="d"]')!);
      expect(onChange).toHaveBeenLastCalledWith(['b', 'd'], [beta, delta]);
      expect(view.host.querySelector('[data-val="d"]')!.getAttribute('aria-selected')).toBe('false');
      await view.update({ value: ['b', 'd'] });
      expect(trigger.textContent).toContain('新 Beta、Delta');
      await view.update({ options: [], value: [] });
      expect(view.host.querySelectorAll('[role="option"]')).toHaveLength(0);
      expect(onChange).toHaveBeenCalledTimes(1);
    });

    it('搜索期间替换选项按当前查询过滤新数据，清空恢复新集合', async () => {
      const view = await mount(framework, components.Select, { options, searchable: true });
      await fire(framework, view.host.querySelector('.ui-select-trigger')!);
      const input = view.host.querySelector<HTMLInputElement>('.ui-select-search')!;
      await typeInput(framework, input, 'delta');
      expect(view.host.querySelectorAll('[role="option"]')).toHaveLength(0);
      await view.update({ options: [{ value: 'd', label: 'Delta' }, { value: 'e', label: 'Echo' }] });
      expect(view.host.querySelectorAll('[role="option"]')).toHaveLength(1);
      expect(view.host.querySelector('[role="option"]')!.textContent).toContain('Delta');
      await typeInput(framework, input, '');
      expect(view.host.querySelectorAll('[role="option"]')).toHaveLength(2);
    });

    it('多选保留面板，取消选择返回剩余数据', async () => {
      const onChange = vi.fn();
      const view = await mount(framework, components.Select, {
        options, multiple: true, onChange,
      });
      const trigger = view.host.querySelector('.ui-select-trigger')!;
      await fire(framework, trigger);
      await fire(framework, view.host.querySelector('[data-val="a"]')!);
      await fire(framework, view.host.querySelector('[data-val="b"]')!);
      expect(onChange).toHaveBeenLastCalledWith(['a', 'b'], options.slice(0, 2));
      expect(trigger.getAttribute('aria-expanded')).toBe('true');
      await fire(framework, view.host.querySelector('[data-val="a"]')!);
      expect(onChange).toHaveBeenLastCalledWith(['b'], [options[1]]);
      expect(view.host.querySelector('[data-val="a"]')!.getAttribute('aria-selected'))
        .toBe('false');
      expect(view.host.querySelector('[data-val="b"]')!.getAttribute('aria-selected'))
        .toBe('true');
    });

    it('禁用选项不提交也不关闭面板', async () => {
      const onChange = vi.fn();
      const view = await mount(framework, components.Select, { options, onChange });
      const trigger = view.host.querySelector('.ui-select-trigger')!;
      await fire(framework, trigger);
      await fire(framework, view.host.querySelector('[data-val="c"]')!);
      expect(onChange).not.toHaveBeenCalled();
      expect(trigger.getAttribute('aria-expanded')).toBe('true');
    });

    it('受控选择等待父级回灌', async () => {
      const onChange = vi.fn();
      const view = await mount(framework, components.Select, {
        options, value: 'a', onChange,
      });
      const trigger = view.host.querySelector('.ui-select-trigger')!;
      await fire(framework, trigger);
      await fire(framework, view.host.querySelector('[data-val="b"]')!);
      expect(onChange).toHaveBeenLastCalledWith('b', options[1]);
      expect(trigger.textContent).toContain('Alpha');
      await view.update({ value: 'b' });
      expect(trigger.textContent).toContain('Beta');
    });

    it('Escape 和外部点击关闭，不产生选择通知', async () => {
      const onChange = vi.fn();
      const view = await mount(framework, components.Select, { options, onChange });
      const trigger = view.host.querySelector('.ui-select-trigger')!;
      await fire(framework, trigger);
      await fire(framework, trigger, 'keydown', { key: 'Escape' });
      expect(trigger.getAttribute('aria-expanded')).toBe('false');
      await fire(framework, trigger);
      await fire(framework, document.body);
      expect(trigger.getAttribute('aria-expanded')).toBe('false');
      expect(onChange).not.toHaveBeenCalled();
    });
  });
}
