// spec: specs/selenium-practise.plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Checkout and promotions', () => {
  test('shows itemized checkout totals', async ({ page }) => {
    await page.goto('https://rahulshettyacademy.com/seleniumPractise/#/', {
      waitUntil: 'domcontentloaded',
    });

    // 1. Add two units of Brocolli - 1 Kg, open the cart, and select PROCEED TO CHECKOUT.
    await page.getByRole('link', { name: '+' }).first().click();
    await page.getByRole('button', { name: 'ADD TO CART' }).first().click();
    await page.getByRole('link', { name: 'Cart' }).click();
    await page.getByRole('button', { name: 'PROCEED TO CHECKOUT' }).click();

    const broccoliRow = page.getByRole('row', { name: /Brocolli - 1 Kg 2 120/ });
    await expect(broccoliRow).toBeVisible();
    await expect(page.getByRole('cell', { name: '2', exact: true })).toBeVisible();
    await expect(page.getByRole('cell', { name: '120', exact: true })).toBeVisible();
    await expect(page.getByRole('cell', { name: '240', exact: true })).toBeVisible();

    // 2. Review the checkout summary.
    await expect(page.getByText('No. of Items : 1 Total Amount :')).toBeVisible();
    await expect(page.getByText(/Discount\s*:\s*0%Total After Discount\s*:\s*240/)).toBeVisible();
  });
});
