import React, { type CSSProperties } from 'react';
export interface TreeData {
    /** 唯一键，受控/非受控状态都以它为标识 */
    key: string;
    /** 显示文案 */
    label: string;
    /** 右侧计数徽标（如板块成分股数） */
    count?: number;
    /** 子节点；无则为叶子 */
    children?: TreeData[];
}
export interface TreeProps {
    /** 玻璃材质开关：false 时根节点输出 data-glass="off"，由 theme.css 回退为不透明实心面；默认 true 保持既有磨砂观感 */
    glass?: boolean;
    /** 层级数据 */
    data: TreeData[];
    /** 是否显示勾选框（金融筛选=筛入板块），默认 true */
    checkable?: boolean;
    /** 非受控：默认展开的节点 key */
    defaultExpandedKeys?: string[];
    /** 非受控：默认勾选的节点 key */
    defaultCheckedKeys?: string[];
    /** 受控：展开节点 key 列表 */
    expandedKeys?: string[];
    /** 受控：勾选节点 key 列表 */
    checkedKeys?: string[];
    onExpand?: (keys: string[], info: {
        key: string;
        expanded: boolean;
    }) => void;
    onCheck?: (keys: string[], info: {
        key: string;
        checked: boolean;
    }) => void;
    className?: string;
    style?: CSSProperties;
    'aria-label'?: string;
}
/**
 * Tree · 行业/板块层级树（金融筛选骨架组件）
 * - 点击箭头或行折叠/展开（`is-collapsed` + `aria-expanded`）；叶子无子节点不折叠
 * - 勾选框筛入板块，勾选不触发折叠（`@click.stop`）
 * - 数据驱动、受控/非受控双模式；不携带任何样式，全部走 theme.css
 */
export declare const Tree: React.ForwardRefExoticComponent<TreeProps & React.RefAttributes<HTMLDivElement>>;
