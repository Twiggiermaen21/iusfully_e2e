import { test, expect } from '../helpers/fixture';
import { LoginPage } from '../pages/login.page';
import { loginData } from '../test-data/login.data';

test.describe('Login', () => {
    test.use({ storageState: { cookies: [], origins: [] } });
    test.describe.configure({ retries: 3 });

    let loginPage: LoginPage;

    test.beforeEach(async ({ page }) => {
        loginPage = new LoginPage(page);
        await loginPage.goto();
    });

    

    test('logs in successfully with valid credentials (gmail) ',
        {
            tag: ['@login', '@smoke'],
            annotation: { type: 'issue', description: "" }
        },
        async ({ page }) => {
            // Arrange
            const { email, password } = loginData.validGmailUser;

            // Act
            await loginPage.login({ email, password });
            await page.waitForLoadState('domcontentloaded')


            // Assert
            await expect(page.locator('h1')).toContainText('Pulpit');
            await expect(page.getByRole('paragraph')).toContainText('Witaj, Kacper. Oto przegląd Twojej pracy.');
        });

    test('logs in successfully with valid credentials (spoko.pl) ', { tag: ['@login', '@smoke'] }, async ({ page }) => {
        // Arrange
        const { email, password } = loginData.validSpokoUser;

        // Act
        await loginPage.login({ email, password });
        await page.waitForLoadState('domcontentloaded');
        // Assert
        await expect(page.locator('h1')).toContainText('Pulpit');
        await expect(page.getByRole('paragraph')).toContainText('Witaj, Kacper. Oto przegląd Twojej pracy.');
    });

    test('shows required field errors when email and password are empty ', { tag: ['@login', '@regression'] }, async () => {
        // Arrange

        // Act
        await loginPage.login();

        // Assert
        await expect(loginPage.emailError).toContainText('Podaj adres e-mail.');
        await expect(loginPage.passwordError).toContainText('Podaj hasło.');
    });

    test('shows validation error for invalid email format', async () => {
        // Arrange
        const { email } = loginData.invalidEmailFormat;

        // Act
        await loginPage.login({ email });

        // Assert
        await expect(loginPage.emailError).toContainText('Podaj prawidłowy adres e-mail.');
    });

    test('shows validation error for invalid email format (variant 2)', { tag: ['@login', '@regression'] }, async () => {
        // Arrange
        const { email } = loginData.invalidEmailFormatVariant;

        // Act
        await loginPage.login({ email });

        // Assert
        await expect(loginPage.emailError).toContainText('Podaj prawidłowy adres e-mail.');
    });

    test('shows validation error for invalid email format (variant 3)', { tag: ['@login', '@regression'] }, async () => {
        // Arrange
        const { email } = loginData.invalidEmailFormatVariant;

        // Act
        await loginPage.login({ email });

        // Assert
        await expect(loginPage.emailError).toContainText('Podaj prawidłowy adres e-mail.');
    });

    test.describe('Invalid credentials', () => {
        test.use({ allowUnauthorizedConsoleError: true });

        test('shows error for unregistered email and invalid password @login @regression', async ({ page }) => {
            // Arrange
            const { email, password } = loginData.unregisteredUser;

            // Act
            await loginPage.login({ email, password });

            // Assert
            await expect(page.getByText('Podany e-mail lub hasło są')).toBeVisible();
        });

        test('shows error for valid email with wrong password', { tag: ['@login', '@regression'] }, async () => {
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
