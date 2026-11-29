import type { Renderable } from './_shared';
export type InputSize = 'lg' | 'md' | 'sm' | 'xs';
export interface InputProps {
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
