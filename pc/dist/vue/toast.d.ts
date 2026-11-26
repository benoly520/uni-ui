import { type VNode } from 'vue';
export interface ToastOptions {
    /** 前置图标插槽（24×24 + currentColor） */
    icon?: VNode | (() => VNode);
    /** 自动关闭时长 ms；0 = 不自动关闭 */
    duration?: number;
    /** 玻璃材质开关：false 时回退为不透明实心面（默认 true） */
    glass?: boolean;
}
/**
 * toast · 命令式轻提示（Vue）
 * - 单例容器挂 body，响应式切换 show 触发入场/退场动画
 * - duration 默认 2400ms，0 不自动关闭；重复调用重置计时器
 * - 与 React 版 toast() 行为一致
 */
export declare function toast(content: string, options?: ToastOptions): void;
