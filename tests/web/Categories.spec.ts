import{test} from '../../fixtures/PageFixture';
import { expect } from '@playwright/test';

test.describe('Verify user can able to navigate to all the categories',{tag:['@smoke','@Regression']},()=>{

    test('verify user can able to navigate to books category',async({page,WelcomePage})=>{
        await WelcomePage.booksVerification();
        await expect(page).toHaveTitle('Demo Web Shop. Books');
        await WelcomePage.clickWebshopLogo();
    })

    test('verify user can able to navigate to computers category',async({page,WelcomePage})=>{
        await WelcomePage.computerVerification();
        await expect(page).toHaveTitle('Demo Web Shop. Computers');
        await WelcomePage.clickWebshopLogo();
    })

    test('verify user can able to navigate to electronics category',async({page,WelcomePage})=>{
        await WelcomePage.electronicsVerification();
        await expect(page).toHaveTitle('Demo Web Shop. Electronics');
        await WelcomePage.clickWebshopLogo();
    })

    test('verify user can able to navigate to Apparal&Shoes category',async({page,WelcomePage})=>{
        await WelcomePage.appralandshoesVerification();
        await expect(page).toHaveTitle('Demo Web Shop. Apparel & Shoes');
        await WelcomePage.clickWebshopLogo();
    })

    test('verify user can able to navigate to Digital downloads category',async({page,WelcomePage})=>{
        await WelcomePage.digitaldownloadsVerification();
        await expect(page).toHaveTitle('Demo Web Shop. Digital downloads');
        await WelcomePage.clickWebshopLogo();
    })

    test('verify user can able to navigate to Jewelry category',async({page,WelcomePage})=>{
        await WelcomePage.jewelleryVerification();
        await expect(page).toHaveTitle('Demo Web Shop. Jewelry');
        await WelcomePage.clickWebshopLogo();
    })

    test('verify user can able to navigate to gift cards category',async({page,WelcomePage})=>{
        await WelcomePage.giftcardsVerification();
        await expect(page).toHaveTitle('Demo Web Shop. Gift Cards');
        await WelcomePage.clickWebshopLogo();
    })

})