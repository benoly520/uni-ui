<script setup lang="ts">
import { computed, onMounted, onBeforeUnmount, ref, watch } from 'vue';

interface VTableColumn {
  key: string;
  title: string;
  numeric?: boolean;
  sticky?: boolean;
  trend?: (row: Record<string, any>) => 'up' | 'down' | undefined;
  width?: string;
}
interface VirtualTableProps {
  /** 玻璃材质开关：false 时根节点输出 data-glass="off"，由 theme.css 回退为不透明实心面；默认 true 保持既有磨砂观感 */
  glass?: boolean;
  rows: Record<string, any>[];
  columns: VTableColumn[];
  rowHeight?: number;
  buffer?: number;
  ariaLabel?: string;
}

const props = withDefaults(defineProps<VirtualTableProps>(), {
  glass: true,
  rowHeight: 33,
  buffer: 6,
});

const scrollRef = ref<HTMLElement | null>(null);
const range = ref<[number, number]>([0, 0]);
const total = computed(() => props.rows.length);

const gridStyle = computed(() => ({
  gridTemplateColumns: props.columns.map((c) => c.width || '1fr').join(' '),
}));

function computeRange(
  scrollTop: number,
  clientHeight: number,
  t: number,
  rh: number,
  buf: number,
): [number, number] {
  const ch = clientHeight || 320;
  const start = Math.floor(scrollTop / rh);
  const vis = Math.ceil(ch / rh) + buf * 2;
  const s = Math.max(0, start - buf);
  const e = Math.min(t, s + vis);
  return [s, e];
}

function recompute() {
  const el = scrollRef.value;
  if (!el) return;
  range.value = computeRange(el.scrollTop, el.clientHeight, total.value, props.rowHeight, props.buffer);
}

const windowRows = computed(() => {
  const [s, e] = range.value;
  const out: number[] = [];
  // 以当前 rows 长度兜底：range 可能仍是父级换短数组之前的旧范围
  const end = Math.min(e, props.rows.length);
  for (let i = s; i < end; i++) out.push(i);
  return out;
});

// 父级替换 rows（尤其变短）后即时重算窗口，避免沿用旧 range 渲染越界行
watch(() => [props.rows.length, props.rowHeight, props.buffer], recompute);

onMounted(() => {
  recompute();
  window.addEventListener('resize', recompute);
});
onBeforeUnmount(() => window.removeEventListener('resize', recompute));
</script>

<template>
  <div
    :data-glass="glass === false ? 'off' : undefined"
    ref="scrollRef"
    class="ui-vtable"
    :aria-label="ariaLabel"
    @scroll="recompute"
  >
    <div class="ui-vtable-head" :style="gridStyle">
      <span
        v-for="col in columns"
        :key="col.key"
        :class="col.sticky && 'sticky-col'"
        :data-num="col.numeric || undefined"
      >
        {{ col.title }}
      </span>
    </div>
    <div class="ui-vtable-viewport" :style="{ height: total * rowHeight + 'px' }">
      <div
        v-for="i in windowRows"
        :key="i"
        class="ui-vtable-row"
        :style="{ ...gridStyle, transform: `translateY(${i * rowHeight}px)` }"
      >
        <span
          v-for="col in columns"
          :key="col.key"
          :class="[
            col.sticky && 'sticky-col',
            col.numeric && 'ui-num',
            col.trend && col.trend(rows[i]) && `ui-num--${col.trend(rows[i])}`,
          ]"
          :data-num="col.numeric || undefined"
        >
          {{ rows[i][col.key] }}
        </span>
      </div>
    </div>
  </div>
  <div class="ui-vtable-meta">渲染 {{ range[1] - range[0] }} 行 / 共 {{ total }} 行</div>
</template>
