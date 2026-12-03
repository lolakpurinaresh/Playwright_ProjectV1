import {Page, Locator} from '@playwright/test';

export class LoginPage{
    readonly page: Page;
    readonly emailInput: Locator;
    readonly passwordInput : Locator;
    readonly loginButton : Locator;

    constructor(page: Page){
        this.page = page;
        this.emailInput= page.locator('#Email');
        this.passwordInput = page.locator('#Password');
        this.loginButton = page.locator("//input[@value = 'Log in']");
    }

    async loginVerification(email:string, password:string){
        await this.emailInput.fill(email);
        await this.passwordInput.fill(password);
        await this.loginButton.click();
    }
}