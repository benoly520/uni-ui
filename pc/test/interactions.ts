import { describe, expect, it, vi } from 'vitest';
import { fire, mount } from './helpers';

/** 三端共用的状态变化与用户交互规格。 */
export function interactionContract(framework: string, components: any) {
  describe(`${framework} 交互与边界`, () => {
    it('Switch 切换并通知父组件', async () => {
      const onChange = vi.fn();
      const view = await mount(framework, components.Switch, { onChange });
      const control = view.host.querySelector('[role="switch"]')!;
      await fire(framework, control);
      expect(onChange).toHaveBeenCalledWith(true);
      expect(control.getAttribute('aria-checked')).toBe('true');
    });

    it('Switch 禁用时不触发回调', async () => {
      const onChange = vi.fn();
      const view = await mount(framework, components.Switch, { disabled: true, onChange });
      await fire(framework, view.host.querySelector('[role="switch"]')!);
      expect(onChange).not.toHaveBeenCalled();
    });

    it('Pagination 下一页与首尾边界', async () => {
      const onChange = vi.fn();
      const view = await mount(framework, components.Pagination, {
        total: 20, pageSize: 10, onChange,
      });
      const previous = view.host.querySelector('[aria-label="上一页"]')!;
      const next = view.host.querySelector('[aria-label="下一页"]')!;
      expect((previous as HTMLButtonElement).disabled).toBe(true);
      await fire(framework, next);
      expect(onChange).toHaveBeenCalledWith(2);
      expect((next as HTMLButtonElement).disabled).toBe(true);
    });

    it('Accordion 点击展开与折叠', async () => {
      const onChange = vi.fn();
      const view = await mount(framework, components.Accordion, {
        items: [{ key: 'a', title: '标题', content: '正文' }], onChange,
      });
      const header = view.host.querySelector('.ui-accordion-header')!;
      await fire(framework, header);
      expect(onChange).toHaveBeenLastCalledWith(['a']);
      expect(view.host.querySelector('.ui-accordion-item')!.classList.contains('is-open'))
        .toBe(true);
      await fire(framework, header);
      expect(onChange).toHaveBeenLastCalledWith([]);
    });

    it('Segmented 选择第二项', async () => {
      const onChange = vi.fn();
      const view = await mount(framework, components.Segmented, {
        options: [{ value: 'a', label: 'A' }, { value: 'b', label: 'B' }], onChange,
      });
      await fire(framework, view.host.querySelectorAll('button')[1]);
      expect(onChange).toHaveBeenCalledWith('b');
    });

    it('Tabs 切换同步选中标记', async () => {
      const onChange = vi.fn();
      const view = await mount(framework, components.Tabs, {
        items: [
          { key: 'a', label: 'A', content: '正文A' },
          { key: 'b', label: 'B', content: '正文B' },
        ], onChange,
      });
      await fire(framework, view.host.querySelectorAll('[role="tab"]')[1]);
      expect(onChange).toHaveBeenCalledWith('b');
      expect(view.host.querySelectorAll('[role="tab"]')[1].getAttribute('aria-selected'))
        .toBe('true');
    });

    it('Tag 关闭通知', async () => {
      const onClose = vi.fn();
      const view = await mount(framework, components.Tag, { closable: true, onClose });
      await fire(framework, view.host.querySelector('[aria-label="关闭"]')!);
      expect(onClose).toHaveBeenCalledTimes(1);
    });

    it('Select 选择选项并返回数据', async () => {
      const onChange = vi.fn();
      const option = { value: 'a', label: 'A' };
      const view = await mount(framework, components.Select, { options: [option], onChange });
      await fire(framework, view.host.querySelector('.ui-select-trigger')!);
      await fire(framework, view.host.querySelector('[role="option"]')!);
      expect(onChange).toHaveBeenCalledWith('a', expect.objectContaining(option));
      expect(view.host.querySelector('.ui-select-trigger')!.textContent).toContain('A');
    });

    it('Tree 展开后显示子节点', async () => {
      const onExpand = vi.fn();
      const view = await mount(framework, components.Tree, {
        data: [{ key: 'a', label: '父', children: [{ key: 'b', label: '子' }] }],
        defaultExpandedKeys: [], onExpand,
      });
      await fire(framework, view.host.querySelector('.ui-tree-row')!);
      expect(onExpand).toHaveBeenCalledWith(['a'], { key: 'a', expanded: true });
      expect(view.host.querySelectorAll('[role="treeitem"]')).toHaveLength(2);
    });

    it('Slider 键盘递增及上限约束', async () => {
      const onChange = vi.fn();
      const view = await mount(framework, components.Slider, {
        defaultValue: [20, 80], min: 0, max: 100, step: 5, onChange,
      });
      const lower = view.host.querySelector('[role="slider"]')!;
      await fire(framework, lower, 'keydown', { key: 'ArrowRight' });
      expect(onChange).toHaveBeenLastCalledWith([25, 80]);
      await fire(framework, lower, 'keydown', { key: 'End' });
      expect(onChange).toHaveBeenLastCalledWith([80, 80]);
    });

    it('Badge 更新计数后取消截断', async () => {
      const view = await mount(framework, components.Badge, { count: 120, max: 99 });
      expect(view.host.textContent).toBe('99+');
      await view.update({ count: 3 });
      expect(view.host.textContent).toBe('3');
    });

    it('Avatar 图片模式设置替代文本', async () => {
      const view = await mount(framework, components.Avatar, {
        src: '/avatar.png', alt: '用户头像',
      });
      expect(view.host.querySelector('img')!.getAttribute('alt')).toBe('用户头像');
    });

    it('DataTable 空数据仍保留列头', async () => {
      const view = await mount(framework, components.DataTable, {
        columns: [{ key: 'name', title: '名称' }], data: [],
      });
      expect(view.host.querySelector('th')!.textContent).toContain('名称');
      expect(view.host.querySelectorAll('tbody tr').length).toBeLessThanOrEqual(1);
    });
  });
}
