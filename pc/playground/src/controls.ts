/**
 * 全局控件：主题明暗、多品牌换肤。
 * 这些状态写入 documentElement，跨路由持久生效。
 */

/** 品牌色持久化键名（主题、色板、复位按钮共用） */
const BRAND_KEY = 'uni-ui:playground-brand';

/** 默认品牌色：晴空蓝（与 theme.css 的 --ui-color-brand 一致） */
const DEFAULT_BRAND = '#0a84ff';

/** 初始化顶部导航栏的全局控件（只在启动时调用一次） */
export function initGlobalControls(): void {
  const html = document.documentElement;

  // 主题明暗：覆盖 data-theme，仅语义令牌变化，组件代码不变；持久化到 localStorage
  const THEME_KEY = 'uni-ui:playground-theme';
  try {
    const saved = localStorage.getItem(THEME_KEY);
    if (saved === 'dark' || saved === 'light') {
      html.dataset.theme = saved;
      html.style.colorScheme = saved;
    }
  } catch {
    // localStorage 不可用时回退 HTML 默认主题，不影响其余功能
  }

  const themeBtn = document.getElementById('themeBtn');
  themeBtn?.addEventListener('click', () => {
    const next = html.dataset.theme === 'dark' ? 'light' : 'dark';
    html.dataset.theme = next;
    html.style.colorScheme = next;
    try {
      localStorage.setItem(THEME_KEY, next);
    } catch {
      // 忽略持久化失败，不影响当前会话的切换体验
    }
  });

  // 多品牌换肤：恢复上次品牌色；复位按钮回到默认晴空蓝
  let currentBrand = DEFAULT_BRAND;
  try {
    const saved = localStorage.getItem(BRAND_KEY);
    if (saved) currentBrand = saved;
  } catch {
    // localStorage 不可用时回退默认品牌色，不影响其余功能
  }
  setBrandColor(currentBrand);

  const skinReset = document.getElementById('skinReset');
  skinReset?.addEventListener('click', () => {
    setBrandColor(DEFAULT_BRAND);
  });
}

/**
 * 设置品牌色并持久化，同步色板选中态。
 * @param brand 品牌色值
 */
export function setBrandColor(brand: string): void {
  document.documentElement.style.setProperty('--ui-color-brand', brand);
  syncSkinPressed(brand);
  try {
    localStorage.setItem(BRAND_KEY, brand);
  } catch {
    // 忽略持久化失败，不影响当前会话的换肤体验
  }
}

/** 把色板（.skin）的选中态与给定品牌色对齐 */
export function syncSkinPressed(brand: string): void {
  document.querySelectorAll<HTMLElement>('.skin').forEach((b) => {
    b.setAttribute('aria-pressed', b.dataset.skin === brand ? 'true' : 'false');
  });
}

/**
 * 滚动入场：进入视口后给 .reveal 元素加 .in，触发淡入上移动画。
 * 每次渲染新视图后调用，仅观察作用域内新出现的元素。
 */
export function observeReveal(scope: HTMLElement): void {
  const els = scope.querySelectorAll<HTMLElement>('.reveal');
  if (!els.length) return;
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add('in');
          io.unobserve(e.target);
        }
      });
    },
    { threshold: 0.15 },
  );
  els.forEach((el) => io.observe(el));
}
