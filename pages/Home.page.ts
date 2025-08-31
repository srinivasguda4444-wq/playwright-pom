import type { Page } from 'playwright';
import { isVisible } from '../utils/common-actions';

export class HomePage {
    readonly page: Page;

    constructor(page: Page) {
        this.page = page;
    }

    async open(): Promise<void> {
        await this.page.goto('https://practicetestautomation.com/practice-test-login/');
    }

    async goToLoginPage(): Promise<void> {
        await this.page.click('a[routerlink="/login"]');
    }

    async userIsLoggedIn(): Promise<boolean> {
   
        return isVisible(
  this.page,
  "//*[@id='aloop-container']//p[1]/strong[text()='Congratulations student. You successfully logged in!']"
);

    }

    async goToSettings(): Promise<void> {
        await this.page.click('a[routerlink="/settings"]');
        await this.page.waitForSelector('button.btn-danger', { timeout: 5000 });
    }

    async logout(): Promise<void> {
        await this.page.click('button.btn-danger');
        await this.page.waitForSelector('a[routerlink="/login"]', { timeout: 5000 });
    }
    
    async isLoggedOut(): Promise<boolean> {
        return isVisible(this.page, 'a[routerlink="/login"]');
    }
}

