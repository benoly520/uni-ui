export interface CarouselItem {
    src: string;
    alt?: string;
    title?: string;
}
export interface CarouselOptions {
    items: CarouselItem[];
    index?: number;
    defaultIndex?: number;
    loop?: boolean;
    autoplay?: boolean;
    interval?: number;
    ariaLabel?: string;
}
/** 将索引约束到有效范围，空数据统一返回零。 */
export declare function carouselIndex(index: number, count: number, loop?: boolean): number;
/** 无效间隔回退到三秒，避免忙循环。 */
export declare function carouselInterval(interval?: number): number;
/** 是否偏好减少动态效果；SSR 与无 matchMedia 环境安全降级为 false。 */
export declare function carouselReducedMotion(): boolean;
/** 获取键盘目标索引；不处理组合快捷键。 */
export declare function carouselKey(event: {
    key: string;
    altKey: boolean;
    ctrlKey: boolean;
    metaKey: boolean;
}, index: number, count: number): number | undefined;
