export interface SelectOption {
    label: string;
    value: string;
    disabled?: boolean;
}
export interface SelectProps {
    /** 玻璃材质开关：false 时根节点输出 data-glass="off"，由 theme.css 回退为不透明实心面；默认 true 保持既有磨砂观感 */
    glass?: boolean;
    options: SelectOption[];
    value?: string | string[];
    defaultValue?: string | string[];
    multiple?: boolean;
    searchable?: boolean;
    placeholder?: string;
    onChange?: (value: string | string[], option: SelectOption | SelectOption[]) => void;
    className?: string;
    style?: string | Record<string, string>;
    'aria-label'?: string;
    id?: string;
}
/**
 * Select · 下拉（输入）
 * 单/多选；可搜索过滤；受控/非受控；点击外部 / Esc 关闭。
 */
export declare function Select(props: SelectProps): JSX.Element;
