const { test, expect } = require('@playwright/test')

test('Basic test', async ({ page }) => {

    await page.goto('https://demo.realworld.show/login')
    const title = await page.title()
    expect(title).toBe('Conduit')

    await page.fill('input[type="email"]', 'diogosantana917@gmail.com')
    await page.press('input[type="email"]', 'Tab')
    await page.fill('input[type="password"]', 'test123')
    await page.click('form >> "Sign in"')
    
    await expect(page.locator('.navbar-brand img')).toHaveAttribute('alt','Conduit')
})