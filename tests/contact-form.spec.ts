import { test, expect } from '@playwright/test';
import { Route } from './utils/routes';

test.describe('Contact Form', () => {
  test.beforeEach(async ({ page }) => {
    await page.addInitScript(() => {
      if (!localStorage.getItem('jerna-lang')) {
        localStorage.setItem('jerna-lang', 'en');
      }
    });

    await page.goto(Route.Contact);

    // ContactForm is a hydrated React island. Wait until hydration completes
    // so React doesn't overwrite values we fill during tests.
    const contactFormIsland = page.locator('astro-island[opts*="ContactForm"]');
    await expect(contactFormIsland).toHaveCount(1);
    await expect(contactFormIsland).not.toHaveAttribute('ssr', /.*/, {
      timeout: 15000,
    });
  });

  test('should display the contact form', async ({ page }) => {
    await expect(page.locator('form')).toBeVisible();
    await expect(page.locator('input[name="name"]')).toHaveCount(0);
    await expect(page.locator('input[name="email"]')).toBeVisible();
    await expect(page.locator('textarea[name="message"]')).toBeVisible();
    await expect(page.locator('button[type="submit"]')).toBeVisible();
  });

  test('should show validation errors for empty fields', async ({ page }) => {
    await page.click('button[type="submit"]');

    await expect(page.locator('text=Email is required')).toBeVisible();
    await expect(page.locator('text=Message is required')).toBeVisible();
  });

  test('should show error for invalid email', async ({ page }) => {
    await page.fill('input[name="email"]', 'invalid-email');
    await page.fill('textarea[name="message"]', 'This is a test message');
    await page
      .locator('form')
      .evaluate((form) => (form as HTMLFormElement).requestSubmit());

    await expect(
      page.locator('text=Please enter a valid email address')
    ).toBeVisible();
  });

  test('should clear error when user starts typing', async ({ page }) => {
    // Trigger validation error
    await page.click('button[type="submit"]');
    await expect(page.locator('text=Email is required')).toBeVisible();

    // Start typing
    await page.fill('input[name="email"]', 'j');

    // Error should be cleared
    await expect(page.locator('text=Email is required')).not.toBeVisible();
  });

  test('should have accessible form labels', async ({ page }) => {
    const emailInput = page.locator('input[name="email"]');
    const messageInput = page.locator('textarea[name="message"]');

    // Check that inputs have associated labels
    await expect(emailInput).toHaveAttribute('id', 'email');
    await expect(messageInput).toHaveAttribute('id', 'message');

    await expect(page.locator('label[for="email"]')).toBeVisible();
    await expect(page.locator('label[for="message"]')).toBeVisible();
  });

  test('should send only the email and message', async ({ page }) => {
    let sent: Record<string, string> = {};
    await page.route('https://api.web3forms.com/submit', async (route) => {
      sent = route.request().postDataJSON() as Record<string, string>;
      await route.fulfill({ json: { success: true } });
    });

    await page.fill('input[name="email"]', 'test@example.com');
    await page.fill('textarea[name="message"]', 'This is a test message');
    await page.click('button[type="submit"]');

    await expect(page.getByRole('status')).toContainText('Message sent.');
    expect(Object.keys(sent).sort()).toEqual([
      'access_key',
      'email',
      'from_name',
      'message',
      'subject',
    ]);
    await expect(page.locator('input[name="email"]')).toHaveValue('');
  });
});
