// spec: specs/selenium-practise.plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Checkout and promotions', () => {
  test('rejects an invalid promo code without changing the total', async ({ page }) => {
    await page.goto('https://rahulshettyacademy.com/seleniumPractise/#/', {
      waitUntil: 'domcontentloaded',
    });
    // Prepare checkout with one unit of Brocolli - 1 Kg.
    await page.getByRole('button', { name: 'ADD TO CART' }).first().click();
    await page.getByRole('link', { name: 'Cart' }).click();
    await page.getByRole('button', { name: 'PROCEED TO CHECKOUT' }).click();

    // 1. At checkout, enter NOT-A-REAL-CODE and click Apply.
    await page.getByRole('textbox', { name: 'Enter promo code' }).fill('NOT-A-REAL-CODE');
    await page.getByRole('button', { name: 'Apply' }).click();
    await expect(page.getByText('Invalid code ..!')).toBeVisible();
    await expect(page.getByRole('cell', { name: '120', exact: true })).toBeVisible();
    await expect(page.getByText(/Discount\s*:\s*0%Total After Discount\s*:\s*120/)).toBeVisible();
  });
});
