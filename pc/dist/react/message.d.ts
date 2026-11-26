import { type ReactNode } from 'react';
import { type MessageType } from './Message';
/**
 * showMessage · 命令式顶部通知（React）
 * - 单例容器挂 body，切换 .show 触发入场/退场动画
 * - duration 默认 2600ms，0 不自动关闭；重复调用重置计时器
 * - glass 传 false 可回退为不透明实心面（默认 true）
 * - 与 Vue 版 showMessage() 行为一致
 */
export declare function showMessage(text: ReactNode, type?: MessageType, duration?: number, glass?: boolean): void;
