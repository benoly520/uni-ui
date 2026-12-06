import type { CarouselOptions } from '../utils/carousel';
export type { CarouselItem } from '../utils/carousel';
export interface CarouselProps extends CarouselOptions {
    onChange?: (index: number) => void;
    className?: string;
    style?: string | Record<string, string>;
    id?: string;
}
/** 图片轮播；显式回收定时器，不依赖 effect 返回值。 */
export declare function Carousel(props: CarouselProps): JSX.Element;
