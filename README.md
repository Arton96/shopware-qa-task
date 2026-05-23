# Shopware 6 Storefront QA Automation Exercise

## Overview

This repository contains my solution for the QA / Automation Tester Intern practical exercise for a Shopware 6 storefront.

The purpose of this task was to manually test the main guest checkout flow and automate one positive end-to-end test case.

The tested user flow is:

Guest visitor opens the store, finds a product, adds it to the cart, proceeds to checkout, fills in guest customer information, selects Cash on delivery as the payment method, and completes the order.

## Test Environment

- Application: Shopware 6 Demo Storefront
- URL: https://www.shopware6-demo.development-s25.com/
- Browser used for manual testing: Google Chrome
- Operating System: Windows
- Automation framework: Playwright
- Language: TypeScript
- Automated test browser: Chromium

## Project Structure

```text
shopware-qa-task/
│
├── screenshots/
│   ├── cart-page.png
│   ├── checkout-form.png
│   ├── final-checkout-review.png
│   ├── order-confirmation.png
│   ├── empty-cart.png
│   └── quantity-limit.png
│
├── tests/
│   └── guest-checkout.spec.ts
│
├── Manual-Test-Plan.md
├── Bug-Report.md
├── README.md
├── package.json
├── package-lock.json
└── playwright.config.ts
```

## Manual Testing

The manual test plan is documented in:

```text
Manual-Test-Plan.md
```

It includes:

- 5 positive test cases
- 3 negative test cases
- 2 edge cases

The main guest checkout flow was tested manually and completed successfully. The order confirmation page was displayed with an order number, and the selected payment method was Cash on delivery.

## Bug Report

The bug report is documented in:

```text
Bug-Report.md
```

The reported issue is related to very long first and last name values being accepted and displayed awkwardly on the final checkout review page.

## Screenshots

Manual testing screenshots are stored in the `screenshots/` folder.

Included screenshots:

- `cart-page.png` - Product added to cart
- `checkout-form.png` - Guest checkout form
- `final-checkout-review.png` - Final checkout review page before placing the order
- `order-confirmation.png` - Successful order confirmation page
- `empty-cart.png` - Empty cart validation
- `quantity-limit.png` - Quantity limit validation message

## Automated Test

The automated test is located in:

```text
tests/guest-checkout.spec.ts
```

The automated test covers the following flow:

1. Open the Shopware 6 demo storefront
2. Navigate to the Clothing category
3. Open Demo Produkt
4. Add the product to the cart
5. Proceed to checkout
6. Fill in guest customer information
7. Continue to the final checkout review page
8. Select Cash on delivery
9. Accept Terms and Conditions
10. Place the order
11. Verify the order confirmation page and order number

## Setup Instructions

Install dependencies:

```bash
npm install
```

Install Playwright browsers if needed:

```bash
npx playwright install
```

## How to Run the Test

Run the automated test in Chromium:

```bash
npx playwright test --project=chromium
```

Run the automated test with the browser visible:

```bash
npx playwright test --project=chromium --headed
```

Open the Playwright HTML report:

```bash
npx playwright show-report
```

## Test Execution Result

The automated Playwright test was executed successfully in Chromium.

Command used:

```bash
npx playwright test --project=chromium
```

Result:

```text
1 passed
```

## Notes

The test was focused on the main guest checkout flow requested in the task. Stable selectors were used where possible, including role-based selectors and input IDs or names.

The automated test was executed against the public Shopware 6 demo store provided in the exercise.

## What I Would Improve With More Time

If I had more time, I would improve the project by:

- Adding a Page Object Model structure for better maintainability
- Adding more automated negative test cases
- Running the test across more browsers
- Adding video recording for automated test runs
- Adding more reusable test data helpers
- Improving selector strategy if dedicated data-test-id attributes were available