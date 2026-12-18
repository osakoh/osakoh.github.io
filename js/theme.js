// Loaded in <head> without defer: the theme is set before the first paint, so the page never flashes the wrong colors.
// A saved choice wins. With none saved, the page follows the system setting.
const THEME_KEY = 'theme';
const savedTheme = localStorage.getItem(THEME_KEY);
const systemTheme = matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
document.documentElement.dataset.theme = savedTheme || systemTheme;

document.addEventListener('DOMContentLoaded', () => {
  const button = document.querySelector('.theme-toggle');
  if (!button) return;

  const showState = () => {
    button.setAttribute('aria-pressed', String(document.documentElement.dataset.theme === 'dark'));
  };

  button.hidden = false;
  showState();
  button.addEventListener('click', () => {
    const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = next;
    localStorage.setItem(THEME_KEY, next);
    showState();
  });
});
