
import { test, expect } from '@playwright/test';

test('loop through array elements',async({page})=>{
await page.goto('https://www.myntra.com/men-tshirts');

const productName= await page.$$('.product-brand');
 for(let product of productName){
    const name= await product.textContent();
    console.log('product:',name);
 }
});

//OUTPUT
/* product: Van Heusen Innerwear
product: FCUK
product: BROWN BROTHERS
product: Levis
product: DOMIN8
product: U.S. Polo Assn.
product: Rigo
product: Sztori
product: BROWN BROTHERS
product: Levis
product: Roadster
product: BROWN BROTHERS
product: ADIDAS
product: XYXX
product: H&M
product: HARPITA
product: Sztori
product: Rigo
product: VEIRDO
product: Sztori
product: Puma
product: NOBERO
product: XYXX
product: The Indian Garage Co
product: playR
product: Roadster
product: Bewakoof
product: Puma
product: NOBERO
product: glitchez
product: dostitch
product: WROGN
product: U.S. Polo Assn.
product: Rigo
product: XYXX
product: MuscleBlaze
product: Rigo
product: NOBERO
product: Campus Sutra
product: Moda Rapido
product: Roadster
product: Technosport
product: U.S. Polo Assn.
product: Roadster
product: Jack & Jones
product: dostitch
product: Sztori
product: U.S. Polo Assn.
product: Jack & Jones
product: Roadster
 */