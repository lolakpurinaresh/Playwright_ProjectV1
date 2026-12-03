import {Page,Locator} from '@playwright/test';

export class SuccessPage{
    readonly page:Page;
    readonly successmessage: Locator;
    readonly errormessage: Locator;
    constructor(page: Page) {
        this.page = page;
        this.successmessage = page.getByText('Your registration completed');
        this.errormessage = page.getByText('Login was unsuccessful. Please correct the errors and try again.');
    }

    async successverification(){
        await this.successmessage.isVisible();
    }

    async getSuccessMessageText(): Promise<string> {
        return await this.successmessage.textContent() || '';
    }

    async loginErrorVerification(){
        await this.errormessage.isVisible();
        return await this.errormessage.textContent() || '';
    }
}
