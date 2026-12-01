// spec: specs/selenium-practise.plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Top Deals', () => {
  test('changes page size and navigates deal pages', async ({ page }) => {
    // 1. Open Top Deals with the default page size of 5 and select page 2 or Next.
    await page.goto('https://rahulshettyacademy.com/seleniumPractise/#/offers');
    await page.getByRole('button', { name: 'Next' }).click();

    const dealRows = page.getByRole('row').filter({ has: page.getByRole('cell') });
    await expect(page.getByRole('button', { name: '2 (current)' })).toBeVisible();
    await expect(dealRows).toHaveText([
      /^Pineapple/,
      /^Orange/,
      /^Mango/,
      /^Guava/,
      /^Dragon fruit/,
    ]);

    // 2. Change Page size to 10.
    await page.getByLabel('Page size:').selectOption('10');
    await expect(page.getByLabel('Page size:')).toHaveValue('10');
    await expect(dealRows).toHaveCount(10);
    const pagination = page.getByRole('list', { name: 'Pagination' });
    await expect(pagination.getByRole('button', { name: '2' })).toBeVisible();
    await expect(pagination.getByRole('button', { name: '3' })).toHaveCount(0);
  });
});
