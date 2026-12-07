import { Before, Given, When, Then } from '@wdio/cucumber-framework';
import { expect } from '@wdio/globals';

import LoginPage from '../pageobjects/login.page.ts';
import ProductsPage from '../pageobjects/products.page.ts';
import ProductDetailPage from '../pageobjects/productDetail.page.ts';

Before({ tags: '@ProductDetail' }, async () => {
    await LoginPage.ensureLoggedOut();
});

Given('the user is already logged in to the Saucedemo website', async () => {
    await LoginPage.waitForScreen();
    await LoginPage.login('standard_user', 'secret_sauce');
    await ProductsPage.waitForScreen();
});

When('the user clicks on one of the product', async () => {
    await ProductsPage.clickProductsItemFirst();
});

Then('the user should be redirected to the product detail page', async () => {
    await ProductDetailPage.waitForScreen();
});

Then('the product details should be displayed', async () => {
    await expect(ProductDetailPage.productDescription).toBeDisplayed();
    await expect(ProductDetailPage.productPrice).toBeDisplayed();
});
