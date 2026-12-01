// spec: specs/selenium-practise.plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Checkout and promotions', () => {
  test('applies the supported promo code and updates the total', async ({ page }) => {
    await page.goto('https://rahulshettyacademy.com/seleniumPractise/#/', {
      waitUntil: 'domcontentloaded',
    });
    // Prepare the cart for checkout with two units of Brocolli - 1 Kg.
    await page.getByRole('link', { name: '+' }).first().click();
    await page.getByRole('button', { name: 'ADD TO CART' }).first().click();
    await page.getByRole('link', { name: 'Cart' }).click();
    await page.getByRole('button', { name: 'PROCEED TO CHECKOUT' }).click();

    // 1. At checkout, enter rahulshettyacademy and click Apply.
    await page.getByRole('textbox', { name: 'Enter promo code' }).fill('rahulshettyacademy');
    await page.getByRole('button', { name: 'Apply' }).click();
    await expect(page.getByText('Code applied ..!')).toBeVisible();
    await expect(page.getByRole('cell', { name: '240', exact: true })).toBeVisible();
    await expect(page.getByText(/Discount\s*:\s*10%Total After Discount\s*:\s*216/)).toBeVisible();
  });
});
