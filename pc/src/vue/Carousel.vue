<script setup lang="ts">
import { computed, ref, watchEffect } from 'vue';
import {
  carouselIndex,
  carouselInterval,
  carouselKey,
  carouselReducedMotion,
} from '../utils/carousel';
import type { CarouselOptions } from '../utils/carousel';

const props = withDefaults(defineProps<CarouselOptions>(), {
  loop: true, autoplay: false, interval: 3000, ariaLabel: '图片轮播',
});
const emit = defineEmits<{
  change: [index: number];
  'update:index': [index: number];
}>();
const inner = ref(props.defaultIndex ?? 0);
const hover = ref(false);
const focus = ref(false);
const current = computed(() => carouselIndex(props.index ?? inner.value, props.items.length));
/** 请求切换，不修改受控属性。 */
function select(index: number) {
  const next = carouselIndex(index, props.items.length, props.loop);
  if (!props.items.length || next === current.value) return;
  if (props.index === undefined) inner.value = next;
  emit('update:index', next);
  emit('change', next);
}
/** 焦点仍在轮播内时保持暂停。 */
function blur(event: FocusEvent) {
  if (!(event.currentTarget as HTMLElement).contains(event.relatedTarget as Node)) focus.value = false;
}
/** 方向键和首尾键导航。 */
function keydown(event: KeyboardEvent) {
  const next = carouselKey(event, current.value, props.items.length);
  if (next !== undefined) { event.preventDefault(); select(next); }
}
watchEffect((cleanup) => {
  const index = current.value;
  if (!props.autoplay || hover.value || focus.value || carouselReducedMotion() ||
    props.items.length < 2 || (!props.loop && index === props.items.length - 1)) return;
  const timer = setInterval(() => select(index + 1), carouselInterval(props.interval));
  cleanup(() => clearInterval(timer));
});
</script>

<template>
  <div class="ui-carousel" role="region" aria-roledescription="轮播图"
    :aria-label="ariaLabel" tabindex="0"
    @mouseenter="hover = true" @mouseleave="hover = false"
    @focusin="focus = true" @focusout="blur" @keydown="keydown">
    <div class="ui-carousel-viewport" :aria-live="autoplay && !hover && !focus ? 'off' : 'polite'">
      <div v-for="(item, i) in items" :key="i" class="ui-carousel-slide" :hidden="i !== current"
        role="group" aria-roledescription="幻灯片" :aria-label="`${i + 1} / ${items.length}`">
        <img class="ui-carousel-image" :src="item.src" :alt="item.alt ?? ''" :title="item.title" />
      </div>
      <div v-if="!items.length" class="ui-carousel-empty">暂无图片</div>
    </div>
    <button type="button" class="ui-carousel-prev" aria-label="上一张"
      :disabled="items.length < 2 || (!loop && current === 0)" @click="select(current - 1)">‹</button>
    <button type="button" class="ui-carousel-next" aria-label="下一张"
      :disabled="items.length < 2 || (!loop && current === items.length - 1)"
      @click="select(current + 1)">›</button>
    <div class="ui-carousel-dots" role="group" aria-label="选择图片">
      <button v-for="(_, i) in items" :key="i" type="button" class="ui-carousel-dot"
        :aria-label="`第 ${i + 1} 张`" :aria-current="i === current ? 'true' : 'false'"
        @click="select(i)" />
    </div>
  </div>
</template>
