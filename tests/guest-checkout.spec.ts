import { test, expect } from '@playwright/test';

test('Guest user completes checkout using Cash on delivery', async ({ page }) => {
  await page.goto('https://www.shopware6-demo.development-s25.com/');

  await expect(page).toHaveTitle(/Catalogue/i);

  await page.getByRole('link', { name: /Clothing/i }).first().click();

  await page.getByRole('link', { name: /Demo Produkt/i }).first().click();

  await expect(
    page.getByRole('heading', { name: 'Demo Produkt', exact: true })
  ).toBeVisible();

  await page.getByRole('button', { name: /In den Warenkorb/i }).click();

  await page.getByRole('link', { name: /Zur Kasse/i }).click();

  await expect(page.getByText(/Versandinformationen/i)).toBeVisible();

  await page.locator('#billingAddress-personalFirstName').fill('John');
  await page.locator('#billingAddress-personalLastName').fill('Deo');
  await page.locator('#personalMail').fill(`johntest${Date.now()}@example.com`);

  await page.locator('input[name="billingAddress[street]"]').fill('Test Street 123');
  await page.locator('input[name="billingAddress[zipcode]"]').fill('13000');
  await page.locator('input[name="billingAddress[city]"]').fill('Berlin');

  await page.getByRole('button', { name: /Weiter/i }).click();

  await expect(page.getByText(/Bestellung abschließen/i)).toBeVisible();

  await page.getByLabel(/Cash on delivery/i).check();

  await page.getByLabel(/Ich habe die AGB gelesen/i).check();

  await page.getByRole('button', { name: /Zahlungspflichtig bestellen/i }).click();

  await expect(page.getByText(/Vielen Dank für Ihre Bestellung/i)).toBeVisible();
  await expect(page.getByText(/Ihre Bestellnummer/i)).toBeVisible();
});