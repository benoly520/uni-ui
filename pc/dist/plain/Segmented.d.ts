import type { Renderable } from './_shared';
export interface SegmentedOption {
    label: Renderable;
    value: string | number;
    disabled?: boolean;
}
export interface SegmentedProps {
    /** 玻璃材质开关：false 时根节点输出 data-glass="off"，由 theme.css 回退为不透明实心面；默认 true 保持既有磨砂观感 */
    glass?: boolean;
    options: SegmentedOption[];
    value?: string | number;
    defaultValue?: string | number;
    onChange?: (value: string | number) => void;
    size?: 'lg' | 'md' | 'sm' | 'xs';
    disabled?: boolean;
    'aria-label'?: string;
    className?: string;
    style?: string | Record<string, string>;
    id?: string;
}
/**
 * Segmented · 分段控件（输入）
 * 滑块跟随选中项平滑移动（基于按钮 offsetLeft/offsetWidth）；受控/非受控。
 * 改用 ref 抓取根节点定位滑块，resize 监听在 ref 清理里回收，消除旧实现的监听器泄漏。
 */
export declare function Segmented(props: SegmentedProps): JSX.Element;
