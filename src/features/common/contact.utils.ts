import type { Language } from '@/features/i18n/i18n.translations';

export const contactLinks = {
  email: 'hello@jerna.digital',
  linkedin: 'https://linkedin.com/in/jaescobar',
  github: 'https://github.com/josescgar',
} as const;

const BOOKING_PAGE =
  'https://calendar.google.com/calendar/appointments/schedules/AcZssZ2Bxr2RS5FQeOZcE0LHrpO-F2pgQ1toaOPXYut9mTF6b92miiIf1GHZYPwu28N55XKsO1m_BrdF';

export function getBookingUrl(lang: Language): string {
  return `${BOOKING_PAGE}?gv=true&hl=${lang}`;
}
