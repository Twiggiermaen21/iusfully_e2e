import { test, expect, type Page } from '@playwright/test';
import { LoginPage } from '../pages/login.page';
import { loginData } from '../test-data/login.data';

/** Fills the profile name fields and saves changes. */
async function updateProfile(page: Page, firstName: string, lastName: string): Promise<void> {
    await page.getByRole('textbox', { name: 'Imię' }).fill(firstName);
    await page.getByRole('textbox', { name: 'Nazwisko' }).fill(lastName);
    await page.getByRole('button', { name: 'Zapisz zmiany' }).click();
}

/** Logs in as the given user and navigates to the settings page. */
async function loginAndOpenSettings(page: Page, email: string, password: string): Promise<void> {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login({ email, password });
    await expect(page.locator('h1')).toContainText('Pulpit');
    await page.goto('/ustawienia');
}

/** Fills the password change form in settings and confirms logout. */
async function changePassword(
    page: Page,
    currentPassword: string,
    newPassword: string,
): Promise<void> {
    const passwordSection = page.getByRole('region', { name: 'Hasło' });
    await passwordSection.getByLabel('Aktualne hasło').fill(currentPassword);
    await page.getByRole('textbox', { name: 'Nowe hasło', exact: true }).fill(newPassword);
    await page.getByRole('textbox', { name: 'Powtórz nowe hasło' }).fill(newPassword);
    await page.getByRole('button', { name: 'Zmień hasło' }).click();
    await page.getByRole('button', { name: 'Zmień i wyloguj' }).click();
    await page.waitForURL('**/login');
}

test.describe('Settings', () => {
    test.describe.serial('Profile', () => {
        test.beforeEach(async ({ page }) => {
            // Arrange — open settings page before each profile test
            await page.goto('/ustawienia');
        });

        test('updates profile name and displays updated name in sidebar', async ({ page }) => {
            // Arrange
            const firstName = 'Kacper123';
            const lastName = 'Pudelko123';

            // Act
            await updateProfile(page, firstName, lastName);

            // Assert
            await expect(page.locator('#profile-submit-reason')).toContainText(
                'Zmień imię lub nazwisko, aby zapisać.',
            );
            await page.getByRole('button', { name: 'Pulpit' }).click();
            await expect(page.locator('#app-sidebar')).toContainText(`${firstName} ${lastName}`);
        });

        test('updates profile name back to original values', async ({ page }) => {
            // Arrange
            const firstName = 'Kacper';
            const lastName = 'Pudelko';

            // Act
            await updateProfile(page, firstName, lastName);

            // Assert
            await expect(page.locator('#profile-submit-reason')).toContainText(
                'Zmień imię lub nazwisko, aby zapisać.',
            );
        });
    });

    test.describe.serial('Password reset', () => {
        test.use({ storageState: { cookies: [], origins: [] } });

        test('changes password, logs out, and logs in with new password', async ({ page }) => {
            // Arrange
            const { email, currentPassword, newPassword } = loginData.passwordReset;
            await loginAndOpenSettings(page, email, currentPassword);

            // Act
            await changePassword(page, currentPassword, newPassword);
            await new LoginPage(page).login({ email, password: newPassword });

            // Assert
            await expect(page.locator('h1')).toContainText('Pulpit');
        });

        test('restores original password and logs in using Enter key', async ({ page }) => {
            // Arrange
            const { email, currentPassword, newPassword } = loginData.passwordReset;
            await loginAndOpenSettings(page, email, newPassword);

            // Act
            await changePassword(page, newPassword, currentPassword);
            await new LoginPage(page).login({
                email,
                password: currentPassword,
                submitWithEnter: true,
            });

            // Assert
            await expect(page.locator('h1')).toContainText('Pulpit');
        });
    });
});
