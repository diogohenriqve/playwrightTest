const { test, expect } = require('@playwright/test');

test.beforeEach(async ({ page }) => {
    await page.goto('/login')
})

// test.use({ viewport: { width: 600, height: 900 } }); // local configuration: only applicable to this file.

test('basic test', async ({ page }) => {
    await expect(page).toHaveTitle('Conduit')

    await page.fill('input[type="email"]', 'diogosantana917@gmail.com')
    await page.press('input[type="email"]', 'Tab')
    await page.fill('input[type="password"]', 'test123')
    await page.click('form >> "Sign in"')
    
    await expect(page.locator('.navbar-brand img')).toHaveAttribute('alt', 'Conduit')
})