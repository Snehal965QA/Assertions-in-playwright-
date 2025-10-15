import { test, expect } from '@playwright/test';

test('Locators', async ({ page }) => {
    await page.goto('https://www.demoblaze.com/index.html');
    await page.click('id=login2');
    //provide username with css
    await page.fill('#loginusername', 'snehals');
    //provide passwordname with css
    await page.fill('#loginpassword', '@1234snehal');

    //click on log in button
    await page.click("//button[text()='Log in']");

    //verify logout presence
    const logoutLink = await page.locator("//a[@id='logout2']");
    await expect(logoutLink).toBeVisible();

    await page.close();
})