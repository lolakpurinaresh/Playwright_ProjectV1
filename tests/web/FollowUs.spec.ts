import {test} from '../../fixtures/PageFixture';
import {Browser,expect} from '@playwright/test';
import { WelcomefirstPage } from '../../Pages/welcomePage';

test('Follow us Verification', async({WelcomePage})=>{
    
    await WelcomePage.youtubeVerification();


})