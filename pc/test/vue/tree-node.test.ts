import { expect, it, vi } from 'vitest';
import { TreeNode } from '../../src/vue/index';
import { fire, mount } from '../helpers';

it('TreeNode 渲染子节点并分别通知展开与勾选', async () => {
  const onExpand = vi.fn();
  const onCheck = vi.fn();
  const view = await mount('vue', TreeNode, {
    node: { key: 'a', label: '父节点', children: [{ key: 'b', label: '子节点' }] },
    expanded: ['a'], checked: [], checkable: true, onExpand, onCheck,
  });
  expect(view.host.querySelectorAll('[role="treeitem"]')).toHaveLength(2);
  await fire('vue', view.host.querySelector('.ui-tree-row')!);
  expect(onExpand).toHaveBeenCalledWith('a');
  await fire('vue', view.host.querySelector('input')!, 'change');
  expect(onCheck).toHaveBeenCalledWith('a');
});
