// Shared by the React portfolio and the standalone blog articles.
(() => {
  const root = document.documentElement;
  const key = 'portfolio.theme';
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let transition;

  function syncButton() {
    const button = document.querySelector('.eclipse');
    if (!button) return;
    const label = root.lang === 'zh-CN' ? '深色模式' : 'Dark mode';
    button.title = label;
    button.setAttribute('aria-label', label);
    button.setAttribute('aria-checked', String(root.dataset.theme === 'dark'));
  }

  function apply(theme, animate = false) {
    root.dataset.theme = theme;
    syncButton();
    window.dispatchEvent(new CustomEvent('portfolio-theme', { detail: { theme, animate } }));
  }

  function restore() {
    try { apply(localStorage.getItem(key) === 'dark' ? 'dark' : 'light'); }
    catch { apply(root.dataset.theme || 'light'); }
  }

  restore();
  document.addEventListener('DOMContentLoaded', syncButton);
  window.addEventListener('portfolio-language', syncButton);
  window.addEventListener('pageshow', event => { if (event.persisted) restore(); });
  window.addEventListener('storage', event => {
    if (event.key === key || event.key === null) restore();
  });
  document.addEventListener('click', event => {
    const button = event.target.closest('button.eclipse');
    if (!button || button.disabled) return;
    const theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    try { localStorage.setItem(key, theme); } catch { /* Session-only theme. */ }
    transition?.skipTransition();
    if (reduced.matches || !document.startViewTransition) {
      apply(theme, !reduced.matches);
      return;
    }

    // The fixed canvas reports the live centre, including manual dragging.
    const home = document.querySelector('.universe.phase-home');
    const hole = home && home.style.getPropertyValue('--hole-x');
    const box = button.getBoundingClientRect();
    const x = hole ? innerWidth * parseFloat(hole) / 100 : box.right - box.width / 4;
    const y = hole ? innerHeight * parseFloat(home.style.getPropertyValue('--hole-y')) / 100 : box.top + box.height / 2;
    const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    root.style.setProperty('--eclipse-origin', x + 'px ' + y + 'px');
    root.style.setProperty('--eclipse-radius', Math.ceil(radius) + 'px');
    root.toggleAttribute('data-eclipse-burst', Boolean(hole));
    transition = document.startViewTransition(() => apply(theme, true));
  });
})();
