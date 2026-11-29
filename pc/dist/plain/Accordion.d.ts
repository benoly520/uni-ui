import type { Renderable } from './_shared';
export interface AccordionItemData {
    key: string;
    title: Renderable;
    badge?: Renderable;
    content?: Renderable;
}
export interface AccordionProps {
    items: AccordionItemData[];
    activeKeys?: string[];
    defaultActiveKeys?: string[];
    onChange?: (keys: string[]) => void;
    className?: string;
    style?: string | Record<string, string>;
    id?: string;
}
/**
 * Accordion · 手风琴（基础）
 * 多组可同时展开；面板 maxHeight 用 effect + rAF 测量。
 * 用 ref 抓取根节点定位面板，消除旧实现在文档上按 id 查询的做法。
 */
export declare function Accordion(props: AccordionProps): JSX.Element;
