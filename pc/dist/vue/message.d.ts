export type MessageType = 'success' | 'warning' | 'info' | 'danger';
/**
 * showMessage · 命令式顶部通知（Vue）
 * - 单例容器挂 body，响应式切换 show 触发入场/退场动画
 * - duration 默认 2600ms，0 不自动关闭；重复调用重置计时器
 * - 与 React 版 showMessage() 行为一致
 */
export declare function showMessage(content: string, type?: MessageType, duration?: number): void;
