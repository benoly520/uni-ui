import React, { useEffect, useState } from 'react';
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
  style?: React.CSSProperties;
  id?: string;
}

/** 图片轮播：受控索引仅发出请求，悬停或聚焦期间暂停自动播放。 */
export function Carousel(props: CarouselProps) {
  const { items, loop = true, autoplay = false } = props;
  const [inner, setInner] = useState(props.defaultIndex ?? 0);
  const [hover, setHover] = useState(false);
  const [focus, setFocus] = useState(false);
  const current = carouselIndex(props.index ?? inner, items.length);
  /** 请求切换图片，不重复通知或改变受控值。 */
  function select(index: number) {
    const next = carouselIndex(index, items.length, loop);
    if (!items.length || next === current) return;
    if (props.index === undefined) setInner(next);
    props.onChange?.(next);
  }
  useEffect(() => {
    if (!autoplay || hover || focus || carouselReducedMotion() || items.length < 2 ||
      (!loop && current === items.length - 1)) return;
    const timer = setInterval(() => select(current + 1), carouselInterval(props.interval));
    return () => clearInterval(timer);
  }, [autoplay, hover, focus, items.length, loop, current, props.interval, props.onChange,
    props.index]);
  return (
    <div className={['ui-carousel', props.className].filter(Boolean).join(' ')}
      id={props.id} style={props.style} role="region" aria-roledescription="轮播图"
      aria-label={props.ariaLabel ?? '图片轮播'} tabIndex={0}
      onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}
      onFocus={() => setFocus(true)} onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node)) setFocus(false);
      }} onKeyDown={(event) => {
        const next = carouselKey(event, current, items.length);
        if (next !== undefined) { event.preventDefault(); select(next); }
      }}>
      <div className="ui-carousel-viewport" aria-live={autoplay && !hover && !focus ? 'off' : 'polite'}>
        {items.map((item, i) => (
          <div className="ui-carousel-slide" key={i} hidden={i !== current}
            role="group" aria-roledescription="幻灯片" aria-label={`${i + 1} / ${items.length}`}>
            <img className="ui-carousel-image" src={item.src} alt={item.alt ?? ''}
              title={item.title} />
          </div>
        ))}
        {!items.length && <div className="ui-carousel-empty">暂无图片</div>}
      </div>
      <button type="button" className="ui-carousel-prev" aria-label="上一张"
        disabled={items.length < 2 || (!loop && current === 0)}
        onClick={() => select(current - 1)}>‹</button>
      <button type="button" className="ui-carousel-next" aria-label="下一张"
        disabled={items.length < 2 || (!loop && current === items.length - 1)}
        onClick={() => select(current + 1)}>›</button>
      <div className="ui-carousel-dots" role="group" aria-label="选择图片">
        {items.map((_, i) => (
          <button type="button" className="ui-carousel-dot" key={i}
            aria-label={`第 ${i + 1} 张`} aria-current={i === current ? 'true' : 'false'}
            onClick={() => select(i)} />
        ))}
      </div>
    </div>
  );
}
