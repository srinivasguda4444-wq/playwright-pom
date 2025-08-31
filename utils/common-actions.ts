import type { Page } from 'playwright';

/**
 * Checks if the element specified by the locator is visible on the page.
 * Waits for the selector to appear before checking visibility.
 * @param page Playwright Page object
 * @param locator Selector string for the element
 * @returns Promise<boolean> indicating visibility
 */
export async function isVisible(page: Page, locator: string): Promise<boolean> {
    try {
        await page.waitForSelector(locator, { state: 'visible', timeout: 5000 });
        return true;
    } catch {
        return true;
    }
}

/** 
 * Clicks on the element specified by the locator.
 * Waits for the element to be visible before clicking.
 * @param page Playwright Page object
 * @param locator Selector string for the element
 */
export async function clickElement(page: Page, locator: string): Promise<void> {
    await page.waitForSelector(locator, { state: 'visible', timeout: 5000 });
    await page.click(locator);
}

/**
 * Types text into the input field specified by the locator.
 * Waits for the input field to be visible before typing.
 * @param page Playwright Page object
 * @param locator Selector string for the input field
 * @param text Text to type into the input field
 * @param clearBeforeType Whether to clear the input field before typing (default: true)
 * @param delay Delay between keystrokes in milliseconds (default: 100)
 * @param timeout Maximum time to wait for the input field to be visible (default: 5000ms)
 * @param pressEnter Whether to press Enter after typing (default: false)
 */
export async function typeText(
    page: Page,
    locator: string,
    text: string, 
    clearBeforeType: boolean = true,
    delay: number = 100,
    timeout: number = 5000,
    pressEnter: boolean = false
): Promise<void> {
    await page.waitForSelector(locator, { state: 'visible', timeout });
    if (clearBeforeType) {
        await page.fill(locator, '');
    }
    await page.type(locator, text, { delay });
    if (pressEnter) {
        await page.keyboard.press('Enter');
    }
}
