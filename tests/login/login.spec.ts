import { test, expect } from '../../helpers/fixture';
import { LoginPage } from '../../pages/login.page';
import { loginData } from '../../test-data/login.data';

test.describe('Login', {
    tag: '@login',
    annotation: {
        type: 'feature',
        description: 'User authentication and form validation on /login',
    },
}, () => {
    test.use({ storageState: { cookies: [], origins: [] } });
    test.describe.configure({ retries: 3 });

    let loginPage: LoginPage;

    test.beforeEach(async ({ page }) => {
        loginPage = new LoginPage(page);
        await loginPage.goto();
    });

    test('logs in successfully with valid Gmail credentials', {
        tag: ['@smoke'],
        annotation: {
            type: 'scenario',
            description: 'Authenticates an existing Gmail user and verifies redirect to Pulpit',
        },
    }, async ({ page }) => {
        // Arrange
        const { email, password } = loginData.validGmailUser;

        // Act
        await loginPage.login({ email, password });
        await page.waitForLoadState('domcontentloaded');

        // Assert
        await expect(page.locator('h1')).toContainText('Pulpit');
        await expect(page.getByRole('paragraph')).toContainText('Witaj, Kacper. Oto przegląd Twojej pracy.');
    });

    test('logs in successfully with valid spoko.pl credentials', {
        tag: ['@smoke'],
        annotation: {
            type: 'scenario',
            description: 'Authenticates an existing spoko.pl user and verifies redirect to Pulpit',
        },
    }, async ({ page }) => {
        // Arrange
        const { email, password } = loginData.validSpokoUser;

        // Act
        await loginPage.login({ email, password });
        await page.waitForLoadState('domcontentloaded');

        // Assert
        await expect(page.locator('h1')).toContainText('Pulpit');
        await expect(page.getByRole('paragraph')).toContainText('Witaj, Kacper. Oto przegląd Twojej pracy.');
    });

    test('displays required field validation errors when email and password are empty', {
        tag: ['@regression', '@validation'],
        annotation: {
            type: 'scenario',
            description: 'Submits empty login form and verifies required field messages',
        },
    }, async () => {
        // Arrange

        // Act
        await loginPage.login();

        // Assert
        await expect(loginPage.emailError).toContainText('Podaj adres e-mail.');
        await expect(loginPage.passwordError).toContainText('Podaj hasło.');
    });

    test('displays email format validation error for non-email input', {
        tag: ['@regression', '@validation'],
        annotation: {
            type: 'scenario',
            description: 'Verifies email format validation message for invalidEmailFormat data',
        },
    }, async () => {
        // Arrange
        const { email } = loginData.invalidEmailFormat;

        // Act
        await loginPage.login({ email });

        // Assert
        await expect(loginPage.emailError).toContainText('Podaj prawidłowy adres e-mail.');
    });

    test('displays email format validation error for malformed email input (variant 2)', {
        tag: ['@regression', '@validation'],
        annotation: {
            type: 'scenario',
            description: 'Verifies email format validation message for invalidEmailFormatVariant data',
        },
    }, async () => {
        // Arrange
        const { email } = loginData.invalidEmailFormatVariant;

        // Act
        await loginPage.login({ email });

        // Assert
        await expect(loginPage.emailError).toContainText('Podaj prawidłowy adres e-mail.');
    });

    test('displays email format validation error for malformed email input (variant 3)', {
        tag: ['@regression', '@validation'],
        annotation: [
            {
                type: 'scenario',
                description: 'Verifies email format validation message for invalidEmailFormatVariant data',
            },
            {
                type: 'note',
                description: 'Duplicate input of variant 2 using invalidEmailFormatVariant',
            },
        ],
    }, async () => {
        // Arrange
        const { email } = loginData.invalidEmailFormatVariant;

        // Act
        await loginPage.login({ email });

        // Assert
        await expect(loginPage.emailError).toContainText('Podaj prawidłowy adres e-mail.');
    });

    test.describe('Invalid credentials', {
        tag: '@negative',
        annotation: {
            type: 'category',
            description: 'Server-side 401 authentication error handling',
        },
    }, () => {
        test.use({ allowUnauthorizedConsoleError: true });

        test('displays authentication error for unregistered email and invalid password', {
            tag: ['@regression'],
            annotation: {
                type: 'scenario',
                description: 'Submits unregistered email and expects invalid credentials message',
            },
        }, async ({ page }) => {
            // Arrange
            const { email, password } = loginData.unregisteredUser;

            // Act
            await loginPage.login({ email, password });

            // Assert
            await expect(page.getByText('Podany e-mail lub hasło są')).toBeVisible();
        });

        test('displays password error for registered email with wrong password', {
            tag: ['@regression'],
            annotation: {
                type: 'scenario',
                description: 'Submits valid email with wrong password and expects password field error',
            },
        }, async () => {
            // Arrange
            const { email, password } = loginData.wrongPasswordUser;

            // Act
            await loginPage.login({ email, password });

            // Assert
            await expect(loginPage.passwordError).toContainText(
                'Podany e-mail lub hasło są nieprawidłowe. Sprawdź dane i spróbuj ponownie.',
            );
        });
    });
});
