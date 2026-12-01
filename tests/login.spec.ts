import { test, expect, type Page } from '@playwright/test';

const LOGIN_URL = 'https://iusfully.pl/login';

function requireEnv(name: string): string {
    const value = process.env[name];
    if (!value) {
        throw new Error(`Missing required environment variable: ${name}`);
    }
    return value;
}

/** Fills provided login fields and submits the login form. */
async function submitLoginForm(
    page: Page,
    credentials: { email?: string; password?: string } = {},
): Promise<void> {
    if (credentials.email !== undefined) {
        await page.getByRole('textbox', { name: 'E-mail' }).fill(credentials.email);
    }
    if (credentials.password !== undefined) {
        await page.getByRole('textbox', { name: 'Hasło' }).fill(credentials.password);
    }
    await page.getByRole('button', { name: 'Zaloguj się' }).click();
}

test.describe('Login', () => {
    test('logs in successfully with valid credentials (gmail)', async ({ page }) => {
        // Arrange
        const email = requireEnv('TEST_EMAIL_GMAIL');
        const password = requireEnv('TEST_PASSWORD');
      

        // Act
        await page.goto(LOGIN_URL);
        await submitLoginForm(page, { email, password });

        // Assert
        await expect(page.locator('h1')).toContainText('Pulpit');
        await expect(page.getByRole('paragraph')).toContainText('Witaj, Kacper. Oto przegląd Twojej pracy.');
    });

    test('logs in successfully with valid credentials (spoko.pl)', async ({ page }) => {
        // Arrange
        const email = requireEnv('TEST_EMAIL_SPOKO');
        const password = requireEnv('TEST_PASSWORD');
     

        // Act
        await page.goto(LOGIN_URL);
        await submitLoginForm(page, { email, password });

        // Assert
        await expect(page.locator('h1')).toContainText('Pulpit');
        await expect(page.getByRole('paragraph')).toContainText('Witaj, Kacper. Oto przegląd Twojej pracy.');
    });

    test('shows error for unregistered email and invalid password', async ({ page }) => {
        // Arrange
        const email = requireEnv('TEST_EMAIL_INVALID');
        const password = '01923013';
        await page.goto(LOGIN_URL);

        // Act
        await submitLoginForm(page, { email, password });

        // Assert
        await expect(page.getByText('Podany e-mail lub hasło są')).toBeVisible();
    });

    test('shows required field errors when email and password are empty', async ({ page }) => {
        // Arrange
        // Act
        await page.goto(LOGIN_URL);
        await submitLoginForm(page);

        // Assert
        await expect(page.locator('#email-error')).toContainText('Podaj adres e-mail.');
        await expect(page.locator('#password-error')).toContainText('Podaj hasło.');
    });

    test('shows validation error for invalid email format', async ({ page }) => {
        // Arrange
        const invalidEmail = 'kksdadasd';
       

        // Act
        await page.goto(LOGIN_URL);
        await submitLoginForm(page, { email: invalidEmail });

        // Assert
        await expect(page.locator('#email-error')).toContainText('Podaj prawidłowy adres e-mail.');
    });

    test('shows validation error for invalid email format (variant 2)', async ({ page }) => {
        // Arrange
        const invalidEmail = 'ksoadkasodkaod';
        

        // Act
        await page.goto(LOGIN_URL);
        await submitLoginForm(page, { email: invalidEmail });

        // Assert
        await expect(page.locator('#email-error')).toContainText('Podaj prawidłowy adres e-mail.');
    });

    test('shows validation error for invalid email format (variant 3)', async ({ page }) => {
        // Arrange
        const invalidEmail = 'ksoadkasodkaod';
       

        // Act
        await page.goto(LOGIN_URL);
        await submitLoginForm(page, { email: invalidEmail });

        // Assert
        await expect(page.locator('#email-error')).toContainText('Podaj prawidłowy adres e-mail.');
    });

    test('shows error for valid email with wrong password', async ({ page }) => {
        // Arrange
        const email = requireEnv('TEST_EMAIL_SPOKO');
        const wrongPassword = '11';
        

        // Act
        await page.goto(LOGIN_URL);
        await submitLoginForm(page, { email, password: wrongPassword });

        // Assert
        await expect(page.locator('#password-error')).toContainText(
            'Podany e-mail lub hasło są nieprawidłowe. Sprawdź dane i spróbuj ponownie.',
        );
    });
});
