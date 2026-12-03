import {Page,Locator} from '@playwright/test';

export class WelcomefirstPage {
    readonly page: Page;
    readonly registerLink: Locator;
    readonly LoginpageLink: Locator;

    constructor(page:Page){
        this.page=page;
        this.registerLink=page.getByRole('link',{name:'Register'});
        this.LoginpageLink = page.getByRole('link',{name:'Log in'});
    }

    async clickRegisterLink(){
        await this.registerLink.click();
    }

    async clickLoginLink(){
        await this.LoginpageLink.click();
    }
}
