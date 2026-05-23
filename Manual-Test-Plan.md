# Manual Test Plan - Shopware 6 Storefront

## Project Information

Project: QA / Automation Tester Intern Practical Exercise  
Platform: Shopware 6 Demo Storefront  
URL: https://www.shopware6-demo.development-s25.com/  
Browser: Google Chrome  
Operating System: Windows  
Tester: Arton Hasani  

## Test Scope

The purpose of this test plan is to verify the main guest checkout flow in a Shopware 6 storefront.

The tested flow is:

Guest visitor opens the store, finds a product, adds it to the cart, proceeds to checkout, fills in guest customer information, selects Cash on delivery as payment method, and completes the order.

## Test Data

Product: Demo Produkt  
Product Number: SW10001  
First Name: John  
Last Name: Deo  
Email: johntest@example.com  
Street: Test Street 123  
ZIP Code: 13000  
City: Berlin  
Country: Germany  
Payment Method: Cash on delivery  
Shipping Method: Standard  



## Positive Test Cases

### TC-001 - Guest user completes checkout using Cash on delivery

**Preconditions:**
- The Shopware 6 demo storefront is accessible.
- The product “Demo Produkt” is available.
- The cart is empty before starting the test.

**Priority:** High

| Step | Action | Expected Result |
|---|---|---|
| 1 | Open the Shopware 6 demo storefront | Homepage loads successfully |
| 2 | Navigate to the “Clothing” category | Product list is displayed |
| 3 | Open the product “Demo Produkt” | Product detail page is displayed with product name, price, and Add to cart button |
| 4 | Click “In den Warenkorb” | Product is added to the cart |
| 5 | Open the cart “Warenkorb” | Cart displays “Demo Produkt”, quantity 1, and total €10.00 |
| 6 | Click “Zur Kasse” | Guest checkout page is opened |
| 7 | Fill in valid guest customer and address information | Form accepts the entered data |
| 8 | Click “Weiter” | Final checkout review page is displayed |
| 9 | Select “Cash on delivery” as payment method | Cash on delivery is selected successfully |
| 10 | Accept the Terms and Conditions checkbox | Terms checkbox is selected |
| 11 | Click “Zahlungspflichtig bestellen” | Order is placed successfully |
| 12 | Verify the order confirmation page | Confirmation page is displayed with an order number |

**Expected Result:**  
The order should be placed successfully and the order confirmation page should display an order number. The selected payment method should be “Cash on delivery”.

**Actual Result:**  
The order was placed successfully. The confirmation page displayed order number 10242, payment method “Cash on delivery”, shipping method “Standard”, product “Demo Produkt”, quantity 1, and total amount €10.00.

**Status:** Passed

**Test Execution Summary:**  
The complete guest checkout flow was manually tested from product selection to order confirmation. The flow worked as expected and the order was successfully created.

---

### TC-002 - Guest user updates product quantity in cart before checkout

**Preconditions:**
- The Shopware 6 demo storefront is accessible.
- The product “Demo Produkt” is available.
- The cart is empty before starting the test.

**Priority:** Medium

| Step | Action | Expected Result |
|---|---|---|
| 1 | Open the Shopware 6 demo storefront | Homepage loads successfully |
| 2 | Navigate to the “Clothing” category | Product list is displayed |
| 3 | Open the product “Demo Produkt” | Product detail page is displayed |
| 4 | Click “In den Warenkorb” | Product is added to the cart |
| 5 | Open the cart “Warenkorb” | Cart displays “Demo Produkt” with quantity 1 and total €10.00 |
| 6 | Change the quantity from 1 to 2 | Quantity is updated successfully |
| 7 | Verify the cart total | Cart total is updated from €10.00 to €20.00 |

**Expected Result:**  
The product quantity should be updated successfully and the cart total should reflect the updated quantity.

**Actual Result:**  
The product quantity was updated from 1 to 2 successfully. The cart total was recalculated from €10.00 to €20.00.

**Status:** Passed

---

### TC-003 - Guest user decreases product quantity in cart before checkout

**Preconditions:**
- The Shopware 6 demo storefront is accessible.
- The product “Demo Produkt” is available in the cart.
- The product quantity is set to 2.

**Priority:** Medium

