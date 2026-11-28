export type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
export type ButtonSize = 'large' | 'medium' | 'small';
export type ButtonChild = string | number | Node;
export type ButtonContent = ButtonChild | ButtonChild[];
export interface ButtonOptions {
    /** 语义变体，默认 primary */
    variant?: ButtonVariant;
    /** 尺寸，默认 medium */
    size?: ButtonSize;
    /** 通栏（占满父容器宽度） */
    block?: boolean;
    /** 胶囊形状 */
    round?: boolean;
    /** 加载态：展示 spinner、禁用点击并设置 aria-busy */
    loading?: boolean;
    /** 表单语义：button / submit / reset */
    type?: 'button' | 'submit' | 'reset';
    /** 图标内容：字符串或 DOM 节点，置于文本前 */
    icon?: ButtonChild;
    /** 按钮内容：字符串、数字、DOM 节点或它们的数组 */
    children?: ButtonContent;
    /** 原生禁用 */
    disabled?: boolean;
    /** 点击回调；disabled / loading 时不触发 */
    onClick?: (event: MouseEvent) => void;
    /** 附加 class（追加到根 class 末尾） */
    className?: string;
    id?: string;
}
export interface ButtonController {
    /** 根节点；由调用方决定何时挂载 */
    readonly el: HTMLButtonElement;
    /** 合并选项并重新渲染；传入 undefined 可清除对应选项 */
    update(next: Partial<ButtonOptions>): void;
    /** 移除 click 监听并从 DOM 移除根节点；幂等 */
    destroy(): void;
}
/**
 * Button · 移动端按钮（Vanilla）
 * 原生 DOM 控制器，无框架依赖；DOM / class / 行为与 React / Vue / Plain 一致。
 * 仅创建节点，不自动挂载；调用方 append(controller.el)。
 */
export declare function createButton(options?: ButtonOptions): ButtonController;
