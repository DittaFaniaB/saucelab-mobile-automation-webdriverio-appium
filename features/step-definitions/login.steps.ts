import { Before, Given, When, Then } from '@wdio/cucumber-framework';
import { expect } from '@wdio/globals';

import LoginPage from '../pageobjects/login.page.ts';
import ProductsPage from '../pageobjects/products.page.ts';

Before({ tags: '@login' }, async () => {
    await LoginPage.ensureLoggedOut();
});

Given('I am on the Sauce Labs login screen', async () => {
    await LoginPage.waitForScreen();
});

When(
    'I login with username {string} and password {string}',
    async (username: string, password: string) => {
        await LoginPage.login(username, password);
    }
);

When(
    'I login with empty username',
    async () => {
        await LoginPage.login('', '');
    }
);

When(
    'I login with empty password',
    async () => {
        await LoginPage.login('standard_user', '');
    }
);

Then('I should see the Products screen', async () => {
    await ProductsPage.waitForScreen();
    await expect(ProductsPage.productsScreen).toBeDisplayed();
    await expect(ProductsPage.productsTitle).toBeDisplayed();
});

Then('I should see the error message {string}', async (message: string) => {
    await LoginPage.waitForIsDisplayed(LoginPage.errorLoginMessage);
    await expect(LoginPage.errorLoginMessage).toHaveText(message);
});
