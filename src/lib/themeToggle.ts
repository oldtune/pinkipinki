import { crossFade } from './crossFade';

export type Theme = 'light' | 'dark';

export const THEME_CHANGE_EVENT = 'themechange';

export const oppositeTheme = (theme: string | undefined): Theme => (theme === 'dark' ? 'light' : 'dark');

const store = (key: string, theme: Theme): void => {
  try {
    window.localStorage.setItem(key, theme);
  } catch {
    return;
  }
};

export const bindThemeToggle = (key: string): void => {
  const root = document.documentElement;
  document.querySelectorAll('[data-theme-toggle]').forEach((button) => {
    const label = () => button.setAttribute('aria-label', `Switch to ${oppositeTheme(root.dataset.theme)} theme`);
    label();
    button.addEventListener('click', () => {
      const next = oppositeTheme(root.dataset.theme);
      store(key, next);
      crossFade(() => {
        root.dataset.theme = next;
        label();
        window.dispatchEvent(new CustomEvent(THEME_CHANGE_EVENT));
      });
    });
  });
};
