import { test, expect } from '@playwright/test';

test('has title', async ({ page }) => {
  await page.goto('https://www.spicejet.com/');

  // Expect a title "to contain" a substring.
  //await expect(page).toHaveTitle(/Playwright/);

  await page.getByText('From').fill('amd');
  await page.getByText('To').fill('BLR');

  await page.waitForTimeout(5000);

  // Create new push

  await page.goto('https://www.google.com');

});