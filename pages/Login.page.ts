import type { Page } from 'playwright';

export class LoginPage {
    readonly page: Page;

    constructor(page: Page) {
        this.page = page;
    }

    async login(email: string, password: string): Promise<void> {
        await this.page.fill('input[name="username"]', email);
        await this.page.fill('input[name="password"]', password);

        //await this.page.locator("//button[text()='Submit']").click({ trial: true });
        await this.page.locator("//button[text()='Submit']").click();
        //await this.page.waitForLoadState('networkidle');

    }

    async isLoginSuccessful(): Promise<boolean> {
        try {
            await this.page.waitForSelector('text=Logged In Successfully', { timeout: 5000 }); 
            return true;
        } catch {
            return false;
        }
    }

    async isErrorMessageVisible(): Promise<boolean> {
        try {
            await this.page.waitForSelector('text=Invalid credentials', { timeout: 5000 });
            return true;
        } catch {
            return false;
        }
    }
    
    async navigateToLoginPage(url: string): Promise<void> {
        await this.page.goto(url);
    }
    
    async logout(): Promise<void> {
        await this.page.click('button#logout');
        await this.page.waitForSelector('button[type="submit"]', { timeout: 5000 });
    }
    
    async isLoggedOut(): Promise<boolean> {
        try {
            await this.page.waitForSelector('button[type="submit"]', { timeout: 5000 });
            return true;
        } catch {
            return false;
        }   
    }
}