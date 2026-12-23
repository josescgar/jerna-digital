import {
  clamp,
  DIAL_RADIUS,
  EIGHTHS,
  getStoredEighths,
  pointAt,
  setStoredEighths,
  slicePath,
  toFraction,
} from '@/features/fraction/fraction.utils';

function mustFind<T extends Element>(selector: string): T {
  const element = document.querySelector<T>(selector);
  if (!element) throw new Error(`Missing ${selector}`);
  return element;
}

const root = document.documentElement;
const dial = mustFind<SVGSVGElement>('[data-dial]');
const slice = mustFind<SVGPathElement>('[data-slice]');
const sliceGroup = mustFind<SVGGElement>('[data-slice-group]');
const handle = mustFind<SVGGElement>('[data-handle]');
const gripArrows = mustFind<SVGPathElement>('[data-grip-arrows]');
const number = mustFind<SVGGElement>('[data-number]');
const numerator = mustFind<SVGTextElement>('[data-numerator]');
const denominator = mustFind<SVGTextElement>('[data-denominator]');
const bar = mustFind<SVGLineElement>('[data-bar]');
const live = mustFind<HTMLElement>('[data-answer-live]');
const answers = [...document.querySelectorAll<HTMLElement>('[data-answer]')];
const links = [...document.querySelectorAll<HTMLElement>('[data-answer-link]')];
const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

let eighths = Number(handle.getAttribute('aria-valuenow'));
let turn = eighths / EIGHTHS;
let target = turn;
let velocity = 0;
let frame = 0;
let dragging = false;
let announce = 0;

function render(): void {
  const shown = clamp(turn, 0, 1);
  slice.setAttribute('d', slicePath(shown, DIAL_RADIUS));

  // The slice drifts outwards along its own middle; a whole pie stays put.
  const [dx, dy] = pointAt(shown / 2, 1);
  const drift = shown > 0.97 ? 0 : 1;
  sliceGroup.style.setProperty('--dx', String(dx * drift));
  sliceGroup.style.setProperty('--dy', String(dy * drift));

  const [hx, hy] = pointAt(shown, DIAL_RADIUS);
  handle.setAttribute('transform', `translate(${hx} ${hy})`);
  gripArrows.setAttribute('transform', `rotate(${shown * 360})`);

  // Thin slices only have room for a small number, far from the centre
  const reach = shown > 0.97 ? 0 : clamp(0.84 - shown * 0.96, 0.55, 0.72);
  const [nx, ny] = pointAt(shown / 2, DIAL_RADIUS * reach);
  const scale = clamp(0.25 + shown * 2.4, 0, 1);
  number.setAttribute(
    'transform',
    `translate(${nx} ${ny}) scale(${scale.toFixed(3)})`
  );
}

function showAnswer(next: number): void {
  const match = answers.findLast(
    (item) => Number(item.dataset['from']) <= next
  );
  if (!match) return;
  const title = match.querySelector('h2')?.textContent ?? '';
  handle.setAttribute('aria-valuetext', title);
  if (!match.hidden) return;
  for (const item of answers) item.hidden = item !== match;
  for (const link of links) {
    link.hidden = link.dataset['from'] !== match.dataset['from'];
  }

  // Only announce where the dial comes to rest, not every answer it passes
  clearTimeout(announce);
  announce = window.setTimeout(() => {
    live.textContent = `${title}. ${match.querySelector('p')?.textContent ?? ''}`;
  }, 600);
}

function setEighths(next: number): void {
  if (next === eighths) return;
  eighths = next;
  root.dataset['eighths'] = String(next);

  const [top, bottom] = toFraction(next);
  numerator.textContent = next === 0 ? '' : top;
  numerator.setAttribute('y', bottom ? '-22' : '110');
  numerator.style.fontSize = bottom ? '' : '340px';
  denominator.textContent = bottom ?? '';
  bar.style.visibility = bottom ? 'visible' : 'hidden';
  handle.setAttribute('aria-valuenow', String(next));
  showAnswer(next);
}

function tick(): void {
  velocity = (velocity + (target - turn) * 0.07) * 0.8;
  turn += velocity;
  const settled =
    !dragging && Math.abs(velocity) < 0.0002 && Math.abs(target - turn) < 0.001;
  if (settled || reduced) {
    turn = target;
    velocity = 0;
  }
  setEighths(clamp(Math.round(turn * EIGHTHS), 0, EIGHTHS));
  render();
  frame = settled || reduced ? 0 : requestAnimationFrame(tick);
}

function moveTo(next: number): void {
  target = clamp(next, 0, 1);
  if (!frame) frame = requestAnimationFrame(tick);
}

function pick(next: number): void {
  const amount = clamp(next, 0, EIGHTHS);
  setStoredEighths(amount);
  moveTo(amount / EIGHTHS);
}

function pointerTurn(event: PointerEvent | MouseEvent): number {
  const box = dial.getBoundingClientRect();
  const x = event.clientX - box.left - box.width / 2;
  const y = event.clientY - box.top - box.height / 2;
  return (Math.atan2(x, -y) / (Math.PI * 2) + 1) % 1;
}

handle.addEventListener('pointerdown', (event) => {
  dragging = true;
  handle.setPointerCapture(event.pointerId);
});

// Safari can ignore touch-action inside an SVG and scroll the page instead
handle.addEventListener('touchstart', (event) => event.preventDefault(), {
  passive: false,
});

handle.addEventListener('pointermove', (event) => {
  if (!dragging) return;
  // Take the short way round so 12 o'clock is a wall, not a wormhole.
  let delta = pointerTurn(event) - (target % 1);
  if (delta > 0.5) delta -= 1;
  if (delta < -0.5) delta += 1;
  moveTo(target + delta);
});

function release(): void {
  if (!dragging) return;
  dragging = false;
  pick(Math.round(target * EIGHTHS));
}

handle.addEventListener('pointerup', release);
handle.addEventListener('pointercancel', release);

dial.addEventListener('click', (event) => {
  if (handle.contains(event.target as Node)) return;
  pick(Math.max(1, Math.ceil(pointerTurn(event) * EIGHTHS)));
});

handle.addEventListener('keydown', (event) => {
  const current = Math.round(target * EIGHTHS);
  const next = {
    ArrowRight: current + 1,
    ArrowUp: current + 1,
    ArrowLeft: current - 1,
    ArrowDown: current - 1,
    Home: 0,
    End: EIGHTHS,
  }[event.key];
  if (next === undefined) return;
  event.preventDefault();
  pick(next);
});

document
  .querySelectorAll<HTMLButtonElement>('[data-preset]')
  .forEach((button) => {
    button.addEventListener('click', () => {
      pick(Number(button.dataset['preset']));
    });
  });

const stored = getStoredEighths();
if (stored !== null || reduced) {
  // Someone who already picked an amount finds the dial where they left it
  turn = target = (stored ?? eighths) / EIGHTHS;
  setEighths(stored ?? eighths);
  render();
} else {
  const opening = target;
  turn = 0;
  target = 0;
  setEighths(0);
  render();
  setTimeout(() => {
    if (!dragging && target === 0) moveTo(opening);
  }, 450);
}
mustFind('[data-dial-root]').classList.add('ready');
