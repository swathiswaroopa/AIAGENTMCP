const { test, expect } = require('@playwright/test');

test('E-commerce workflow - Login and Purchase iPhone X', async ({ page }) => {
  // Navigate to the login page
  await page.goto('https://rahulshettyacademy.com/loginpagePractise/');
  
  // Login with credentials
  await page.locator('#username').fill('rahulshettyacademy');
  await page.locator('#password').fill('learning');
  await page.locator('#signInBtn').click();
  
  // Wait for navigation to products page
  await page.waitForURL('**/angularpractice/shop');
  
  // Find and add iPhone X to cart
  const products = await page.locator('.card-title');
  const productCount = await products.count();
  
  for (let i = 0; i < productCount; i++) {
    const title = await products.nth(i).textContent();
    if (title.includes('iphone X')) {
      // Click the Add button for this product
      await page.locator('.card-footer button').nth(i).click();
      break;
    }
  }
  
  // Go to checkout
  await page.locator('a[class*="btn-primary"]').click();
  
  // Verify the product in cart
  const cartItem = await page.locator('h4.media-heading a').textContent();
  await expect(cartItem).toContain('iphone X');
  
  // Verify checkout button is present
  const checkoutBtn = page.locator('button.btn-success');
  await expect(checkoutBtn).toBeVisible();
});
