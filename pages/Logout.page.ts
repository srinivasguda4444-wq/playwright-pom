import type { Page } from 'playwright';
import { isVisible } from '../utils/common-actions';

export class LogoutPage {
    readonly page: Page;

    constructor(page: Page) {
        this.page = page;
    }

    async userIsLoggedOut(): Promise<boolean> {
        return isVisible(this.page, "//*[@id='login']/h2[text()='Test login']");
    }

    async logout(): Promise<void> {
        await this.page.click('button.btn-danger');
        await this.page.waitForSelector('a[routerlink="/login"]', { timeout: 5000 });
    }
    async navigateToHomePage(): Promise<void> {
        await this.page.goto('http://angular.realworld.io/');
    }   
    async navigateToLoginPage(): Promise<void> {
        await this.page.click('a[routerlink="/login"]');
    }
    async userIsLoggedIn(): Promise<boolean> {
        return isVisible(this.page, 'a[routerlink="/editor"]');
    }
}