# GreenKart Selenium Practise Test Plan

## Application Overview

GreenKart is a grocery storefront with a product catalog, quantity controls, search, cart and checkout flow, promotion-code handling, country/terms confirmation, and a Top Deals table with filtering, sorting, page size, and pagination. The plan is based on live exploration of https://rahulshettyacademy.com/seleniumPractise/#/. The inspected app rendered successfully; its checkout flow ended in a visible order confirmation. A few browser console errors appeared during exploration, so console cleanliness is not treated as an acceptance criterion here.

## Test Scenarios

### 1. Catalog and cart

**Seed:** `tests/seed.spec.ts`

#### 1.1. shows products with names, prices, and a default quantity

**File:** `tests/catalog/catalog.spec.ts`

**Steps:**
  1. Open the GreenKart home page.
    - expect: The browser is on the catalog route and the page title is GreenKart - veg and fruits kart.
  2. Inspect product cards such as Brocolli - 1 Kg and Tomato - 1 Kg.
    - expect: Product names, prices, quantity controls, and ADD TO CART buttons are visible.

#### 1.2. filters catalog products by search text

**File:** `tests/catalog/catalog.spec.ts`

**Steps:**
  1. Enter Tomato in the Search for Vegetables and Fruits field.
    - expect: The catalog is filtered to the Tomato - 1 Kg product.
  2. Clear the search field.
    - expect: The full product catalog is shown again.

#### 1.3. adds a selected quantity to the cart and updates its total

**File:** `tests/catalog/catalog.spec.ts`

**Steps:**
  1. Increase the Brocolli - 1 Kg quantity from 1 to 2, then click ADD TO CART.
    - expect: The product action changes to ADDED.
  2. Open the cart preview.
    - expect: The header reports 1 item and price 240, and the cart contains two units at 120 each.

### 2. Checkout and promotions

**Seed:** `tests/seed.spec.ts`

#### 2.1. shows itemized checkout totals

**File:** `tests/checkout/checkout.spec.ts`

**Steps:**
  1. Add two units of Brocolli - 1 Kg, open the cart, and select PROCEED TO CHECKOUT.
    - expect: The checkout table shows quantity 2, unit price 120, and line total 240.
  2. Review the checkout summary.
    - expect: The item count is 1 and the total amount is 240 before discount.

#### 2.2. applies the supported promo code and updates the total

**File:** `tests/checkout/checkout.spec.ts`

**Steps:**
  1. At checkout, enter rahulshettyacademy and click Apply.
    - expect: A Code applied ..! message appears, the discount is 10%, and total after discount is 216 for a 240 subtotal.

#### 2.3. rejects an invalid promo code without changing the total

**File:** `tests/checkout/checkout.spec.ts`

**Steps:**
  1. At checkout, enter NOT-A-REAL-CODE and click Apply.
    - expect: An Invalid code ..! message appears, the discount remains 0%, and the total is unchanged.

#### 2.4. places an order after selecting a country and accepting terms

**File:** `tests/checkout/checkout.spec.ts`

**Steps:**
  1. From checkout, click Place Order.
    - expect: The Choose Country screen appears with a country selector, terms checkbox, and Proceed button.
  2. Select Canada, check the terms checkbox, and click Proceed.
    - expect: The success message says the order was placed successfully and provides a Home link.

### 3. Top Deals

**Seed:** `tests/seed.spec.ts`

#### 3.1. filters deals by product name

**File:** `tests/offers/top-deals.spec.ts`

**Steps:**
  1. Open Top Deals and enter Tomato in its Search field.
    - expect: The deals table shows the Tomato row with price and discount-price values, and unrelated rows are hidden.

#### 3.2. sorts the deals table by product name

**File:** `tests/offers/top-deals.spec.ts`

**Steps:**
  1. Open Top Deals and click the Veg/fruit name column header.
    - expect: The sort indicator changes to ascending order and the visible rows begin Almond, Apple, Banana, Beans, Brinjal.
  2. Click the same column header again.
    - expect: The sort order changes to descending.

#### 3.3. changes page size and navigates deal pages

**File:** `tests/offers/top-deals.spec.ts`

**Steps:**
  1. Open Top Deals with the default page size of 5 and select page 2 or Next.
    - expect: The next page is selected and displays the next set of deals.
  2. Change Page size to 10.
    - expect: The table displays up to 10 rows per page and pagination reflects the reduced page count.
