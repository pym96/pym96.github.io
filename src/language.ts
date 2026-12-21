import { useSyncExternalStore } from 'react';

function subscribe(update: () => void) {
  window.addEventListener('portfolio-language', update);
  return () => window.removeEventListener('portfolio-language', update);
}

export function useChinese() {
  return useSyncExternalStore(subscribe, () => document.documentElement.lang === 'zh-CN');
}
