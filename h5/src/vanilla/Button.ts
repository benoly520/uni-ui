import { cx } from '../utils/cx';

export type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
export type ButtonSize = 'large' | 'medium' | 'small';
export type ButtonChild = string | number | Node;
export type ButtonContent = ButtonChild | ButtonChild[];

export interface ButtonOptions {
  /** 语义变体，默认 primary */
  variant?: ButtonVariant;
  /** 尺寸，默认 medium */
  size?: ButtonSize;
  /** 通栏（占满父容器宽度） */
  block?: boolean;
  /** 胶囊形状 */
  round?: boolean;
  /** 加载态：展示 spinner、禁用点击并设置 aria-busy */
  loading?: boolean;
  /** 表单语义：button / submit / reset */
  type?: 'button' | 'submit' | 'reset';
  /** 图标内容：字符串或 DOM 节点，置于文本前 */
  icon?: ButtonChild;
  /** 按钮内容：字符串、数字、DOM 节点或它们的数组 */
  children?: ButtonContent;
  /** 原生禁用 */
  disabled?: boolean;
  /** 点击回调；disabled / loading 时不触发 */
  onClick?: (event: MouseEvent) => void;
  /** 附加 class（追加到根 class 末尾） */
  className?: string;
  id?: string;
}

export interface ButtonController {
  /** 根节点；由调用方决定何时挂载 */
  readonly el: HTMLButtonElement;
  /** 合并选项并重新渲染；传入 undefined 可清除对应选项 */
  update(next: Partial<ButtonOptions>): void;
  /** 移除 click 监听并从 DOM 移除根节点；幂等 */
  destroy(): void;
}

/** 将文本或节点统一成可插入的 Node。 */
function toNode(value: ButtonChild): Node {
  return typeof value === 'string' || typeof value === 'number'
    ? document.createTextNode(String(value))
    : value;
}

/** 把 children 统一成 Node 数组；忽略 null / undefined。 */
function contentNodes(content: ButtonContent | undefined): Node[] {
  if (content == null) return [];
  const items = Array.isArray(content) ? content : [content];
  const nodes: Node[] = [];
  for (const item of items) {
    if (item == null) continue;
    nodes.push(toNode(item));
  }
  return nodes;
}

/**
 * Button · 移动端按钮（Vanilla）
 * 原生 DOM 控制器，无框架依赖；DOM / class / 行为与 React / Vue / Plain 一致。
 * 仅创建节点，不自动挂载；调用方 append(controller.el)。
 */
export function createButton(options: ButtonOptions = {}): ButtonController {
  if (typeof document === 'undefined') {
    throw new Error('createButton 需要在浏览器 DOM 环境中调用');
  }

  let current = options;
  let destroyed = false;
  const el = document.createElement('button');

  /** 按当前选项同步 class、属性与内容。 */
  function render(): void {
    const variant = current.variant ?? 'primary';
    const size = current.size ?? 'medium';
    const block = current.block ?? false;
    const round = current.round ?? false;
    const loading = current.loading ?? false;
    const disabled = current.disabled ?? false;
    const type = current.type ?? 'button';
    const isDisabled = disabled || loading;

    el.className = cx(
      'h5-btn',
      `h5-btn--${variant}`,
      size !== 'medium' && `h5-btn--${size}`,
      block && 'h5-btn--block',
      round && 'h5-btn--round',
      loading && 'h5-btn--loading',
      current.className,
    );
    el.type = type;
    el.disabled = isDisabled;
    if (loading) el.setAttribute('aria-busy', 'true');
    else el.removeAttribute('aria-busy');

    if (current.id != null) el.id = current.id;
    else el.removeAttribute('id');

    const nodes: Node[] = [];
    if (loading) {
      const spinner = document.createElement('span');
      spinner.className = 'h5-btn__spinner';
      spinner.setAttribute('aria-hidden', 'true');
      nodes.push(spinner);
    } else if (current.icon != null) {
      const icon = document.createElement('span');
      icon.className = 'h5-btn__icon';
      icon.append(toNode(current.icon));
      nodes.push(icon);
    }
    nodes.push(...contentNodes(current.children));
    el.replaceChildren(...nodes);
  }

  /** 原生 click 守卫：disabled / loading 时不回调。 */
  function handleClick(event: MouseEvent): void {
    if (el.disabled || current.loading) return;
    current.onClick?.(event);
  }

  el.addEventListener('click', handleClick);
  render();

  return {
    el,
    update(next: Partial<ButtonOptions>): void {
      if (destroyed) return;
      current = { ...current, ...next };
      render();
    },
    destroy(): void {
      if (destroyed) return;
      destroyed = true;
      el.removeEventListener('click', handleClick);
      el.remove();
    },
  };
}
