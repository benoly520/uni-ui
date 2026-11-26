import type { TreeData } from './tree-types';
type __VLS_Props = {
    /** 玻璃材质开关：false 时根节点输出 data-glass="off"，由 theme.css 回退为不透明实心面；默认 true 保持既有磨砂观感 */
    glass?: boolean;
    data: TreeData[];
    /** 是否显示勾选框（金融筛选=筛入板块），默认 true */
    checkable?: boolean;
    defaultExpandedKeys?: string[];
    defaultCheckedKeys?: string[];
    /** 受控：展开节点 key 列表 */
    expandedKeys?: string[];
    /** 受控：勾选节点 key 列表 */
    checkedKeys?: string[];
    /** 无障碍标签（默认「树」，与 React / Plain 端一致） */
    'aria-label'?: string;
};
declare const _default: import("vue").DefineComponent<__VLS_Props, {
    expandedKeys: import("vue").Ref<string[], string[]>;
    checkedKeys: import("vue").Ref<string[], string[]>;
}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {} & {
    expand: (keys: string[], info: {
        key: string;
        expanded: boolean;
    }) => any;
    check: (keys: string[], info: {
        key: string;
        checked: boolean;
    }) => any;
}, string, import("vue").PublicProps, Readonly<__VLS_Props> & Readonly<{
    onExpand?: ((keys: string[], info: {
        key: string;
        expanded: boolean;
    }) => any) | undefined;
    onCheck?: ((keys: string[], info: {
        key: string;
        checked: boolean;
    }) => any) | undefined;
}>, {
    glass: boolean;
    'aria-label': string;
    checkable: boolean;
    defaultCheckedKeys: string[];
}, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>;
export default _default;
