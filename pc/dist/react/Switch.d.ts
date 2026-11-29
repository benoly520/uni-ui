import React, { type CSSProperties } from 'react';
export type SwitchSize = 'lg' | 'md' | 'xs' | 'sm';
export interface SwitchProps {
    /** 受控开/关 */
    checked?: boolean;
    /** 非受控初始值 */
    defaultChecked?: boolean;
    /** 切换回调，回传新状态 */
    onChange?: (checked: boolean) => void;
    /** 尺寸 Scale（track 高=控件高，宽=1.7×高） */
    size?: SwitchSize;
    disabled?: boolean;
    /** 无障碍标签（纯图标 toggle 必须） */
    label?: string;
    className?: string;
    style?: CSSProperties;
}
/**
 * - role="switch" + aria-checked 为状态真理源，CSS 据其移动滑块
 * - 受控 checked + onChange；非受控 defaultChecked
 * - 不携带样式，全部走 theme.css
 */
export declare const Switch: React.ForwardRefExoticComponent<SwitchProps & React.RefAttributes<HTMLButtonElement>>;
