import type { Renderable } from './_shared';
export type InputSize = 'lg' | 'md' | 'sm' | 'xs';
export interface InputProps {
    /** 玻璃材质开关：false 时根节点输出 data-glass="off"，由 theme.css 回退为不透明实心面；默认 true 保持既有磨砂观感 */
    glass?: boolean;
    value?: string;
    defaultValue?: string;
    onChange?: (value: string, e: Event) => void;
    size?: InputSize;
    disabled?: boolean;
    error?: boolean;
    placeholder?: string;
    type?: string;
    name?: string;
    id?: string;
    maxLength?: number;
    prefix?: Renderable;
    suffix?: Renderable;
    className?: string;
    style?: string | Record<string, string>;
    'aria-label'?: string;
}
/**
 * Input · 输入框（输入）
 * 受控/非受控；error 加 --error 类与 aria-invalid；前后缀包入 .ui-input-wrap。
 */
export declare function Input(props: InputProps): JSX.Element;
