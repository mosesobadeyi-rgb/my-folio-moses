const THEME_KEY = 'theme';
const DEFAULT_THEME = 'dark';

export function getSystemTheme() {
  if (typeof window !== 'undefined' && window.matchMedia) {
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }
  return DEFAULT_THEME;
}

export function getTheme() {
  if (typeof document !== 'undefined') {
    const attr = document.documentElement.getAttribute('data-theme');
    if (attr === 'dark' || attr === 'light') return attr;
  }
  if (typeof window !== 'undefined') {
    try {
      const saved = window.localStorage.getItem(THEME_KEY);
      if (saved === 'dark' || saved === 'light') {
        return saved;
      }
    } catch {
      // ignore storage errors
    }
  }
  return DEFAULT_THEME;
}

export function applyTheme(theme, isManual = true) {
  const next = theme === 'light' ? 'light' : 'dark';
  if (typeof document !== 'undefined') {
    document.documentElement.setAttribute('data-theme', next);
    let meta = document.querySelector('meta[name="theme-color"]');
    if (!meta) {
      meta = document.createElement('meta');
      meta.setAttribute('name', 'theme-color');
      document.head.appendChild(meta);
    }
    meta.setAttribute('content', next === 'dark' ? '#121212' : '#FFFFFF');
  }
  if (typeof window !== 'undefined') {
    try {
      if (isManual) {
        window.localStorage.setItem(THEME_KEY, next);
      } else {
        window.localStorage.removeItem(THEME_KEY);
      }
    } catch {
      // ignore storage errors
    }
    window.dispatchEvent(new CustomEvent('themechange', { detail: next }));
  }
  return next;
}

export function toggleTheme() {
  return applyTheme(getTheme() === 'dark' ? 'light' : 'dark', true);
}
