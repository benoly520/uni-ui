<script setup lang="ts">
import { computed } from 'vue';

type ButtonVariant = 'primary' | 'default' | 'ghost' | 'outline' | 'danger';
type ButtonIntent = 'brand' | 'neutral' | 'danger';
type ButtonAppearance = 'solid' | 'outline' | 'ghost';
type ButtonSize = 'lg' | 'md' | 'xs' | 'sm';

/** 旧 variant → 意图映射，仅供兼容分支使用 */
const VARIANT_INTENT: Record<ButtonVariant, ButtonIntent> = {
  primary: 'brand',
  default: 'neutral',
  ghost: 'neutral',
  outline: 'neutral',
  danger: 'danger',
};

/** 旧 variant → 外观映射，仅供兼容分支使用 */
const VARIANT_APPEARANCE: Record<ButtonVariant, ButtonAppearance> = {
  primary: 'solid',
  default: 'solid',
  ghost: 'ghost',
  outline: 'outline',
  danger: 'solid',
};

/** 新语义下未显式指定 appearance 时的默认外观：danger 默认描边，避免与红色品牌主按钮混淆 */
function defaultAppearance(intent: ButtonIntent): ButtonAppearance {
  return intent === 'danger' ? 'outline' : 'solid';
}

const props = withDefaults(
  defineProps<{
    /** 旧语义变体；新代码建议改用 intent + appearance */
    variant?: ButtonVariant;
    /** 操作意图：品牌 / 中性 / 危险（语义色，不随品牌换肤改变含义） */
    intent?: ButtonIntent;
    /** 强调级别：实心 / 描边 / 幽灵（与 intent 正交） */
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
    variant: 'default',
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

// 未传新属性时保持旧 variant 的单类输出，确保既有使用方与 DOM 契约不变
const legacy = computed(() => props.intent === undefined && props.appearance === undefined);
const resolvedIntent = computed(() => props.intent ?? VARIANT_INTENT[props.variant]);
const resolvedAppearance = computed(() => {
  if (props.appearance !== undefined) return props.appearance;
  if (props.intent !== undefined) return defaultAppearance(resolvedIntent.value);
  return VARIANT_APPEARANCE[props.variant];
});

const cls = computed(() => [
  'ui-btn',
  legacy.value ? `ui-btn--${props.variant}` : `ui-btn--intent-${resolvedIntent.value}`,
  !legacy.value && `ui-btn--appearance-${resolvedAppearance.value}`,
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
