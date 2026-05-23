# Bug Report - Shopware 6 Storefront

## Title

Very long first and last name are accepted without clear character limit and displayed awkwardly on the final checkout page

## Environment

- Application: Shopware 6 Demo Storefront
- URL: https://www.shopware6-demo.development-s25.com/
- Browser: Google Chrome
- Operating System: Windows
- Device: Desktop
- Tester: Arton Hasani

## Steps to Reproduce

1. Open the Shopware 6 demo storefront.
2. Navigate to the “Clothing” category.
3. Open the product “Demo Produkt”.
4. Add the product to the cart.
5. Proceed to checkout by clicking “Zur Kasse”.
6. Fill in the guest checkout form.
7. Enter a very long value in the first name field, for example:
   `JohnJohnJohnJohnJohnJohnJohnJohnJohnJohnJohnJohnJohnJohn`
8. Enter a very long value in the last name field, for example:
   `DoeDoeDoeDoeDoeDoeDoeDoeDoeDoeDoeDoeDoeDoe`
9. Fill in the remaining required fields with valid data.
10. Click “Weiter” to continue to the final checkout review page.
11. Observe the shipping address section.

## Expected Result

The system should either:
- display a clear validation message if the first name or last name exceeds the allowed character limit, or
- handle the long values cleanly without affecting the layout or readability of the checkout review page.

## Actual Result

The system accepted the very long first name and last name without showing any validation message. On the final checkout review page, the long name was displayed across multiple lines in the shipping address section, which made the address area look awkward and less readable.

## Severity

Low

## Severity Justification

This issue does not block the checkout process and the user can still complete the order. However, it may affect readability, user experience, and data quality because very long names are accepted without a clear character limit.

## Additional Notes

A possible improvement would be to define a reasonable maximum character limit for the first name and last name fields and display a clear validation message when the limit is exceeded.