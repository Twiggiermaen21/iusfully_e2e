import { type Locator, type Page } from '@playwright/test';

/** Page Object Model for the `/ustawienia` screen. */
export class SettingsPage {
    readonly page: Page;

    // Profile fields & buttons
    readonly firstNameInput: Locator;
    readonly lastNameInput: Locator;
    readonly saveProfileButton: Locator;
    readonly profileSubmitReason: Locator;

    // Password fields & buttons
    readonly passwordSection: Locator;
    readonly currentPasswordInput: Locator;
    readonly newPasswordInput: Locator;
    readonly confirmPasswordInput: Locator;
    readonly changePasswordButton: Locator;
    readonly confirmLogoutButton: Locator;

    // Navigation & sidebar
    readonly dashboardButton: Locator;
    readonly sidebar: Locator;

    constructor(page: Page) {
        this.page = page;

        this.firstNameInput = page.getByRole('textbox', { name: 'Imię' });
        this.lastNameInput = page.getByRole('textbox', { name: 'Nazwisko' });
        this.saveProfileButton = page.getByRole('button', { name: 'Zapisz zmiany' });
        this.profileSubmitReason = page.locator('#profile-submit-reason');

        this.passwordSection = page.getByRole('region', { name: 'Hasło' });
        this.currentPasswordInput = this.passwordSection.getByLabel('Aktualne hasło');
        this.newPasswordInput = page.getByRole('textbox', { name: 'Nowe hasło', exact: true });
        this.confirmPasswordInput = page.getByRole('textbox', { name: 'Powtórz nowe hasło' });
        this.changePasswordButton = page.getByRole('button', { name: 'Zmień hasło' });
        this.confirmLogoutButton = page.getByRole('button', { name: 'Zmień i wyloguj' });

        this.dashboardButton = page.getByRole('button', { name: 'Pulpit' });
        this.sidebar = page.locator('#app-sidebar');
    }

    /** Navigates to the settings page. */
    async goto(): Promise<void> {
        await this.page.goto('/ustawienia');
    }

    /** Fills the profile name fields and saves changes. */
    async updateProfile(firstName: string, lastName: string): Promise<void> {
        await this.firstNameInput.fill(firstName);
        await this.lastNameInput.fill(lastName);
        await this.saveProfileButton.click();
    }

    /** Fills the password change form in settings and confirms logout. */
    async changePassword(currentPassword: string, newPassword: string): Promise<void> {
        await this.currentPasswordInput.fill(currentPassword);
        await this.newPasswordInput.fill(newPassword);
        await this.confirmPasswordInput.fill(newPassword);
        await this.changePasswordButton.click();
        await this.confirmLogoutButton.click();
        await this.page.waitForURL('**/login');
    }
}
