import type { Renderable } from './_shared';
export interface ContextMenuItem {
    /** 唯一命令键（data-key） */
    key: string;
    /** 项文案 */
    label: Renderable;
    /** 右侧快捷键提示（可选） */
    shortcut?: string;
    /** 危险项（红 hover） */
    danger?: boolean;
    /** 渲染为分隔线 */
    separator?: boolean;
}
export interface ContextMenuProps {
    /** 玻璃材质开关：false 时根节点输出 data-glass="off"，由 theme.css 回退为不透明实心面；默认 true 保持既有磨砂观感 */
    glass?: boolean;
    /** 菜单项（命令式传入） */
    items: ContextMenuItem[];
    /** 右键触发目标（元素 / 返回元素的函数 / { current }） */
    target?: HTMLElement | (() => HTMLElement | null) | {
        current: HTMLElement | null;
    } | null;
    /** 受控显隐（可选） */
    open?: boolean;
    /** 非受控初始 */
    defaultOpen?: boolean;
    /** 显隐变化 */
    onOpenChange?: (open: boolean) => void;
    /** 点击项执行 */
    onSelect?: (key: string) => void;
    'aria-label'?: string;
    className?: string;
    style?: string | Record<string, string>;
    id?: string;
}
/**
 * ContextMenu · 右键菜单（标的一行操作）
 * 右键光标处弹出（近视口边缘翻转）、点项执行、外部/Esc 关闭、危险项红 hover。
 * 受控 open + 命令式 items。文档级监听在 ref 清理里回收，消除旧实现的监听器泄漏。
 */
export declare function ContextMenu(props: ContextMenuProps): JSX.Element;
