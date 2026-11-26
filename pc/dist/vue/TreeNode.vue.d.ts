import type { TreeData } from './tree-types';
type __VLS_Props = {
    node: TreeData;
    expanded: string[];
    checked: string[];
    checkable: boolean;
    onExpand: (key: string) => void;
    onCheck: (key: string) => void;
};
declare const _default: import("vue").DefineComponent<__VLS_Props, {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {}, string, import("vue").PublicProps, Readonly<__VLS_Props> & Readonly<{}>, {}, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>;
export default _default;
