import { test, expect } from '@playwright/test';

test('Myntra', async ({ page }) => {
    await page.goto('https://www.myntra.com/'); //this will fail bcs of http2 protocol of myntra 
    //bcs myntra security purpose avoid talking with automation

    const pageTitle = await page.title();
    console.log('page title is: ' + pageTitle);

    await expect(page).toHaveTitle('Online Shopping for Women, Men, Kids Fashion & Lifestyle - Myntra');

    const pageURL = await page.url();
    console.log('page url is: ' + pageURL);

    await expect(page).toHaveURL('https://www.myntra.com/');
    await page.close();

    //search bar
     await page.getByPlaceholder('Search for products').fill('kids tshirts');
});

/* “In this test, I’m trying to open the Myntra website using Playwright,
get its title and URL, and validate both.
But Myntra blocks automation using HTTP/2 security,
so Playwright throws a protocol error — meaning it couldn’t connect to the site.
The test code itself is correct; the failure happens due to Myntra’s server security.”
 */