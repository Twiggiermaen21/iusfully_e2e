import { test as setup, expect } from '@playwright/test';
import { LoginPage } from '../pages/login.page';
import { loginData } from '../test-data/login.data';

const authFile = 'playwright/.auth/user.json';

setup('authenticate', async ({ page }) => {
    const { email, password } = loginData.validGmailUser;
    const loginPage = new LoginPage(page);

    await loginPage.goto();
    await loginPage.login({ email, password });
    await expect(page.locator('h1')).toContainText('Pulpit');

    await page.context().storageState({ path: authFile });
});
