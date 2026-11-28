<script setup lang="ts">
import { computed, ref, watch } from 'vue';
import TreeNode from './TreeNode.vue';
import type { TreeData } from './tree-types';

const props = withDefaults(
  defineProps<{
    /** 玻璃材质开关：false 时根节点输出 data-glass="off"，由 theme.css 回退为不透明实心面；默认 true 保持既有磨砂观感 */
    glass?: boolean;
    data: TreeData[];
    /** 是否显示勾选框（金融筛选=筛入板块），默认 true */
    checkable?: boolean;
    defaultExpandedKeys?: string[];
    defaultCheckedKeys?: string[];
    /** 受控：展开节点 key 列表 */
    expandedKeys?: string[];
    /** 受控：勾选节点 key 列表 */
    checkedKeys?: string[];
    /** 无障碍标签（默认「树」，与 React / Plain 端一致） */
    'aria-label'?: string;
  }>(),
  {
    glass: true,
    checkable: true,
    // 不设默认值：必须能区分「未传 → 展开全部父节点」与「显式传 [] → 一个都不展开」
    defaultCheckedKeys: () => [],
    'aria-label': '树',
  },
);

const emit = defineEmits<{
  (e: 'expand', keys: string[], info: { key: string; expanded: boolean }): void;
  (e: 'check', keys: string[], info: { key: string; checked: boolean }): void;
}>();

function collectParentKeys(nodes: TreeData[], acc: string[] = []): string[] {
  for (const n of nodes) {
    if (n.children?.length) {
      acc.push(n.key);
      collectParentKeys(n.children, acc);
    }
  }
  return acc;
}

const isExpControlled = computed(() => props.expandedKeys != null);
const isChkControlled = computed(() => props.checkedKeys != null);

// 与 React / Plain 一致：未传则展开全部父节点；显式传 [] 则以传入值为准（一个都不展开）
const expanded = ref<string[]>(
  props.defaultExpandedKeys != null
    ? props.defaultExpandedKeys.slice()
    : collectParentKeys(props.data),
);
const checked = ref<string[]>(props.defaultCheckedKeys.slice());

watch(
  () => props.expandedKeys,
  (v) => {
    if (v) expanded.value = v.slice();
  },
  { deep: true, immediate: true },
);
watch(
  () => props.checkedKeys,
  (v) => {
    if (v) checked.value = v.slice();
  },
  { deep: true, immediate: true },
);

function toggleExpand(key: string) {
  const isOpen = expanded.value.includes(key);
  const next = isOpen
    ? expanded.value.filter((k) => k !== key)
    : [...expanded.value, key];
  if (!isExpControlled.value) expanded.value = next;
  emit('expand', next, { key, expanded: !isOpen });
}
function toggleCheck(key: string) {
  const isOn = checked.value.includes(key);
  const next = isOn ? checked.value.filter((k) => k !== key) : [...checked.value, key];
  if (!isChkControlled.value) checked.value = next;
  emit('check', next, { key, checked: !isOn });
}

defineExpose({ expandedKeys: expanded, checkedKeys: checked });

/**
 * 无障碍标签：默认「树」（与 React / Plain 端一致）。
 * 注意：类型式 defineProps 里的带连字符键在运行时可能被 camelize，
 * 因此两种写法都读一次。
 */
const ariaLabel = computed(() => {
  const p = props as Record<string, any>;
  return p['aria-label'] ?? p.ariaLabel ?? '树';
});
</script>

<template>
  <div class="ui-tree" role="tree" :aria-label="ariaLabel" :data-glass="glass === false ? 'off' : undefined">
    <ul class="ui-tree-children">
      <TreeNode
        v-for="node in data"
        :key="node.key"
        :node="node"
        :expanded="expanded"
        :checked="checked"
        :checkable="checkable"
        :on-expand="toggleExpand"
        :on-check="toggleCheck"
      />
    </ul>
  </div>
</template>
