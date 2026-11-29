/**
 * 首页（介绍页）内容：直接复用设计原型 uni-ui-design-preview.html 的
 * 「Hero」「设计定调」「Tokens」三块，保持对应样式与交互。
 */

// 三块原始结构（Hero / 设计定调 / Tokens），仅把 Hero 的 CTA 改为站内路由锚点
export const homeSections = /* html */ `
  <!-- Hero：非对称、左对齐、大气 -->
  <section class="section" style="padding-top: var(--ui-space-7);">
    <div class="reveal">
      <p class="eyebrow">面向产品的组件系统</p>
      <h1 style="font-size: var(--ui-fs-3xl); max-width: 14ch;">为产品而生的<br />克制与毛玻璃。</h1>
      <p class="section-sub" style="margin-top: var(--ui-space-4);">
        uni-ui 不是后台管理工具箱。它是一套有自身品牌声音、紧凑利落、原生支持暗色与多品牌换肤的组件系统——
        视觉由 token 驱动，DOM 结构跨框架统一。
      </p>
      <div class="row" style="margin-top: var(--ui-space-5);">
        <a class="ui-btn ui-btn--primary" href="#/components">开始使用</a>
        <a class="ui-btn ui-btn--default" href="#/components">查看组件</a>
      </div>
    </div>
  </section>

  <!-- 设计定调说明 -->
  <section class="section">
    <div class="ui-glass ui-card reveal" style="grid-column: span 12;">
      <h2 class="section-title" style="font-size: var(--ui-fs-xl);">设计定调（Design Direction）</h2>
      <div class="row" style="flex-wrap: wrap; gap: var(--ui-space-5); margin-top: var(--ui-space-4); align-items: flex-start;">
        <div style="flex: 1 1 200px;"><span class="ui-label">受众</span><p style="margin-top:6px;">面向 C 端 / B 端产品界面，非数据密集后台。</p></div>
        <div style="flex: 1 1 200px;"><span class="ui-label">调性</span><p style="margin-top:6px;">苹果 macOS 大气简约 + 毛玻璃半透明 + 紧凑利落。</p></div>
        <div style="flex: 1 1 200px;"><span class="ui-label">展示字 / 正文</span><p style="margin-top:6px;">Cabinet Grotesk / Satoshi，等宽 JetBrains Mono 用于 token。</p></div>
        <div style="flex: 1 1 200px;"><span class="ui-label">记忆点</span><p style="margin-top:6px;">实心面 + 蒙板层毛玻璃 + 电光靛品牌色，换肤只动一个变量。</p></div>
      </div>
    </div>
  </section>

  <!-- Tokens -->
  <section class="section">
    <p class="eyebrow reveal">Design Tokens</p>
    <h2 class="section-title reveal">一套变量，驱动全部视觉</h2>
    <p class="section-sub reveal">颜色、字阶、间距、圆角、阴影全部语义化。暗色与换肤仅覆盖语义令牌，组件零改动。</p>

    <div class="gallery">
      <div class="cell cell-4 ui-glass reveal">
        <h3>品牌与语义色</h3>
        <div class="token-grid">
          <div><div class="swatch" style="background: var(--ui-color-brand);"></div><div class="token-label">--ui-color-brand</div></div>
          <div><div class="swatch" style="background: var(--ui-color-danger);"></div><div class="token-label">--ui-color-danger</div></div>
          <div><div class="swatch" style="background: var(--ui-text);"></div><div class="token-label">--ui-text</div></div>
          <div><div class="swatch" style="background: var(--ui-text-muted);"></div><div class="token-label">--ui-text-muted</div></div>
          <div><div class="swatch" style="background: var(--ui-bg);"></div><div class="token-label">--ui-bg</div></div>
          <div><div class="swatch" style="background: var(--ui-border);"></div><div class="token-label">--ui-border</div></div>
        </div>
      </div>

      <div class="cell cell-4 ui-glass reveal">
        <h3>字阶（模块化）</h3>
        <div style="display:flex; flex-direction:column; gap:10px;">
          <div style="font-family:var(--ui-font-display); font-size:var(--ui-fs-3xl);">Aa 64</div>
          <div style="font-family:var(--ui-font-display); font-size:var(--ui-fs-xl);">Aa 24</div>
          <div style="font-family:var(--ui-font-body); font-size:var(--ui-fs-lg);">产品界面 17</div>
          <div style="font-family:var(--ui-font-body); font-size:var(--ui-fs-md);">正文 14（紧凑）</div>
          <div style="font-family:var(--ui-font-mono); font-size:var(--ui-fs-sm);">token 13</div>
        </div>
      </div>

      <div class="cell cell-4 ui-glass reveal">
        <h3>圆角与间距（紧凑）</h3>
        <div style="display:flex; flex-direction:column; gap:12px;">
          <div style="display:flex; gap:10px; align-items:center;"><div style="width:28px;height:28px;background:var(--ui-color-brand);border-radius:var(--ui-radius-sm);"></div><span class="ui-label">sm 4px</span></div>
          <div style="display:flex; gap:10px; align-items:center;"><div style="width:28px;height:28px;background:var(--ui-color-brand);border-radius:var(--ui-radius-md);"></div><span class="ui-label">md 7px</span></div>
          <div style="display:flex; gap:10px; align-items:center;"><div style="width:28px;height:28px;background:var(--ui-color-brand);border-radius:var(--ui-radius-lg);"></div><span class="ui-label">lg 12px</span></div>
          <div style="display:flex; gap:10px; align-items:center;"><div style="width:28px;height:28px;background:var(--ui-color-brand);border-radius:var(--ui-radius-pill);"></div><span class="ui-label">pill</span></div>
        </div>
      </div>

      <!-- 换肤演示 -->
      <div class="cell cell-12 ui-glass reveal">
        <h3>多品牌换肤 — 只覆盖 <code style="font-family:var(--ui-font-mono);">--ui-color-brand</code></h3>
        <div class="row">
          <button class="skin" style="background:#ff453a;" data-skin="#ff453a" aria-pressed="false" title="绯红" aria-label="绯红（红）"></button>
          <button class="skin" style="background:#ff6a00;" data-skin="#ff6a00" aria-pressed="false" title="丹橙" aria-label="丹橙（橙）"></button>
          <button class="skin" style="background:#ffd60a;" data-skin="#ffd60a" aria-pressed="false" title="流金" aria-label="流金（黄）"></button>
          <button class="skin" style="background:#00c896;" data-skin="#00c896" aria-pressed="false" title="翡翠" aria-label="翡翠（绿）"></button>
          <button class="skin" style="background:#0a84ff;" data-skin="#0a84ff" aria-pressed="true" title="晴空（默认）" aria-label="晴空（蓝·默认）"></button>
          <button class="skin" style="background:#5246e5;" data-skin="#5246e5" aria-pressed="false" title="绀青" aria-label="绀青（靛）"></button>
          <button class="skin" style="background:#a855f7;" data-skin="#a855f7" aria-pressed="false" title="紫菀" aria-label="紫菀（紫）"></button>
          <span class="ui-label" style="margin-left:var(--ui-space-3);">七色光谱 · 绯红 / 丹橙 / 流金 / 翡翠 / 晴空（默认）/ 绀青 / 紫菀；点击切换品牌色，全站按钮 / 焦点环 / 开关 / 分段选中实时跟随。</span>
        </div>
      </div>

      <div class="cell cell-12 ui-glass reveal">
        <h3>材质策略 — 实心面为主，蒙板层保留毛玻璃</h3>
        <p class="ui-label">组件默认使用实心面，保证数据密集场景的可读性与性能；仅 Dialog / Drawer 的蒙板层保留 <code style="font-family:var(--ui-font-mono);">blur(6px)</code>，用于模态弹出时收拢视觉焦点。如需关闭蒙板层模糊，传 <code style="font-family:var(--ui-font-mono);">glass={false}</code> 或在祖先元素加 <code style="font-family:var(--ui-font-mono);">data-glass="off"</code>。</p>
      </div>
    </div>
  </section>

  <footer class="site-footer">
    <span class="brand">uni<span class="dot">·</span>ui</span>
    <span class="ui-label">面向产品的跨框架组件系统 · React 18 + Vue 3 · 视觉由 token 驱动</span>
  </footer>
`;

/**
 * 首页交互绑定（每次渲染首页后调用）：换肤色板。
 * 仅在传入作用域内查询元素，避免重复绑定。
 */
export function initHome(scope: HTMLElement): void {
  const html = document.documentElement;

  // 多品牌换肤：只覆盖 --ui-color-brand，全站跟随
  scope.querySelectorAll<HTMLElement>('.skin').forEach((btn) => {
    btn.addEventListener('click', () => {
      const brand = btn.dataset.skin!;
      html.style.setProperty('--ui-color-brand', brand);
      scope
        .querySelectorAll('.skin')
        .forEach((b) => b.setAttribute('aria-pressed', 'false'));
      btn.setAttribute('aria-pressed', 'true');
    });
  });
  // 进入首页时，把色板选中态与当前品牌色对齐（跨路由保持视觉一致）
  const currentBrand = getComputedStyle(html)
    .getPropertyValue('--ui-color-brand')
    .trim();
  if (currentBrand) {
    scope
      .querySelectorAll<HTMLElement>('.skin')
      .forEach((b) =>
        b.setAttribute(
          'aria-pressed',
          b.dataset.skin === currentBrand ? 'true' : 'false',
        ),
      );
  }

}
