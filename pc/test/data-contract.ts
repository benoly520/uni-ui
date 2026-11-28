import { describe, expect, it, vi } from 'vitest';
import { fire, interact, mount } from './helpers';

/** 覆盖数据组件的排序、选择、键盘与虚拟窗口行为。 */
export function dataContract(framework: string, components: any) {
  describe(`${framework} 数据组件专项`, () => {
    it('树初始受控勾选生效（回归 TREE-1）', async () => {
      const view = await mount(framework, components.Tree, {
        data: [{ key: 'p', label: '父' }], checkedKeys: ['p'], checkable: true,
      });
      expect(view.host.querySelector('input.ui-tree-check')!.matches(':checked')).toBe(true);
    });
    it('树初始受控空展开集合生效（回归 TREE-2）', async () => {
      const view = await mount(framework, components.Tree, {
        data: [{ key: 'p', label: '父', children: [{ key: 'c', label: '子' }] }],
        expandedKeys: [],
      });
      expect(view.host.querySelectorAll('[role="treeitem"]')).toHaveLength(1);
    });

    it('树动态受控展开和勾选等待回灌，清空集合立即生效', async () => {
      const onCheck = vi.fn();
      const onExpand = vi.fn();
      const view = await mount(framework, components.Tree, {
        data: [{ key: 'p', label: '父', children: [{ key: 'c', label: '子' }] }],
        expandedKeys: [], checkedKeys: [], checkable: true, onCheck, onExpand,
      });
      await fire(framework, view.host.querySelector('.ui-tree-row')!);
      expect(onExpand).toHaveBeenCalledWith(['p'], { key: 'p', expanded: true });
      expect(view.host.querySelectorAll('[role="treeitem"]')).toHaveLength(1);
      await view.update({ expandedKeys: ['p'], checkedKeys: ['c'] });
      expect(view.host.querySelectorAll('[role="treeitem"]')).toHaveLength(2);
      const child = view.host.querySelector<HTMLInputElement>('input[aria-label="选择 子"]')!;
      expect(child.checked).toBe(true);
      await fire(framework, child);
      expect(onCheck).toHaveBeenLastCalledWith([], { key: 'c', checked: false });
      expect(child.checked).toBe(true);
      await view.update({ checkedKeys: [], expandedKeys: [] });
      expect(view.host.querySelectorAll('[role="treeitem"]')).toHaveLength(1);
      await view.update({ expandedKeys: ['p'] });
      expect(view.host.querySelector<HTMLInputElement>('input[aria-label="选择 子"]')!.checked).toBe(false);
    });

    it('树同键节点替换更新标签、计数和子节点，父节点可变为叶子', async () => {
      const onCheck = vi.fn();
      const onExpand = vi.fn();
      const view = await mount(framework, components.Tree, {
        data: [{ key: 'p', label: '旧父', count: 1, children: [{ key: 'old', label: '旧子' }] }],
        expandedKeys: ['p'], checkedKeys: ['new'], checkable: true, onCheck, onExpand,
      });
      await view.update({ data: [{ key: 'p', label: '新父', count: 0, children: [{ key: 'new', label: '新子' }] }] });
      expect([...view.host.querySelectorAll('.ui-tree-label')].map((el) => el.textContent)).toEqual(['新父', '新子']);
      expect(view.host.querySelector('.ui-tree-count')!.textContent).toBe('0');
      expect(view.host.querySelector('input[aria-label="选择 旧子"]')).toBeNull();
      const child = view.host.querySelector<HTMLInputElement>('input[aria-label="选择 新子"]')!;
      expect(child.checked).toBe(true);
      await fire(framework, child);
      expect(onCheck).toHaveBeenLastCalledWith([], { key: 'new', checked: false });
      await view.update({ data: [{ key: 'p', label: '独立叶子' }] });
      expect(view.host.querySelectorAll('[role="treeitem"]')).toHaveLength(1);
      expect(view.host.querySelector('.ui-tree-count')).toBeNull();
      expect(view.host.querySelector('[role="treeitem"]')!.hasAttribute('aria-expanded')).toBe(false);
      await fire(framework, view.host.querySelector('.ui-tree-row')!);
      expect(onExpand).not.toHaveBeenCalled();
      await view.update({ data: [] });
      expect(view.host.querySelectorAll('[role="treeitem"]')).toHaveLength(0);
    });

    const columns = [
      { key: 'name', title: '名称' },
      { key: 'amount', title: '金额', sortable: true, numeric: true },
    ];
    const data = [
      { id: 'b', name: 'B', amount: '20%' },
      { id: 'a', name: 'A', amount: '+3%' },
      { id: 'c', name: 'C', amount: '20%' },
    ];

    it('受控排序只请求变更，回灌后重排并支持空键恢复原序', async () => {
      const onSort = vi.fn();
      const view = await mount(framework, components.DataTable, {
        columns, data, sortKey: 'amount', sortDir: 'asc', onSort,
      });
      const names = () => [...view.host.querySelectorAll('tbody tr')].map((row) => row.textContent);
      expect(names()).toEqual(['A+3%', 'B20%', 'C20%']);
      await fire(framework, view.host.querySelector('th[data-key="amount"]')!);
      expect(onSort.mock.calls).toEqual([['amount', 'desc']]);
      expect(names()).toEqual(['A+3%', 'B20%', 'C20%']);
      await view.update({ sortDir: 'desc' });
      expect(names()).toEqual(['B20%', 'C20%', 'A+3%']);
      await view.update({ sortKey: '' });
      expect(names()).toEqual(['B20%', 'A+3%', 'C20%']);
      expect(onSort).toHaveBeenCalledTimes(1);
    });

    it('自定义单元格接收排序后的行和索引，替换数据后更新', async () => {
      const render = (row: Record<string, any>, index: number) => `${index}:${row.name}`;
      const view = await mount(framework, components.DataTable, {
        columns: [{ key: 'amount', title: '金额', sortable: true, numeric: true, render }],
        data, defaultSortKey: 'amount',
      });
      const cells = () => [...view.host.querySelectorAll('tbody td')].map((cell) => cell.textContent);
      expect(cells()).toEqual(['0:A', '1:B', '2:C']);
      await fire(framework, view.host.querySelector('th[data-key="amount"]')!);
      expect(cells()).toEqual(['0:B', '1:C', '2:A']);
      await view.update({ data: [{ id: 'a', name: '新版A', amount: '50%' }, { id: 'b', name: '新版B', amount: '1%' }] });
      expect(cells()).toEqual(['0:新版A', '1:新版B']);
      await view.update({ data: [] });
      expect(view.host.querySelectorAll('tbody tr')).toHaveLength(0);
    });

    it('表格数值排序、同值稳定性及原数组不变', async () => {
      const onSort = vi.fn();
      const view = await mount(framework, components.DataTable, { columns, data, onSort });
      const header = view.host.querySelector('th[data-key="amount"]')!;
      await fire(framework, header);
      expect(onSort).toHaveBeenLastCalledWith('amount', 'asc');
      expect([...view.host.querySelectorAll('tbody tr')].map((row) => row.textContent))
        .toEqual(['A+3%', 'B20%', 'C20%']);
      await fire(framework, header);
      expect(onSort).toHaveBeenLastCalledWith('amount', 'desc');
      expect([...view.host.querySelectorAll('tbody tr')].map((row) => row.textContent))
        .toEqual(['B20%', 'C20%', 'A+3%']);
      expect(data.map((row) => row.id)).toEqual(['b', 'a', 'c']);
      await fire(framework, view.host.querySelector('th[data-key="name"]')!);
      expect(onSort).toHaveBeenCalledTimes(2);
    });

    it('行复选框只切换一次，全选后可取消', async () => {
      const onSelect = vi.fn();
      const view = await mount(framework, components.DataTable, {
        columns, data, selectable: true, onSelect,
      });
      await fire(framework, view.host.querySelector('input.row-check')!);
      expect(onSelect).toHaveBeenCalledTimes(1);
      expect(onSelect).toHaveBeenLastCalledWith(['b']);
      expect(view.host.querySelector('tbody tr')!.getAttribute('aria-selected')).toBe('true');
      await fire(framework, view.host.querySelector('input.row-check-all')!);
      expect(onSelect).toHaveBeenLastCalledWith(['b', 'a', 'c']);
      await fire(framework, view.host.querySelector('input.row-check-all')!);
      expect(onSelect).toHaveBeenLastCalledWith([]);
    });

    it('受控表格选择等待父级回灌', async () => {
      const onSelect = vi.fn();
      const view = await mount(framework, components.DataTable, {
        columns, data, selectable: true, selectedKeys: [], onSelect,
      });
      await fire(framework, view.host.querySelector('tbody tr')!);
      expect(onSelect).toHaveBeenLastCalledWith(['b']);
      expect(view.host.querySelector('input.row-check')!.matches(':checked')).toBe(false);
      await view.update({ selectedKeys: ['b'] });
      expect(view.host.querySelector('input.row-check')!.matches(':checked')).toBe(true);
    });

    for (const selector of ['input.row-check', 'input.row-check-all']) {
      it(`受控 ${selector} 直接点击等待回灌并保持原生状态`, async () => {
        const onSelect = vi.fn();
        const view = await mount(framework, components.DataTable, {
          columns, data, selectable: true, selectedKeys: [], onSelect,
        });
        const requested = selector === 'input.row-check' ? ['b'] : ['b', 'a', 'c'];
        const input = () => view.host.querySelector<HTMLInputElement>(selector)!;
        await fire(framework, input());
        expect(onSelect.mock.calls).toEqual([[requested]]);
        expect(input().checked).toBe(false);
        await fire(framework, input());
        expect(onSelect.mock.calls).toEqual([[requested], [requested]]);
        expect(input().checked).toBe(false);
        await view.update({ selectedKeys: requested });
        expect(input().checked).toBe(true);
        await fire(framework, input());
        expect(onSelect).toHaveBeenLastCalledWith([]);
        expect(input().checked).toBe(true);
        await view.update({ selectedKeys: [] });
        expect(input().checked).toBe(false);
      });
    }

    for (const selector of ['input.row-check', 'input.row-check-all']) {
      it(`受控 ${selector} 回调立即接受后可连续选中和取消`, async () => {
        let setProps: (props: any) => void;
        const onSelect = vi.fn((keys: string[]) => setProps({ selectedKeys: keys }));
        const view = await mount(framework, components.DataTable, {
          columns, data, selectable: true, selectedKeys: [], onSelect,
        });
        setProps = view.setProps;
        const input = () => view.host.querySelector<HTMLInputElement>(selector)!;
        await fire(framework, input());
        expect(input().checked).toBe(true);
        await fire(framework, input());
        expect(input().checked).toBe(false);
        expect(onSelect.mock.calls).toEqual([
          [selector === 'input.row-check' ? ['b'] : ['b', 'a', 'c']], [[]],
        ]);
      });
    }

    it('树勾选回调立即接受后可连续选中和取消', async () => {
      let setProps: (props: any) => void;
      const onCheck = vi.fn((keys: string[]) => setProps({ checkedKeys: keys }));
      const view = await mount(framework, components.Tree, {
        data: [{ key: 'p', label: '父' }], checkedKeys: [], checkable: true, onCheck,
      });
      setProps = view.setProps;
      const input = () => view.host.querySelector<HTMLInputElement>('input.ui-tree-check')!;
      await fire(framework, input());
      expect(input().checked).toBe(true);
      await fire(framework, input());
      expect(input().checked).toBe(false);
      expect(onCheck.mock.calls).toEqual([
        [['p'], { key: 'p', checked: true }], [[], { key: 'p', checked: false }],
      ]);
    });

    it('树勾选不级联也不触发展开，叶子点击不展开', async () => {
      const onCheck = vi.fn();
      const onExpand = vi.fn();
      const view = await mount(framework, components.Tree, {
        data: [{ key: 'p', label: '父', count: 0, children: [{ key: 'c', label: '子' }] }],
        defaultExpandedKeys: ['p'], checkable: true, onCheck, onExpand,
      });
      expect(view.host.querySelector('.ui-tree-count')!.textContent).toBe('0');
      await fire(framework, view.host.querySelector('input[aria-label="选择 父"]')!);
      expect(onCheck).toHaveBeenCalledTimes(1);
      expect(onCheck).toHaveBeenLastCalledWith(['p'], { key: 'p', checked: true });
      expect(view.host.querySelector('input[aria-label="选择 子"]')!.matches(':checked'))
        .toBe(false);
      await fire(framework, view.host.querySelector('.ui-tree-leaf .ui-tree-row')!);
      expect(onExpand).not.toHaveBeenCalled();
      await fire(framework, view.host.querySelector('input[aria-label="选择 父"]')!);
      expect(onCheck).toHaveBeenLastCalledWith([], { key: 'p', checked: false });
    });

    const items = [
      { key: 'a', label: 'A', content: '正文A' },
      { key: 'b', label: 'B', content: '正文B' },
      { key: 'c', label: 'C', content: '正文C' },
    ];
    for (const [key, target] of [
      ['ArrowRight', 'b'], ['ArrowLeft', 'c'], ['Home', 'a'], ['End', 'c'],
    ]) {
      it(`标签页键盘 ${key} 同步焦点与面板`, async () => {
        const onChange = vi.fn();
        const view = await mount(framework, components.Tabs, { items, onChange });
        await fire(framework, view.host.querySelector('[role="tab"]')!, 'keydown', { key });
        expect(onChange).toHaveBeenLastCalledWith(target);
        const tab = view.host.querySelector(`#tab-${target}`)!;
        expect(tab.getAttribute('aria-selected')).toBe('true');
        expect(tab.getAttribute('tabindex')).toBe('0');
        await vi.waitFor(() => expect(document.activeElement).toBe(tab));
        const panel = view.host.querySelector(`#panel-${target}`) as HTMLElement;
        expect(panel.hidden).toBe(false);
        expect(panel.getAttribute('aria-labelledby')).toBe(tab.id);
        expect(tab.getAttribute('aria-controls')).toBe(panel.id);
        expect([...view.host.querySelectorAll<HTMLElement>('[role="tabpanel"]')]
          .filter((node) => !node.hidden)).toHaveLength(1);
      });
    }

    it('受控标签页只通知，父级更新后才切换', async () => {
      const onChange = vi.fn();
      const view = await mount(framework, components.Tabs, { items, value: 'a', onChange });
      await fire(framework, view.host.querySelector('#tab-b')!);
      expect(onChange).toHaveBeenLastCalledWith('b');
      expect(view.host.querySelector('#tab-a')!.getAttribute('aria-selected')).toBe('true');
      await view.update({ value: 'b' });
      expect(view.host.querySelector('#tab-b')!.getAttribute('aria-selected')).toBe('true');
    });

    it('虚拟表替换同长度数据后更新单元格，缩短和清空不越界', async () => {
      const view = await mount(framework, components.VirtualTable, {
        rows: Array.from({ length: 30 }, (_, i) => ({ name: `old-${i}` })),
        columns: [{ key: 'name', title: '名称' }], rowHeight: 20, buffer: 2,
      });
      const scroller = view.host.querySelector<HTMLElement>('.ui-vtable')!;
      Object.defineProperty(scroller, 'clientHeight', { configurable: true, value: 100 });
      await fire(framework, scroller, 'scroll');
      await view.update({ rows: Array.from({ length: 30 }, (_, i) => ({ name: `new-${i}` })) });
      expect(view.host.querySelector('.ui-vtable-row')!.textContent).toBe('new-0');
      await view.update({ rows: [{ name: 'only' }] });
      expect(view.host.querySelectorAll('.ui-vtable-row')).toHaveLength(1);
      expect(view.host.querySelector('.ui-vtable-row')!.textContent).toBe('only');
      await view.update({ rows: [] });
      expect(view.host.querySelectorAll('.ui-vtable-row')).toHaveLength(0);
      expect(view.host.querySelector<HTMLElement>('.ui-vtable-viewport')!.style.height).toBe('0px');
    });

    it('虚拟表 resize 和窗口参数更新重算，卸载移除监听', async () => {
      const add = vi.spyOn(window, 'addEventListener');
      const remove = vi.spyOn(window, 'removeEventListener');
      try {
        const view = await mount(framework, components.VirtualTable, {
          rows: Array.from({ length: 100 }, (_, i) => ({ name: `row-${i}` })),
          columns: [{ key: 'name', title: '名称' }], rowHeight: 20, buffer: 2,
        });
        const scroller = view.host.querySelector<HTMLElement>('.ui-vtable')!;
        let height = 100;
        Object.defineProperty(scroller, 'clientHeight', { configurable: true, get: () => height });
        await fire(framework, scroller, 'scroll');
        expect(view.host.querySelectorAll('.ui-vtable-row')).toHaveLength(9);
        height = 200;
        await interact(framework, () => { window.dispatchEvent(new Event('resize')); });
        expect(view.host.querySelectorAll('.ui-vtable-row')).toHaveLength(14);
        await view.update({ buffer: 0 });
        expect(view.host.querySelectorAll('.ui-vtable-row')).toHaveLength(10);
        await view.update({ rowHeight: 40 });
        expect(view.host.querySelectorAll('.ui-vtable-row')).toHaveLength(5);
        const callbacks = add.mock.calls.filter(([name]) => name === 'resize').map(([, callback]) => callback);
        expect(callbacks.length).toBeGreaterThan(0);
        view.unmount();
        for (const callback of callbacks) {
          expect(remove.mock.calls.some(([name, fn]) => name === 'resize' && fn === callback)).toBe(true);
        }
      } finally {
        add.mockRestore();
        remove.mockRestore();
      }
    });

    it('虚拟表滚动仅渲染窗口并保留正确偏移（回归 VT-1）', async () => {
      const rows = Array.from({ length: 100 }, (_, i) => ({ name: `row-${i}` }));
      const view = await mount(framework, components.VirtualTable, {
        rows, columns: [{ key: 'name', title: '名称' }], rowHeight: 20, buffer: 2,
      });
      const scroller = view.host.querySelector('.ui-vtable') as HTMLElement;
      Object.defineProperty(scroller, 'clientHeight', { configurable: true, value: 100 });
      await fire(framework, scroller, 'scroll');
      expect(view.host.querySelectorAll('.ui-vtable-row')).toHaveLength(9);
      expect(view.host.querySelector('.ui-vtable-row')!.textContent).toBe('row-0');
      scroller.scrollTop = 200;
      await fire(framework, scroller, 'scroll');
      const visible = view.host.querySelectorAll<HTMLElement>('.ui-vtable-row');
      expect(visible).toHaveLength(9);
      expect(visible[0].textContent).toBe('row-8');
      expect(visible[8].textContent).toBe('row-16');
      expect(visible[0].style.transform).toBe('translateY(160px)');
      expect(view.host.querySelector<HTMLElement>('.ui-vtable-viewport')!.style.height)
        .toBe('2000px');
    });
  });
}
