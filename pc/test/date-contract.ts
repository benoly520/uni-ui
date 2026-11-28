import { describe, expect, it, vi } from 'vitest';
import { fire, mount } from './helpers';

/** 验证固定月份下的日期选择、区间提交和清除。 */
export function dateContract(framework: string, components: any) {
  describe(`${framework} 日期选择专项`, () => {
    it('空区间可打开并选择首个日期', async () => {
      const onChange = vi.fn();
      const view = await mount(framework, components.DatePicker, { range: true, onChange });
      await fire(framework, view.host.querySelector('.ui-datepicker-trigger')!);
      await fire(framework, view.host.querySelector('[data-date]')!);
      expect(onChange).not.toHaveBeenCalled();
      expect(view.host.querySelector<HTMLElement>('.ui-datepicker-pop')!.hidden).toBe(false);
    });

    it('受控初始日期立即显示（回归 DP-1）', async () => {
      const view = await mount(framework, components.DatePicker, { value: '2025-03-10' });
      expect(view.host.querySelector('.dp-text')!.textContent).toBe('2025-03-10');
    });

    it('范围清除以 null 表示空值（回归 DP-2）', async () => {
      const onChange = vi.fn();
      const view = await mount(framework, components.DatePicker, {
        range: true, defaultValue: ['2025-03-10', '2025-03-12'], onChange,
      });
      await fire(framework, view.host.querySelector('.ui-datepicker-trigger')!);
      await fire(framework, view.host.querySelector('[data-act="clear"]')!);
      expect(onChange.mock.calls).toEqual([[null]]);
    });

    it('今天按钮提交当天并关闭面板', async () => {
      const onChange = vi.fn();
      const view = await mount(framework, components.DatePicker, { onChange });
      await fire(framework, view.host.querySelector('.ui-datepicker-trigger')!);
      await fire(framework, view.host.querySelector('[data-act="today"]')!);
      const now = new Date();
      const expected = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
      expect(onChange.mock.calls).toEqual([[expected]]);
      expect(view.host.querySelector('.dp-text')!.textContent).toBe(expected);
      expect(view.host.querySelector<HTMLElement>('.ui-datepicker-pop')!.hidden).toBe(true);
    });

    it('打开后点击组件外部关闭面板', async () => {
      const view = await mount(framework, components.DatePicker, {});
      await fire(framework, view.host.querySelector('.ui-datepicker-trigger')!);
      expect(view.host.querySelector<HTMLElement>('.ui-datepicker-pop')!.hidden).toBe(false);
      const outside = document.createElement('button');
      document.body.append(outside);
      await fire(framework, outside, 'mousedown');
      expect(view.host.querySelector<HTMLElement>('.ui-datepicker-pop')!.hidden).toBe(true);
      outside.remove();
    });

    it('受控选择只通知父级，不自行改变显示值', async () => {
      const onChange = vi.fn();
      const view = await mount(framework, components.DatePicker, {
        value: '2025-03-10', onChange,
      });
      await fire(framework, view.host.querySelector('.ui-datepicker-trigger')!);
      await fire(framework, view.host.querySelector('[data-date="2025-03-15"]')!);
      expect(onChange.mock.calls).toEqual([['2025-03-15']]);
      expect(view.host.querySelector('.dp-text')!.textContent).toBe('2025-03-10');
      await view.update({ value: '2025-03-15' });
      expect(view.host.querySelector('.dp-text')!.textContent).toBe('2025-03-15');
    });

    it('空值受控更新清空已显示日期', async () => {
      const view = await mount(framework, components.DatePicker, { value: '2025-03-10' });
      await view.update({ value: null });
      expect(view.host.querySelector('.dp-text')!.textContent).toContain('选择日期');
    });
    it('选择单日后通知并关闭面板', async () => {
      const onChange = vi.fn();
      const view = await mount(framework, components.DatePicker, {
        defaultValue: '2025-03-10', onChange,
      });
      await fire(framework, view.host.querySelector('.ui-datepicker-trigger')!);
      expect(view.host.querySelector('.ui-datepicker-trigger')!
        .getAttribute('aria-expanded')).toBe('true');
      await fire(framework, view.host.querySelector('[data-date="2025-03-15"]')!);
      expect(onChange.mock.calls).toEqual([['2025-03-15']]);
      expect(view.host.querySelector('.dp-text')!.textContent).toBe('2025-03-15');
      expect(view.host.querySelector<HTMLElement>('.ui-datepicker-pop')!.hidden).toBe(true);
    });

    it('跨年翻月不提交日期，补位日期不可选', async () => {
      const onChange = vi.fn();
      const view = await mount(framework, components.DatePicker, {
        defaultValue: '2025-01-10', onChange,
      });
      await fire(framework, view.host.querySelector('.ui-datepicker-trigger')!);
      await fire(framework, view.host.querySelector('[data-nav="prev"]')!);
      expect(view.host.querySelector('.dp-title')!.textContent).toContain('2024年12月');
      await fire(framework, view.host.querySelector('[data-nav="next"]')!);
      expect(view.host.querySelector('.dp-title')!.textContent).toContain('2025年1月');
      await fire(framework, view.host.querySelector('.is-out[data-disabled="1"]')!);
      expect(onChange).not.toHaveBeenCalled();
      expect(view.host.querySelector('.dp-text')!.textContent).toBe('2025-01-10');
    });

    it('反向选择区间时排序端点且仅选满后提交', async () => {
      const onChange = vi.fn();
      const view = await mount(framework, components.DatePicker, {
        range: true, defaultValue: ['2025-03-10', '2025-03-12'], onChange,
      });
      await fire(framework, view.host.querySelector('.ui-datepicker-trigger')!);
      await fire(framework, view.host.querySelector('[data-date="2025-03-20"]')!);
      expect(onChange).not.toHaveBeenCalled();
      expect(view.host.querySelector<HTMLElement>('.ui-datepicker-pop')!.hidden).toBe(false);
      await fire(framework, view.host.querySelector('[data-date="2025-03-15"]')!);
      expect(onChange.mock.calls).toEqual([[['2025-03-15', '2025-03-20']]]);
      expect(view.host.querySelector('.is-start')!.getAttribute('data-date'))
        .toBe('2025-03-15');
      expect(view.host.querySelector('.is-end')!.getAttribute('data-date'))
        .toBe('2025-03-20');
      expect(view.host.querySelectorAll('.in-range')).toHaveLength(4);
      expect(view.host.querySelector<HTMLElement>('.ui-datepicker-pop')!.hidden).toBe(true);
    });

    it('单日清除返回 null 并恢复占位文字', async () => {
      const onChange = vi.fn();
      const view = await mount(framework, components.DatePicker, {
        defaultValue: '2025-03-10', placeholder: '请选择', onChange,
      });
      await fire(framework, view.host.querySelector('.ui-datepicker-trigger')!);
      await fire(framework, view.host.querySelector('[data-act="clear"]')!);
      expect(onChange.mock.calls).toEqual([[null]]);
      expect(view.host.querySelector('.dp-text')!.textContent).toBe('请选择');
    });
  });
}
