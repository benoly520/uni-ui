export interface TreeData {
    key: string;
    label: string;
    count?: number;
    children?: TreeData[];
}
export interface TreeProps {
    /** 玻璃材质开关：false 时根节点输出 data-glass="off"，由 theme.css 回退为不透明实心面；默认 true 保持既有磨砂观感 */
    glass?: boolean;
    data: TreeData[];
    checkable?: boolean;
    defaultExpandedKeys?: string[];
    defaultCheckedKeys?: string[];
    expandedKeys?: string[];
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
    style?: string | Record<string, string>;
    'aria-label'?: string;
    id?: string;
}
/**
 * Tree · 树（数据）
 * 层级展示 / 勾选；展开、勾选均支持受控与默认态；勾选不触发折叠。
 */
export declare function Tree(props: TreeProps): JSX.Element;
