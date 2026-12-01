import { test as setup, expect } from '@playwright/test';
import { submitLoginForm } from '../helpers/auth';
import { loginData } from '../test-data/login.data';

const authFile = 'playwright/.auth/user.json';

setup('authenticate', async ({ page }) => {
    const { email, password } = loginData.validGmailUser;

    await page.goto('/login');
    await submitLoginForm(page, { email, password });
    await expect(page.locator('h1')).toContainText('Pulpit');

    await page.context().storageState({ path: authFile });
});