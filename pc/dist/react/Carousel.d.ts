import React from 'react';
import type { CarouselOptions } from '../utils/carousel';
export type { CarouselItem } from '../utils/carousel';
export interface CarouselProps extends CarouselOptions {
    onChange?: (index: number) => void;
    className?: string;
    style?: React.CSSProperties;
    id?: string;
}
/** 图片轮播：受控索引仅发出请求，悬停或聚焦期间暂停自动播放。 */
export declare function Carousel(props: CarouselProps): React.JSX.Element;
