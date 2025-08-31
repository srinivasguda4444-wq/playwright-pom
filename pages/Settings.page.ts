import type { Page } from 'playwright';

export class SettingsPage {
    readonly page: Page;

    constructor(page: Page) {
        this.page = page;
    }

    async logout(): Promise<void> {
        await this.page.click("//a[text()='Log out']");
    }
    
    async isLoggedOut(): Promise<boolean> {
        try {
            await this.page.waitForSelector('a[routerlink="/login"]', { timeout: 5000 });
            return true;
        } catch {
            return false;
        }
    }
    
    async navigateToSettings(): Promise<void> {
        await this.page.click('a[routerlink="/settings"]');
        await this.page.waitForSelector('button.btn-danger', { timeout: 5000 });
    }

    async updateProfile(imageUrl: string, username: string, bio: string, email: string, password: string): Promise<void> {
        await this.page.fill('input[formcontrolname="image"]', imageUrl);
        await this.page.fill('input[formcontrolname="username"]', username);
        await this.page.fill('textarea[formcontrolname="bio"]', bio);
        await this.page.fill('input[formcontrolname="email"]', email);
        await this.page.fill('input[formcontrolname="password"]', password);
        await this.page.click('button[type="submit"]');
    }
}