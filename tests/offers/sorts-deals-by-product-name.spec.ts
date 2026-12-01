// spec: specs/selenium-practise.plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Top Deals', () => {
  test('sorts the deals table by product name', async ({ page }) => {
    // 1. Open Top Deals and click the Veg/fruit name column header.
    await page.goto('https://rahulshettyacademy.com/seleniumPractise/#/offers');
    await page.getByRole('columnheader', { name: /Veg\/fruit name/ }).click();

    const dealRows = page.getByRole('row').filter({ has: page.getByRole('cell') });
    await expect(page.getByRole('alert')).toHaveText('Sorted by name: ascending order');
    await expect(dealRows).toHaveText([
      /^Almond/,
      /^Apple/,
      /^Banana/,
      /^Beans/,
      /^Brinjal/,
    ]);

    // 2. Click the same column header again.
    await page.getByRole('columnheader', { name: /Veg\/fruit name/ }).click();
    await expect(page.getByRole('alert')).toHaveText('Sorted by name: descending order');
  });
});
