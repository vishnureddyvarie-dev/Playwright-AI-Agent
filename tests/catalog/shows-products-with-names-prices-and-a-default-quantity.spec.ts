// spec: specs/selenium-practise.plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Catalog and cart', () => {
  test('shows products with names, prices, and a default quantity', async ({ page }) => {
    // 1. Open the GreenKart home page.
    await page.goto('https://rahulshettyacademy.com/seleniumPractise/#/', {
      waitUntil: 'domcontentloaded',
    });
    await expect(page).toHaveURL(/seleniumPractise\/#\/$/);
    await expect(page).toHaveTitle('GreenKart - veg and fruits kart');

    // 2. Inspect product cards such as Brocolli - 1 Kg and Tomato - 1 Kg.
    const broccoliCard = page.getByRole('heading', { name: 'Brocolli - 1 Kg' }).locator('..');
    await expect(broccoliCard).toBeVisible();
    await expect(broccoliCard.getByText('120', { exact: true })).toBeVisible();
    await expect(broccoliCard.getByRole('spinbutton')).toHaveValue('1');
    await expect(broccoliCard.getByRole('button', { name: 'ADD TO CART' })).toBeVisible();

    const tomatoCard = page.getByRole('heading', { name: 'Tomato - 1 Kg' }).locator('..');
    await expect(tomatoCard).toBeVisible();
    await expect(tomatoCard.getByText('16', { exact: true })).toBeVisible();
    await expect(tomatoCard.getByRole('spinbutton')).toHaveValue('1');
    await expect(tomatoCard.getByRole('button', { name: 'ADD TO CART' })).toBeVisible();
  });
});
