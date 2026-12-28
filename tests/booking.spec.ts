import { test, expect } from '@playwright/test';
import { Route, spanishPath } from './utils/routes';

const pages = [
  { lang: 'en', path: Route.Contact, cta: 'See free times' },
  { lang: 'es', path: spanishPath(Route.Contact), cta: 'Ver horas libres' },
];

test.describe('Booking calendar', () => {
  for (const { lang, path, cta } of pages) {
    test(`should contact Google only after the click (${lang})`, async ({
      page,
    }) => {
      await page.addInitScript((value) => {
        localStorage.setItem('jerna-lang', value);
      }, lang);

      const requests: string[] = [];
      await page.route(/google|gstatic/, async (route) => {
        requests.push(route.request().url());
        await route.fulfill({ contentType: 'text/html', body: 'Calendar' });
      });

      await page.goto(path);
      await page.waitForLoadState('networkidle');
      const calendar = page.locator('[data-booking]');
      await expect(calendar).toBeHidden();
      expect(requests).toEqual([]);

      await page.getByRole('link', { name: cta }).click();

      await expect(calendar).toBeVisible();
      await expect(calendar.getByRole('heading')).toBeFocused();
      await expect(
        page.frameLocator('[data-booking] iframe').locator('body')
      ).toHaveText('Calendar');
      expect(requests).toHaveLength(1);
      expect(requests[0]).toContain(`hl=${lang}`);
    });
  }

  test('should link to the booking page without JavaScript', async ({
    browser,
  }) => {
    const context = await browser.newContext({ javaScriptEnabled: false });
    const page = await context.newPage();
    await page.goto(Route.Contact);

    await expect(
      page.getByRole('link', { name: 'See free times' })
    ).toHaveAttribute('href', /^https:\/\/calendar\.google\.com\//);
    await context.close();
  });
});
