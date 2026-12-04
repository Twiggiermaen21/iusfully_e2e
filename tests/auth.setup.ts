import { test as setup } from '../helpers/fixture';
import { loginAndOpen } from '../helpers/auth.helper';
import { loginData } from '../test-data/login.data';

const authFile = 'playwright/.auth/user.json';

setup('authenticate', async ({ page }) => {
    const { email, password } = loginData.validGmailUser;

    await loginAndOpen(page, email, password);
    await page.context().storageState({ path: authFile });
});
