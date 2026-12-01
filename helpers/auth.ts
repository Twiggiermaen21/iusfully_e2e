import { type Page } from '@playwright/test';

export interface LoginCredentials {
    email?: string;
    password?: string;
    submitWithEnter?: boolean;
}

/** Fills provided login fields and submits the login form. */
export async function submitLoginForm(
    page: Page,
    credentials: LoginCredentials = {},
): Promise<void> {
    if (credentials.email !== undefined) {
        await page.getByRole('textbox', { name: 'E-mail', exact: true }).fill(credentials.email);
    }
    if (credentials.password !== undefined) {
        const passwordInput = page.getByRole('textbox', { name: 'Hasło', exact: true });
        await passwordInput.fill(credentials.password);
        if (credentials.submitWithEnter) {
            await passwordInput.press('Enter');
            return;
        }
    }
    await page.getByRole('button', { name: 'Zaloguj się' }).click();
}
