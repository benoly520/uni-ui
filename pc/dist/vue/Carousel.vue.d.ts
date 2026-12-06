import type { CarouselOptions } from '../utils/carousel';
declare const _default: import("vue").DefineComponent<CarouselOptions, {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {
    change: (index: number) => any;
    "update:index": (index: number) => any;
}, string, import("vue").PublicProps, Readonly<CarouselOptions> & Readonly<{
    onChange?: ((index: number) => any) | undefined;
    "onUpdate:index"?: ((index: number) => any) | undefined;
}>, {
    loop: boolean;
    autoplay: boolean;
    ariaLabel: string;
    interval: number;
}, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>;
export default _default;
