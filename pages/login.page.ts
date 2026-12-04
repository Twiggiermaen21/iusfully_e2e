import { type Locator, type Page } from '@playwright/test';

export interface LoginCredentials {
    email?: string;
    password?: string;
    submitWithEnter?: boolean;
}

/** Page Object Model for the `/login` screen. */
export class LoginPage {
    readonly page: Page;

    // Fields
    readonly emailInput: Locator;
    readonly passwordInput: Locator;

    // Buttons
    readonly submitButton: Locator;

    // Headings & validation messages
    readonly heading: Locator;
    readonly emailError: Locator;
    readonly passwordError: Locator;

    constructor(page: Page) {
        this.page = page;
        this.emailInput = page.getByRole('textbox', { name: 'E-mail', exact: true });
        this.passwordInput = page.getByRole('textbox', { name: 'Hasło', exact: true });
        this.submitButton = page.getByRole('button', { name: 'Zaloguj się' });
        this.heading = page.locator('h1');
        this.emailError = page.locator('#email-error');
        this.passwordError = page.locator('#password-error');
    }

    /** Navigates to the login page. */
    async goto(): Promise<void> {
        await this.page.goto('/login');
    }

    /** Fills provided login fields and submits the login form. */
    async login(credentials: LoginCredentials = {}): Promise<void> {
        if (credentials.email !== undefined) {
            await this.emailInput.fill(credentials.email);
        }
        if (credentials.password !== undefined) {
            await this.passwordInput.fill(credentials.password);
            if (credentials.submitWithEnter) {
                await this.passwordInput.press('Enter');
                return;
            }
        }
        await this.submitButton.click();
    }
}
