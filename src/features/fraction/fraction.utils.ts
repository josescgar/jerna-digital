export const EIGHTHS = 8;
export const DEFAULT_EIGHTHS = 5;
export const DIAL_RADIUS = 440;
export const EIGHTHS_STORAGE_KEY = 'jerna-eighths';

function round(value: number): number {
  return Math.round(value * 100) / 100;
}

export function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

/** Point on a circle, where 0 is 12 o'clock and 1 is a full clockwise turn. */
export function pointAt(turn: number, radius: number): [number, number] {
  const angle = turn * Math.PI * 2 - Math.PI / 2;
  return [round(Math.cos(angle) * radius), round(Math.sin(angle) * radius)];
}

/** SVG path for a pie slice that starts at 12 o'clock and runs clockwise. */
export function slicePath(
  turn: number,
  radius: number,
  cx = 0,
  cy = 0
): string {
  if (turn <= 0.0005) return '';
  if (turn >= 0.9995) {
    return `M${cx} ${cy - radius}A${radius} ${radius} 0 1 1 ${cx} ${cy + radius}A${radius} ${radius} 0 1 1 ${cx} ${cy - radius}Z`;
  }
  const [x, y] = pointAt(turn, radius);
  return `M${cx} ${cy}V${cy - radius}A${radius} ${radius} 0 ${turn > 0.5 ? 1 : 0} 1 ${cx + x} ${cy + y}Z`;
}

/** Reduces eighths to lowest terms; whole numbers have no denominator. */
export function toFraction(eighths: number): [string, string | null] {
  if (eighths === 0 || eighths === EIGHTHS) {
    return [String(eighths / EIGHTHS), null];
  }
  let numerator = eighths;
  let denominator = EIGHTHS;
  while (numerator % 2 === 0) {
    numerator /= 2;
    denominator /= 2;
  }
  return [String(numerator), String(denominator)];
}

export function getStoredEighths(): number | null {
  try {
    const stored = sessionStorage.getItem(EIGHTHS_STORAGE_KEY);
    return stored && /^[0-8]$/.test(stored) ? Number(stored) : null;
  } catch {
    return null;
  }
}

export function setStoredEighths(eighths: number): void {
  try {
    sessionStorage.setItem(EIGHTHS_STORAGE_KEY, String(eighths));
  } catch {
    // sessionStorage might be blocked
  }
}
