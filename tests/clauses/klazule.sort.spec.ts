import { test } from '../../helpers/fixture';

test.describe('Clauses — Sorting', {
    tag: '@clauses',
    annotation: {
        type: 'feature',
        description: 'Table sorting behavior on /biblioteka/klauzule',
    },
}, () => {
    test.beforeEach(async ({ page }) => {

        await page.goto('https://iusfully.pl/biblioteka/klauzule');

    });

   
});
};