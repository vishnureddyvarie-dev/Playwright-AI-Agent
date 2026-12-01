// spec: specs/selenium-practise.plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Top Deals', () => {
  test('filters deals by product name', async ({ page }) => {
    // 1. Open Top Deals and enter Tomato in its Search field.
    await page.goto('https://rahulshettyacademy.com/seleniumPractise/#/offers');
    await page.getByRole('searchbox', { name: 'Search:' }).fill('Tomato');

    const tomatoRow = page.getByRole('row', { name: 'Tomato 37 26' });
    await expect(tomatoRow).toBeVisible();
    await expect(tomatoRow.getByRole('cell', { name: '37', exact: true })).toBeVisible();
    await expect(tomatoRow.getByRole('cell', { name: '26', exact: true })).toBeVisible();
    await expect(page.getByRole('row', { name: 'Wheat 67 28' })).toHaveCount(0);
  });
});
