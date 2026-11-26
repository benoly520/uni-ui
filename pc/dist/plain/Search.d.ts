export interface SearchTag {
    text: string;
    variant?: 'up' | 'down' | 'brand';
}
export interface SearchOption {
    label: string;
    value: string;
    code?: string;
    tag?: SearchTag;
}
export interface SearchProps {
    /** 玻璃材质开关：false 时根节点输出 data-glass="off"，由 theme.css 回退为不透明实心面；默认 true 保持既有磨砂观感 */
    glass?: boolean;
    options?: SearchOption[];
    value?: string;
    defaultValue?: string;
    placeholder?: string;
    onChange?: (value: string) => void;
    onSelect?: (option: SearchOption) => void;
    className?: string;
    style?: string | Record<string, string>;
    id?: string;
}
/**
 * Search · 搜索框（输入）
 * 带联想列表；支持键盘上下导航、回车确认；点击外部 / Esc 关闭建议。
 */
export declare function Search(props: SearchProps): JSX.Element;
