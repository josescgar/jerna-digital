const card = document.querySelector<HTMLAnchorElement>('[data-booking-open]');
const calendar = document.querySelector<HTMLElement>('[data-booking-calendar]');
const note = document.querySelector<HTMLElement>('[data-booking-note]');
const frame = calendar?.querySelector('iframe');

function drawMonth(): void {
  const cells = card?.querySelectorAll<HTMLElement>('[data-booking-day]') ?? [];
  const month = card?.querySelector('[data-booking-month]');
  const today = new Date();
  const monday = today.getDate() - ((today.getDay() + 6) % 7);
  const dayAt = (index: number): Date =>
    new Date(today.getFullYear(), today.getMonth(), monday + index);

  cells.forEach((cell, index) => {
    const date = dayAt(index);
    const weekend = index % 7 > 4;
    cell.textContent = String(date.getDate());
    cell.classList.toggle(
      'today',
      date.getDate() === today.getDate() && index < 7
    );
    cell.classList.toggle('upcoming', date > today && !weekend);
  });

  if (!month) return;
  const format = new Intl.DateTimeFormat(document.documentElement.lang, {
    month: 'long',
  });
  const names = [dayAt(0), dayAt(cells.length - 1)].map((date) =>
    format.format(date)
  );
  month.textContent = [...new Set(names)].join(' – ');
}

card?.addEventListener('click', (event) => {
  // Leave "open in a new tab" and similar to the browser
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  if (!calendar || !frame?.dataset['src']) return;
  event.preventDefault();

  frame.src = frame.dataset['src'];
  card.hidden = true;
  if (note) note.hidden = true;
  calendar.hidden = false;
  calendar.scrollIntoView();
  calendar.querySelector('h2')?.focus({ preventScroll: true });
});

drawMonth();

export {};
