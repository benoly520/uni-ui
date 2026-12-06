import { describe, it, expect, vi } from 'vitest';
import { mount, fire } from './helpers';

export const fixtures: Record<string, { props: any; selector: string; text?: string }> = {
  Accordion: { props: { items: [{ key: 'a', title: '章节', content: '正文' }] }, selector: '.ui-accordion', text: '章节' },
  Avatar: { props: { text: 'AB' }, selector: '.ui-avatar', text: 'AB' },
  Badge: { props: { count: 120, max: 99 }, selector: '.ui-badge', text: '99+' },
  Breadcrumb: { props: { items: [{ label: '首页', href: '/' }, { label: '详情' }] }, selector: 'nav', text: '详情' },
  Button: { props: { variant: 'primary' }, selector: 'button.ui-btn--primary' },
  Carousel: {
    props: { items: [{ src: 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg"/>', alt: '图一' }] },
    selector: '.ui-carousel',
  },
  ContextMenu: { props: { open: true, items: [{ key: 'a', label: '复制' }] }, selector: '[role="menu"]', text: '复制' },
  DataTable: { props: { columns: [{ key: 'name', title: '名称' }], data: [{ id: '1', name: '数据行' }] }, selector: 'table', text: '数据行' },
  DatePicker: { props: { value: '2026-01-02' }, selector: '.ui-datepicker' },
  Dialog: { props: { open: true, title: '对话框' }, selector: '[role="dialog"]', text: '对话框' },
  Drawer: { props: { open: true, title: '抽屉' }, selector: '[role="dialog"]', text: '抽屉' },
  Empty: { props: { title: '暂无数据' }, selector: '.ui-empty', text: '暂无数据' },
  Form: { props: {}, selector: 'form' },
  Input: { props: { value: '输入内容' }, selector: 'input' },
  Message: { props: { show: true, content: '消息' }, selector: '.ui-message', text: '消息' },
  NumberInput: { props: { value: 12 }, selector: 'input' },
  Pagination: { props: { total: 50, pageSize: 10 }, selector: '.ui-pagination', text: '5' },
  Popover: { props: { open: true, title: '提示标题', content: '提示正文' }, selector: '.ui-popover', text: '提示正文' },
  Progress: { props: { value: 25 }, selector: '[role="progressbar"]' },
  Search: { props: { value: '搜索内容' }, selector: 'input' },
  Segmented: { props: { options: [{ value: 'a', label: '选项A' }, { value: 'b', label: '选项B' }] }, selector: '.ui-segmented', text: '选项A' },
  Select: { props: { options: [{ value: 'a', label: '选项A' }], value: 'a' }, selector: '.ui-select', text: '选项A' },
  Skeleton: { props: {}, selector: '.ui-skeleton' },
  Slider: { props: { value: [20, 80] }, selector: '[role="slider"]' },
  Stat: { props: { label: '收入', value: 123 }, selector: '.ui-stat', text: '123' },
  Steps: { props: { items: [{ title: '第一步' }, { title: '第二步' }] }, selector: '.ui-steps', text: '第一步' },
  Switch: { props: { checked: true }, selector: '[role="switch"]' },
  Tabs: { props: { items: [{ key: 'a', label: '标签A', content: '面板A' }] }, selector: '[role="tablist"]', text: '标签A' },
  Tag: { props: {}, selector: '.ui-tag' },
  Toast: { props: { show: true, content: '通知' }, selector: '.ui-toast', text: '通知' },
  Tooltip: { props: { open: true, content: '帮助' }, selector: '[role="tooltip"]', text: '帮助' },
  Tree: { props: { data: [{ key: 'a', label: '根节点' }] }, selector: '[role="tree"]', text: '根节点' },
  VirtualTable: { props: { columns: [{ key: 'name', title: '名称' }], rows: [{ name: '虚拟行' }] }, selector: '.ui-vtable', text: '虚拟行' },
};

/** 以共同的可观察行为验证三端公开组件。 */
export function componentContract(framework: string, components: any) {
  describe(`${framework} 全组件契约`, () => {
    for (const [name, fixture] of Object.entries(fixtures)) {
      it(`${name} 渲染公开数据与关键结构`, async () => {
        const props = { ...fixture.props };
        if (name === 'ContextMenu') {
          props.target = document.body;
          props.targetRef = framework === 'react'
            ? { current: document.body }
            : { value: document.body };
        }
        if (name === 'Empty') props.description = '暂无数据';
        if (name === 'Form') props.fields = [];
        if (name === 'Steps') props.steps = props.items;
        if (name === 'Popover' && framework === 'vue') {
          props.slots = { content: () => '提示正文' };
        }
        const view = await mount(framework, components[name], props);
        expect(document.body.querySelector(fixture.selector)).not.toBeNull();
        if (fixture.text) {
          await vi.waitFor(() => expect(document.body.textContent).toContain(fixture.text));
        }
        if (['Input', 'NumberInput', 'Search'].includes(name)) {
          expect(view.host.querySelector('input')!.value).toBe(String(fixture.props.value));
        }
      });
    }

    it('Button 回调及禁用状态', async () => {
      const onClick = vi.fn();
      const view = await mount(framework, components.Button, { onClick, disabled: false });
      await fire(framework, view.host.querySelector('button')!);
      expect(onClick).toHaveBeenCalledTimes(1);
      await view.update({ disabled: true });
      expect(view.host.querySelector('button')!.disabled).toBe(true);
      await fire(framework, view.host.querySelector('button')!);
      expect(onClick).toHaveBeenCalledTimes(1);
    });

    it('Button loading 禁止点击并声明繁忙状态', async () => {
      const onClick = vi.fn();
      const view = await mount(framework, components.Button, { onClick, loading: true });
      const button = view.host.querySelector('button')!;
      expect(button.getAttribute('aria-busy')).toBe('true');
      expect(button.disabled).toBe(true);
      await fire(framework, button);
      expect(onClick).not.toHaveBeenCalled();
    });

    it('Button 新语义 intent/appearance 与旧 variant 兼容', async () => {
      const legacy = await mount(framework, components.Button, { variant: 'danger' });
      const legacyBtn = legacy.host.querySelector('button')!;
      expect(legacyBtn.classList.contains('ui-btn--danger')).toBe(true);
      expect(legacyBtn.classList.contains('ui-btn--intent-danger')).toBe(false);

      const ambientDanger = await mount(framework, components.Button, { intent: 'danger' });
      const ambientBtn = ambientDanger.host.querySelector('button')!;
      expect(ambientBtn.classList.contains('ui-btn--intent-danger')).toBe(true);
      expect(ambientBtn.classList.contains('ui-btn--appearance-outline')).toBe(true);
      expect(ambientBtn.classList.contains('ui-btn--danger')).toBe(false);

      const solidDanger = await mount(framework, components.Button, {
        intent: 'danger',
        appearance: 'solid',
      });
      const solidBtn = solidDanger.host.querySelector('button')!;
      expect(solidBtn.classList.contains('ui-btn--intent-danger')).toBe(true);
      expect(solidBtn.classList.contains('ui-btn--appearance-solid')).toBe(true);

      const brandGhost = await mount(framework, components.Button, {
        variant: 'primary',
        appearance: 'ghost',
      });
      const ghostBtn = brandGhost.host.querySelector('button')!;
      expect(ghostBtn.classList.contains('ui-btn--intent-brand')).toBe(true);
      expect(ghostBtn.classList.contains('ui-btn--appearance-ghost')).toBe(true);
    });

    it('Progress 更新数值与不确定状态', async () => {
      const view = await mount(framework, components.Progress, { value: 25, indeterminate: false });
      expect(view.host.querySelector('[role="progressbar"]')!.getAttribute('aria-valuenow')).toBe('25');
      await view.update({ value: 70 });
      expect(view.host.querySelector('[role="progressbar"]')!.getAttribute('aria-valuenow')).toBe('70');
      await view.update({ indeterminate: true });
      expect(view.host.querySelector('[role="progressbar"]')!.hasAttribute('aria-valuenow')).toBe(false);
    });

    it('Input 受控属性更新', async () => {
      const view = await mount(framework, components.Input, { value: '初始', disabled: false });
      await view.update({ value: '更新', disabled: true });
      expect(view.host.querySelector('input')!.value).toBe('更新');
      expect(view.host.querySelector('input')!.disabled).toBe(true);
    });
  });
}
