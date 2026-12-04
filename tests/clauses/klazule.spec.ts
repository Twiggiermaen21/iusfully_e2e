import { expect, test } from '../../helpers/fixture';

test.describe('Clauses', {
    tag: '@clauses',
    annotation: {
        type: 'feature',
        description: 'Clauses library management on /biblioteka/klauzule',
    },
}, () => {

    const clauseName = 'test' + Math.floor(Math.random() * 10000); // Generate a random clause name to avoid conflicts

    test.beforeEach(async ({ page }) => {
        await page.goto('https://iusfully.pl/biblioteka/klauzule');
    });

    test('creates a new global clause with category and content', {
        tag: ['@smoke'],
        annotation: {
            type: 'scenario',
            description: `Creates a global clause named "${clauseName}" in category "test" and saves its body`,
        },
    }, async ({ page }) => {


        await page.getByRole('button', { name: 'Nowa klauzula' }).click();
        await page.getByRole('textbox', { name: 'np. Klauzula poufności (NDA)' }).fill(clauseName);
        await page.getByRole('textbox', { name: 'np. Umowy handlowe' }).fill('test');
        await page.getByRole('checkbox', { name: 'Oznacz jako globalna (' }).check();
        await page.getByRole('button', { name: 'Utwórz' }).click();
        await page.locator('div').filter({ hasText: /^Treść klauzuli\.\.\.$/ }).nth(1).click();
        await page.locator('.w-full.bg-transparent').fill('Treść klauzuli...\n\n\n\n\n123131');
        await page.getByRole('button', { name: 'Zapisz' }).click();

        await page.getByRole('button', { name: 'Klauzule' }).click();

    });


    test('test', async ({ page }) => {

        await page.getByRole('button', { name: 'Dodaj do ulubionych: ' + clauseName }).click();
        await page.getByRole('button', { name: 'Ulubione' }).click();

        await expect(
            page.locator('tbody tr').getByRole('button', { name: clauseName, exact: true })
        ).toBeVisible();

    });


    test('edits an existing clause and verifies the changes', {
        tag: ['@regression'],
        annotation: {
            type: 'scenario',
            description: `Edits clause "${clauseName}" to change its name and content, then verifies the updates`,
        },
    }, async ({ page }) => {

    });

    test('deletes an existing clause and searches for it in the clauses list', {
        tag: ['@regression'],
        annotation: [
            {
                type: 'scenario',
                description: `Deletes clause "${clauseName}" from the actions menu and filters the table by its name`,
            },
            {
                type: 'note',
                description: `WIP: depends on existing "${clauseName}" and "test123" clauses; final row assertion is incomplete`,
            },
        ],
    }, async ({ page }) => {
        await page.goto('https://iusfully.pl/biblioteka/klauzule');


        await page.getByRole('button', { name: `Więcej akcji: ${clauseName}` }).first().click();
        await page.getByRole('menuitem', { name: 'Usuń klauzulę' }).click();
        await page.getByRole('button', { name: 'Usuń klauzulę' }).click();
        await page.getByRole('link', { name: 'Klauzule' }).click();
        await page.getByRole('textbox', { name: 'Szukaj klauzul' }).click();
        await page.getByRole('textbox', { name: 'Szukaj klauzul' }).fill(clauseName);
        const row = page
            .getByRole('row')
            .filter({ has: page.getByRole('button', { name: clauseName, exact: true }) });

        const rowCount = await row.count();
        expect(rowCount).toBe(0);

    });

    test('test5', async ({ page }) => {
        await page.getByRole('button', { name: 'Nowa klauzula' }).click();
        await page.getByRole('textbox', { name: 'np. Klauzula poufności (NDA)' }).click();
        await page.getByRole('textbox', { name: 'np. Klauzula poufności (NDA)' }).fill(clauseName);
        await page.getByRole('textbox', { name: 'np. Umowy handlowe' }).click();
        await page.getByRole('textbox', { name: 'np. Umowy handlowe' }).fill('test');
        await page.getByRole('button', { name: 'Utwórz' }).click();
        await page.getByRole('button', { name: 'Opcje' }).click();
        await page.getByRole('button', { name: 'Gotowa' }).click();
        await page.getByRole('button', { name: 'Oznacz jako gotową' }).click();
        await page.getByRole('button', { name: 'Klauzule' }).click();
        await page.getByRole('button', { name: 'Zapisz i wyjdź' }).click();
    });


});