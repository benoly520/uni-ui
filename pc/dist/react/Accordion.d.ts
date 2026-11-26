import React, { type CSSProperties, type ReactNode } from 'react';
export interface AccordionItemData {
    /** 唯一标识（受控/非受控状态键） */
    key: string;
    /** 标题文本 */
    title: ReactNode;
    /** 右侧计数徽标（可选） */
    badge?: ReactNode;
    /** 折叠面板内容（可嵌 Switch / Checkbox 等） */
    content?: ReactNode;
}
export interface AccordionProps {
    /** 玻璃材质开关：false 时根节点输出 data-glass="off"，由 theme.css 回退为不透明实心面；默认 true 保持既有磨砂观感 */
    glass?: boolean;
    /** 分组数据 */
    items: AccordionItemData[];
    /** 受控展开 key 列表 */
    activeKeys?: string[];
    /** 非受控初始展开 */
    defaultActiveKeys?: string[];
    /** 展开集合变化 */
    onChange?: (keys: string[]) => void;
    className?: string;
    style?: CSSProperties;
}
/**
 * Accordion · 分组折叠（金融筛选条件分组）
 * - 多组可同时展开；aria-expanded 同步；max-height 过渡
 * - 受控 activeKeys + onChange；不携带样式，全部走 theme.css
 */
export declare const Accordion: React.ForwardRefExoticComponent<AccordionProps & React.RefAttributes<HTMLDivElement>>;