| Step | Action | Expected Result |
|---|---|---|
| 1 | Open the cart “Warenkorb” with “Demo Produkt” quantity set to 2 | Cart displays “Demo Produkt” with quantity 2 and total €20.00 |
| 2 | Click the minus button near the quantity field | Product quantity is decreased by 1 |
| 3 | Verify the updated quantity | Quantity is updated from 2 to 1 |
| 4 | Verify the updated cart total | Cart total is recalculated from €20.00 to €10.00 |

**Expected Result:**  
The product quantity should decrease from 2 to 1 and the cart total should be recalculated correctly.

**Actual Result:**  
After clicking the minus button, the product quantity was updated from 2 to 1 and the cart total changed from €20.00 to €10.00.

**Status:** Passed


---

### TC-004 - Guest user removes product from cart

**Preconditions:**
- The Shopware 6 demo storefront is accessible.
- The product “Demo Produkt” is available in the cart.
- The cart contains one product.

**Priority:** Medium

| Step | Action | Expected Result |
|---|---|---|
| 1 | Open the cart “Warenkorb” with one product inside | Cart displays “Demo Produkt” with quantity 1 and total €10.00 |
| 2 | Click the remove “X” button next to the product | Product is removed from the cart |
| 3 | Verify the cart status message | A confirmation message “Warenkorb aktualisiert.” is displayed |
| 4 | Verify the empty cart message | The message “Ihr Warenkorb ist leer.” is displayed |
| 5 | Verify the checkout button | The “Zur Kasse” button is disabled because the cart is empty |

**Expected Result:**  
The product should be removed from the cart, an update message should be displayed, the cart should become empty, and checkout should not be available.

**Actual Result:**  
After clicking the remove “X” button, the product was removed from the cart. The message “Warenkorb aktualisiert.” was displayed, followed by “Ihr Warenkorb ist leer.” The “Zur Kasse” button became disabled.

**Status:** Passed

---

### TC-005 - Guest user continues shopping from empty cart

**Preconditions:**
- The Shopware 6 demo storefront is accessible.
- The cart is empty.
- The empty cart message “Ihr Warenkorb ist leer.” is displayed.

**Priority:** Low

| Step | Action | Expected Result |
|---|---|---|
| 1 | Open the empty cart “Warenkorb” | Empty cart message “Ihr Warenkorb ist leer.” is displayed |
| 2 | Verify that the “Zur Kasse” button is disabled | Checkout is not available for an empty cart |
| 3 | Click “Weiter einkaufen” | The cart side panel is closed |
| 4 | Verify the current page | User remains on or returns to the previously opened shop page |
| 5 | Continue browsing products or categories | User can continue shopping normally |

**Expected Result:**  
The user should be able to close the empty cart panel and continue shopping from the current or previously opened shop page. Checkout should remain unavailable while the cart is empty.

**Actual Result:**  
After clicking “Weiter einkaufen”, the cart side panel was closed and the user remained on the previously opened shop page, such as the homepage, category page, or product details page. The user was able to continue browsing normally.

**Status:** Passed


---

### TC-006 - Guest checkout with invalid email address

**Preconditions:**
- The Shopware 6 demo storefront is accessible.
- The product “Demo Produkt” is available.
- The product is added to the cart.
- The guest checkout form is opened.

**Priority:** High

| Step | Action | Expected Result |
|---|---|---|
| 1 | Open the Shopware 6 demo storefront in an incognito browser window | A clean session is started |
| 2 | Add “Demo Produkt” to the cart | Product is added successfully |
| 3 | Proceed to checkout by clicking “Zur Kasse” | Guest checkout form is displayed |
| 4 | Fill in all required fields with valid data except the email field | Form contains mostly valid data |
| 5 | Enter invalid email address: `johntestgmail.com` | Invalid email is entered |
| 6 | Click “Weiter” | User should not be able to continue |
| 7 | Verify the validation message | Email validation error should be displayed |

**Expected Result:**  
The user should not be able to continue with an invalid email address. A clear validation message should be displayed for the email field.

**Actual Result:**  
The user was not able to continue. The system displayed the validation message: “Ungültige E-Mail-Adresse. Die E-Mail benötigt das Format "nutzer@beispiel.de".”

