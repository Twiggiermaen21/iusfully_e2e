import { test, expect } from '../helpers/fixture';
import { loginAndOpen } from '../helpers/auth.helper';
import { LoginPage } from '../pages/login.page';
import { SettingsPage } from '../pages/settings.page';
import { loginData } from '../test-data/login.data';

test.describe('Settings', () => {
    test.describe.serial('Profile', () => {
        let settingsPage: SettingsPage;

        test.beforeEach(async ({ page }) => {
            // Arrange — open settings page before each profile test
            settingsPage = new SettingsPage(page);
            await settingsPage.goto();
        });

        test('updates profile name and displays updated name in sidebar', async () => {
            // Arrange
            const firstName = 'Kacper123';
            const lastName = 'Pudelko123';

            // Act
            await settingsPage.updateProfile(firstName, lastName);

            // Assert
            await expect(settingsPage.profileSubmitReason).toContainText(
                'Zmień imię lub nazwisko, aby zapisać.',
            );
            await settingsPage.dashboardButton.click();
            await expect(settingsPage.sidebar).toContainText(`${firstName} ${lastName}`);
        });

        test('updates profile name back to original values', async () => {
            // Arrange
            const firstName = 'Kacper';
            const lastName = 'Pudelko';

            // Act
            await settingsPage.updateProfile(firstName, lastName);

            // Assert
            await expect(settingsPage.profileSubmitReason).toContainText(
                'Zmień imię lub nazwisko, aby zapisać.',
            );
        });
    });

    test.describe.serial('Password reset', () => {
        test.use({ storageState: { cookies: [], origins: [] } });

        test('changes password, logs out, and logs in with new password', async ({ page }) => {
            // Arrange
            const { email, currentPassword, newPassword } = loginData.passwordReset;
            const settingsPage = new SettingsPage(page);
            await loginAndOpen(page, email, currentPassword, '/ustawienia');

            // Act
            await settingsPage.changePassword(currentPassword, newPassword);
            await new LoginPage(page).login({ email, password: newPassword });

            // Assert
            await expect(page.locator('h1')).toContainText('Pulpit');
        });

        test('restores original password and logs in using Enter key', async ({ page }) => {
            // Arrange
            const { email, currentPassword, newPassword } = loginData.passwordReset;
            const settingsPage = new SettingsPage(page);
            await loginAndOpen(page, email, newPassword, '/ustawienia');

            // Act
            await settingsPage.changePassword(newPassword, currentPassword);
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
