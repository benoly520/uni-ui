import { describe, expect, it, vi } from 'vitest';
import { fire, interact, mount, typeInput } from './helpers';

/** 验证搜索输入、建议选择以及数字输入提交行为。 */
export function inputContract(framework: string, components: any) {
  describe(`${framework} 输入与搜索专项`, () => {
    const options = [
      { value: 'a', label: 'Alpha', code: '001' },
      { value: 'b', label: 'Beta', code: '002' },
    ];
    it('搜索按代码过滤并由键盘确认，先通知 change 再通知 select', async () => {
      const calls: unknown[] = [];
      const view = await mount(framework, components.Search, {
        options, onChange: (value: string) => calls.push(['change', value]),
        onSelect: (option: unknown) => calls.push(['select', option]),
      });
      const input = view.host.querySelector('input')!;
      await typeInput(framework, input, ' 002 ');
      expect(view.host.querySelectorAll('[role="option"]')).toHaveLength(1);
      expect(view.host.querySelector('[role="option"]')!.textContent).toContain('Beta');
      calls.length = 0;
      await fire(framework, input, 'keydown', { key: 'ArrowDown' });
      expect(view.host.querySelector('.opt.active')!.textContent).toContain('Beta');
      await fire(framework, input, 'keydown', { key: 'Enter' });
      expect(calls).toEqual([['change', 'Beta'], ['select', options[1]]]);
      expect(input.value).toBe('Beta');
      expect(view.host.querySelector('.ui-search')!.classList.contains('open')).toBe(false);
    });

    it('搜索外部点击关闭，受控选择不自行改值', async () => {
      const onChange = vi.fn();
      const onSelect = vi.fn();
      const view = await mount(framework, components.Search, {
        options, value: '', onChange, onSelect,
      });
      const input = view.host.querySelector('input')!;
      await interact(framework, () => input.focus());
      await fire(framework, document.body);
      expect(view.host.querySelector('.ui-search')!.classList.contains('open')).toBe(false);
      await interact(framework, () => input.blur());
      await interact(framework, () => input.focus());
      await fire(framework, view.host.querySelector('[role="option"]')!, 'mousedown');
      expect(onChange).toHaveBeenLastCalledWith('Alpha');
      expect(onSelect).toHaveBeenLastCalledWith(options[0]);
      expect(input.value).toBe('');
      await view.update({ value: 'Alpha' });
      expect(input.value).toBe('Alpha');
    });

    it('数字输入草稿仅在失焦时提交并格式化', async () => {
      const onChange = vi.fn();
      const view = await mount(framework, components.NumberInput, {
        defaultValue: 10, precision: 2, min: 0, max: 2000, onChange,
      });
      const input = view.host.querySelector('input')!;
      await interact(framework, () => input.focus());
      await typeInput(framework, input, '1234.5');
      expect(onChange).not.toHaveBeenCalled();
      await interact(framework, () => input.blur());
      expect(onChange).toHaveBeenLastCalledWith(1234.5);
      expect(input.value).toBe('1,234.50');
    });

    it('数字步进限制在上下界并支持受控回灌', async () => {
      const onChange = vi.fn();
      const view = await mount(framework, components.NumberInput, {
        value: 9, min: 0, max: 10, step: 3, onChange,
      });
      await fire(framework, view.host.querySelector('[data-step="up"]')!);
      expect(onChange).toHaveBeenLastCalledWith(10);
      expect(view.host.querySelector('input')!.value).toBe('9');
      await view.update({ value: 1 });
      await fire(framework, view.host.querySelector('[data-step="down"]')!);
      expect(onChange).toHaveBeenLastCalledWith(0);
    });

    it('下拉搜索按文字与值过滤并忽略大小写', async () => {
      const view = await mount(framework, components.Select, { options, searchable: true });
      await fire(framework, view.host.querySelector('.ui-select-trigger')!);
      const input = view.host.querySelector('input')!;
      await typeInput(framework, input, 'BETA');
      expect(view.host.querySelectorAll('[role="option"]')).toHaveLength(1);
      expect(view.host.querySelector('[role="option"]')!.textContent).toContain('Beta');
      await typeInput(framework, input, 'missing');
      expect(view.host.querySelectorAll('[role="option"]')).toHaveLength(0);
      await typeInput(framework, input, '');
      expect(view.host.querySelectorAll('[role="option"]')).toHaveLength(2);
    });
  });
}
