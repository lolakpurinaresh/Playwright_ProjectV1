import {test} from '../../fixtures/PageFixture';
import {expect} from '@playwright/test';

test.describe('Login Tests', () => {

    test('Verify user can login with valid credentials',{tag:'@regression'}, async ({page,WelcomePage,Loginpage})=>{
        const email = process.env.APP_EMAIL;
        const password = process.env.APP_PASSWORD;
        if (!email || !password) {
            throw new Error('APP_EMAIL and APP_PASSWORD must be set in .env');
        }
        await WelcomePage.clickLoginLink();
        await Loginpage.loginVerification(email, password);
        await expect(page).toHaveURL('https://demowebshop.tricentis.com/');


    })

    test('Verify user cannot login with invalid credentials',{tag:'@regression'}, async ({page,WelcomePage,Loginpage,Successpage})=>{
        const email = process.env.APP_EMAIL;
        if (!email) {
            throw new Error('APP_EMAIL must be set in .env');
        }
        await WelcomePage.clickLoginLink();
        await Loginpage.loginVerification(email, 'Password@123');
        await expect(Successpage.errormessage).toHaveText('Login was unsuccessful. Please correct the errors and try again.');

    })

})