**Status:** Passed


---

### TC-007 - Guest checkout with empty required fields

**Preconditions:**
- The Shopware 6 demo storefront is accessible.
- The product “Demo Produkt” is available.
- The product is added to the cart.
- The guest checkout form is opened.

**Priority:** High

| Step | Action | Expected Result |
|---|---|---|
| 1 | Open the Shopware 6 demo storefront | Homepage loads successfully |
| 2 | Add “Demo Produkt” to the cart | Product is added successfully |
| 3 | Proceed to checkout by clicking “Zur Kasse” | Guest checkout form is displayed |
| 4 | Leave one or more required fields empty, such as first name, last name, email, street, ZIP code, or city | Required fields remain empty |
| 5 | Click “Weiter” | User should not be able to continue |
| 6 | Verify the validation message | Validation messages should be displayed for empty required fields |

**Expected Result:**  
The user should not be able to continue when required fields are empty. The system should display clear validation messages for the missing required fields.

**Actual Result:**  
The user was not able to continue. The system displayed the validation message: “Die Eingabe darf nicht leer sein.”

**Status:** Passed


---

### TC-008 - Guest user attempts checkout with empty cart

**Preconditions:**
- The Shopware 6 demo storefront is accessible.
- The cart is empty.

**Priority:** High

| Step | Action | Expected Result |
|---|---|---|
| 1 | Open the empty cart “Warenkorb” | Empty cart message is displayed |
| 2 | Verify the message “Ihr Warenkorb ist leer.” | User is informed that the cart is empty |
| 3 | Check the “Zur Kasse” button | Checkout button should be disabled |
| 4 | Try to proceed to checkout | User should not be able to continue to checkout |

**Expected Result:**  
The user should not be able to proceed to checkout with an empty cart. The system should display an empty cart message and disable checkout.

**Actual Result:**  
The empty cart message “Ihr Warenkorb ist leer.” was displayed and the “Zur Kasse” button was disabled.

**Status:** Passed


## Edge Cases

---

### TC-009 - Guest checkout with very long first name and last name

**Preconditions:**
- The Shopware 6 demo storefront is accessible.
- The product “Demo Produkt” is added to the cart.
- The guest checkout form is opened.

**Priority:** Medium

| Step | Action | Expected Result |
|---|---|---|
| 1 | Open the guest checkout form | Checkout form is displayed |
| 2 | Enter a very long first name | The input is accepted or validation is triggered |
| 3 | Enter a very long last name | The input is accepted or validation is triggered |
| 4 | Fill in the remaining required fields with valid data | Other required fields accept valid input |
| 5 | Click “Weiter” | System handles the long values correctly |
| 6 | Verify the final checkout review page | Long name is displayed without breaking the page layout |

**Expected Result:**  
The system should either accept the long first name and last name if they are within the allowed limit, or display a clear validation message if the input exceeds the allowed length. The page layout should not break.

**Actual Result:**  
The system accepted the very long first name and last name. The final checkout review page was displayed successfully. The long name was shown in the shipping address section across multiple lines, and the page remained usable.

**Status:** Passed


---

### TC-010 - Guest user enters a very large product quantity

**Preconditions:**
- The Shopware 6 demo storefront is accessible.
- The product “Demo Produkt” is added to the cart.
- The cart page is opened.

**Priority:** Medium

| Step | Action | Expected Result |
|---|---|---|
| 1 | Open the cart “Warenkorb” with “Demo Produkt” added | Cart displays the selected product |
| 2 | Change the product quantity to a very large value, such as 999 or 1000 | System handles the input without breaking |
| 3 | Verify the displayed quantity | Quantity is limited based on available stock |
| 4 | Verify the validation message | A clear stock availability message is displayed |
| 5 | Verify the cart total | Cart total is recalculated based on the allowed quantity |

**Expected Result:**  
The system should handle a very large quantity value correctly. If the requested quantity is not available, the system should limit the quantity based on stock availability and display a clear validation message.

**Actual Result:**  
When entering a very large quantity such as 999 or 1000, the system limited the quantity to 100 and displayed the message: “Das Produkt "Demo Produkt" ist nur noch 100 mal verfügbar.” The cart total was recalculated to €1,000.00.

**Status:** Passed