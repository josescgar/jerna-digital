import { test, expect } from '@playwright/test';
import { Route } from './utils/routes';

test.describe('Responsive Design', () => {
  test.beforeEach(async ({ page }) => {
    await page.addInitScript(() => {
      if (!localStorage.getItem('jerna-lang')) {
        localStorage.setItem('jerna-lang', 'en');
      }
    });
  });

  test('should display mobile menu button on mobile', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 667 });
    await page.goto(Route.Home);

    const mobileMenuBtn = page.locator('#mobile-menu-btn');
    await expect(mobileMenuBtn).toBeVisible();

    // Desktop nav should be hidden
    await expect(page.locator('header ul.desktop')).toBeHidden();
  });

  test('should toggle mobile menu on click', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 667 });
    await page.goto(Route.Home);

    const mobileMenuBtn = page.locator('#mobile-menu-btn');
    const mobileMenu = page.locator('#mobile-menu');

    // Menu should be hidden initially (use aria-hidden to avoid matching md:hidden)
    await expect(mobileMenu).toHaveAttribute('aria-hidden', 'true');

    // Open menu
    await mobileMenuBtn.click();
    await expect(mobileMenu).toHaveAttribute('aria-hidden', 'false');

    // Close menu
    await mobileMenuBtn.click();
    await expect(mobileMenu).toHaveAttribute('aria-hidden', 'true');
  });

  test('should display desktop navigation on larger screens', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto(Route.Home);

    // Desktop nav should be visible
    const desktopNav = page.locator('header ul.md\\:flex');
    await expect(desktopNav).toBeVisible();

    // Mobile menu button should be hidden
    const mobileMenuBtn = page.locator('#mobile-menu-btn');
    await expect(mobileMenuBtn).toBeHidden();
  });

  test('should render hero section responsively', async ({ page }) => {
    // Mobile
    await page.setViewportSize({ width: 375, height: 667 });
    await page.goto(Route.Home);

    const heroTitle = page.locator('h1');
    await expect(heroTitle).toBeVisible();

    // Tablet
    await page.setViewportSize({ width: 768, height: 1024 });
    await expect(heroTitle).toBeVisible();

    // Desktop
    await page.setViewportSize({ width: 1440, height: 900 });
    await expect(heroTitle).toBeVisible();
  });

  for (const width of [320, 390, 768, 1024, 1440]) {
    test(`no page should scroll sideways at ${width}px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 800 });
      for (const path of [
        Route.Home,
        Route.Services,
        Route.About,
        Route.Portfolio,
        `${Route.Portfolio}/dondeteveo-com`,
        `${Route.Portfolio}/orbit`,
        `${Route.Portfolio}/kampaoh`,
        Route.Contact,
        Route.Privacy,
        Route.LegalNotice,
      ]) {
        await page.goto(path);
        const overflow = await page.evaluate(
          () =>
            document.documentElement.scrollWidth -
            document.documentElement.clientWidth
        );
        expect(overflow, path).toBe(0);
      }
    });
  }
});
