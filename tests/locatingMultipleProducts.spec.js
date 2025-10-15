//locating multiple products

import { test, expect } from '@playwright/test';

test('locatingMultipleProducts', async ({ page }) => {

    await page.goto('https://www.demoblaze.com/index.html');

    const products = await page.$$("//div[@id='tbodyid']//h4/a");

    for (let product of products) {
        const productName = await product.textContent();
        console.log(productName);
    }
    await page.waitForTimeout(2000);
})