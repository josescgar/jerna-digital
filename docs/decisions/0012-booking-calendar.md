# ADR 0012: Booking Calendar

## Status

Accepted

## Context

The site offers a free 30-minute call, but agreeing a time took several messages. Visitors should be able to pick a free slot on the site itself. Moving to Vercel to build a custom booking flow was considered (#146) and dropped: an embedded calendar works on GitHub Pages.

## Decision

- Use a Google Calendar appointment schedule. It follows the real calendar, shows times in the visitor's time zone and sends the confirmation.
- Embed it on the contact page, in a frame that has no `src` until the visitor opens it. Google receives nothing from visitors who don't ask for the calendar, so the site needs no cookie banner.
- Until then, a card draws the next four weeks in the site's own style, so it reads as a calendar and leads the page. It does not know which times are free, so the days cannot be picked one by one; the whole card opens the real calendar.
- The card is a link to the same booking page, so it also works without JavaScript. A second link under the frame covers browsers that block it.
- The language of the page is passed to Google with `hl`.
- The contact form and email stay below, for people who would rather write.

## Consequences

- Google picks the time zone from the visitor's network location, not from the browser, and it cannot be set in the address. Someone on a VPN may see another one; it is always named above the times.
- The calendar keeps Google's design, always light, and its height is fixed because the frame cannot report it.
- Title, length and hours are edited in Google Calendar. A new appointment schedule has a new address, to be updated in `src/features/common/contact.utils.ts`.
- The privacy notice names Google as the provider of the calendar, in both languages.
