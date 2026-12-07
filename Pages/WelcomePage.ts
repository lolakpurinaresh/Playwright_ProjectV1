import {Page,Locator} from '@playwright/test';

export class WelcomefirstPage {
    readonly page: Page;
    readonly registerLink: Locator;
    readonly LoginpageLink: Locator;
    readonly books: Locator;
    readonly computer: Locator;
    readonly electronics: Locator;
    readonly appralandshoes:Locator;
    readonly digitaldownloads: Locator;
    readonly jewellery;
    readonly giftcards;
    readonly webshopLogo;

    constructor(page:Page){
        this.page=page;
        this.registerLink=page.getByRole('link',{name:'Register'});
        this.LoginpageLink = page.getByRole('link',{name:'Log in'});
        this.books=page.getByRole('link',{name:'Books'}).first();
        this.computer=page.getByRole('link',{name:'Computers'}).first();
        this.electronics=page.getByRole('link',{name:'Electronics'}).first();
        this.appralandshoes= page.getByRole('link',{name:'Apparel & Shoes'}).first();
        this.digitaldownloads= page.getByRole('link',{name:'Digital downloads'}).first();
        this.jewellery= page.getByRole('link',{name:'Jewelry'}).first();
        this.giftcards= page.getByRole('link',{name:'Gift Cards'}).first();
        this.webshopLogo= page.getByAltText('Tricentis Demo Web Shop').first();
    }

    async clickRegisterLink(){
        await this.registerLink.click();
    }

    async clickLoginLink(){
        await this.LoginpageLink.click();
    }

    async clickWebshopLogo(){
        await this.webshopLogo.hover();
        await this.webshopLogo.click();
    }

    async booksVerification(){
        await this.books.hover();
        await this.books.click(); 
    }

    async computerVerification(){
        await this.computer.hover();
        await this.computer.click(); 
    }

    async electronicsVerification(){
        await this.electronics.hover();
        await this.electronics.click(); 
    }

    async appralandshoesVerification(){
        await this.appralandshoes.hover();
        await this.appralandshoes.click(); 
    }

    async digitaldownloadsVerification(){
        await this.digitaldownloads.hover();
        await this.digitaldownloads.click(); 
    }

    async jewelleryVerification(){
        await this.jewellery.hover();
        await this.jewellery.click(); 
    }

    async giftcardsVerification(){
        await this.giftcards.hover();
        await this.giftcards.click(); 
    }

}
