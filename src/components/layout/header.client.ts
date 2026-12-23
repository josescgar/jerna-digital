import type { Language } from '@/features/i18n/i18n.translations';
import { setStoredLanguage } from '@/features/i18n/i18n.utils';
import { getCurrentTheme } from '@/features/theme/theme.utils';

const menuButton = document.getElementById('mobile-menu-btn');
const menu = document.getElementById('mobile-menu');
const themeLabel = document.getElementById('mobile-theme-label');

function isOpen(): boolean {
  return menuButton?.getAttribute('aria-expanded') === 'true';
}

function setMenu(open: boolean): void {
  menuButton?.setAttribute('aria-expanded', String(open));
  menu?.setAttribute('aria-hidden', String(!open));
  menu?.classList.toggle('hidden', !open);
  document.body.style.overflow = open ? 'hidden' : '';
}

function updateThemeLabel(): void {
  if (!themeLabel || !menu) return;
  themeLabel.textContent =
    (getCurrentTheme() === 'light'
      ? menu.dataset['labelLight']
      : menu.dataset['labelDark']) ?? '';
}

menuButton?.addEventListener('click', () => setMenu(!isOpen()));

document.addEventListener('keydown', (event) => {
  if (event.key !== 'Escape' || !isOpen()) return;
  setMenu(false);
  menuButton?.focus();
});

// Rotating or resizing past the breakpoint must not leave the page locked
window.matchMedia('(min-width: 48rem)').addEventListener('change', (event) => {
  if (event.matches && isOpen()) setMenu(false);
});

document.querySelectorAll<HTMLElement>('[data-lang]').forEach((link) => {
  link.addEventListener('click', () => {
    setStoredLanguage(link.dataset['lang'] as Language);
  });
});

updateThemeLabel();
new MutationObserver(updateThemeLabel).observe(document.documentElement, {
  attributeFilter: ['data-theme'],
});
