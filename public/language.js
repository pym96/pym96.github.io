// Both the React portfolio and the standalone articles use this preference.
(() => {
  const key = 'portfolio.language';
  const root = document.documentElement;
  function apply(lang) {
    root.lang = lang === 'zh-CN' ? 'zh-CN' : 'en';
    document.querySelectorAll('[data-language]').forEach(button => {
      button.setAttribute('aria-pressed', String(button.dataset.language === root.lang));
    });
    const title = document.querySelector('title');
    if (title.dataset.zh) {
      title.dataset.en ??= title.textContent;
      title.textContent = root.lang === 'en' ? title.dataset.en : title.dataset.zh;
    }
    window.dispatchEvent(new Event('portfolio-language'));
  }
  function restore() {
    try { apply(localStorage.getItem(key)); }
    catch { apply(root.lang); }
  }
  restore();
  window.addEventListener('pageshow', restore);
  window.addEventListener('storage', event => {
    if (event.key === key || event.key === null) restore();
  });
  document.addEventListener('click', event => {
    const button = event.target.closest('button[data-language]');
    if (!button) return;
    apply(button.dataset.language);
    try { localStorage.setItem(key, root.lang); }
    catch { /* This page still works when storage is unavailable. */ }
  });
})();
