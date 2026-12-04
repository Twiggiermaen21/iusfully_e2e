import { test, expect } from '@playwright/test';

test.describe('Klauzule', () => {

    test.beforeEach(async ({ page }) => {
        await page.goto('https://iusfully.pl/');
    });

    test('test', async ({ page }) => {
        await page.goto('https://iusfully.pl/');
        await page.getByRole('link', { name: 'Klauzule' }).click();
        await page.getByRole('button', { name: 'Nowa klauzula' }).click();
        await page.getByRole('textbox', { name: 'np. Klauzula poufności (NDA)' }).fill('test123');
        await page.getByRole('textbox', { name: 'np. Umowy handlowe' }).fill('test');
        await page.getByRole('checkbox', { name: 'Oznacz jako globalna (' }).check();
        await page.getByRole('button', { name: 'Utwórz' }).click();
        await page.locator('div').filter({ hasText: /^Treść klauzuli\.\.\.$/ }).nth(1).click();
        await page.locator('.w-full.bg-transparent').fill('Treść klauzuli...\n\n\n\n\n123131');
        await page.getByRole('button', { name: 'Zapisz' }).click();
        await page.getByRole('button', { name: 'Więcej opcji zapisu' }).click();

        await page.getByRole('button', { name: 'Klauzule' }).click();

    });
});