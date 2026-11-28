import { signal } from 'plain';
import { cx, boolAttr } from './_shared';
import { IconCalendar, IconChevronLeft, IconChevronRight } from './icons';

export type DatePickerValue = string | [string, string] | null;

export interface DatePickerProps {
  /** 玻璃材质开关：false 时根节点输出 data-glass="off"，由 theme.css 回退为不透明实心面；默认 true 保持既有磨砂观感 */
  glass?: boolean;
  range?: boolean;
  value?: DatePickerValue;
  defaultValue?: DatePickerValue;
  onChange?: (value: DatePickerValue) => void;
  placeholder?: string;
  className?: string;
  style?: string | Record<string, string>;
  'aria-label'?: string;
  id?: string;
}

const WEEK = ['一', '二', '三', '四', '五', '六', '日'];
const pad = (n: number) => String(n).padStart(2, '0');
const fmt = (d: Date) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const parse = (s: string | null): Date | null => {
  if (!s) return null;
  const [y, m, d] = String(s).split('-').map(Number);
  if ([y, m, d].some((x) => isNaN(x))) return null;
  return new Date(y, m - 1, d);
};
const startOfMonth = (d: Date | null) =>
  d ? new Date(d.getFullYear(), d.getMonth(), 1) : new Date();

/**
 * DatePicker · 日期选择（输入）
 * 单日 / 区间两种模式；周一起始；区间仅选满两日才回调；点击外部 / 清除关闭。
 */
