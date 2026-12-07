import { $ } from '@wdio/globals';
import Page from './page.ts';

/**
 * Page object for the Sauce Labs Mobile App products screen.
 */
class ProductsPage extends Page {
    public get productsScreen() {
        return $('~test-PRODUCTS');
    }

    public get productsTitle() {
        return $('//android.widget.TextView[@text="PRODUCTS"]');
    }

    public get productsItem() {
        return $$('//android.view.ViewGroup[@content-desc="test-Item"]');
    }
    public get cartButton() {
        return $('//android.view.ViewGroup[@content-desc="test-Cart"]/android.view.ViewGroup/android.widget.ImageView');
    }

    public get productsItemFirst() {
        return this.productsItem[0];
    }

    public async waitForScreen(): Promise<void> {
        await this.waitForIsDisplayed(this.productsScreen);
    }

    public async clickProductsItemFirst(): Promise<void> {
        await this.waitForIsDisplayed(this.productsItemFirst);
        await this.productsItemFirst.click();
    }

    public async clickCartButton(): Promise<void> {
        await this.cartButton.click();
    }


}

export default new ProductsPage();
