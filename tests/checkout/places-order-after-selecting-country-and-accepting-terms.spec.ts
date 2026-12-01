// spec: specs/selenium-practise.plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Checkout and promotions', () => {
  test('places an order after selecting a country and accepting terms', async ({ page }) => {
    await page.goto('https://rahulshettyacademy.com/seleniumPractise/#/', {
      waitUntil: 'domcontentloaded',
    });
    // Prepare checkout with one unit of Brocolli - 1 Kg.
    await page.getByRole('button', { name: 'ADD TO CART' }).first().click();
    await page.getByRole('link', { name: 'Cart' }).click();
    await page.getByRole('button', { name: 'PROCEED TO CHECKOUT' }).click();

    // 1. From checkout, click Place Order.
    await page.getByRole('button', { name: 'Place Order' }).click();
    await expect(page.getByText('Choose Country')).toBeVisible();
    await expect(page.getByRole('combobox')).toBeVisible();
    await expect(page.getByRole('checkbox')).toBeVisible();
    await expect(page.getByRole('button', { name: 'Proceed' })).toBeVisible();

    // 2. Select Canada, check the terms checkbox, and click Proceed.
    const country = page.getByRole('combobox');
    await country.selectOption('Canada');
    await expect(country).toHaveValue('Canada');
    const termsCheckbox = page.getByRole('checkbox');
    await termsCheckbox.check();
    await expect(termsCheckbox).toBeChecked();
    await page.getByRole('button', { name: 'Proceed' }).click();
    await expect(page.getByText('Thank you, your order has been placed successfully')).toBeVisible();
    await expect(page.getByRole('link', { name: 'Home' })).toBeVisible();
  });
});
