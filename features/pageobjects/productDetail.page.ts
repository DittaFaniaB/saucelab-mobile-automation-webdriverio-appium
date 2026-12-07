import { $ } from '@wdio/globals';
import Page from './page.ts';

/**
 * Page object for the Sauce Labs Mobile App product detail screen.
 */
class ProductDetailPage extends Page {
    public get productDetailScreen() {
        return $('//android.widget.ScrollView[@content-desc="test-Inventory item page"]');
        // return $('~test-Inventory item page');
    }

    public get productDescription() {
        return $('~test-Description');
    }

    public get productPrice() {
        return $('~test-Price');
    }

    public async waitForScreen(): Promise<void> {
        await this.waitForIsDisplayed(this.productDetailScreen);
    }
}

export default new ProductDetailPage();
