import { signal, effect, onCleanup } from 'plain';
import { cx, boolAttr } from './_shared';
import {
  carouselIndex,
  carouselInterval,
  carouselKey,
  carouselReducedMotion,
} from '../utils/carousel';
import type { CarouselOptions } from '../utils/carousel';
export type { CarouselItem } from '../utils/carousel';

export interface CarouselProps extends CarouselOptions {
  onChange?: (index: number) => void;
  className?: string;
  style?: string | Record<string, string>;
  id?: string;
}

/** 图片轮播；显式回收定时器，不依赖 effect 返回值。 */
export function Carousel(props: CarouselProps) {
  const inner = signal(props.defaultIndex ?? 0);
  const hover = signal(false);
  const focus = signal(false);
  /** 获取归一化索引。 */
  const current = () => carouselIndex(props.index ?? inner(), props.items.length);
  /** 请求切换图片。 */
  function select(index: number) {
    const next = carouselIndex(index, props.items.length, props.loop ?? true);
    if (!props.items.length || next === current()) return;
    if (props.index === undefined) inner.set(next);
    props.onChange?.(next);
  }
  let timer: ReturnType<typeof setInterval> | undefined;
  /** 停止当前自动播放计时器。 */
  function stop() {
    if (timer !== undefined) clearInterval(timer);
    timer = undefined;
  }
  /** 焦点仍在轮播内时保持暂停；Plain 的 focus/blur 不冒泡，故所有可聚焦节点共用。 */
  function blur(event: FocusEvent) {
    if (!(event.currentTarget as HTMLElement).contains(event.relatedTarget as Node)) {
      focus.set(false);
    }
  }
  /** 任一可聚焦节点获得焦点即进入暂停态。 */
  function focusIn() {
    focus.set(true);
  }
  effect(() => {
    stop();
    const index = current();
    if (!props.autoplay || hover() || focus() || carouselReducedMotion() ||
      props.items.length < 2 || (props.loop === false && index === props.items.length - 1)) return;
    timer = setInterval(() => select(index + 1), carouselInterval(props.interval));
  });
  onCleanup(stop);
  return (
    <div class={cx('ui-carousel', props.className)} id={props.id} style={props.style}
      role="region" aria-roledescription="轮播图" aria-label={props.ariaLabel ?? '图片轮播'}
      tabIndex={0} onMouseEnter={() => hover.set(true)} onMouseLeave={() => hover.set(false)}
      onFocus={focusIn} onBlur={blur} onKeyDown={(event: KeyboardEvent) => {
        const next = carouselKey(event, current(), props.items.length);
        if (next !== undefined) { event.preventDefault(); select(next); }
      }}>
      <div class="ui-carousel-viewport"
        aria-live={props.autoplay && !hover() && !focus() ? 'off' : 'polite'}>
        {props.items.map((item, i) => (
          <div class="ui-carousel-slide" hidden={boolAttr(i !== current())}
            role="group" aria-roledescription="幻灯片" aria-label={`${i + 1} / ${props.items.length}`}>
            <img class="ui-carousel-image" src={item.src} alt={item.alt ?? ''} title={item.title} />
          </div>
        ))}
        {!props.items.length && <div class="ui-carousel-empty">暂无图片</div>}
      </div>
      <button type="button" class="ui-carousel-prev" aria-label="上一张"
        disabled={props.items.length < 2 || (props.loop === false && current() === 0)}
        onClick={() => select(current() - 1)} onFocus={focusIn} onBlur={blur}>‹</button>
      <button type="button" class="ui-carousel-next" aria-label="下一张"
        disabled={props.items.length < 2 ||
          (props.loop === false && current() === props.items.length - 1)}
        onClick={() => select(current() + 1)} onFocus={focusIn} onBlur={blur}>›</button>
      <div class="ui-carousel-dots" role="group" aria-label="选择图片">
        {props.items.map((_, i) => (
          <button type="button" class="ui-carousel-dot" aria-label={`第 ${i + 1} 张`}
            aria-current={i === current() ? 'true' : 'false'} onClick={() => select(i)}
            onFocus={focusIn} onBlur={blur} />
        ))}
      </div>
    </div>
  );
}
