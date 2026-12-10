<script setup lang="ts">
import { computed } from 'vue';
import {
  resolveButtonVariant,
  type ButtonVariant,
  type ButtonLegacyVariant,
  type ButtonIntent,
  type ButtonAppearance,
} from '../utils/button';

type ButtonSize = 'lg' | 'md' | 'xs' | 'sm';

const props = withDefaults(
  defineProps<{
    /** 单轴变体：primary / secondary / outline / ghost / destructive / subtle */
    variant?: ButtonVariant | ButtonLegacyVariant;
    /** @deprecated 已废弃，仅作旧代码别名，归一到 variant */
    intent?: ButtonIntent;
    /** @deprecated 已废弃，仅作旧代码别名，归一到 variant */
    appearance?: ButtonAppearance;
    /** 尺寸 Scale（全局修饰，md 默认无类） */
    size?: ButtonSize;
    /** 胶囊形状，与语义正交，可叠加任意变体 */
    pill?: boolean;
    /** 文字透明 + spinner，pointer-events:none，aria-busy */
    loading?: boolean;
    /** 表单语义：button / submit / reset */
    type?: 'button' | 'submit' | 'reset';
    /** 原生禁用 */
    disabled?: boolean;
    /** 图标插槽：任意 24×24 + currentColor 节点，置于文本前 */
    icon?: unknown;
  }>(),
  {
    size: 'md',
    pill: false,
    loading: false,
    type: 'button',
    disabled: false,
  },
);

const emit = defineEmits<{
  (e: 'click', ev: MouseEvent): void;
}>();

const isDisabled = computed(() => props.disabled || props.loading);
const resolvedVariant = computed(() =>
  resolveButtonVariant(props.variant, props.intent, props.appearance),
);

const cls = computed(() => [
  'ui-btn',
  `ui-btn--${resolvedVariant.value}`,
  props.size !== 'md' && `ui-size-${props.size}`,
  props.pill && 'ui-btn--pill',
  props.loading && 'ui-btn--loading',
]);

function onClick(ev: MouseEvent) {
  if (isDisabled.value) return;
  emit('click', ev);
}
</script>

<template>
  <button
    :class="cls"
    :type="type"
    :disabled="isDisabled"
    :aria-busy="loading || undefined"
    @click="onClick"
  >
    <span v-if="icon != null" class="ui-icon"><component :is="icon" /></span>
    <slot />
  </button>
</template>
