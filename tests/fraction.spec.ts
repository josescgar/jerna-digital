import { test, expect, type Locator, type Page } from '@playwright/test';
import { Route, spanishPath } from './utils/routes';

const root = (page: Page): Locator => page.locator('html');
const dial = (page: Page): Locator => page.getByRole('slider');
const answer = (page: Page): Locator =>
  page.locator('[data-answer]:visible h2');

test.describe('Fraction dial', () => {
  test.beforeEach(async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.addInitScript(() => localStorage.setItem('jerna-lang', 'en'));
    await page.goto(Route.Home);
  });

  test('opens on a fractional CTO', async ({ page }) => {
    await expect(answer(page)).toHaveText('Fractional CTO');
    await expect(dial(page)).toHaveAttribute('aria-valuenow', '5');
  });

  test('answers and repaints as the amount changes', async ({ page }) => {
    const before = await page
      .locator('body')
      .evaluate((body) => getComputedStyle(body).backgroundColor);

    await dial(page).press('Home');
    await expect(root(page)).toHaveAttribute('data-eighths', '0');
    await expect(page.locator('[data-answer-link]:visible')).toHaveCount(0);

    for (const [amount, id] of [
      ['1', 'consulting'],
      ['2', 'ai'],
      ['3', 'management'],
      ['4', 'management'],
      ['5', 'fractional'],
    ]) {
      await dial(page).press('ArrowRight');
      await expect(dial(page)).toHaveAttribute('aria-valuenow', amount!);
      await expect(page.locator('[data-answer-link]:visible')).toHaveAttribute(
        'href',
        `/services/#${id}`
      );
    }

    await dial(page).press('End');
    await expect(answer(page)).toHaveCount(1);
    await expect(root(page)).toHaveAttribute('data-eighths', '8');
    await expect(page.locator('body')).not.toHaveCSS(
      'background-color',
      before
    );
  });

  test('can be dragged, and stops at a whole one', async ({ page }) => {
    await page
      .locator('[data-dial]')
      .evaluate((element) =>
        element.scrollIntoView({ block: 'center', behavior: 'instant' })
      );
    const box = (await page.locator('[data-dial]').boundingBox())!;
    const grip = (await page.locator('[data-handle]').boundingBox())!;
    const cx = box.x + box.width / 2;
    const cy = box.y + box.height / 2;
    const radius = box.width * 0.42;

    await page.mouse.move(grip.x + grip.width / 2, grip.y + grip.height / 2);
    await page.mouse.down();
    for (let degrees = 230; degrees <= 400; degrees += 10) {
      const angle = ((degrees - 90) * Math.PI) / 180;
      await page.mouse.move(
        cx + Math.cos(angle) * radius,
        cy + Math.sin(angle) * radius
      );
    }
    await page.mouse.up();
    await expect(dial(page)).toHaveAttribute('aria-valuenow', '8');
  });

  test('presets pick an amount that other pages keep', async ({ page }) => {
    await page.locator('[data-preset="1"]').click();
    await expect(root(page)).toHaveAttribute('data-eighths', '1');

    await page.goto(Route.About);
    await expect(root(page)).toHaveAttribute('data-eighths', '1');

    await page.goto(Route.Home);
    await expect(dial(page)).toHaveAttribute('aria-valuenow', '1');
  });

  test('every service on the dial has a section to link to', async ({
    page,
  }) => {
    for (const path of [Route.Services, spanishPath(Route.Services)]) {
      await page.goto(path);
      for (const id of ['consulting', 'ai', 'management', 'fractional']) {
        await expect(page.locator(`section#${id} h2`)).toBeVisible();
      }
    }
  });
});

test.describe('Fraction dial on a phone', () => {
  for (const [width, height] of [
    [360, 640],
    [390, 664],
    [412, 783],
  ] as const) {
    for (const [lang, path] of [
      ['en', Route.Home],
      ['es', spanishPath(Route.Home)],
    ] as const) {
      test(`every answer shows with the dial at ${width}x${height} (${lang})`, async ({
        page,
      }) => {
        await page.setViewportSize({ width, height });
        await page.emulateMedia({ reducedMotion: 'reduce' });
        await page.addInitScript(
          (value) => localStorage.setItem('jerna-lang', value),
          lang
        );
        await page.goto(path);

        const plate = page.locator('[data-dial] .plate');
        const start = (await plate.boundingBox())!;
        await dial(page).press('Home');

        for (let eighths = 0; eighths <= 8; eighths++) {
          await expect(dial(page)).toHaveAttribute(
            'aria-valuenow',
            String(eighths)
          );
          const text = page.locator('[data-answer]:visible');
          await expect(text).toBeInViewport({ ratio: 1 });
          await expect(plate).toBeInViewport({ ratio: 1 });

          const answerBox = (await text.boundingBox())!;
          const plateBox = (await plate.boundingBox())!;
          expect(answerBox.y + answerBox.height).toBeLessThan(plateBox.y);
          expect(plateBox.y, 'the dial stays put').toBeCloseTo(start.y, 0);
          await dial(page).press('ArrowRight');
        }
        expect(await page.evaluate(() => window.scrollY)).toBe(0);
      });
    }
  }
});

test.describe('Palettes', () => {
  /** WCAG contrast of two sRGB colours. */
  function contrast(a: number[], b: number[]): number {
    const [light, dark] = [a, b]
      .map((rgb) => {
        const [r, g, bl] = rgb.map((value) => {
          const channel = value / 255;
          return channel <= 0.04045
            ? channel / 12.92
            : ((channel + 0.055) / 1.055) ** 2.4;
        });
        return 0.2126 * r! + 0.7152 * g! + 0.0722 * bl!;
      })
      .sort((x, y) => y - x);
    return (light! + 0.05) / (dark! + 0.05);
  }

  for (const theme of ['light', 'dark'] as const) {
    test(`text should be readable in every ${theme} palette`, async ({
      page,
    }) => {
      await page.emulateMedia({ colorScheme: theme, reducedMotion: 'reduce' });
      await page.addInitScript(() => localStorage.setItem('jerna-lang', 'en'));
      await page.goto(Route.Home);

      for (let eighths = 0; eighths <= 8; eighths++) {
        const [bg, pie, ink] = await page.evaluate((amount) => {
          document.documentElement.dataset['eighths'] = String(amount);
          const style = getComputedStyle(document.documentElement);
          return ['--bg', '--pie', '--ink'].map((name) => {
            const probe = document.createElement('canvas').getContext('2d')!;
            probe.fillStyle = style.getPropertyValue(name);
            probe.fillRect(0, 0, 1, 1);
            return [...probe.getImageData(0, 0, 1, 1).data].slice(0, 3);
          });
        }, eighths);
        expect(contrast(bg!, ink!), `ink ${eighths}/8`).toBeGreaterThan(7);
        expect(contrast(bg!, pie!), `pie ${eighths}/8`).toBeGreaterThan(3);
      }
    });
  }
});

test.describe('Not found page', () => {
  test('is not indexed and links home in both languages', async ({ page }) => {
    await page.goto('/404.html');
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute(
      'content',
      'noindex'
    );
    await expect(page.locator('main a[href="/"]')).toBeVisible();
    await expect(page.locator('main a[href="/es/"]')).toBeVisible();
  });
});
