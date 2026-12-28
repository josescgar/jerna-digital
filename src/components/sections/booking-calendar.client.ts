const openButton = document.querySelector<HTMLAnchorElement>(
  '[data-booking-open]'
);
const section = document.querySelector<HTMLElement>('[data-booking]');
const frame = section?.querySelector('iframe');

openButton?.addEventListener('click', (event) => {
  // Leave "open in a new tab" and similar to the browser
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  if (!section || !frame?.dataset['src']) return;
  event.preventDefault();

  if (!frame.src) frame.src = frame.dataset['src'];
  section.hidden = false;
  section.scrollIntoView();
  section.querySelector('h2')?.focus({ preventScroll: true });
});

export {};
