// spec: specs/selenium-practise.plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Catalog and cart', () => {
  test('filters catalog products by search text', async ({ page }) => {
    await page.goto('https://rahulshettyacademy.com/seleniumPractise/#/', {
      waitUntil: 'domcontentloaded',
    });

    // 1. Enter Tomato in the Search for Vegetables and Fruits field.
    const searchBox = page.getByRole('searchbox', { name: 'Search for Vegetables and' });
    await searchBox.fill('Tomato');
    await expect(page.getByRole('heading', { name: 'Tomato - 1 Kg' })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Brocolli - 1 Kg' })).toHaveCount(0);

    // 2. Clear the search field.
    await page.locator("input[type='search']").fill('');
    await expect(page.getByRole('heading', { name: 'Tomato - 1 Kg' })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Brocolli - 1 Kg' })).toBeVisible();
  });
});
