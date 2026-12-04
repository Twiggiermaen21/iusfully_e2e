import { expect, type Page } from '@playwright/test';
import { LoginPage } from '../pages/login.page';

/** Logs in with the given credentials and optionally navigates to a target route. */
export async function loginAndOpen(
    page: Page,
    email: string,
    password: string,
    targetPath?: string,
): Promise<void> {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login({ email, password });
    await expect(page.locator('h1')).toContainText('Pulpit');

    if (targetPath) {
        await page.goto(targetPath);
    }
}
