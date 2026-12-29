import { test, expect, type Page } from '@playwright/test';
import { href, Route, spanishPath } from './utils/routes';

test.describe('Navigation', () => {
  /**
   * Helper to navigate via header links.
   * On mobile viewports, opens the mobile menu first.
   */
  async function navigateViaHeader(page: Page, path: string): Promise<void> {
    const mobileMenuBtn = page.locator('#mobile-menu-btn');
    const isMobile = await mobileMenuBtn.isVisible();

    if (isMobile) {
      await mobileMenuBtn.click();
      const mobileMenu = page.locator('#mobile-menu');
      await expect(mobileMenu).toHaveAttribute('aria-hidden', 'false');
      // On mobile, navigate directly since the menu overlay has z-index issues
      // in some mobile browser emulations
      await page.goto(path);
    } else {
      // Desktop: click the visible nav link
      await page.click(`#site-header ul.desktop a[href="${href(path)}"]`);
    }
  }

  test.describe('English Navigation', () => {
    test.beforeEach(async ({ page }) => {
      await page.addInitScript(() => {
        if (!localStorage.getItem('jerna-lang')) {
          localStorage.setItem('jerna-lang', 'en');
        }
      });
    });

    test('should load home page successfully', async ({ page }) => {
      await page.goto(Route.Home);
      await expect(page).toHaveTitle(/Jerna Digital/);
    });

    test('should navigate to About page', async ({ page }) => {
      await page.goto(Route.Home);
      await navigateViaHeader(page, Route.About);
      await expect(page).toHaveURL(/\/about\/?$/);
      await expect(page.locator('h1')).toContainText('the CTO');
    });

    test('should navigate to Services page', async ({ page }) => {
      await page.goto(Route.Home);
      await navigateViaHeader(page, Route.Services);
      await expect(page).toHaveURL(/\/services\/?$/);
      await expect(page.locator('h1')).toContainText('as much CTO');
    });

    test('should navigate to Portfolio page', async ({ page }) => {
      await page.goto(Route.Home);
      await navigateViaHeader(page, Route.Portfolio);
      await expect(page).toHaveURL(/\/portfolio\/?$/);
      await expect(page.locator('h1')).toContainText('built and led');
    });

    test('retired case study should redirect to the portfolio', async ({
      page,
    }) => {
      await page.goto(`${Route.Portfolio}/jerna-digital/`);
      await expect(page).toHaveURL(/\/portfolio\/$/);
    });

    test('should navigate to dondeteveo portfolio detail page from index', async ({
      page,
    }) => {
      await page.goto(Route.Portfolio);
      const link = page
        .locator(`a[href="${Route.Portfolio}/dondeteveo-com/"]`)
        .first();
      await expect(link).toBeVisible();
      await link.click();
      await expect(page).toHaveURL(/\/portfolio\/dondeteveo-com\/?$/);
      await expect(page.locator('h1')).toContainText('Dondeteveo');
    });

    test('should navigate to Contact page', async ({ page }) => {
      await page.goto(Route.Home);
      await navigateViaHeader(page, Route.Contact);
      await expect(page).toHaveURL(/\/contact\/?$/);
      await expect(page.locator('h1')).toBeVisible();
    });

    test('should have working logo link to home', async ({ page }) => {
      await page.goto(Route.About);
      const logoLink = page.locator(`header a[href="${Route.Home}"]`).first();
      await expect(logoLink).toBeVisible();
      await logoLink.click();
      await expect(page).toHaveURL(/\/?$/);
    });
  });

  test.describe('Mobile menu icon visibility', () => {
    test.use({ viewport: { width: 375, height: 812 } });

    test('shows only burger icon when menu is closed', async ({ page }) => {
      await page.goto(Route.Home);
      const menuIcon = page.locator('#mobile-menu-btn .menu-icon');
      const closeIcon = page.locator('#mobile-menu-btn .close-icon');
      await expect(menuIcon).toBeVisible();
      await expect(closeIcon).toBeHidden();
    });

    test('shows only close icon when menu is open', async ({ page }) => {
      await page.goto(Route.Home);
      await page.locator('#mobile-menu-btn').click();
      const menuIcon = page.locator('#mobile-menu-btn .menu-icon');
      const closeIcon = page.locator('#mobile-menu-btn .close-icon');
      await expect(menuIcon).toBeHidden();
      await expect(closeIcon).toBeVisible();
    });
  });

  test.describe('Spanish Navigation', () => {
    test('should load Spanish home page successfully', async ({ page }) => {
      await page.goto(spanishPath(Route.Home));
      await expect(page).toHaveTitle(/Jerna Digital/);
      await expect(page.locator('html')).toHaveAttribute('lang', 'es');
    });

    test('should navigate to Spanish About page', async ({ page }) => {
      await page.goto(spanishPath(Route.Home));
      await navigateViaHeader(page, spanishPath(Route.About));
      await expect(page).toHaveURL(/\/es\/about\/?$/);
      await expect(page.locator('h1')).toBeVisible();
    });

    test('should navigate to Spanish Services page', async ({ page }) => {
      await page.goto(spanishPath(Route.Home));
      await navigateViaHeader(page, spanishPath(Route.Services));
      await expect(page).toHaveURL(/\/es\/services\/?$/);
      await expect(page.locator('h1')).toBeVisible();
    });

    test('should navigate to Spanish Contact page', async ({ page }) => {
      await page.goto(spanishPath(Route.Home));
      await navigateViaHeader(page, spanishPath(Route.Contact));
      await expect(page).toHaveURL(/\/es\/contact\/?$/);
      const h1 = page.locator('h1');
      await expect(h1).toBeVisible();
      const h1Text = await h1.textContent();
      expect(h1Text).toContain('Reserva');
    });

    test('should have working logo link to Spanish home', async ({ page }) => {
      await page.goto(spanishPath(Route.About));
      // Logo link should point to /es/ on Spanish pages
      const logoLink = page
        .locator(`header a[href="${spanishPath(Route.Home)}"]`)
        .first();
      await expect(logoLink).toBeVisible();
      await logoLink.click();
      await expect(page).toHaveURL(/\/es\/?$/);
    });

    test('should navigate to Spanish dondeteveo detail page from index', async ({
      page,
    }) => {
      await page.goto(spanishPath(Route.Portfolio));
      const link = page
        .locator(
          `a[href="${spanishPath(`${Route.Portfolio}/dondeteveo-com`)}"]`
        )
        .first();
      await expect(link).toBeVisible();
      await link.click();
      await expect(page).toHaveURL(/\/es\/portfolio\/dondeteveo-com\/?$/);
      await expect(page.locator('h1')).toContainText('Dondeteveo');
    });
  });

  for (const { home, legalNotice, title } of [
    { home: Route.Home, legalNotice: Route.LegalNotice, title: 'Legal notice' },
    {
      home: spanishPath(Route.Home),
      legalNotice: spanishPath(Route.LegalNotice),
      title: 'Aviso legal',
    },
  ]) {
    test(`footer should link to "${title}"`, async ({ page }) => {
      await page.goto(home);
      await page.click(`footer a[href="${href(legalNotice)}"]`);
      await expect(page).toHaveURL(new RegExp(`${legalNotice}/?$`));
      await expect(page.locator('h1')).toHaveText(title);
    });
  }
});
