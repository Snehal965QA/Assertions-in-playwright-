//locatin multiple elements
import {test,expect} from '@playwright/test';

test('LocateMultipleElements',async({page})=>{
await page.goto('https://www.demoblaze.com/index.html');

const multiLinks=await page.$$('a');
for(const link of multiLinks){
    const linkText=await link.textContent();
    console.log(linkText);
}
})
