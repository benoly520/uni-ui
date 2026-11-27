export interface RemOptions {
  /** 设计稿宽度，默认 750 */
  designWidth?: number;
  /** 设计稿宽度对应的根字号，默认 75（即 750 设计稿下 1rem = 75 设计 px） */
  rootValue?: number;
  /** 最大适配宽度（CSS px），超过后不再放大，默认 750（平板 / 桌面预览保持合理字号） */
  maxWidth?: number;
}

/**
 * 设置根字号，让 px → rem 的样式随视口等比缩放。
 * 应用启动时调用一次；返回函数用于移除监听（如微前端卸载场景）。
 * 默认参数下根字号 = 视口宽度 / 10，与 375/37.5、750/75 两套常见方案一致。
 * 宿主若已接入 flexible，请勿重复调用。
 *
 * ```ts
 * import { setupRem } from 'uni-ui-h5/flexible';
 * setupRem();
 * ```
 */
export function setupRem(options: RemOptions = {}): () => void {
  if (typeof window === 'undefined' || typeof document === 'undefined') {
    return () => {};
  }

  const { designWidth = 750, rootValue = 75, maxWidth = 750 } = options;
  const root = document.documentElement;

  const apply = () => {
    const viewportWidth = root.clientWidth || window.innerWidth || designWidth;
    const width = Math.min(viewportWidth, maxWidth);
    root.style.fontSize = `${(width / designWidth) * rootValue}px`;
  };

  apply();
  window.addEventListener('resize', apply);
  window.addEventListener('orientationchange', apply);
  window.addEventListener('pageshow', apply);

  return () => {
    window.removeEventListener('resize', apply);
    window.removeEventListener('orientationchange', apply);
    window.removeEventListener('pageshow', apply);
  };
}
