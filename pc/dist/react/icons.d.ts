/** 图标公共 props */
export interface IconProps {
    /** 描边宽度；缺省 2（lucide 标准），特殊档位由调用处显式传入 */
    strokeWidth?: number;
}
/** chevron-down：Select 下拉箭头 / Tree 展开 / Accordion caret */
export declare const IconCaret: ({ strokeWidth }?: IconProps) => import("react").JSX.Element;
/** check：Select 多选勾选 / Steps 已完成 */
export declare const IconCheck: ({ strokeWidth }?: IconProps) => import("react").JSX.Element;
/** chevron-left：DatePicker 上一月 */
export declare const IconChevronLeft: ({ strokeWidth }?: IconProps) => import("react").JSX.Element;
/** chevron-right：DatePicker 下一月 */
export declare const IconChevronRight: ({ strokeWidth }?: IconProps) => import("react").JSX.Element;
/** search：Search 前缀 */
export declare const IconSearch: ({ strokeWidth }?: IconProps) => import("react").JSX.Element;
/** calendar：DatePicker 触发钮 */
export declare const IconCalendar: ({ strokeWidth }?: IconProps) => import("react").JSX.Element;
/** table：Empty 默认占位（路径取自 vendor/lucide.min.js v1.51.0） */
export declare const IconTable: ({ strokeWidth }?: IconProps) => import("react").JSX.Element;
