import {test} from '../../fixtures/PageFixture';
import {DataGenerator} from '../../utils/dataGenerator.ts';
import {expect} from '@playwright/test';    

test('Verify user can register successsfully',{tag:'@regression'}, async({WelcomePage,RegistrationPage,Successpage})=>{
    await WelcomePage.clickRegisterLink();
    await RegistrationPage.registrationForm(DataGenerator.getFirstname(),DataGenerator.getLastname(),DataGenerator.getEmail(),DataGenerator.getPassword());
   // await RegistrationPage.registrationForm('Naresh','kumar','naresh24test@email.com','Test@1234');
   await Successpage.successverification();
   const message =await Successpage.getSuccessMessageText();
   expect(message).toContain('Your registration completed');
} )


