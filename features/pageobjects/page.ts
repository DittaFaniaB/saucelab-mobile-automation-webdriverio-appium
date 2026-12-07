import { ChainablePromiseElement } from 'webdriverio';

/**
 * Base page object containing shared mobile helper methods.
 */
export default class Page {
    /**
     * Wait until an element is displayed on the mobile screen.
     */
    public async waitForIsDisplayed(
        element: ChainablePromiseElement,
        timeout = 20000
    ): Promise<void> {
        await element.waitForDisplayed({ timeout });
    }
}
