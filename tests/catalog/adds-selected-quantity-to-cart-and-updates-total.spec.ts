// spec: specs/selenium-practise.plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Catalog and cart', () => {
  test('adds a selected quantity to the cart and updates its total', async ({ page }) => {
    await page.goto('https://rahulshettyacademy.com/seleniumPractise/#/', {
      waitUntil: 'domcontentloaded',
    });

    // 1. Increase the Brocolli - 1 Kg quantity from 1 to 2, then click ADD TO CART.
    const broccoliQuantity = page.getByRole('spinbutton').first();
    await expect(broccoliQuantity).toHaveValue('1');
    await page.getByRole('link', { name: '+' }).first().click();
    await expect(broccoliQuantity).toHaveValue('2');
    await page.getByRole('button', { name: 'ADD TO CART' }).first().click();
    await expect(page.getByRole('button', { name: /ADDED/ })).toBeVisible();

    // 2. Open the cart preview.
    await page.getByRole('link', { name: 'Cart' }).click();
    await expect(page.getByRole('row', { name: /Items\s*:\s*1/ })).toBeVisible();
    await expect(page.getByRole('row', { name: /Price\s*:\s*240/ })).toBeVisible();
    await expect(broccoliQuantity).toHaveValue('2');
    const cartItem = page.getByRole('listitem').filter({ hasText: 'Brocolli - 1 Kg' });
    await expect(cartItem.getByText('120', { exact: true })).toBeVisible();
    await expect(page.getByRole('button', { name: 'PROCEED TO CHECKOUT' })).toBeVisible();
  });
});
