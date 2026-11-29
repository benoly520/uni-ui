export type SliderFormat = 'pct' | 'num' | ((v: number) => string);
export interface SliderProps {
    min?: number;
    max?: number;
    step?: number;
    value?: [number, number];
    defaultValue?: [number, number];
    format?: SliderFormat;
    onChange?: (value: [number, number]) => void;
    minLabel?: string;
    maxLabel?: string;
    className?: string;
    style?: string | Record<string, string>;
    id?: string;
}
/**
 * Slider · 双滑块区间（数据）
 * 受控/非受控；lo≤hi 约束；支持拖拽（pointer 事件）与键盘微调 / Home / End。
 */
export declare function Slider(props: SliderProps): JSX.Element;
