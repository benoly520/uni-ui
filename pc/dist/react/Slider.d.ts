import React, { type CSSProperties } from 'react';
export type SliderFormat = 'pct' | 'num' | ((v: number) => string);
export interface SliderProps {
    /** 玻璃材质开关：false 时根节点输出 data-glass="off"，由 theme.css 回退为不透明实心面；默认 true 保持既有磨砂观感 */
    glass?: boolean;
    min?: number;
    max?: number;
    step?: number;
    /** 受控值：[低值, 高值] */
    value?: [number, number];
    /** 非受控默认值 */
    defaultValue?: [number, number];
    /** 'pct' 显示 ±x.x%；'num' 纯数字；或自定义格式化函数 */
    format?: SliderFormat;
    onChange?: (value: [number, number]) => void;
    className?: string;
    style?: CSSProperties;
    minLabel?: string;
    maxLabel?: string;
}
/**
 * Slider · 双滑块区间筛选（金融筛选骨架组件）
 * - 拖拽（pointer）与键盘（←/→/↑/↓/Home/End，step 钳制，自动约束 min≤max）
 * - 填充条 + 双 thumb 按百分比定位，颜色走品牌色；`role="slider"` + `aria-valuenow`
 * - 受控/非受控双模式；不携带样式，全部走 theme.css
 */
export declare const Slider: React.ForwardRefExoticComponent<SliderProps & React.RefAttributes<HTMLDivElement>>;
