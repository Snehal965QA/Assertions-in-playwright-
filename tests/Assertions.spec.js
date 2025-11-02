import { test, expect } from '@playwright/test'

test('Assertion test', async ({ page }) => {
    //open app url  
    await page.goto('https://demo.nopcommerce.com/register');

    //1) expect(page).tohaveURL(''); -page has url
    await expect(page).toHaveURL('https://demo.nopcommerce.com/register');

    //2) expect (page).toHaveTitle('');  -page has title
    await expect(page).toHaveTitle('nopCommerce demo store. Register');

    //expect(locator).toBeVisible();   Element is visible
    const logoElement = await page.locator('//*[@class="header-logo"]');
    await expect(logoElement).toBeVisible();

    // 4) expect(locator).toBeEnabled();  control is enabled
    const searchbox = await page.getByPlaceholder('Search store');
    await expect(searchbox).toBeEnabled();

    //5) expect(locator).toBeChecked();    Radiobox/checkbox is selected
    //radio button
    const malebutton = await page.locator('#gender-male');
    await malebutton.click();
    await expect(malebutton).toBeChecked();

    //checkbox
    const checkbox = await page.locator('#Newsletter');
    await expect(checkbox).toBeChecked();

    //6) expect(locator).toHaveAttribute();   element has attribute
    const regButton = await page.locator('#register-button');
    await expect(regButton).toHaveAttribute('type', 'submit');

    //7) expct(locator).toHaveText('');    element matches text
    await expect(page.locator('.page-title h1')).toHaveText('Register');

    //8) expect(locator).toConatinText('');  matches partial text

    await expect(page.locator('.page-title h1')).toContainText('Reg')

    //9) expect(locator).toHaveValue(value);   checking have value or not
    const email = await page.locator('#Email');
    await email.fill('test@.com');
    await expect(email).toHaveValue('test@.com');

    //10) expect(locator).toHaveCount();  for dropdown
    //check how many values present in dropdown
   const opt= await page.locator('#customerCurrency option');
  await expect(opt).toHaveCount(2);
})