import {test as baseTest} from '@playwright/test';
import { RegisterPage } from '../Pages/RegistrationPage';
import { WelcomefirstPage } from '../Pages/welcomePage';
import dotenv from 'dotenv';
import { SuccessPage } from '../Pages/SuccessPage';
import {LoginPage} from '../Pages/LoginPage';


dotenv.config();
const APP_URL = process.env.WEB_APP_URL||'https://demowebshop.tricentis.com/';
type mypomFixtures ={
    RegistrationPage: RegisterPage;
    WelcomePage: WelcomefirstPage;
    Loginpage: LoginPage;
    Successpage: SuccessPage;
}

export const test = baseTest.extend<mypomFixtures>({

    WelcomePage: async ({page}, use)=>{
        let lastError: unknown;
        for (let attempt = 1; attempt <= 2; attempt++) {
            try {
                await page.goto(APP_URL, {waitUntil: 'domcontentloaded'});
                break;
            } catch (error) {
                lastError = error;
                if (attempt === 2) {
                    throw error;
                }
                await page.waitForTimeout(1000);
            }
        }
        const WelcomePage = new WelcomefirstPage(page);
        await use(WelcomePage);
    },
  
    RegistrationPage: async ({page}, use)=>{
        const RegistrationPage = new RegisterPage(page);
        await use(RegistrationPage);
    }
    ,
    Successpage: async({page},use)=>{
        const Successpage= new SuccessPage(page);
        await use(Successpage);
    }
    ,
    Loginpage: async({page},use)=>{
        const Loginpage= new LoginPage(page);
        await use(Loginpage);
    }

}); 
