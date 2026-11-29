export type SwitchSize = 'lg' | 'md' | 'sm' | 'xs';
export interface SwitchProps {
    checked?: boolean;
    defaultChecked?: boolean;
    onChange?: (checked: boolean) => void;
    size?: SwitchSize;
    disabled?: boolean;
    label?: string;
    className?: string;
    style?: string | Record<string, string>;
    id?: string;
}
/**
 * Switch · 开关（输入）
 * 受控/非受控双模式；aria-checked 为状态真理源（CSS 据此移动滑块）。
 */
export declare function Switch(props: SwitchProps): JSX.Element;
