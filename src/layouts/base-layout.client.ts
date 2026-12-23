const root = document.documentElement;
const PALETTE_TRANSITION_MS = 750;

/** Keeps the browser's own chrome in the colour of the page. */
function syncThemeColor(): void {
  document
    .querySelector('meta[name="theme-color"]')
    ?.setAttribute('content', getComputedStyle(document.body).backgroundColor);
}

/** Adds `.in` to every `[data-reveal]` element the first time it is seen. */
function revealOnScroll(): void {
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add('in');
        observer.unobserve(entry.target);
      }
    },
    { threshold: 0.35 }
  );
  document
    .querySelectorAll('[data-reveal]')
    .forEach((element) => observer.observe(element));
}

requestAnimationFrame(() => root.classList.remove('no-transitions'));
syncThemeColor();
revealOnScroll();

let pending = 0;
new MutationObserver(() => {
  clearTimeout(pending);
  pending = window.setTimeout(syncThemeColor, PALETTE_TRANSITION_MS);
}).observe(root, { attributeFilter: ['data-eighths', 'data-theme'] });