export function DatePicker(props: DatePickerProps) {
  const range = () => props.range ?? false;
  const isControlled = () => props.value !== undefined;
  const placeholder = () => props.placeholder;
  const ariaLabel = () => props['aria-label'];
  const inner = signal<DatePickerValue>(
    isControlled()
      ? (props.value as DatePickerValue)
      : props.defaultValue != null
        ? (props.defaultValue as DatePickerValue)
        : null,
  );
  const get = () => (isControlled() ? (props.value as DatePickerValue) : inner());
  /** 读取已提交日期所在月份，空区间回退当前月份。 */
  const selectedMonth = () => {
    const value = get();
    const start = Array.isArray(value) ? value[0] : value;
    return startOfMonth(parse(start));
  };

  const open = signal(false);
  const view = signal<Date>(selectedMonth());
  const rangeSel = signal<any>(range() ? (get() ?? [null, null]) : null);

  const dataRange = () => (range() ? '' : undefined);

  const setVal = (v: DatePickerValue) => {
    if (!isControlled()) inner.set(v);
    props.onChange?.(v);
  };
  const triggerText = () => {
    if (range()) {
      const [s, e] = (get() as any[]) || [null, null];
      const a = s ? fmt(parse(s)!) : '';
      const b = e ? fmt(parse(e)!) : '';
      if (a && b) return `${a} ~ ${b}`;
      if (a) return a;
      return placeholder() || '选择日期区间';
    }
    const v = get() as string;
    return v ? fmt(parse(v)!) : placeholder() || '选择日期';
  };
  const pick = (d: Date) => {
    const v = fmt(d);
    if (!range()) {
      setVal(v);
      open.set(false);
      return;
    }
    const cur = rangeSel() || [null, null];
    let ns: any[];
    if (!cur[0] || (cur[0] && cur[1])) ns = [v, null];
    else {
      const start = parse(cur[0]);
      // 契约 datepicker.behavior.md 状态机：pick(≥start) → 选满；
      // pick(<start) → end=旧 start、start=新（旧实现丢成 [新, null]，反向选择丢失区间）
      ns = start && d >= start ? [cur[0], v] : [v, cur[0]];
    }
    rangeSel.set(ns);
    if (ns[0] && ns[1]) {
      setVal(ns as DatePickerValue);
      open.set(false);
    }
  };
  const titleText = () => `${view().getFullYear()}年${view().getMonth() + 1}月`;
  /** 触发器 / 面板的无障碍文案（与 React / Vue 端一致） */
  const popAria = () => (range() ? '选择日期区间' : '选择日期');

  /** 网格单元：仅前置补位 + 当月日期（与 React / Vue 端一致，不补尾部整行） */
  const cells = () => {
    const ym = view();
    const year = ym.getFullYear();
    const month = ym.getMonth();
    const first = new Date(year, month, 1);
    const lead = (first.getDay() + 6) % 7;
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const prevDays = new Date(year, month, 0).getDate();
    const arr: { d: Date; out: boolean; label: number }[] = [];
    for (let i = 0; i < lead; i++) {
      const day = prevDays - lead + 1 + i;
      arr.push({ d: new Date(year, month - 1, day), out: true, label: day });
    }
    for (let d = 1; d <= daysInMonth; d++)
      arr.push({ d: new Date(year, month, d), out: false, label: d });
    return arr;
  };

  // 说明：renderCell 接的是普通数据对象，属性直接读 c.x。
  const renderCell = (c: { d: Date; out: boolean; label: number }) => {
    const d = () => c.d;
    const out = () => c.out;
    const label = () => c.label;
    const v = () => fmt(d());
    const today = () => fmt(new Date());
    const isToday = () => v() === today();
    const sel = () => (range() ? rangeSel() : get());
    const isStart = () => range() && (sel() as any[])[0] === v();
    const isEnd = () => range() && (sel() as any[])[1] === v();
    const inRange = () => {
      if (!range()) return false;
      const s = (sel() as any[])[0];
      const e = (sel() as any[])[1];
      // 仅区间内部（不含起止端点）加 in-range，与 React / Vue 端一致
      return !!s && !!e && parse(s)! < d() && d() < parse(e)!;
    };
    // 单日模式：命中当前值即选中（区间模式下 isStart/isEnd 才生效）
    const isSingle = () => !range() && (get() as string) === v();
    const cls = () => {
      if (out()) return 'dp-cell is-out';
      return cx(
        'dp-cell',
        isToday() && 'is-today',
        isSingle() && 'is-selected',
        isStart() && 'is-selected is-start',
        isEnd() && 'is-selected is-end',
        inRange() && 'in-range',
      );
    };
    return (
      <div
        class={cls()}
        data-date={out() ? undefined : v()}
        data-disabled={out() ? '1' : undefined}
        onClick={() => {
          if (!out()) pick(d());
        }}
      >
        {'' + label()}
      </div>
    );
  };

  const refRoot = (el: HTMLElement) => {
    const onDoc = (event: MouseEvent) => {
      if (!el.contains(event.target as Node)) open.set(false);
    };
    document.addEventListener('mousedown', onDoc);
    return () => document.removeEventListener('mousedown', onDoc);
  };

  return (
    <div
      ref={refRoot}
      data-glass={props.glass === false ? 'off' : undefined}
      id={props.id}
      class={cx('ui-datepicker', props.className)}
      data-range={dataRange()}
      style={props.style}
    >
      <button
        type="button"
        class="ui-datepicker-trigger ui-input"
        aria-haspopup="dialog"
        aria-expanded={open() ? 'true' : 'false'}
        aria-label={ariaLabel() || popAria()}
        onClick={(e: MouseEvent) => {
          e.stopPropagation();
          if (!open()) {
            if (range()) rangeSel.set(get() || [null, null]);
            view.set(selectedMonth());
          }
          open.set(!open());
        }}
      >
        <span class="ui-icon">
          <IconCalendar />
        </span>
        <span class="dp-text">{triggerText()}</span>
      </button>
      <div
        class="ui-datepicker-pop"
        role="dialog"
        aria-label={popAria()}
        hidden={boolAttr(!open())}
      >
        <div class="dp-head">
          <button
            type="button"
            class="dp-nav"
            data-nav="prev"
            aria-label="上个月"
            onClick={() => view.set(new Date(view().getFullYear(), view().getMonth() - 1, 1))}
          >
            <span class="ui-icon">
              <IconChevronLeft strokeWidth={2.4} />
            </span>
          </button>
          <span class="dp-title">{titleText()}</span>
          <button
            type="button"
            class="dp-nav"
            data-nav="next"
            aria-label="下个月"
            onClick={() => view.set(new Date(view().getFullYear(), view().getMonth() + 1, 1))}
          >
            <span class="ui-icon">
              <IconChevronRight strokeWidth={2.4} />
            </span>
          </button>
        </div>
        <div class="dp-week">
          {WEEK.map((w) => (
            <span>{w}</span>
          ))}
        </div>
        <div class="dp-grid">
          {cells().map((gc) => renderCell(gc))}
        </div>
        <div class="dp-foot">
          <button
            type="button"
            class="ui-btn ui-btn--ghost ui-size-sm"
            data-act="today"
            onClick={() => {
              if (range()) setVal([fmt(new Date()), fmt(new Date())]);
              else setVal(fmt(new Date()));
              open.set(false);
            }}
          >
            今天
          </button>
          <button
            type="button"
            class="ui-btn ui-btn--primary ui-size-sm"
            data-act="clear"
            onClick={() => {
              setVal(null);
              if (range()) rangeSel.set([null, null]);
              // 契约 datepicker.behavior.md：清除保留弹层，仅复位选中与占位文案（不收起）

            }}
          >
            清除
          </button>
        </div>
      </div>
    </div>
  );
}
