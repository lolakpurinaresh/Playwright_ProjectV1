import {Page, Locator} from '@playwright/test';

export class RegisterPage {
    readonly page: Page;
    readonly genderMaleRadioButton: Locator;
    readonly genderFemaleRadioButton: Locator;
    readonly firstNameInput: Locator;
    readonly lastNameInput: Locator;
    readonly emailInput: Locator;
    readonly passwordInput: Locator;
    readonly confirmPasswordInput: Locator;
    readonly registerButton: Locator;

    constructor(page: Page) {
        this.page = page;
        this.firstNameInput = page.locator('#FirstName');
        this.lastNameInput = page.locator('#LastName');
        this.emailInput = page.locator('#Email');
        this.passwordInput = page.locator('#Password');
        this.confirmPasswordInput = page.locator('#ConfirmPassword');
        this.registerButton = page.locator('#register-button');
        this.genderMaleRadioButton = page.getByText('Male', { exact: true });
        this.genderFemaleRadioButton = page.getByText('Female');
    }

    async registrationForm(firstName: string, lastName: string, email: string, password: string) {
        await this.genderMaleRadioButton.click(); // Select Male gender by default 
        await this.firstNameInput.fill(firstName);
        await this.lastNameInput.fill(lastName);
        await this.emailInput.fill(email);
        await this.passwordInput.fill(password);
        await this.confirmPasswordInput.fill(password);
        await this.registerButton.click();
    }

}   