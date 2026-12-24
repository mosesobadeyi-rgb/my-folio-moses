const THEME_KEY = 'theme';
const THEME_SYSTEM_KEY = 'themeSystem';

export function getSystemTheme() {
  if (typeof window !== 'undefined' && window.matchMedia) {
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }
  return 'light';
}

export function getTheme() {
  if (typeof document !== 'undefined') {
    const attr = document.documentElement.getAttribute('data-theme');
    if (attr === 'dark' || attr === 'light') return attr;
  }
  const sys = getSystemTheme();
  if (typeof window !== 'undefined') {
    try {
      const saved = window.localStorage.getItem(THEME_KEY);
      const savedSys = window.localStorage.getItem(THEME_SYSTEM_KEY);
      if ((saved === 'dark' || saved === 'light') && savedSys === sys) {
        return saved;
      }
    } catch {
      // ignore storage errors
    }
  }
  return sys;
}

export function applyTheme(theme, isManual = true) {
  const next = theme === 'dark' ? 'dark' : 'light';
  const sys = getSystemTheme();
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
        window.localStorage.setItem(THEME_SYSTEM_KEY, sys);
      } else {
        window.localStorage.removeItem(THEME_KEY);
        window.localStorage.removeItem(THEME_SYSTEM_KEY);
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
