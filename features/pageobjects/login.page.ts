import { $ } from '@wdio/globals';
import Page from './page.ts';

/**
 * Page object for the Sauce Labs Mobile App login screen.
 */
class LoginPage extends Page {
    public get inputUsername() {
        return $('~test-Username');
    }

    public get inputPassword() {
        return $('~test-Password');
    }

    public get btnLogin() {
        return $('~test-LOGIN');
    }

    public get errorLoginMessage() {
        return $('//android.view.ViewGroup[@content-desc="test-Error message"]/android.widget.TextView');
    }

    public get btnMenu() {
        return $('~test-Menu');
    }

    public get btnLogout() {
        return $('~test-LOGOUT');
    }

    public async waitForScreen(): Promise<void> {
        await this.waitForIsDisplayed(this.inputUsername);
    }

    /**
     * Ensure the app is on the Login screen without terminating the app process
     * or breaking the Appium UiAutomator2 session on real devices.
     */
    public async ensureLoggedOut(): Promise<void> {
        if (await this.inputUsername.isDisplayed()) {
            return;
        }

        if (await this.btnMenu.isDisplayed()) {
            await this.btnMenu.click();
            await this.waitForIsDisplayed(this.btnLogout);
            await this.btnLogout.click();
        }

        await this.waitForScreen();
    }

    public async login(username: string, password: string): Promise<void> {
        await this.waitForIsDisplayed(this.inputUsername);
        await this.inputUsername.setValue(username);
        await this.inputPassword.setValue(password);
        await this.btnLogin.click();
    }
}

export default new LoginPage();
