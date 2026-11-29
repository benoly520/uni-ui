export interface NumberInputProps {
    min?: number;
    max?: number;
    step?: number;
    precision?: number;
    prefix?: string;
    suffix?: string;
    value?: number | null;
    defaultValue?: number;
    onChange?: (value: number) => void;
    className?: string;
    style?: string | Record<string, string>;
    'aria-label'?: string;
    id?: string;
}
/**
 * NumberInput · 数值输入（输入，金融增强）
 * 千分位 + 定点格式化；支持前缀/后缀符号；步进、失焦、回车提交均做 [min,max] 钳制。
 */
export declare function NumberInput(props: NumberInputProps): JSX.Element;
