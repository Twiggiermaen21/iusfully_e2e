import { test as base, expect } from '@playwright/test';

const errorTypes = ['console', 'response'] as const;

export const test = base.extend({
    page: async ({ page }, use) => {
        const errors: Record<(typeof errorTypes)[number], string[]> = {
            console: [],
            response: [],
        };

        page.on('response', (response) => {
            if (response.status() >= 500) {
                const message = `Error response: ${response.status()} for ${response.url()}`;
                console.error(message);
                errors.response.push(message);
            }
        });

        page.on('console', (msg) => {
            if (msg.type() === 'error') {
                const message = `Console error: ${msg.text()}`;
                console.error(message);
                errors.console.push(message);
            }
        }); 

        await use(page);

        expect(errors.response, 'Unexpected 5xx responses').toEqual([]);
        expect(errors.console, 'Unexpected console errors').toEqual([]);
    },
});