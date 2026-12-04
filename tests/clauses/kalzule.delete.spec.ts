import { test, expect } from '@playwright/test';

const clauseName = 'test123';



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