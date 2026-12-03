const { test, expect } = require('@playwright/test')

test.beforeEach(async ({ page }) => {
    await page.goto('https://demo.realworld.show/login')
})

test.describe('Grupo A', () => { 

test('basic test', async ({ page }) => {
    await expect(page).toHaveTitle('Conduit')

    expect(await page.screenshot()).toMatchSnapshot('SignIn.png', { threshold: 0.2 });

    await page.fill('input[type="email"]', 'diogosantana917@gmail.com')
    await page.press('input[type="email"]', 'Tab')
    await page.fill('input[type="password"]', 'test123')
    await page.click('form >> "Sign in"')
    
    await expect(page.locator('.navbar-brand img')).toHaveAttribute('alt', 'Conduit')
})

test.skip('other test', async ({ page }) => {
    await expect(page).toHaveTitle('Conduit')

    await page.fill('input[type="email"]', 'diogosantana917@gmail.com')
    await page.press('input[type="email"]', 'Tab')
    await page.fill('input[type="password"]', 'test123')
    await page.click('form >> "Sign in"')
    
    await expect(page.locator('.navbar-brand img')).toHaveAttribute('alt', 'Conduit')

    })

})
