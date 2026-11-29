import type { Renderable } from './_shared';
export interface StepItem {
    title: Renderable;
    desc?: Renderable;
}
export interface StepsProps {
    steps: StepItem[];
    current?: number;
    defaultCurrent?: number;
    clickable?: boolean;
    onChange?: (index: number) => void;
    className?: string;
    style?: string | Record<string, string>;
    id?: string;
}
/**
 * Steps · 步骤条（导航）
 * 已完成步实心品牌色 + check，当前步高亮；可点击跳转（受 clickable 控制）。
 */
export declare function Steps(props: StepsProps): JSX.Element;
