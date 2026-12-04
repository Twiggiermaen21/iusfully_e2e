import { test as base, expect } from '@playwright/test';

export { expect };

export interface FixtureOptions {
    allowUnauthorizedConsoleError: boolean;
}

const errorTypes = ['console', 'response'] as const;

export const test = base.extend<FixtureOptions>({
    allowUnauthorizedConsoleError: [false, { option: true }],

    page: async ({ page, allowUnauthorizedConsoleError }, use) => {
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
                if (
                    allowUnauthorizedConsoleError &&
                    msg.text().includes('the server responded with a status of 401')
                ) {
                    return;
                }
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
